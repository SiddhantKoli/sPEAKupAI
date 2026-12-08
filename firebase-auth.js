import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, GoogleAuthProvider, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut as firebaseSignOut, updateProfile } from "firebase/auth";
import { collection, deleteDoc, doc, getDoc, getDocs, getFirestore, limit, onSnapshot, orderBy, query, serverTimestamp, setDoc } from "firebase/firestore";
import { firebaseConfig } from "./firebase-config.local.js";
import { normalizeCoachConfig } from "./coach/state.js";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const provider = new GoogleAuthProvider();
const profileRef = (uid) => doc(db, "userProfiles", uid);
const sessionsRef = (uid) => collection(profileRef(uid), "sessions");
const draftRef = (uid) => doc(profileRef(uid), "drafts", "interview");
const CLOUD_USER_KEY = "speakup-cloud-user-v1";
// Pending cloud writes that failed (offline / transient error). Same data the
// app already keeps in localStorage (sessions, profile, draft) — never
// credentials, tokens, or API keys.
const PENDING_KEY = "speakup-cloud-pending-v1";
let activeUser = null;

// ---------------------------------------------------------------------------
// Events published to app.js
// ---------------------------------------------------------------------------

function publishAuthState(user, profile = null, history = null, cloudError = "", isolateLocal = false, pending = false, draft = null) {
  window.dispatchEvent(new CustomEvent("speakup:auth-state", { detail: { user, profile, history, cloudError, isolateLocal, pending, draft } }));
}

// Partial cloud update from a realtime listener. Any of profile / history /
// draft may be absent (undefined) when that listener did not change.
function publishCloudUpdate(detail) {
  window.dispatchEvent(new CustomEvent("speakup:cloud-update", { detail }));
}

function publishSyncStatus(status, pendingCount, message = "") {
  window.dispatchEvent(new CustomEvent("speakup:cloud-sync-status", { detail: { status, pendingCount, message } }));
}

// ---------------------------------------------------------------------------
// Pending-write queue (retry for failed cloud writes)
// ---------------------------------------------------------------------------

function readPendingQueue() {
  try {
    const parsed = JSON.parse(localStorage.getItem(PENDING_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writePendingQueue(queue) {
  try {
    if (queue.length) localStorage.setItem(PENDING_KEY, JSON.stringify(queue));
    else localStorage.removeItem(PENDING_KEY);
  } catch { /* Queue stays in memory for this session. */ }
}

function pendingCount() {
  return readPendingQueue().length;
}

function dropPending(kind, id = null) {
  const queue = readPendingQueue().filter((entry) => !(entry.kind === kind && (id === null || entry.id === id)));
  writePendingQueue(queue);
  return queue;
}

function enqueuePending(entry) {
  let queue = readPendingQueue();
  const key = entry.kind + ":" + (entry.id || entry.kind);
  // A "clear" supersedes queued sessions/history/drafts: replaying them
  // after a clear would resurrect data the user just deleted.
  if (entry.kind === "clear") queue = queue.filter((item) => !["session", "history", "draft"].includes(item.kind));
  if (entry.kind === "draft-clear") queue = queue.filter((item) => item.kind !== "draft");
  queue = queue.filter((item) => (item.kind + ":" + (item.id || item.kind)) !== key);
  queue.push({ ...entry, savedAt: Date.now(), attempts: 0 });
  writePendingQueue(queue);
  publishSyncStatus("failed", queue.length, "Cloud write failed; will retry automatically.");
  return queue;
}

function buildSyncedProfile(profile) {
  return {
    name: String(profile.name || "").slice(0, 32),
    handle: String(profile.handle || "").slice(0, 20),
    weeklyGoal: Math.min(7, Math.max(1, Number(profile.weeklyGoal) || 3)),
    mascot: normalizeCoachConfig(profile.mascot || {}),
    updatedAt: serverTimestamp()
  };
}

function cleanSession(result) {
  const session = JSON.parse(JSON.stringify(result));
  session.id = String(result.id || crypto.randomUUID()).replaceAll("/", "_").slice(0, 128);
  return session;
}

function cleanInterviewDraft(draft) {
  const copy = JSON.parse(JSON.stringify(draft));
  return {
    sessionId: String(copy.sessionId || "").slice(0, 128),
    config: copy.config || {},
    resumeSummary: String(copy.resumeSummary || "").slice(0, 5000),
    // Keep which kind of resume the draft uses and, for a built resume,
    // the form data itself, so a built resume survives the cloud
    // round-trip and can be restored (and edited) on another device.
    // Never the resume file itself.
    resumeSource: String(copy.resumeSource || "uploaded").slice(0, 20),
    builtResume: copy.builtResume && JSON.stringify(copy.builtResume).length <= 10000 ? copy.builtResume : null,
    turns: Array.isArray(copy.turns) ? copy.turns.slice(0, 50) : [],
    currentQuestion: copy.currentQuestion || null,
    questionNumber: Math.max(1, Number(copy.questionNumber) || 1),
    topics: Array.isArray(copy.topics) ? copy.topics.slice(0, 30) : [],
    elapsedSeconds: Math.max(0, Number(copy.elapsedSeconds) || 0),
    provider: String(copy.provider || "local").slice(0, 20)
  };
}

async function pushHistory(user, history) {
  const latest = (Array.isArray(history) ? history : []).slice(0, 25).map(cleanSession);
  const latestIds = new Set(latest.map((item) => item.id));
  await Promise.all(latest.map((item) => setDoc(doc(sessionsRef(user.uid), item.id), item)));
  const existing = await getDocs(sessionsRef(user.uid));
  await Promise.all(existing.docs.filter((snapshot) => !latestIds.has(snapshot.id)).map((snapshot) => deleteDoc(snapshot.ref)));
}

async function applyPendingEntry(user, entry) {
  if (entry.kind === "session") {
    const session = cleanSession(entry.payload);
    await setDoc(doc(sessionsRef(user.uid), session.id), session);
  } else if (entry.kind === "profile") {
    await setDoc(profileRef(user.uid), buildSyncedProfile(entry.payload), { merge: true });
  } else if (entry.kind === "history") {
    await pushHistory(user, entry.payload);
  } else if (entry.kind === "draft") {
    const draft = cleanInterviewDraft(entry.payload);
    await setDoc(draftRef(user.uid), { ...draft, updatedAt: serverTimestamp() });
  } else if (entry.kind === "draft-clear") {
    await deleteDoc(draftRef(user.uid));
  } else if (entry.kind === "clear") {
    const existing = await getDocs(sessionsRef(user.uid));
    await Promise.all(existing.docs.map((snapshot) => deleteDoc(snapshot.ref)));
  }
}

let flushingPending = false;

async function flushPendingQueue() {
  const user = activeUser;
  if (!user || flushingPending) return pendingCount();
  const queue = readPendingQueue();
  if (!queue.length) return 0;
  flushingPending = true;
  publishSyncStatus("syncing", queue.length, "Retrying pending cloud writes.");
  try {
    for (const entry of queue) {
      try {
        await applyPendingEntry(user, entry);
      } catch (error) {
        // Stop at the first failure so entries stay in order; the rest
        // (and this one) remain queued for the next retry.
        const remaining = readPendingQueue();
        publishSyncStatus("failed", remaining.length, error.message || "Cloud write failed; will retry automatically.");
        return remaining.length;
      }
      dropPending(entry.kind, entry.id || null);
    }
    publishSyncStatus("synced", 0, "Cloud sync is up to date.");
    return 0;
  } finally {
    flushingPending = false;
  }
}

window.addEventListener("online", () => {
  flushPendingQueue().catch(() => { /* Status is published via the sync-status event. */ });
});

// ---------------------------------------------------------------------------
// Cloud writes (each failure is queued for retry, then rethrown so the
// caller can still show its immediate message)
// ---------------------------------------------------------------------------

async function saveProfile(profile) {
  if (!activeUser) return;
  try {
    await setDoc(profileRef(activeUser.uid), buildSyncedProfile(profile), { merge: true });
    dropPending("profile");
  } catch (error) {
    enqueuePending({ kind: "profile", payload: profile });
    throw error;
  }
}

async function syncHistory(history) {
  const user = activeUser;
  if (!user) return;
  try {
    await pushHistory(user, history);
    dropPending("history");
  } catch (error) {
    enqueuePending({ kind: "history", payload: history });
    throw error;
  }
}

async function saveSession(result) {
  const user = activeUser;
  if (!user) return;
  try {
    const session = cleanSession(result);
    await setDoc(doc(sessionsRef(user.uid), session.id), session);
    dropPending("session", session.id);
  } catch (error) {
    enqueuePending({ kind: "session", id: cleanSession(result).id, payload: result });
    throw error;
  }
}

async function clearHistory() {
  const user = activeUser;
  if (!user) return;
  try {
    const existing = await getDocs(sessionsRef(user.uid));
    await Promise.all(existing.docs.map((snapshot) => deleteDoc(snapshot.ref)));
    // A successful clear makes queued sessions/history/drafts stale.
    dropPending("session");
    dropPending("history");
    dropPending("draft");
  } catch (error) {
    enqueuePending({ kind: "clear" });
    throw error;
  }
}

async function saveInterviewDraft(draft) {
  const user = activeUser;
  if (!user) return;
  if (!draft?.config || !draft?.currentQuestion) return;
  try {
    const cleaned = cleanInterviewDraft(draft);
    await setDoc(draftRef(user.uid), { ...cleaned, updatedAt: serverTimestamp() });
    dropPending("draft");
  } catch (error) {
    enqueuePending({ kind: "draft", payload: cleanInterviewDraft(draft) });
    throw error;
  }
}

async function clearInterviewDraft() {
  const user = activeUser;
  if (!user) return;
  try {
    await deleteDoc(draftRef(user.uid));
    dropPending("draft");
  } catch (error) {
    enqueuePending({ kind: "draft-clear" });
    throw error;
  }
}

// ---------------------------------------------------------------------------
// Realtime sync (onSnapshot). The app.js handler for these events only
// merges into local state and re-renders — it never writes back to
// Firestore, so a local write echoing through the listener cannot loop.
// ---------------------------------------------------------------------------

let realtimeUnsubscribe = null;
let realtimeUid = null;

function stopRealtimeSync() {
  if (realtimeUnsubscribe) {
    try { realtimeUnsubscribe(); } catch { /* Listener already gone. */ }
    realtimeUnsubscribe = null;
  }
  realtimeUid = null;
}

function startRealtimeSync(user, skipFirstSnapshots) {
  if (realtimeUid === user.uid && realtimeUnsubscribe) return;
  stopRealtimeSync();
  realtimeUid = user.uid;
  const unsubscribers = [];
  let firstSessions = skipFirstSnapshots;
  let firstProfile = skipFirstSnapshots;
  let firstDraft = skipFirstSnapshots;

  const sessionsQuery = query(sessionsRef(user.uid), orderBy("date", "desc"), limit(25));
  unsubscribers.push(onSnapshot(sessionsQuery,
    (snapshot) => {
      if (firstSessions) { firstSessions = false; return; }
      publishCloudUpdate({ history: snapshot.docs.map((item) => item.data()) });
    },
    (error) => publishCloudUpdate({ cloudError: error.message || "Live history updates paused." })
  ));

  unsubscribers.push(onSnapshot(profileRef(user.uid),
    (snapshot) => {
      if (firstProfile) { firstProfile = false; return; }
      if (snapshot.exists()) publishCloudUpdate({ profile: snapshot.data() });
    },
    (error) => publishCloudUpdate({ cloudError: error.message || "Live profile updates paused." })
  ));

  unsubscribers.push(onSnapshot(draftRef(user.uid),
    (snapshot) => {
      if (firstDraft) { firstDraft = false; return; }
      publishCloudUpdate({ draft: snapshot.exists() ? snapshot.data() : null });
    },
    (error) => publishCloudUpdate({ cloudError: error.message || "Live interview-draft updates paused." })
  ));

  realtimeUnsubscribe = () => unsubscribers.forEach((unsubscribe) => { try { unsubscribe(); } catch { /* ignore */ } });
}

onAuthStateChanged(auth, async (user) => {
  activeUser = user;
  if (!user) {
    stopRealtimeSync();
    publishAuthState(null);
    return;
  }
  publishAuthState(user, null, null, "", false, true);
  let initialLoadSucceeded = false;
  let cloudProfile = null;
  let cloudHistory = null;
  let cloudDraft = null;
  let cloudError = "";
  let isolateLocal = false;
  try {
    const snapshot = await getDoc(profileRef(user.uid));
    cloudProfile = snapshot.exists() ? snapshot.data() : null;
    const sessionsQuery = query(sessionsRef(user.uid), orderBy("date", "desc"), limit(25));
    const historySnapshot = await getDocs(sessionsQuery);
    cloudHistory = historySnapshot.docs.map((item) => item.data());
    const draftSnapshot = await getDoc(draftRef(user.uid));
    cloudDraft = draftSnapshot.exists() ? draftSnapshot.data() : null;
    const lastUid = localStorage.getItem(CLOUD_USER_KEY);
    isolateLocal = Boolean(lastUid && lastUid !== user.uid);
    localStorage.setItem(CLOUD_USER_KEY, user.uid);
    initialLoadSucceeded = true;
  } catch (error) {
    cloudError = error.message || "Could not load the cloud profile.";
  }
  if (auth.currentUser?.uid === user.uid) {
    publishAuthState(user, cloudProfile, cloudHistory, cloudError, isolateLocal, false, cloudDraft);
    // Realtime listeners pick up changes from other devices from here on.
    // When the initial load already delivered the current data, the first
    // snapshot of each listener is skipped to avoid a redundant echo.
    startRealtimeSync(user, initialLoadSucceeded);
    // Drain any writes that failed while offline or signed out.
    flushPendingQueue().catch(() => { /* Status is published via the sync-status event. */ });
  }
});

window.SpeakUpFirebase = {
  signIn: () => signInWithPopup(auth, provider),
  signInWithEmail: (email, password) => signInWithEmailAndPassword(auth, email, password),
  createAccount: async (email, password, displayName) => {
    const credential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(credential.user, { displayName });
    return credential;
  },
  resetPassword: (email) => sendPasswordResetEmail(auth, email),
  signOut: () => firebaseSignOut(auth),
  saveProfile,
  syncHistory,
  saveSession,
  clearHistory,
  saveInterviewDraft,
  clearInterviewDraft,
  flushPendingQueue
};
