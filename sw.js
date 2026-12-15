/* SpeakUp AI service worker.
 *
 * Conservative by design: a broken service worker is worse than none.
 * - Cache-first ONLY for same-origin static GET requests (app shell, CSS, JS,
 *   images, fonts). API calls (/api/*) and all cross-origin requests
 *   (Firebase, Google APIs) are network-only and are NEVER cached, so a
 *   stale API response can never be served as current data.
 * - Navigation requests are network-first with a cached-shell fallback, so
 *   the app still opens offline.
 * - The cache is versioned; old caches are deleted on activate.
 */
"use strict";

const CACHE_VERSION = "speakup-v22";
const CACHE_NAME = "speakup-" + CACHE_VERSION;

// App shell: the minimum needed to open the app offline. The small button
// click is precached so button feedback works without a connection.
const PRECACHE_URLS = [
  "/",
  "/index.html",
  "/manifest.json",
  "/styles.css",
  "/comic-theme.css",
  "/app.js",
  "/mode-shift.js",
  "/packs.js",
  "/story.js",
  "/presentation.js",
  "/firebase-auth.bundle.js",
  "/coach/coach.bundle.js",
  "/coach/coach.css",
  "/ksjsbwuil-digital-click-3-513897.mp3",
  "/speakup-logo.svg",
  "/speakup-logo-on-light.svg",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/assets/fonts/Inter-Variable-latin.woff2",
  "/assets/fonts/BebasNeue-Regular-latin.woff2",
  "/assets/boss-upper/cap-crusader.png",
  "/assets/boss-upper/spin-rider.png",
  "/assets/boss-upper/nail-gunner.png",
  "/assets/boss-upper/quiet-killer.png",
  "/assets/boss-upper/string-fighter.png",
  "/assets/boss-upper/vampire-lord.png",
  "/assets/boss-upper/boss-assistant.png",
  "/assets/boss-upper/boss-professor.png",
  "/assets/boss-upper/boss-external.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        // One failed asset must not fail the whole install.
        Promise.all(PRECACHE_URLS.map((url) => cache.add(url).catch(() => null)))
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME && key.indexOf("speakup-") === 0)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

function isApiRequest(url) {
  return url.pathname.indexOf("/api/") === 0;
}

self.addEventListener("fetch", (event) => {
  const request = event.request;

  // Only GET requests are ever served from cache. POSTs (transcription,
  // analysis, interview) always go straight to the network.
  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // API calls and every cross-origin request (Firebase Auth/Firestore,
  // Google APIs): network-only, never cached, never served stale.
  if (isApiRequest(url) || url.origin !== self.location.origin) return;

  // Navigation: try the network first so the user gets the newest shell,
  // fall back to the cached shell when offline.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put("/index.html", copy)).catch(() => {});
          }
          return response;
        })
        .catch(() => caches.match("/index.html", { ignoreSearch: true }))
    );
    return;
  }

  // Same-origin static assets: cache-first. On a miss, fetch from the
  // network and store only clean 200 responses for next time.
  event.respondWith(
    caches.match(request, { ignoreSearch: false }).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response && response.ok && response.type === "basic") {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
        }
        return response;
      });
    })
  );
});
