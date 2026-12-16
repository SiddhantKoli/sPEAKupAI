const prompts = {
  word: {
    label: "Random word",
    Easy: [
      "Mirror", "Rain", "Coffee", "Window", "Bridge", "Music", "Ocean", "Lantern", "Candle", "Signal", "Storm", "Garden",
      "Paper", "Rocket", "Stone", "Puzzle", "Forest", "Ticket", "Market", "Compass"
    ],
    Medium: [
      "Freedom", "Momentum", "Failure", "Patience", "Identity", "Trust", "Leadership", "Adaptability", "Courage", "Balance",
      "Pressure", "Purpose", "Curiosity", "Conflict", "Clarity", "Discipline", "Resilience", "Creativity", "Focus", "Integrity"
    ],
    Hard: [
      "Disruption", "Legacy", "Contradiction", "Scarcity", "Influence", "Resilience", "Complexity", "Accountability", "Innovation",
      "Sustainability", "Ambiguity", "Authority", "Dignity", "Democracy", "Vulnerability", "Perspective", "Optimism", "Reputation", "Morality"
    ],
    Expert: [
      "Explain friendship, artificial intelligence, and street food in one speech.",
      "Connect silence, ambition, and public transport.",
      "Relate courage, algorithms, and a broken umbrella.",
      "Tie memory, leadership, and late-night trains together under one clear point.",
      "Describe how comfort, risk, and trust shape a good decision.",
      "Blend humor, discipline, and public trust into a short but memorable argument."
    ]
  },
  topic: {
    label: "Random topic",
    Easy: [
      "What makes a good friend?",
      "Should students have less homework?",
      "Is reading still important?",
      "Why do people enjoy music so much?",
      "Should schools teach life skills?",
      "Is it better to be early or on time?",
      "What makes a city feel welcoming?",
      "Why do some people become leaders naturally?",
      "Should everyone learn how to cook?",
      "Is travel more valuable than comfort?"
    ],
    Medium: [
      "Is social media beneficial?",
      "Is failure necessary for success?",
      "Should every student learn public speaking?",
      "Does technology make people more connected or more isolated?",
      "Should schools focus more on creativity than grades?",
      "Is ambition a strength or a burden?",
      "Should employers value personality over qualifications?",
      "What is the real cost of being constantly busy?",
      "Is it better to be known for one skill or many?",
      "Do people change more because of opportunity or pressure?"
    ],
    Hard: [
      "Should AI replace some classroom teaching?",
      "Does remote work help or hurt career growth?",
      "Is convenience making people less patient?",
      "Should governments regulate social platforms more strictly?",
      "Is productivity culture damaging long-term wellbeing?",
      "Do online communities create stronger belonging or weaker real-world ties?",
      "Should universities focus more on practical experience than theory?",
      "Is comfort reducing people’s willingness to take risks?",
      "Does economic growth matter more than environmental protection?",
      "Should public institutions be designed around efficiency or empathy?"
    ],
    Expert: [
      "Defend a policy you partly disagree with.",
      "Argue that boredom is useful in a hyperconnected world.",
      "Explain why a bad idea can still create good outcomes.",
      "Make the case that a society should value slower decisions over faster ones.",
      "Argue that discomfort is often a necessary ingredient for growth.",
      "Explain why a small, imperfect system can outperform a large, flawless one."
    ]
  },
  situation: {
    label: "Situation",
    Easy: [
      "Convince a friend to join you on a weekend trip.",
      "Explain a complicated concept to a child.",
      "Thank a teacher who helped you improve.",
      "Persuade someone to try a new coffee shop downtown.",
      "Explain why a quiet team member deserves more recognition.",
      "Ask a classmate to study with you before the test.",
      "Convince a friend to take a healthier lunch option.",
      "Explain how to handle a stressful group project calmly.",
      "Thank a teammate for helping you stay on track.",
      "Pitch the idea of a small community event to a friend."
    ],
    Medium: [
      "Persuade a customer to choose your product.",
      "Apologize for missing an important deadline.",
      "Ask your manager for feedback on your work.",
      "Convince a skeptical customer to trust a new brand.",
      "Explain a team mistake without blaming anyone.",
      "Ask for a second chance after a weak presentation.",
      "Negotiate a fair split of responsibilities in a project.",
      "Pitch a solution that saves time without reducing quality.",
      "Explain a delayed launch without sounding defensive.",
      "Defend a decision that was unpopular but necessary."
    ],
    Hard: [
      "Negotiate a raise while staying professional.",
      "Calm down a frustrated client during a live issue.",
      "Explain a project delay to senior leaders.",
      "Handle a team conflict while still protecting the deadline.",
      "Ask for a major resource change without sounding demanding.",
      "Recover trust after a public mistake with a clear plan.",
      "Present a difficult truth to a decision-maker who wants optimism.",
      "Reframe a failed experiment as a learning opportunity.",
      "Explain a budget issue without damaging morale.",
      "Turn a tense stakeholder meeting into a constructive plan."
    ],
    Expert: [
      "Pitch an impossible idea to a skeptical investor.",
      "Defend a mistake while taking accountability.",
      "Turn a hostile question into a constructive discussion.",
      "Calm a room after a public disagreement and redirect it toward the goal.",
      "Explain a strategic pivot that will disappoint some staff but protect the company.",
      "Convince a resistant board to back an unpopular but necessary change."
    ]
  },
  debate: {
    label: "Debate",
    Easy: [
      "School uniforms should be required. Argue for it.",
      "Video games can teach useful skills. Argue for it.",
      "Every city needs more parks. Argue for it.",
      "Students should start school later. Argue for it.",
      "Reading books is more valuable than watching videos. Argue for it.",
      "Remote learning should be the default. Argue for it.",
      "Part-time jobs help students grow. Argue for it.",
      "School lunches should be free for everyone. Argue for it.",
      "People should take more public transport. Argue for it.",
      "Every workplace should have team sports. Argue for it."
    ],
    Medium: [
      "AI will create more jobs than it destroys. Argue against it.",
      "Public exams should be replaced with projects. Argue for it.",
      "Influencers should disclose all sponsored content. Argue for it.",
      "Students should have more homework. Argue for it.",
      "The internet has made people less creative. Argue for it.",
      "A four-day workweek would benefit productivity. Argue for it.",
      "People should spend less time on social media. Argue for it.",
      "The best leaders are introverts. Argue for it.",
      "Books are more useful than podcasts. Argue for it.",
      "Young people should be more optimistic about society. Argue for it."
    ],
    Hard: [
      "Companies should use four-day workweeks. Argue against it.",
      "Universities should prioritize skills over degrees. Argue for it.",
      "Privacy is more important than personalization. Argue against it.",
      "Governments should ban short-form video apps. Argue for it.",
      "A company should prioritize culture over profit. Argue for it.",
      "Education should focus more on failure than success. Argue for it.",
      "People depend too much on convenience. Argue against it.",
      "The most important quality in leadership is empathy. Argue for it.",
      "Artificial intelligence should be regulated before widespread adoption. Argue for it.",
      "A strict schedule is more valuable than freedom. Argue for it."
    ],
    Expert: [
      "Defend the weaker side of a debate about AI in hiring.",
      "Argue against your own favorite technology.",
      "Make a persuasive case for a deeply unpopular but ethical decision.",
      "Take the side most people reject and still make it sound practical.",
      "Defend a policy that helps society but hurts a specific group in the short term.",
      "Persuade an audience that comfort is often the real enemy of progress."
    ]
  },
  interview: {
    label: "Interview",
    Easy: [
      "Tell me about yourself.",
      "Why should we hire you?",
      "What is one strength you are proud of?",
      "What motivates you at work?",
      "What kind of environment helps you perform best?",
      "Why do you want this role?",
      "What is a project you are proud of?",
      "How do you handle stress?",
      "What do you value in a team?",
      "What is one thing you want to improve?"
    ],
    Medium: [
      "Tell me about a time you failed.",
      "Describe a conflict you handled well.",
      "What is your biggest weakness?",
      "Describe a difficult decision you made at work.",
      "Tell me about a time you had to adapt quickly.",
      "What is a mistake you learned from?",
      "How do you handle feedback you disagree with?",
      "Describe a time you solved a problem creatively.",
      "Why should we trust you with this role?",
      "What makes you different from other candidates?"
    ],
    Hard: [
      "Tell me about a time you influenced without authority.",
      "Describe a high-pressure decision with incomplete information.",
      "Why are you leaving your current role?",
      "Explain a time when you had to say no to a priority.",
      "Describe a project that went wrong and how you fixed it.",
      "How do you handle being the least experienced person in the room?",
      "Tell me about a time you had to manage a difficult stakeholder.",
      "What is the hardest feedback you ever received?",
      "Describe a leadership moment that did not go as planned.",
      "Why are you a strong fit for a role that needs ambiguity tolerance?"
    ],
    Expert: [
      "Explain a career gap or setback with confidence.",
      "Answer a skeptical interviewer who doubts your experience.",
      "Pitch yourself for a role that is slightly above your current level.",
      "Explain a period of low performance and how you changed.",
      "Answer a question about your greatest weakness without sounding rehearsed.",
      "Describe how you handle competing priorities when everything feels urgent."
    ]
  },
  followup: {
    label: "Follow-up",
    Easy: [
      "Start with: My favorite skill is communication. Then answer a follow-up.",
      "Explain why practice matters. Then answer a follow-up.",
      "Describe your ideal team. Then answer a follow-up.",
      "Talk about a skill you want to improve. Then answer a follow-up.",
      "Share your favorite way to learn something new. Then answer a follow-up.",
      "What does good leadership look like? Then answer a follow-up.",
      "Talk about the best advice you have received. Then answer a follow-up.",
      "Describe your ideal workday. Then answer a follow-up.",
      "Explain a habit that helps you stay productive. Then answer a follow-up.",
      "Describe a challenge you overcame. Then answer a follow-up."
    ],
    Medium: [
      "Defend your opinion on social media. Then answer a follow-up.",
      "Explain a personal learning mistake. Then answer a follow-up.",
      "Pitch a simple product. Then answer a follow-up.",
      "Give your view on why some teams fail. Then answer a follow-up.",
      "Explain your approach to difficult conversations. Then answer a follow-up.",
      "Talk about the value of failure in a career. Then answer a follow-up.",
      "Describe a time you had to build trust quickly. Then answer a follow-up.",
      "Choose a skill worth learning at any age. Then answer a follow-up.",
      "Argue for a practical policy in school or work. Then answer a follow-up.",
      "Explain a small habit that leads to better results. Then answer a follow-up."
    ],
    Hard: [
      "Answer an interview question, then handle one challenging follow-up.",
      "Argue for a controversial idea, then respond to a rebuttal.",
      "Explain a complex concept, then simplify it further.",
      "Take a strong opinion and respond to a direct challenge without losing structure.",
      "Answer a question with a clear stance, then defend it under pressure.",
      "Talk about a difficult choice, then handle a follow-up that tests your reasoning.",
      "Explain a failure, then answer a question about what you would do differently now.",
      "Give a measured answer, then adapt when the follow-up pushes against it.",
      "Defend a decision that benefited the group but hurt your personal preference.",
      "Turn a vague opinion into a precise argument under follow-up pressure."
    ],
    Expert: [
      "Take a position, switch sides halfway, and answer a follow-up.",
      "Connect three unrelated ideas, then clarify the weakest link.",
      "Give a concise answer, then expand only when challenged.",
      "Answer a broad question with specificity, then handle a follow-up on trade-offs.",
      "Present a strong thesis, rethink it under pressure, and recover without stalling.",
      "Respond to a challenge by reframing the question and strengthening your original point."
    ]
  }
};

const STORAGE_KEY = "speakup-history";
// Raw corrupt values are copied here before any reset, so a bad write or a
// schema change can never silently destroy the only copy of the data.
const STORAGE_BACKUP_KEY = "speakup-history-backup-v1";
const PROFILE_BACKUP_KEY = "speakup-profile-backup-v1";
// Streak/totals aggregates live apart from the 25-session history cap, so
// older practice days survive after their sessions roll out of history.
const STREAK_AGGREGATES_KEY = "speakup-streak-aggregates-v1";
const STREAK_AGGREGATES_BACKUP_KEY = "speakup-streak-aggregates-backup-v1";
// Defined up here (not with SCORE_LABELS) because loadHistory() runs during
// state initialisation, before later const declarations are evaluated.
const KNOWN_SCORE_KEYS = ["content", "relevance", "coherence", "vocabulary", "fluency", "structure", "argument", "accuracy", "depth", "reasoning", "clarity", "hook", "arc", "detail", "payoff", "slideFlow", "timing", "takeaway"];
const THEME_KEY = "speakup-theme";
const INTERVIEW_DRAFT_KEY = "speakup-interview-draft";
const BUILT_RESUME_KEY = "speakup-built-resume-v1";
// ATS-friendly PDF paywall. Free during beta: this flag keeps the download
// open for now. To start charging later, set ATS_PDF_FREE_FOR_NOW to false
// and plug the payment/checkout flow into isAtsPdfUnlocked() — the locked
// button state and paywall message are already implemented below.
const ATS_PDF_FREE_FOR_NOW = true;
function isAtsPdfUnlocked() {
  return ATS_PDF_FREE_FOR_NOW;
}
const PROFILE_STORAGE_KEY = "speakup-profile-v1";
const STREAK_NUDGE_DISMISSED_KEY = "speakup-streak-nudge-dismissed-v1";
const PROFILE_DEFAULTS = {
  name: "", handle: "", weeklyGoal: 3,
  mascot: {
    version: 5, style: "croodles-neutral", doodle: 0
  }
};
const MASCOT_DEFAULTS = PROFILE_DEFAULTS.mascot;
const PREP_SECONDS = 10;
const STORY_PREP_SECONDS = 30;
const PREP_RING = 2 * Math.PI * 52;
const FLOW_PAGES = new Set(["tumbler", "prepare", "speaking", "processing", "interviewAnalyzing", "interviewRoom"]);
// Hard fillers are disfluencies wherever they appear. Soft "crutch" words
// (like, so, actually, basically, you know) are normal English most of the
// time — "I like this", "so the key point is" — so they only count when
// they sit in a filler position: wrapped in commas/pauses (", like,") or
// opening a sentence with a pause after them ("So, ..."). fillerCount is
// hard fillers only; crutch words are tracked separately as crutchCount.
const hardFillerPatterns = ["um", "uh", "er", "erm", "hmm"];
const crutchPatterns = ["like", "basically", "actually", "you know", "so"];
const fillerPatterns = [...hardFillerPatterns, ...crutchPatterns];
const transitionTerms = [
  "first",
  "because",
  "for example",
  "however",
  "therefore",
  "finally",
  "in conclusion"
];
const conclusionRegex = /(in conclusion|to conclude|overall|that is why|finally|so the key point)/i;
const exampleRegex = /(for example|for instance|such as|once|when i|in my experience)/i;
const promptTermRegex = /\b[a-z]{2,}\b/g;
const wordRegex = /\b[\w']+\b/g;
const hardFillerRegExps = hardFillerPatterns.map((filler) => new RegExp(`\\b${filler}+\\b`, "g"));
// One regexp per crutch word, matching only filler positions: comma/pause
// wrapped (", like," / "— like —" / "... like ..."), sentence-initial with
// a following comma ("So, ..."), or trailing after a comma (", you know.").
const crutchRegExps = crutchPatterns.map((word) => {
  const phrase = word.replace(/\s+/g, "\\s+");
  const pause = "(?:,|\\.\\.\\.|—|--)";
  return new RegExp(
    `(?:${pause}\\s*${phrase}(?=\\s*${pause}))` +
    `|(?:(?:^|[.!?]\\s+)${phrase}(?=\\s*,))` +
    `|(?:,\\s*${phrase}\\s*(?:[.!?]|$))`,
    "g"
  );
});

const state = {
  challenge: null,
  recognition: null,
  recorder: null,
  mediaStream: null,
  audioChunks: [],
  audioBlob: null,
  // The blob for the attempt currently being evaluated. Snapshotted in
  // evaluateCurrentSpeech and consumed by saveAttempt, so a typed answer
  // (or a later attempt) can never inherit a stale recording.
  attemptAudioBlob: null,
  audioContext: null,
  analyser: null,
  waveformBars: [],
  waveformLevels: [],
  waveformFrameId: null,
  // Pause tracking: durations (seconds) of silences spotted by the mic
  // analyser while recording. Reset at the start of each recording (or
  // interview session) and read when the attempt is evaluated.
  pauseSamples: [],
  pauseSilenceSince: null,
  // Mid-answer interviewer probes: runtime only, reset at the start of
  // each recorded answer. The logged probes move onto the submitted turn.
  probe: null,
  isRecording: false,
  autoEvaluateAfterStop: false,
  typedOnly: false,
  drill: null,
  // Live coach run for the current practice round (null when inactive).
  // Created by showLiveCoach at the start of a round, consumed by
  // attachLiveCoachFeedback when the round is evaluated.
  liveCoach: null,
  timerId: null,
  typedTimerId: null,
  prepId: null,
  tumblerFrame: null,
  tumblerTimers: [],
  // Bumped whenever a flow is abandoned; stale tumbler/prep timeouts
  // captured with an older generation must never yank the user back.
  flowGeneration: 0,
  transcribeProgressId: null,
  // AbortController for the in-flight Processing request (transcribe or
  // scoring) plus a flag so Cancel is not mistaken for a timeout.
  processingController: null,
  processingCancelled: false,
  startedAt: null,
  remaining: 60,
  history: loadHistory(),
  profile: loadProfile(),
  streakAggregates: null,
  activeResult: null,
  interview: null,
  // Curated question pack in use (pack id, or null for the random pool) and
  // a daily-plan prompt the user tapped to start (consumed by the next
  // generateChallenge call, so the round uses that exact prompt).
  activePackId: null,
  // Section picked before a pack took over the mode, restored when the
  // pack is cleared so "No pack" never strands a hidden interview mode.
  modeBeforePack: null,
  entryMode: "practice",
  // Storytelling picks (format + length) and the live story round
  // (words to weave in, twist card, what has fired). storyChallenge is
  // a built challenge waiting for generateChallenge to consume it.
  storyFormat: "personal",
  storyDuration: 120,
  storyEdgy: false,
  storyChallenge: null,
  storyRound: null,
  presPath: "slides",
  presFormat: "pitch",
  presTarget: 180,
  presBossLevel: "professor",
  presDeck: null,
  presChallenge: null,
  presRound: null,
  presCharacter: "cap-crusader",
  bossFight: null,
  planChallenge: null
};
// Seed/migrate aggregates from existing history on first load.
state.streakAggregates = loadStreakAggregates(state.history);

// Cloud sync state (see firebase-auth.js). Realtime updates only ever merge
// into local state and re-render; they never write back to Firestore.
let signedInToCloud = false;
let pendingCloudUpdate = null;
let pendingCloudProfile = null;
let lastAppliedCloudFingerprint = "";
let lastCloudDraftSessionId = null;

const el = {
  pages: document.querySelectorAll("[data-page]"),
  pageLinks: document.querySelectorAll("[data-page-link]"),
  mode: document.querySelector("#mode"),
  difficulty: document.querySelector("#difficulty"),
  duration: document.querySelector("#duration"),
  startSession: document.querySelector("#startSession"),
  setupStatus: document.querySelector("#setupStatus"),
  transcriptionKeyNote: document.querySelector("#transcriptionKeyNote"),
  onboardingTour: document.querySelector("#onboardingTour"),
  tourDismiss: document.querySelector("#tourDismiss"),
  showTourAgain: document.querySelector("#showTourAgain"),
  startWithoutMic: document.querySelector("#startWithoutMic"),
  packHint: document.querySelector("#packHint"),
  storySetupStatus: document.querySelector("#storySetupStatus"),
  startStory: document.querySelector("#startStory"),
  storyStartWithoutMic: document.querySelector("#storyStartWithoutMic"),
  storyBeats: document.querySelector("#storyBeats"),
  prepSkip: document.querySelector("#prepSkip"),
  prepCancel: document.querySelector("#prepCancel"),
  tumblerCancel: document.querySelector("#tumblerCancel"),
  startHint: document.querySelector("#startHint"),
  drillsMicFallbackText: document.querySelector("#drillsMicFallbackText"),
  storyPhase: document.querySelector("#storyPhase"),
  storyPhaseFill: document.querySelector("#storyPhaseFill"),
  storyWords: document.querySelector("#storyWords"),
  storyTwistPinned: document.querySelector("#storyTwistPinned"),
  storyTwistCard: document.querySelector("#storyTwistCard"),
  storyTwistTitle: document.querySelector("#storyTwistTitle"),
  storyTwistDismiss: document.querySelector("#storyTwistDismiss"),
  storyTwistPixel: document.querySelector("#storyTwistPixel"),
  storyTwistPixelIcon: document.querySelector("#storyTwistPixelIcon"),
  storyTwistPinnedText: document.querySelector("#storyTwistPinnedText"),
  storyTwistBurst: document.querySelector("#storyTwistBurst"),
  storyEdgyRow: document.querySelector("#storyEdgyRow"),
  storyEdgyToggle: document.querySelector("#storyEdgyToggle"),
  storyEdgyState: document.querySelector("#storyEdgyState"),
  storyResult: document.querySelector("#storyResult"),
  storyResultSource: document.querySelector("#storyResultSource"),
  storyRubricGrid: document.querySelector("#storyRubricGrid"),
  storyMap: document.querySelector("#storyMap"),
  storyMapFix: document.querySelector("#storyMapFix"),
  storyRetell: document.querySelector("#storyRetell"),
  storyNew: document.querySelector("#storyNew"),
  presHero: document.querySelector("#presHero"),
  presUpload: document.querySelector("#presUpload"),
  presTopics: document.querySelector("#presTopics"),
  presFile: document.querySelector("#presFile"),
  presDrop: document.querySelector("#presDrop"),
  presDropTitle: document.querySelector("#presDropTitle"),
  presUploadStatus: document.querySelector("#presUploadStatus"),
  presNotes: document.querySelector("#presNotes"),
  presNotesList: document.querySelector("#presNotesList"),
  presRemoveDeck: document.querySelector("#presRemoveDeck"),
  startPres: document.querySelector("#startPres"),
  presSetupStatus: document.querySelector("#presSetupStatus"),
  presStartWithoutMic: document.querySelector("#presStartWithoutMic"),
  presStage: document.querySelector("#presStage"),
  presPhase: document.querySelector("#presPhase"),
  presSlideImg: document.querySelector("#presSlideImg"),
  presSlideText: document.querySelector("#presSlideText"),
  presSlideCount: document.querySelector("#presSlideCount"),
  presPrev: document.querySelector("#presPrev"),
  presNext: document.querySelector("#presNext"),
  presPace: document.querySelector("#presPace"),
  presSlideTime: document.querySelector("#presSlideTime"),
  presNotesToggle: document.querySelector("#presNotesToggle"),
  presLiveNotes: document.querySelector("#presLiveNotes"),
  presResult: document.querySelector("#presResult"),
  presResultSource: document.querySelector("#presResultSource"),
  presRubricGrid: document.querySelector("#presRubricGrid"),
  presSlideReport: document.querySelector("#presSlideReport"),
  presResultFix: document.querySelector("#presResultFix"),
  presBossStart: document.querySelector("#presBossStart"),
  presAgain: document.querySelector("#presAgain"),
  dailyPlanCard: document.querySelector("#dailyPlanCard"),
  dailyPlanDate: document.querySelector("#dailyPlanDate"),
  dailyPlanList: document.querySelector("#dailyPlanList"),
  dailyPlanProgress: document.querySelector("#dailyPlanProgress"),
  typedAnswer: document.querySelector("#typedAnswer"),
  typedTranscript: document.querySelector("#typedTranscript"),
  typedAnswerError: document.querySelector("#typedAnswerError"),
  evaluateTyped: document.querySelector("#evaluateTyped"),
  cancelTyped: document.querySelector("#cancelTyped"),
  setup: document.querySelector("#setup"),
  interviewRoom: document.querySelector("#interviewRoom"),
  resumeFile: document.querySelector("#resumeFile"),
  resumeFileName: document.querySelector("#resumeFileName"),
  buildResumeBtn: document.querySelector("#buildResumeBtn"),
  resumeBuilderPanel: document.querySelector("#resumeBuilderPanel"),
  builderName: document.querySelector("#builderName"),
  builderEmail: document.querySelector("#builderEmail"),
  builderPhone: document.querySelector("#builderPhone"),
  builderLocation: document.querySelector("#builderLocation"),
  builderLink: document.querySelector("#builderLink"),
  builderTargetRole: document.querySelector("#builderTargetRole"),
  builderExperience: document.querySelector("#builderExperience"),
  builderCurrentRole: document.querySelector("#builderCurrentRole"),
  builderCompany: document.querySelector("#builderCompany"),
  builderSkills: document.querySelector("#builderSkills"),
  builderProjectTitle1: document.querySelector("#builderProjectTitle1"),
  builderProjectDetail1: document.querySelector("#builderProjectDetail1"),
  builderProjectTitle2: document.querySelector("#builderProjectTitle2"),
  builderProjectDetail2: document.querySelector("#builderProjectDetail2"),
  builderProjectTitle3: document.querySelector("#builderProjectTitle3"),
  builderProjectDetail3: document.querySelector("#builderProjectDetail3"),
  builderDegree: document.querySelector("#builderDegree"),
  builderInstitution: document.querySelector("#builderInstitution"),
  builderYear: document.querySelector("#builderYear"),
  builderFormError: document.querySelector("#builderFormError"),
  useBuiltResume: document.querySelector("#useBuiltResume"),
  cancelResumeBuilder: document.querySelector("#cancelResumeBuilder"),
  builtResumeCard: document.querySelector("#builtResumeCard"),
  builtResumeSummaryText: document.querySelector("#builtResumeSummaryText"),
  editBuiltResume: document.querySelector("#editBuiltResume"),
  clearBuiltResume: document.querySelector("#clearBuiltResume"),
  downloadAtsPdf: document.querySelector("#downloadAtsPdf"),
  atsPdfNote: document.querySelector("#atsPdfNote"),
  atsPaywallNote: document.querySelector("#atsPaywallNote"),
  atsPrintSheet: document.querySelector("#atsPrintSheet"),
  interviewPosition: document.querySelector("#interviewPosition"),
  interviewTargetCompany: document.querySelector("#interviewTargetCompany"),
  removeResumeFile: document.querySelector("#removeResumeFile"),
  resumeFileMeta: document.querySelector("#resumeFileMeta"),
  interviewType: document.querySelector("#interviewType"),
  interviewExperience: document.querySelector("#interviewExperience"),
  interviewDifficulty: document.querySelector("#interviewDifficulty"),
  interviewDuration: document.querySelector("#interviewDuration"),
  interviewProbes: document.querySelector("#interviewProbes"),
  startInterview: document.querySelector("#startInterview"),
  resumeInterviewDraft: document.querySelector("#resumeInterviewDraft"),
  interviewFormError: document.querySelector("#interviewFormError"),
  startAnswer: document.querySelector("#startAnswer"),
  endAnswer: document.querySelector("#endAnswer"),
  retryAnswer: document.querySelector("#retryAnswer"),
  submitAnswer: document.querySelector("#submitAnswer"),
  skipQuestion: document.querySelector("#skipQuestion"),
  typeAnswerInstead: document.querySelector("#typeAnswerInstead"),
  retryInterviewRequest: document.querySelector("#retryInterviewRequest"),
  returnToInterviewSetup: document.querySelector("#returnToInterviewSetup"),
  roomQuestion: document.querySelector("#roomQuestion"),
  roomStateLabel: document.querySelector("#roomStateLabel"),
  roomStateDot: document.querySelector("#roomStateDot"),
  roomProgress: document.querySelector("#roomProgress"),
  roomElapsed: document.querySelector("#roomElapsed"),
  roomQuestionNumber: document.querySelector("#roomQuestionNumber"),
  roomProgressSteps: document.querySelector("#roomProgressSteps"),
  roomQuestionCategory: document.querySelector("#roomQuestionCategory"),
  roomQuestionDifficulty: document.querySelector("#roomQuestionDifficulty"),
  roomInstruction: document.querySelector("#roomInstruction"),
  roomRecordingLabel: document.querySelector("#roomRecordingLabel"),
  roomRecordingHint: document.querySelector("#roomRecordingHint"),
  interviewAnswerTimer: document.querySelector("#interviewAnswerTimer"),
  roomWaveform: document.querySelector("#roomWaveform"),
  interviewTranscript: document.querySelector("#interviewTranscript"),
  transcriptState: document.querySelector("#transcriptState"),
  roomError: document.querySelector("#roomError"),
  cancelInterviewAnalyzing: document.querySelector("#cancelInterviewAnalyzing"),
  interviewAnalysisTitle: document.querySelector("#interviewAnalysisTitle"),
  interviewAnalysisCopy: document.querySelector("#interviewAnalysisCopy"),
  roomTurnCount: document.querySelector("#roomTurnCount"),
  roomTurnHistory: document.querySelector("#roomTurnHistory"),
  roomToast: document.querySelector("#roomToast"),
  probeChip: document.querySelector("#probeChip"),
  probeChipText: document.querySelector("#probeChipText"),
  probeChipDismiss: document.querySelector("#probeChipDismiss"),
  tumblerTrack: document.querySelector("#tumblerTrack"),
  tumblerHint: document.querySelector("#tumblerHint"),
  prepTopic: document.querySelector("#prepTopic"),
  prepDrillGoal: document.querySelector("#prepDrillGoal"),
  prepCount: document.querySelector("#prepCount"),
  prepBar: document.querySelector("#prepBar"),
  prepRing: document.querySelector("#prepRing"),
  speakTopic: document.querySelector("#speakTopic"),
  stopRecording: document.querySelector("#stopRecording"),
  drillLive: document.querySelector("#drillLive"),
  drillLiveTitle: document.querySelector("#drillLiveTitle"),
  drillLiveMetric: document.querySelector("#drillLiveMetric"),
  drillLiveDetail: document.querySelector("#drillLiveDetail"),
  drillResult: document.querySelector("#drillResult"),
  drillResultTitle: document.querySelector("#drillResultTitle"),
  drillResultBody: document.querySelector("#drillResultBody"),
  liveCoach: document.querySelector("#liveCoach"),
  liveCoachText: document.querySelector("#liveCoachText"),
  liveCoachMute: document.querySelector("#liveCoachMute"),
  liveCoachToggle: document.querySelector("#liveCoachToggle"),
  liveCoachVoice: document.querySelector("#liveCoachVoice"),
  liveCoachQuiet: document.querySelector("#liveCoachQuiet"),
  liveCoachResult: document.querySelector("#liveCoachResult"),
  liveCoachResultBody: document.querySelector("#liveCoachResultBody"),
  navDrills: document.querySelector("#navDrills"),
  drillsMicFallback: document.querySelector("#drillsMicFallback"),
  drillsTypeInstead: document.querySelector("#drillsTypeInstead"),
  transcript: document.querySelector("#transcript"),
  evaluate: document.querySelector("#evaluate"),
  timer: document.querySelector("#timer"),
  recordingState: document.querySelector("#recordingState"),
  waveform: document.querySelector("#waveform"),
  processingTitle: document.querySelector("#processingTitle"),
  processingHeadline: document.querySelector("#processingHeadline"),
  cancelProcessing: document.querySelector("#cancelProcessing"),
  transcribeProgress: document.querySelector("#transcribeProgress"),
  transcribeProgressLabel: document.querySelector("#transcribeProgressLabel"),
  transcribeMeter: document.querySelector("#transcribeMeter"),
  transcribeMeterFill: document.querySelector("#transcribeMeterFill"),
  overallScore: document.querySelector("#overallScore"),
  scoreSummary: document.querySelector("#scoreSummary"),
  rubricGrid: document.querySelector("#rubricGrid"),
  deepAnalysis: document.querySelector("#deepAnalysis"),
  deepAnalysisBody: document.querySelector("#deepAnalysisBody"),
  strengths: document.querySelector("#strengths"),
  improvements: document.querySelector("#improvements"),
  retryAdvice: document.querySelector("#retryAdvice"),
  nextRep: document.querySelector("#nextRep"),
  nextRepFocus: document.querySelector("#nextRepFocus"),
  resultComparison: document.querySelector("#resultComparison"),
  focusedRepButton: document.querySelector("#focusedRepButton"),
  resultKind: document.querySelector("#resultKind"),
  resultTopic: document.querySelector("#resultTopic"),
  resultDifficulty: document.querySelector("#resultDifficulty"),
  resultSection: document.querySelector("#resultSection"),
  resultDuration: document.querySelector("#resultDuration"),
  resultDate: document.querySelector("#resultDate"),
  resultTranscript: document.querySelector("#resultTranscript"),
  totalSpeeches: document.querySelector("#totalSpeeches"),
  bestScore: document.querySelector("#bestScore"),
  totalTime: document.querySelector("#totalTime"),
  avgPace: document.querySelector("#avgPace"),
  coachHeadline: document.querySelector("#coachHeadline"),
  coachBody: document.querySelector("#coachBody"),
  coachChallenge: document.querySelector("#coachChallenge"),
  clearHistory: document.querySelector("#clearHistory"),
  exportHistoryCsv: document.querySelector("#exportHistoryCsv"),
  exportHistoryJson: document.querySelector("#exportHistoryJson"),
  historyExportStatus: document.querySelector("#historyExportStatus"),
  historyList: document.querySelector("#historyList"),
  compareBar: document.querySelector("#compareBar"),
  compareBarText: document.querySelector("#compareBarText"),
  compareSelected: document.querySelector("#compareSelected"),
  compareClear: document.querySelector("#compareClear"),
  compareGrid: document.querySelector("#compareGrid"),
  compareSummary: document.querySelector("#compareSummary"),
  compareBack: document.querySelector("#compareBack"),
  resultPlayback: document.querySelector("#resultPlayback"),
  trends: document.querySelector("#trendGrid"),
  profileForm: document.querySelector("#profileForm"),
  profileName: document.querySelector("#profileName"),
  profileHandleInput: document.querySelector("#profileHandleInput"),
  profileDisplayName: document.querySelector("#profileDisplayName"),
  profileHandle: document.querySelector("#profileHandle"),
  profileMascot: document.querySelector("#profileMascot"),
  profileSaveStatus: document.querySelector("#profileSaveStatus"),
  weeklyGoal: document.querySelector("#weeklyGoal"),
  mascotCustomizer: document.querySelector("#mascotCustomizer"),
  mascotName: document.querySelector("#mascotName"),
  googleSignIn: document.querySelector("#googleSignIn"),
  googleSignOut: document.querySelector("#googleSignOut"),
  accountStatus: document.querySelector("#accountStatus"),
  accountEntryLink: document.querySelector("#accountEntryLink"),
  authForm: document.querySelector("#authForm"),
  authName: document.querySelector("#authName"),
  authNameLabel: document.querySelector("#authNameLabel"),
  authEmail: document.querySelector("#authEmail"),
  authPassword: document.querySelector("#authPassword"),
  authTitle: document.querySelector("#authTitle"),
  authSubtitle: document.querySelector("#authSubtitle"),
  authSubmit: document.querySelector("#authSubmit"),
  authFeedback: document.querySelector("#authFeedback"),
  authGoogleSignIn: document.querySelector("#authGoogleSignIn"),
  authForgotPassword: document.querySelector("#authForgotPassword"),
  weeklyGoalCount: document.querySelector("#weeklyGoalCount"),
  weeklyGoalTarget: document.querySelector("#weeklyGoalTarget"),
  weeklyGoalProgress: document.querySelector("#weeklyGoalProgress"),
  weeklyGoalFill: document.querySelector("#weeklyGoalFill"),
  goalWeek: document.querySelector("#goalWeek"),
  weeklyGoalMessage: document.querySelector("#weeklyGoalMessage"),
  currentStreak: document.querySelector("#currentStreak"),
  streakMessage: document.querySelector("#streakMessage"),
  bestStreak: document.querySelector("#bestStreak"),
  streakNudge: document.querySelector("#streakNudge"),
  streakNudgeCount: document.querySelector("#streakNudgeCount"),
  streakNudgeMessage: document.querySelector("#streakNudgeMessage"),
  streakNudgeProgress: document.querySelector("#streakNudgeProgress"),
  streakNudgeFill: document.querySelector("#streakNudgeFill"),
  streakNudgeToday: document.querySelector("#streakNudgeToday"),
  streakNudgePractice: document.querySelector("#streakNudgePractice"),
  streakNudgeDismiss: document.querySelector("#streakNudgeDismiss"),
  themeToggle: document.querySelector("#themeToggle"),
  exportPdf: document.querySelector("#exportPdf"),
  exportPng: document.querySelector("#exportPng"),
  printSheet: document.querySelector("#printSheet"),
  practiceAgain: document.querySelector("#practiceAgain"),
  viewHistory: document.querySelector("#viewHistory"),
  copyShareLink: document.querySelector("#copyShareLink"),
  copySummary: document.querySelector("#copySummary"),
  shareStatus: document.querySelector("#shareStatus"),
  shareView: document.querySelector("#shareView"),
  shareReport: document.querySelector("#shareReport"),
  sharePeerReceived: document.querySelector("#sharePeerReceived"),
  shareFeedbackSection: document.querySelector("#shareFeedbackSection"),
  shareReactions: document.querySelector("#shareReactions"),
  shareNote: document.querySelector("#shareNote"),
  copyReplyText: document.querySelector("#copyReplyText"),
  copyReplyLink: document.querySelector("#copyReplyLink"),
  shareReplyStatus: document.querySelector("#shareReplyStatus"),
  shareError: document.querySelector("#shareError"),
  openSpeakUp: document.querySelector("#openSpeakUp")
};

// Audio-focus helpers. UI sounds are ambient: they mix with other apps
// (e.g. Spotify) instead of ducking/interrupting them, where the browser
// supports navigator.audioSession (Safari 17+; ignored elsewhere).
function setAudioSessionType(type) {
  try { if (navigator.audioSession) navigator.audioSession.type = type; } catch { /* Unsupported browser. */ }
}
function clearMediaSession() {
  try {
    const session = navigator.mediaSession;
    if (!session) return;
    session.metadata = null;
    session.playbackState = "none";
    ["play", "pause", "stop", "previoustrack", "nexttrack", "seekbackward", "seekforward", "seekto"]
      .forEach((action) => { try { session.setActionHandler(action, null); } catch { /* Unsupported action. */ } });
  } catch { /* No Media Session support. */ }
}

const MUSIC_ENABLED_KEY = "speakup-background-music-enabled-v1";
const MUSIC_TRACK_KEY = "speakup-background-music-track-v1";
const BACKGROUND_MUSIC_TRACKS = [
  { id: "mahoujin", title: "Mahoujin GuruGuru 2", subtitle: "I Also Don’t Lose!", src: "./assets/audio/mahoujin-guru-guru-2.mp3" },
  { id: "soul-edge", title: "Soul Edge", subtitle: "Yellow Sands · Hwang Sung", src: "./assets/audio/soul-edge-yellow-sands.mp3" },
  { id: "super-mario", title: "Super Mario Bros.", subtitle: "Swimming Around", src: "./assets/audio/super-mario-swimming-around.mp3" },
  { id: "road-rash", title: "Road Rash II", subtitle: "Main Theme", src: "./assets/audio/road-rash-ii-main-theme.mp3" }
];
function createBackgroundMusicController() {
  const trackMenu = document.querySelector("#musicTrackMenu");
  const trackOptions = [...(trackMenu?.querySelectorAll("[data-music-track]") || [])];
  const toggleButton = document.querySelector("#backgroundMusicToggle");
  let selectedTrackId = BACKGROUND_MUSIC_TRACKS[0].id;
  try {
    const savedTrackId = localStorage.getItem(MUSIC_TRACK_KEY);
    if (BACKGROUND_MUSIC_TRACKS.some((track) => track.id === savedTrackId)) selectedTrackId = savedTrackId;
  } catch { /* Use the default soundtrack if storage is unavailable. */ }
  // No src and no preload until the user explicitly turns music on: a
  // preloaded looping media element is what made phones treat SpeakUp as
  // a music app with lock-screen playback.
  const audio = new Audio();
  audio.loop = true;
  audio.preload = "none";
  audio.volume = 0;
  let loadedTrackId = null;
  audio.addEventListener("pause", clearMediaSession);
  let audioContext = null;
  let gainNode = null;
  let currentVolume = 0;
  const buttons = [...document.querySelectorAll("#backgroundMusicToggle")];
  const targetVolume = 0.28;
  const fadeDuration = 650;
  let enabled = false;
  let websiteActive = false;
  let activePage = "auth";
  let primerActive = false;
  let fadeFrame = 0;
  let playPromise = null;
  let pendingTrackSwitch = false;
  const blockers = new Set();
  try { enabled = localStorage.getItem(MUSIC_ENABLED_KEY) === "true"; } catch { /* Music stays off unless explicitly enabled. */ }

  function prepareAudioOutput() {
    if (gainNode) return;
    const AudioContextType = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextType) return;
    try {
      audioContext = new AudioContextType();
      const source = audioContext.createMediaElementSource(audio);
      gainNode = audioContext.createGain();
      gainNode.gain.value = currentVolume;
      source.connect(gainNode);
      gainNode.connect(audioContext.destination);
      audio.volume = 1;
    } catch {
      audioContext = null;
      gainNode = null;
    }
  }

  function setVolume(value) {
    currentVolume = Math.max(0, Math.min(1, value));
    if (gainNode) gainNode.gain.value = currentVolume;
    else audio.volume = currentVolume;
  }

  function startPlayback() {
    setAudioSessionType("ambient");
    clearMediaSession();
    if (loadedTrackId !== selectedTrackId) {
      const track = BACKGROUND_MUSIC_TRACKS.find((item) => item.id === selectedTrackId) || BACKGROUND_MUSIC_TRACKS[0];
      audio.src = track.src;
      loadedTrackId = selectedTrackId;
    }
    prepareAudioOutput();
    if (audioContext?.state === "suspended") audioContext.resume().catch(() => {});
    return audio.play();
  }

  function pauseAudioElement() {
    audio.pause();
    clearMediaSession();
    if (audioContext?.state === "running") audioContext.suspend().catch(() => {});
  }

  function hardPauseForBackground() {
    if (fadeFrame) cancelAnimationFrame(fadeFrame);
    fadeFrame = 0;
    setVolume(0);
    pauseAudioElement();
    closeTrackMenu();
  }

  function syncButton() {
    const settingsMusic = document.querySelector("#settingsMusicToggle");
    if (settingsMusic) {
      settingsMusic.textContent = enabled ? "Music: on — tap to mute" : "Music: off — tap to turn on";
      settingsMusic.setAttribute("aria-pressed", String(enabled));
    }
    buttons.forEach((button) => {
      const label = enabled ? "Mute background music" : "Turn on background music";
      button.setAttribute("aria-pressed", String(enabled));
      button.setAttribute("aria-label", label);
      button.title = `${label} · Right-click or press and hold to choose a track`;
    });
  }

  function syncTrackOptions() {
    trackOptions.forEach((option) => {
      const selected = option.dataset.musicTrack === selectedTrackId;
      option.setAttribute("aria-checked", String(selected));
      option.tabIndex = selected ? 0 : -1;
    });
  }

  // Music control (and playback, when the user turned it on) is available
  // on every browsing page — home, growth, profile, history included —
  // not just practice setup. Flow/speaking/auth pages stay silent.
  const MUSIC_PAGES = new Set(["home", "setup", "drills", "plan", "results", "progress", "history", "compare", "profile", "doodles"]);
  function musicAllowedHere() { return websiteActive && MUSIC_PAGES.has(activePage); }
  function shouldPlay() {
    return musicAllowedHere() && enabled && blockers.size === 0
      && document.visibilityState !== "hidden";
  }

  function loadSelectedTrack() {
    // Unload instead of loading the next track; startPlayback() sets the
    // src only when music is actually allowed to play.
    pauseAudioElement();
    loadedTrackId = null;
    audio.removeAttribute("src");
    audio.load();
    pendingTrackSwitch = false;
    reconcile();
  }

  function fadeTo(target, pauseAtZero = false, onSilent = null) {
    if (fadeFrame) cancelAnimationFrame(fadeFrame);
    fadeFrame = 0;
    const from = currentVolume;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min(1, (now - start) / fadeDuration);
      const eased = progress * progress * (3 - 2 * progress);
      setVolume(from + (target - from) * eased);
      if (progress < 1) {
        fadeFrame = requestAnimationFrame(step);
        return;
      }
      fadeFrame = 0;
      setVolume(target);
      if (pauseAtZero && target === 0 && !shouldPlay()) pauseAudioElement();
      if (target === 0 && currentVolume === 0 && onSilent) onSilent();
    };
    fadeFrame = requestAnimationFrame(step);
  }

  function reconcile() {
    syncButton();
    if (pendingTrackSwitch) {
      fadeTo(0, true, loadSelectedTrack);
      return;
    }
    if (!shouldPlay()) {
      if (!audio.paused) fadeTo(0, true);
      else clearMediaSession();
      return;
    }
    if (!audio.paused) {
      fadeTo(targetVolume);
      return;
    }
    if (playPromise) return;
    setVolume(0);
    playPromise = startPlayback();
    playPromise?.then(() => {
      if (shouldPlay()) fadeTo(targetVolume);
      else fadeTo(0, true);
    }).catch(() => {
      // Browsers can still block playback; the visible toggle provides another user gesture.
    }).finally(() => { playPromise = null; });
  }

  function selectTrack(trackId) {
    if (!BACKGROUND_MUSIC_TRACKS.some((track) => track.id === trackId) || trackId === selectedTrackId) return;
    selectedTrackId = trackId;
    try { localStorage.setItem(MUSIC_TRACK_KEY, selectedTrackId); } catch { /* Keep the choice for this session. */ }
    syncTrackOptions();
    if (audio.paused || currentVolume <= 0.001) {
      loadSelectedTrack();
      return;
    }
    pendingTrackSwitch = true;
    fadeTo(0, true, loadSelectedTrack);
  }

  function closeTrackMenu(restoreFocus = false) {
    if (!trackMenu || trackMenu.hidden) return;
    trackMenu.hidden = true;
    toggleButton?.setAttribute("aria-expanded", "false");
    if (restoreFocus) toggleButton?.focus();
  }

  function openTrackMenu() {
    if (!trackMenu || !musicAllowedHere()) return;
    trackMenu.hidden = false;
    toggleButton?.setAttribute("aria-expanded", "true");
    syncTrackOptions();
    trackOptions.find((option) => option.dataset.musicTrack === selectedTrackId)?.focus();
  }

  trackOptions.forEach((option) => option.addEventListener("click", () => {
    selectTrack(option.dataset.musicTrack);
    closeTrackMenu(true);
  }));
  trackMenu?.addEventListener("keydown", (event) => {
    const currentIndex = trackOptions.indexOf(document.activeElement);
    if (event.key === "Escape") {
      event.preventDefault();
      closeTrackMenu(true);
      return;
    }
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const nextIndex = event.key === "Home" ? 0
      : event.key === "End" ? trackOptions.length - 1
        : (currentIndex + (event.key === "ArrowDown" ? 1 : -1) + trackOptions.length) % trackOptions.length;
    trackOptions[nextIndex]?.focus();
  });
  document.querySelector("#musicTracksButton")?.addEventListener("click", () => {
    if (trackMenu && !trackMenu.hidden) closeTrackMenu(true);
    else openTrackMenu();
  });
  toggleButton?.addEventListener("contextmenu", (event) => {
    event.preventDefault();
    openTrackMenu();
  });
  toggleButton?.addEventListener("keydown", (event) => {
    if ((event.key === "F10" && event.shiftKey) || event.key === "ContextMenu") {
      event.preventDefault();
      openTrackMenu();
    }
  });
  let longPressTimer = 0;
  let openedByLongPress = false;
  toggleButton?.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "touch") return;
    longPressTimer = window.setTimeout(() => {
      openedByLongPress = true;
      openTrackMenu();
    }, 520);
  });
  ["pointerup", "pointercancel", "pointerleave"].forEach((type) => toggleButton?.addEventListener(type, () => window.clearTimeout(longPressTimer)));
  toggleButton?.addEventListener("click", (event) => {
    if (!openedByLongPress) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    openedByLongPress = false;
  }, true);
  document.addEventListener("pointerdown", (event) => {
    if (!trackMenu?.hidden && !trackMenu.contains(event.target) && !toggleButton?.contains(event.target)) closeTrackMenu();
  });
  syncTrackOptions();

  buttons.forEach((button) => button.addEventListener("click", () => {
    // If autoplay was denied during login, use this explicit gesture to retry it.
    const retryBlockedPlayback = enabled && musicAllowedHere() && blockers.size === 0 && audio.paused;
    if (!retryBlockedPlayback) enabled = !enabled;
    try { localStorage.setItem(MUSIC_ENABLED_KEY, String(enabled)); } catch { /* Keep the preference for this page session. */ }
    reconcile();
  }));
  syncButton();

  // Music must never keep playing in the background or on the lock screen.
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") hardPauseForBackground();
    else reconcile();
  });
  window.addEventListener("pagehide", hardPauseForBackground);
  window.addEventListener("pageshow", () => { if (document.visibilityState !== "hidden") reconcile(); });

  return {
    enter() {
      websiteActive = true;
      reconcile();
    },
    leave() {
      websiteActive = false;
      primerActive = false;
      buttons.forEach((button) => { button.hidden = true; });
      const tracksButton = document.querySelector("#musicTracksButton");
      if (tracksButton) tracksButton.hidden = true;
      closeTrackMenu();
      reconcile();
    },
    setPage(page) {
      activePage = page;
      const show = musicAllowedHere();
      buttons.forEach((button) => { button.hidden = !show; });
      const tracksButton = document.querySelector("#musicTracksButton");
      if (tracksButton) tracksButton.hidden = !show;
      if (!show) closeTrackMenu();
      reconcile();
    },
    toggle() { toggleButton?.click(); },
    openMenu() { openTrackMenu(); },
    isEnabled() { return enabled; },
    primeFromGesture() {
      // Never run the track silently to bank autoplay permission: a running
      // media element claims audio focus and shows lock-screen controls.
      // If autoplay is blocked after login, the music toggle retries it.
      if (!enabled || websiteActive || primerActive) return;
      primerActive = true;
      setAudioSessionType("ambient");
      clearMediaSession();
    },
    cancelPrimer() {
      primerActive = false;
    },
    pauseFor(reason) {
      blockers.add(reason);
      reconcile();
    },
    resumeFrom(reason) {
      blockers.delete(reason);
      reconcile();
    }
  };
}
const backgroundMusic = createBackgroundMusicController();

function pick(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function effectiveDifficulty() {
  return el.difficulty.value;
}

function effectiveDuration() {
  return Number(el.duration.value);
}

// ==========================================
// Focused drills: one skill per 60-second round.
// Drills reuse the practice flow (tumbler -> prepare -> speaking -> evaluate)
// and the standard rubric; only the prompt, live feedback and the
// drill-specific feedback block are drill-specific.
// ==========================================
const DRILL_DURATION = 60;
const DRILL_PACE_MIN = 120;
const DRILL_PACE_MAX = 160;

// Live coach: nudges while speaking, reusing the drills' live filler/WPM
// math and the waveform analyser's silence detection. All client-side;
// no new network calls. Thresholds are reasoned heuristics, not calibrated
// against a real mic yet.
const LIVE_COACH_SETTINGS_KEY = "speakup-live-coach-v1";
const LIVE_COACH_PACE_MIN = 120;
const LIVE_COACH_PACE_MAX = 160;
const LIVE_COACH_WPM_WINDOW_MS = 15000;
const LIVE_COACH_MAX_LOGGED = 12;

const DRILL_STRUCTURE_STEPS = [
  { id: "point", label: "Point", hint: "State your main point up front", pattern: /(my point is|i think|i believe|in my opinion|in my view|the way i see it)/i },
  { id: "reason", label: "Reason", hint: "Give a reason — “because…”", pattern: /(because|since|the reason is|that is why|so that)/i },
  { id: "example", label: "Example", hint: "Back it up with an example", pattern: exampleRegex },
  { id: "wrap-up", label: "Wrap-up", hint: "Close with a clear wrap-up", pattern: conclusionRegex }
];

const DRILLS = {
  filler: {
    id: "filler",
    name: "Filler Buster",
    goal: "Speak for 60 seconds and keep filler words (um, uh, er…) to a minimum. Pause instead of filling the gap.",
    duration: DRILL_DURATION,
    prompts: [
      "Describe your perfect weekend.",
      "What is one skill you would love to learn, and why?",
      "Tell us about a meal you will never forget.",
      "What makes a good friend?",
      "Describe your favourite place in your city.",
      "If you could travel anywhere tomorrow, where would you go?"
    ]
  },
  pace: {
    id: "pace",
    name: "Pace Setter",
    goal: `Stay inside ${DRILL_PACE_MIN}–${DRILL_PACE_MAX} words per minute — not too slow, not too fast. Watch the live pace meter while you speak.`,
    duration: DRILL_DURATION,
    prompts: [
      "Explain why mornings are the best time to work.",
      "Should phones be banned at the dinner table?",
      "Describe a hobby you would recommend to everyone.",
      "What is the best advice you have ever received?",
      "Is it better to read books or watch films?",
      "Tell us about a small habit that changed your life."
    ]
  },
  structure: {
    id: "structure",
    name: "Structure Builder",
    goal: "Follow point → reason → example → wrap-up in a single 60-second answer. Hit all four steps before the timer ends.",
    duration: DRILL_DURATION,
    steps: DRILL_STRUCTURE_STEPS,
    prompts: [
      "Should schools teach public speaking?",
      "Is working from home better than working in an office?",
      "Should everyone learn a second language?",
      "Is social media good for friendships?",
      "Should cities ban cars in the centre?",
      "Is failure necessary for success?"
    ]
  }
};

function countFillerBreakdown(transcript) {
  const lower = String(transcript || "").toLowerCase();
  const hard = hardFillerPatterns.map((filler, index) => {
    const regexp = hardFillerRegExps[index];
    regexp.lastIndex = 0;
    return { filler, kind: "filler", count: lower.match(regexp)?.length || 0 };
  });
  const crutch = crutchPatterns.map((filler, index) => {
    const regexp = crutchRegExps[index];
    regexp.lastIndex = 0;
    return { filler, kind: "crutch", count: lower.match(regexp)?.length || 0 };
  });
  return [...hard, ...crutch].filter((item) => item.count > 0);
}

function countCrutchWords(transcript) {
  const lower = String(transcript || "").toLowerCase();
  return crutchRegExps.reduce((count, regexp) => {
    regexp.lastIndex = 0;
    return count + (lower.match(regexp)?.length || 0);
  }, 0);
}

// Filler metrics computed locally from the transcript on every scoring
// path (AI and local alike), so no provider can omit them.
function fillerMetricsFor(transcript, wordCount) {
  const words = Number.isFinite(wordCount) ? wordCount : (String(transcript || "").match(wordRegex) || []).length;
  const fillerCount = countFillerWords(transcript);
  return {
    fillerCount,
    fillerRate: words ? round1((fillerCount / words) * 100) : 0,
    crutchCount: countCrutchWords(transcript)
  };
}

function checkStructureSteps(text) {
  const value = String(text || "");
  return DRILL_STRUCTURE_STEPS.map((step) => ({ ...step, found: step.pattern.test(value) }));
}

function liveWpm(text) {
  const words = (String(text || "").match(wordRegex) || []).length;
  const elapsed = state.startedAt ? Math.max(1, (Date.now() - state.startedAt) / 1000) : 1;
  return { words, elapsed, wpm: Math.round((words / elapsed) * 60) };
}

function clearDrill() {
  state.drill = null;
  if (el.drillLive) el.drillLive.hidden = true;
  if (el.prepDrillGoal) el.prepDrillGoal.hidden = true;
}

// Story live aids on the speaking screen: phase bar, pinned 3-words
// chips, and the halfway twist card. All driven from state.storyRound
// plus the existing speaking timer.
function hideStoryLive() {
  stopStoryTwistPixel();
  if (el.storyPhase) el.storyPhase.hidden = true;
  if (el.storyWords) el.storyWords.hidden = true;
  if (el.storyTwistPinned) el.storyTwistPinned.hidden = true;
  if (el.storyTwistCard) el.storyTwistCard.hidden = true;
}


function presSlides() {
  return state.challenge?.presentation?.slides || [];
}
function hidePresLive() { if (el.presStage) el.presStage.hidden = true; }
function showPresLive() {
  const round = state.presRound;
  if (!round || state.challenge?.mode !== "presentation") { hidePresLive(); return; }
  if (el.presStage) el.presStage.hidden = false;
  round.roundStartedAt = Date.now();
  round.slideStartedAt = Date.now();
  renderPresSlide();
  updatePresLive();
}
function renderPresSlide() {
  const round = state.presRound;
  if (!round) return;
  const slides = presSlides();
  const isSlides = round.path === "slides" && slides.length;
  if (el.presPhase) el.presPhase.hidden = Boolean(isSlides);
  const deckSlide = state.presDeck?.slides?.[round.slideIndex];
  const slide = slides[round.slideIndex];
  if (el.presSlideImg) {
    const img = deckSlide?.image || null;
    el.presSlideImg.hidden = !img;
    if (img) el.presSlideImg.src = img;
  }
  if (el.presSlideText) {
    el.presSlideText.hidden = Boolean(deckSlide?.image);
    el.presSlideText.textContent = isSlides
      ? (slide?.text || `Slide ${round.slideIndex + 1}`)
      : state.challenge.text;
  }
  if (el.presSlideCount) el.presSlideCount.textContent = isSlides
    ? `${round.slideIndex + 1} / ${slides.length}` : window.SpeakUpPresentation.getFormat(state.challenge.presentation.format).name;
  if (el.presLiveNotes) {
    const notes = slide?.notes || "";
    el.presLiveNotes.hidden = !round.notesVisible || !notes;
    el.presLiveNotes.textContent = notes ? `Notes: ${notes}` : "";
  }
  if (el.presPace) el.presPace.hidden = state.typedOnly || round.path !== "slides" || slides.length <= 1;
  if (el.presPrev) el.presPrev.disabled = round.slideIndex <= 0;
  if (el.presNext) el.presNext.disabled = !isSlides || round.slideIndex >= slides.length - 1;
}
function presGoSlide(delta) {
  const round = state.presRound;
  const slides = presSlides();
  if (!round || !slides.length) return;
  const now = Date.now();
  round.slideSeconds[round.slideIndex] = (round.slideSeconds[round.slideIndex] || 0)
    + Math.round((now - round.slideStartedAt) / 1000);
  round.slideTranscriptAt[round.slideIndex] = String(transcriptTarget().value || "").length;
  round.slideIndex = Math.max(0, Math.min(slides.length - 1, round.slideIndex + delta));
  round.slideStartedAt = now;
  renderPresSlide();
  updatePresLive();
}
function updatePresLive() {
  const round = state.presRound;
  if (!round || state.challenge?.mode !== "presentation") return;
  const pres = window.SpeakUpPresentation;
  const elapsed = Math.round((Date.now() - round.roundStartedAt) / 1000);
  const slideElapsed = Math.round((Date.now() - round.slideStartedAt) / 1000);
  if (el.presSlideTime) el.presSlideTime.textContent = `Slide ${formatTime(slideElapsed)}`;
  const slides = presSlides();
  if (el.presPace && pres) {
    // Pace is a speaking signal: typed rounds have no speaking pace
    // and practice topics have no slides to budget against (the phase
    // bar shows progress there), so the chip would be fake in both.
    const showPace = !state.typedOnly && round.path === "slides" && slides.length > 1;
    el.presPace.hidden = !showPace;
    if (showPace) {
      const pace = pres.paceState(elapsed, state.challenge.duration, round.slideIndex, slides.length);
      el.presPace.textContent = pace.label;
      el.presPace.className = `pres-pace ${pace.state === "on" ? "" : pace.state}`;
    }
  }
  if (round.path === "topics") {
    const fraction = Math.min(1, elapsed / Math.max(state.challenge.duration, 1));
    const phase = Math.min(3, Math.floor(fraction * 4));
    document.querySelectorAll("[data-pres-phase]").forEach((label) => {
      label.classList.toggle("is-active", Number(label.dataset.presPhase) === phase);
    });
  }
  // Voice "next slide" from live transcript, debounced.
  if (round.path === "slides" && !state.typedOnly) {
    const heard = String(transcriptTarget().value || "").toLowerCase();
    const tail = heard.slice(-40);
    if (/\bnext slide\b/.test(tail) && Date.now() - round.lastNextAt > 4000) {
      round.lastNextAt = Date.now();
      presGoSlide(1);
    }
  }
}
function presSlideSegments(transcript) {
  const round = state.presRound;
  const slides = presSlides();
  if (!slides.length) return [];
  const marks = round?.slideTranscriptAt || [];
  return slides.map((slide, i) => {
    const start = i === 0 ? 0 : (marks[i - 1] || 0);
    const end = marks[i] ?? transcript.length;
    const seconds = (round?.slideSeconds?.[i] || 0)
      + (round && i === round.slideIndex ? Math.round((Date.now() - round.slideStartedAt) / 1000) : 0);
    return { ...slide, seconds, spoken: transcript.slice(start, Math.max(start, end)) };
  });
}

function storyWordUsed(word, text) {
  const escaped = String(word).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`\\b${escaped}\\b`, "i").test(String(text || ""));
}
function paintStoryChip(chip, word, used) {
  if (!chip) return;
  chip.classList.toggle("is-used", used);
  chip.setAttribute("aria-pressed", String(used));
  chip.textContent = used ? `✓ ${word}` : word;
}
function showStoryLive() {
  const round = state.storyRound;
  if (!round || state.challenge?.mode !== "story") {
    hideStoryLive();
    return;
  }
  stopStoryTwistPixel();
  if (el.storyPhase) el.storyPhase.hidden = false;
  if (el.storyTwistPinned) el.storyTwistPinned.hidden = true;
  if (el.storyTwistCard) el.storyTwistCard.hidden = true;
  if (el.storyWords) {
    el.storyWords.hidden = !round.words.length;
    el.storyWords.innerHTML = round.words
      .map((word) => `<button type="button" class="story-word-chip${round.usedWords.has(word) ? " is-used" : ""}" data-story-word="${escapeHtml(word)}" aria-pressed="${round.usedWords.has(word)}">${round.usedWords.has(word) ? "✓ " : ""}${escapeHtml(word)}</button>`)
      .join("");
    el.storyWords.querySelectorAll("[data-story-word]").forEach((chip) => {
      chip.addEventListener("click", () => {
        const word = chip.dataset.storyWord;
        if (round.usedWords.has(word)) round.usedWords.delete(word);
        else round.usedWords.add(word);
        paintStoryChip(chip, word, round.usedWords.has(word));
      });
    });
  }
  updateStoryLive();
  // Typed stories have no halfway moment, so the twist is dealt face-up.
  if (state.typedOnly && round.twist && !round.twistShown) revealStoryTwist();
}

function updateStoryLive() {
  const round = state.storyRound;
  if (!round || state.challenge?.mode !== "story") return;
  const duration = Math.max(state.challenge.duration || 1, 1);
  const elapsed = Math.max(0, Math.min(duration, duration - state.remaining));
  const fraction = elapsed / duration;
  if (el.storyPhaseFill) el.storyPhaseFill.style.width = `${Math.round(fraction * 100)}%`;
  const phase = fraction < 1 / 3 ? "beginning" : fraction < 2 / 3 ? "turn" : "ending";
  document.querySelectorAll("[data-story-phase]").forEach((label) => {
    const order = ["beginning", "turn", "ending"];
    label.classList.toggle("is-active", label.dataset.storyPhase === phase);
    label.classList.toggle("is-done", order.indexOf(label.dataset.storyPhase) < order.indexOf(phase));
  });
  // Auto-check 3-words as they appear in the live transcript.
  if (round.words.length) {
    const heard = String(transcriptTarget().value || "");
    round.words.forEach((word) => {
      const used = storyWordUsed(word, heard);
      // Auto-check is two-way for typed edits: deleting the word
      // un-checks the chip instead of leaving a stale tick.
      if (used && !round.usedWords.has(word)) round.usedWords.add(word);
      if (!used && state.typedOnly && round.usedWords.has(word)) round.usedWords.delete(word);
      paintStoryChip(el.storyWords?.querySelector(`[data-story-word="${word}"]`), word, round.usedWords.has(word));
    });
  }
  if (round.twist && !round.twistShown && !state.typedOnly && fraction >= 0.5) {
    revealStoryTwist();
  }
}

// Pixel twist scenes: code-drawn 16x16 sprites from story.js, drawn
// on a tiny canvas scaled up with image-rendering: pixelated. Frame
// swaps on a slow interval (not rAF) so recording never janks, and
// everything stops when the card is dismissed or the round ends.
let storyTwistPixelTimer = null;

function drawStoryPixelFrame(canvas, scene, frameIndex) {
  const story = window.SpeakUpStory;
  const frames = story?.TWIST_SCENES?.[scene] || story?.TWIST_SCENES?.burst;
  if (!canvas || !frames?.length) return;
  const frame = frames[frameIndex % frames.length];
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.clearRect(0, 0, 16, 16);
  frame.forEach((row, y) => {
    [...row].forEach((ch, x) => {
      const color = story.TWIST_PALETTE[ch];
      if (!color) return;
      ctx.fillStyle = color;
      ctx.fillRect(x, y, 1, 1);
    });
  });
}

function stopStoryTwistPixel() {
  if (storyTwistPixelTimer) clearInterval(storyTwistPixelTimer);
  storyTwistPixelTimer = null;
  if (el.storyTwistBurst) el.storyTwistBurst.innerHTML = "";
}

function spawnStoryTwistBurst() {
  if (!el.storyTwistBurst) return;
  el.storyTwistBurst.innerHTML = "";
  const colors = ["#ffd166", "#ed3447", "#465cf4", "#111111"];
  for (let i = 0; i < 22; i += 1) {
    const bit = document.createElement("i");
    const angle = (i / 22) * Math.PI * 2;
    const dist = 90 + (i % 5) * 28;
    bit.style.background = colors[i % colors.length];
    bit.style.setProperty("--burst-x", `${Math.round(Math.cos(angle) * dist)}px`);
    bit.style.setProperty("--burst-y", `${Math.round(Math.sin(angle) * dist)}px`);
    bit.style.animationDelay = `${(i % 4) * 30}ms`;
    el.storyTwistBurst.appendChild(bit);
  }
}

function startStoryTwistPixel(scene, edgy) {
  stopStoryTwistPixel();
  drawStoryPixelFrame(el.storyTwistPixel, scene, 0);
  drawStoryPixelFrame(el.storyTwistPixelIcon, scene, 0);
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return; // Static sprite, no shake/particles (CSS too).
  spawnStoryTwistBurst();
  let frame = 0;
  storyTwistPixelTimer = setInterval(() => {
    frame += 1;
    drawStoryPixelFrame(el.storyTwistPixel, scene, frame);
    // Edgy cards glitch: occasional 1px canvas offset via class.
    el.storyTwistPixel?.classList.toggle("is-glitching", Boolean(edgy) && frame % 4 === 3);
  }, 190);
}


function revealStoryTwist() {
  const round = state.storyRound;
  if (!round?.twist || round.twistShown) return;
  round.twistShown = true;
  if (el.storyTwistTitle) el.storyTwistTitle.textContent = round.twist;
  if (el.storyTwistCard) {
    el.storyTwistCard.classList.toggle("is-edgy", Boolean(round.edgy));
    el.storyTwistCard.hidden = false;
  }
  if (el.storyTwistPinned) {
    el.storyTwistPinned.classList.toggle("is-edgy", Boolean(round.edgy));
    if (el.storyTwistPinnedText) el.storyTwistPinnedText.textContent = `Twist: ${round.twist}`;
    el.storyTwistPinned.hidden = false;
  }
  startStoryTwistPixel(round.twistScene || window.SpeakUpStory?.twistSceneFor(round.twist) || "burst", round.edgy);
  try { navigator.vibrate?.(200); } catch { /* Vibration is a bonus. */ }
  playModeShiftPop(true);
}

function showDrillLive() {
  const drill = state.drill;
  if (!drill || !el.drillLive) return;
  if (el.drillLiveTitle) el.drillLiveTitle.textContent = `${drill.name} · live`;
  el.drillLive.hidden = false;
  updateDrillLive("");
}

function setDrillLiveStatus(status) {
  if (!el.drillLive) return;
  el.drillLive.classList.remove("is-good", "is-warn", "is-bad");
  if (status) el.drillLive.classList.add(status);
}

function updateDrillLive(text) {
  const drill = state.drill;
  if (!drill || !el.drillLive || el.drillLive.hidden) return;
  const liveText = text ?? transcriptTarget().value ?? "";

  if (drill.id === "filler") {
    const breakdown = countFillerBreakdown(liveText);
    const total = breakdown.reduce((sum, item) => sum + item.count, 0);
    const words = (liveText.match(wordRegex) || []).length;
    const rate = words ? round1((total / words) * 100) : 0;
    if (el.drillLiveMetric) el.drillLiveMetric.textContent = `~${total} filler${total === 1 ? "" : "s"} (estimate)`;
    if (el.drillLiveDetail) {
      el.drillLiveDetail.textContent = breakdown.length
        ? `${breakdown.map((item) => `${item.filler} × ${item.count}`).join(" · ")} — ${rate} per 100 words. Live estimate: transcription can miss fillers.`
        : "None detected yet — live estimate; transcription can miss fillers.";
    }
    setDrillLiveStatus(total === 0 ? "is-good" : rate <= 3 ? "is-good" : rate <= 6 ? "is-warn" : "is-bad");
    return;
  }

  if (drill.id === "pace") {
    // Typed answers have no speaking pace: typing speed is not talking
    // speed, so the live meter shows a dash instead of a nonsense WPM.
    if (state.typedOnly) {
      if (el.drillLiveMetric) el.drillLiveMetric.textContent = "—";
      if (el.drillLiveDetail) el.drillLiveDetail.textContent = "Pace isn't measured for typed answers — typing speed isn't speaking pace.";
      setDrillLiveStatus("");
      return;
    }
    const { words, wpm } = liveWpm(liveText);
    if (el.drillLiveMetric) el.drillLiveMetric.textContent = `${wpm} WPM`;
    if (el.drillLiveDetail) {
      el.drillLiveDetail.textContent = words < 5
        ? "Start speaking to measure your pace."
        : wpm < DRILL_PACE_MIN
          ? `Too slow — target ${DRILL_PACE_MIN}–${DRILL_PACE_MAX} WPM. Pick up the pace a little.`
          : wpm > DRILL_PACE_MAX
            ? `Too fast — target ${DRILL_PACE_MIN}–${DRILL_PACE_MAX} WPM. Slow down and breathe.`
            : `On pace — inside the ${DRILL_PACE_MIN}–${DRILL_PACE_MAX} WPM target band.`;
    }
    setDrillLiveStatus(words < 5 ? "" : wpm < DRILL_PACE_MIN || wpm > DRILL_PACE_MAX ? "is-warn" : "is-good");
    return;
  }

  if (drill.id === "structure") {
    const steps = checkStructureSteps(liveText);
    const found = steps.filter((step) => step.found).length;
    if (el.drillLiveMetric) el.drillLiveMetric.textContent = `${found} of 4 steps`;
    if (el.drillLiveDetail) {
      el.drillLiveDetail.textContent = steps.map((step) => `${step.found ? "✓" : "○"} ${step.label}`).join(" · ");
    }
    setDrillLiveStatus(found === 4 ? "is-good" : found >= 2 ? "is-warn" : "");
  }
}

// Drill-specific feedback attached to the saved result. The result keeps the
// standard rubric and metrics, so history, progress and the 25-session cap
// treat a drill exactly like a practice session; result.drill only adds the
// drill block shown on the results page.
function attachDrillFeedback(result, transcript, duration, isTyped) {
  const drill = state.drill;
  if (!drill) return;
  const words = (String(transcript || "").match(wordRegex) || []).length;

  if (drill.id === "filler") {
    const breakdown = countFillerBreakdown(transcript);
    const total = breakdown.reduce((sum, item) => sum + item.count, 0);
    const rate = words ? round1((total / words) * 100) : 0;
    result.drill = {
      id: "filler",
      title: "Filler Buster",
      headline: total === 0
        ? "No fillers detected — live transcription can miss some."
        : total <= 3
          ? `Only ${total} filler${total === 1 ? "" : "s"} detected — nearly clean.`
          : `${total} fillers detected in ${words} words. Swap them for silent pauses.`,
      lines: breakdown.length ? breakdown.map((item) => `${item.filler} × ${item.count}`) : ["No filler words detected in the transcript."],
      footer: `${rate} fillers per 100 words (estimate — transcription can miss fillers).`
    };
    return;
  }

  if (drill.id === "pace") {
    // A typed answer has no speaking pace to judge — typing speed is not
    // talking speed, so Pace Setter never condemns a typed round for it.
    if (isTyped) {
      result.drill = {
        id: "pace",
        title: "Pace Setter",
        headline: "Pace isn't scored for typed answers.",
        lines: ["Typing speed isn't speaking pace, so this round has no pace verdict — use the microphone to practise your pace."],
        footer: `${words} words typed.`
      };
      return;
    }
    const wpm = Number.isFinite(result.metrics?.wpm)
      ? result.metrics.wpm
      : Math.round((words / Math.max(duration, 1)) * 60);
    const verdict = wpm < DRILL_PACE_MIN ? "Too slow" : wpm > DRILL_PACE_MAX ? "Too fast" : "On pace";
    result.drill = {
      id: "pace",
      title: "Pace Setter",
      headline: `${verdict} — ${wpm} WPM against a ${DRILL_PACE_MIN}–${DRILL_PACE_MAX} WPM target.`,
      lines: [
        wpm < DRILL_PACE_MIN
          ? "Speed up a little and keep your energy up."
          : wpm > DRILL_PACE_MAX
            ? "Slow down, breathe between ideas, and let each point land."
            : "Your pace sat in the target band — hold it there."
      ],
      footer: `${words} words in ${duration} seconds.`
    };
    return;
  }

  if (drill.id === "structure") {
    const steps = checkStructureSteps(transcript);
    const found = steps.filter((step) => step.found).length;
    result.drill = {
      id: "structure",
      title: "Structure Builder",
      headline: found === 4
        ? "All 4 structure steps found — a clean arc."
        : `${found} of 4 structure steps found.`,
      lines: steps.map((step) => `${step.found ? "✓" : "○"} ${step.label} — ${step.hint}`),
      footer: "Structure: point → reason → example → wrap-up."
    };
  }
}

// ==========================================
// Live coach: nudges while speaking.
// Runs only in normal practice rounds (not drills — they already have
// their own live panel — and not interview answers). Detectors feed
// candidates into a queue; flushLiveCoachNudges shows at most one per
// flush, highest priority first (pace, then fillers, then pauses), and
// every candidate is logged to the timeline whether it was shown or not
// (muted, quiet mode, or past the per-round shown cap).
// ==========================================
const LIVE_COACH_DEFAULTS = { enabled: true, intensity: "gentle", voice: false, quiet: false };

function loadLiveCoachSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(LIVE_COACH_SETTINGS_KEY) || "null");
    if (!saved || typeof saved !== "object") return { ...LIVE_COACH_DEFAULTS };
    return {
      enabled: saved.enabled !== false,
      intensity: saved.intensity === "standard" ? "standard" : "gentle",
      voice: saved.voice === true,
      quiet: saved.quiet === true
    };
  } catch {
    return { ...LIVE_COACH_DEFAULTS };
  }
}

function saveLiveCoachSettings(settings) {
  try { localStorage.setItem(LIVE_COACH_SETTINGS_KEY, JSON.stringify(settings)); } catch { /* Keep for this session only. */ }
}

function syncLiveCoachSettingsUI() {
  const settings = loadLiveCoachSettings();
  if (el.liveCoachToggle) {
    el.liveCoachToggle.setAttribute("aria-pressed", String(settings.enabled));
    el.liveCoachToggle.textContent = settings.enabled ? "Live coach on" : "Live coach off";
  }
  document.querySelectorAll("[data-live-coach-intensity]").forEach((button) => {
    button.setAttribute("aria-checked", String(button.dataset.liveCoachIntensity === settings.intensity));
  });
  if (el.liveCoachVoice) el.liveCoachVoice.checked = settings.voice;
  if (el.liveCoachQuiet) el.liveCoachQuiet.checked = settings.quiet;
}

function setLiveCoachEnabled(enabled) {
  const settings = loadLiveCoachSettings();
  settings.enabled = enabled;
  saveLiveCoachSettings(settings);
  syncLiveCoachSettingsUI();
}

function setLiveCoachIntensity(intensity) {
  const settings = loadLiveCoachSettings();
  settings.intensity = intensity === "standard" ? "standard" : "gentle";
  saveLiveCoachSettings(settings);
  syncLiveCoachSettingsUI();
}

// Fresh live-coach run for this round. Called from beginSpeaking, after
// the drill panel is shown; drills and interviews never start it.
function showLiveCoach() {
  state.liveCoach = null;
  hideLiveCoachChip();
  const settings = loadLiveCoachSettings();
  if (state.interview || state.drill || !settings.enabled) return;
  state.liveCoach = {
    active: true,
    intensity: settings.intensity,
    voice: settings.voice,
    quiet: settings.quiet,
    transcriptSupported: Boolean(window.SpeechRecognition || window.webkitSpeechRecognition),
    startedAt: Date.now(),
    nudges: [],
    pending: { pace: null, filler: null, pause: null },
    lastShownAt: 0,
    lastFillerTotal: 0,
    pauseNotified: false,
    wordSamples: [],
    muted: false,
    chipResetId: null
  };
  if (el.liveCoachMute) el.liveCoachMute.textContent = "Mute";
  showLiveCoachStatus();
}

function stopLiveCoach() {
  if (state.liveCoach) {
    state.liveCoach.active = false;
    clearTimeout(state.liveCoach.chipResetId);
  }
  hideLiveCoachChip();
  if (el.liveCoachMute) el.liveCoachMute.textContent = "Mute";
  try { window.speechSynthesis?.cancel(); } catch { /* Spoken nudges are optional. */ }
}

function showLiveCoachChip(text, isNudge = true) {
  if (!el.liveCoach || !el.liveCoachText) return;
  el.liveCoachText.textContent = text;
  el.liveCoach.dataset.state = isNudge ? "nudge" : "listening";
  el.liveCoach.hidden = false;
}

function showLiveCoachStatus() {
  const coach = state.liveCoach;
  if (!coach?.active) return;
  const message = coach.muted
    ? "Live coach muted — nudges will appear in your report"
    : coach.quiet
      ? "Listening quietly — nudges will appear in your report"
    : coach.transcriptSupported
      ? "Listening for pace, fillers, and pauses"
      : "Listening for pauses — live words unavailable in this browser";
  showLiveCoachChip(message, false);
}

function toggleLiveCoachMute() {
  const coach = state.liveCoach;
  if (!coach?.active) return;
  coach.muted = !coach.muted;
  if (el.liveCoachMute) el.liveCoachMute.textContent = coach.muted ? "Unmute" : "Mute";
  showLiveCoachStatus();
}

function hideLiveCoachChip() {
  if (el.liveCoach) el.liveCoach.hidden = true;
}

function noteLiveCoachCandidate(type, text, detail, voiceText) {
  const coach = state.liveCoach;
  if (!coach || !coach.active) return;
  coach.pending[type] = { at: Date.now(), text, detail, voiceText: voiceText || text };
}

function speakLiveCoachNudge(text) {
  try {
    const synth = window.speechSynthesis;
    if (!synth) return;
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.1;
    synth.speak(utterance);
  } catch { /* Spoken nudges are optional. */ }
}

function flushLiveCoachNudges() {
  const coach = state.liveCoach;
  if (!coach || !coach.active) return;
  const now = Date.now();
  for (const type of ["pace", "filler", "pause"]) {
    const candidate = coach.pending[type];
    if (!candidate) continue;
    coach.pending[type] = null;
    // A candidate that waited too long is stale — drop it; the next
    // detector pass raises a fresh one if the problem persists.
    if (now - candidate.at > 10000) continue;
    const shownCount = coach.nudges.filter((nudge) => nudge.shown).length;
    const cooldownMs = coach.intensity === "standard" ? 8000 : 12000;
    const maxShown = coach.intensity === "standard" ? 6 : 4;
    const canShow = !coach.muted && !coach.quiet && shownCount < maxShown && now - coach.lastShownAt >= cooldownMs;
    if (coach.nudges.length < LIVE_COACH_MAX_LOGGED) {
      coach.nudges.push({
        t: Math.max(0, Math.round((now - coach.startedAt) / 1000)),
        type,
        text: candidate.text,
        detail: candidate.detail,
        shown: canShow
      });
    }
    if (canShow) {
      coach.lastShownAt = now;
      showLiveCoachChip(candidate.text);
      clearTimeout(coach.chipResetId);
      coach.chipResetId = setTimeout(() => {
        if (state.liveCoach === coach && coach.active) showLiveCoachStatus();
      }, 4500);
      if (coach.voice) speakLiveCoachNudge(candidate.voiceText);
    }
    break; // One nudge per flush; the rest wait for the next pass.
  }
}

// Live detectors, fed by the interim transcript (onresult + the 1s timer
// tick) and by the waveform silence tracker. Without live transcription
// only the pause detector can fire — pace and fillers need words.
function updateLiveCoach(text) {
  const coach = state.liveCoach;
  if (!coach || !coach.active) return;
  if (!coach.transcriptSupported) return;
  const liveText = text ?? transcriptTarget().value ?? "";

  // Pace: rolling words-per-minute over the last ~15 seconds.
  const words = (String(liveText).match(wordRegex) || []).length;
  const now = Date.now();
  const samples = coach.wordSamples;
  if (!samples.length || now - samples[samples.length - 1].t >= 800 || words - samples[samples.length - 1].words >= 3) {
    samples.push({ t: now, words });
  }
  while (samples.length > 1 && now - samples[0].t > LIVE_COACH_WPM_WINDOW_MS) samples.shift();
  if (samples.length >= 2) {
    const first = samples[0];
    const last = samples[samples.length - 1];
    const windowSeconds = (last.t - first.t) / 1000;
    const windowWords = last.words - first.words;
    if (windowSeconds >= 5 && windowWords >= 10) {
      const wpm = Math.round((windowWords / windowSeconds) * 60);
      if (wpm > LIVE_COACH_PACE_MAX) {
        noteLiveCoachCandidate("pace", `Slow down — ${wpm} WPM`, `Target ${LIVE_COACH_PACE_MIN}–${LIVE_COACH_PACE_MAX} WPM. Breathe between ideas.`, "Slow down");
      } else if (wpm < LIVE_COACH_PACE_MIN) {
        noteLiveCoachCandidate("pace", `Pick up the pace — ${wpm} WPM`, `Target ${LIVE_COACH_PACE_MIN}–${LIVE_COACH_PACE_MAX} WPM.`, "Pick up the pace");
      }
    }
  }

  // Fillers: fire when the count jumps since the last filler nudge.
  const breakdown = countFillerBreakdown(liveText);
  const total = breakdown.reduce((sum, item) => sum + item.count, 0);
  const fillerThreshold = coach.intensity === "standard" ? 2 : 3;
  if (total - coach.lastFillerTotal >= fillerThreshold && breakdown.length) {
    const top = breakdown.slice().sort((a, b) => b.count - a.count)[0];
    noteLiveCoachCandidate("filler", `~${total} fillers detected (estimate) — mostly “${top.filler}”`, `Try a silent pause instead of “${top.filler}”.`, "Pause instead");
    coach.lastFillerTotal = total;
  }

  flushLiveCoachNudges();
}

// Attach the round's nudge timeline to the saved result and clear the
// run state, so a stale timeline can never attach to a later attempt.
function attachLiveCoachFeedback(result) {
  const coach = state.liveCoach;
  state.liveCoach = null;
  if (!coach) return;
  const shown = coach.nudges.filter((nudge) => nudge.shown);
  const quiet = coach.nudges.length - shown.length;
  result.liveCoach = {
    enabled: true,
    intensity: coach.intensity,
    nudges: coach.nudges,
    summary: coach.nudges.length === 0
      ? "Live coach was on — no nudges needed."
      : `${shown.length} nudge${shown.length === 1 ? "" : "s"} shown${quiet ? `, ${quiet} logged quietly` : ""}.`
  };
}

function liveCoachSummaryLine(liveCoach) {
  if (!liveCoach) return "";
  if (!liveCoach.nudges?.length) return "live coach: clean round";
  const shown = liveCoach.nudges.filter((nudge) => nudge.shown).length;
  return `live coach: ${shown} nudge${shown === 1 ? "" : "s"}`;
}

// Story feedback attached to the saved result, like drill feedback.
// AI story scores are used only when the server actually returned
// them; otherwise the deterministic local rubric runs and is labelled
// local. The story map always comes from the transcript itself.
function attachStoryFeedback(result, transcript) {
  const challenge = result.challenge || state.challenge;
  if (challenge?.mode !== "story" || !window.SpeakUpStory) return;
  const local = window.SpeakUpStory.scoreStoryLocally(transcript);
  const ai = result.scores || {};
  const aiStory = ["hook", "arc", "detail", "payoff"].every((key) => Number.isFinite(Number(ai[key])));
  const scores = aiStory
    ? { hook: Number(ai.hook), arc: Number(ai.arc), detail: Number(ai.detail), payoff: Number(ai.payoff) }
    : local.scores;
  const words = challenge.story?.words || [];
  const lower = ` ${String(transcript || "").toLowerCase()} `;
  result.story = {
    format: challenge.story?.format || "personal",
    words,
    wordsUsed: words.filter((word) => storyWordUsed(word, transcript)),
    twist: challenge.story?.twist || null,
    twistShown: Boolean(state.storyRound?.twistShown),
    scores,
    source: aiStory ? (result.provider || "api") : "local",
    map: local.map
  };
  // The headline rubric for a story is the story rubric (+ fluency,
  // so fillers still count). Local overall is the story average.
  result.scores = { ...scores, fluency: Number.isFinite(Number(ai.fluency)) ? Number(ai.fluency) : scores.arc };
  if (!aiStory) {
    result.overall = round1((scores.hook + scores.arc + scores.detail + scores.payoff) / 4);
  }
}


function attachPresFeedback(result, transcript, duration) {
  const challenge = result.challenge || state.challenge;
  if (challenge?.mode !== "presentation" || !window.SpeakUpPresentation) return;
  const segments = presSlideSegments(transcript);
  const local = window.SpeakUpPresentation.scorePresentationLocally({
    transcript, slides: segments,
    targetSeconds: challenge.duration, durationSeconds: duration
  });
  const ai = result.scores || {};
  const keys = ["hook", "slideFlow", "clarity", "timing", "takeaway"];
  const aiPres = keys.every((key) => Number.isFinite(Number(ai[key])));
  const scores = aiPres
    ? Object.fromEntries(keys.map((key) => [key, Number(ai[key])]))
    : local.scores;
  result.presentation = {
    path: challenge.presentation?.path || "topics",
    format: challenge.presentation?.format || "pitch",
    bossLevel: challenge.presentation?.bossLevel || "professor",
    deckName: challenge.presentation?.deckName || null,
    scores, source: aiPres ? (result.provider || "api") : "local",
    coverage: local.coverage, reading: local.reading, rambling: local.rambling,
    fix: local.fix,
    slides: segments.map((s) => ({ text: (s.text || "").slice(0, 600), notes: s.notes || "",
      seconds: s.seconds || 0, spoken: (s.spoken || "").slice(0, 1200) }))
  };
  result.scores = { ...scores, fluency: Number.isFinite(Number(ai.fluency)) ? Number(ai.fluency) : scores.clarity };
  if (!aiPres) result.overall = round1(keys.reduce((sum, k) => sum + scores[k], 0) / keys.length);
}

function renderPresResult(result) {
  if (!el.presResult) return;
  const pres = result.presentation;
  if (!pres) { el.presResult.hidden = true; return; }
  el.presResult.hidden = false;
  const sourceLabel = pres.source === "local"
    ? "Local scoring — presentation heuristics, no AI ran"
    : `Scored by ${labelForProvider(pres.source)} — presentation rubric`;
  const extras = [];
  if (pres.coverage?.total) extras.push(`Notes covered ${pres.coverage.covered}/${pres.coverage.total} presented slides`);
  if (pres.coverage?.notPresented) extras.push(`${pres.coverage.notPresented} slide${pres.coverage.notPresented === 1 ? "" : "s"} never presented — not counted`);
  if (pres.reading?.length) extras.push(`Reading slides aloud: ${pres.reading.map((r) => r.slide).join(", ")}`);
  if (el.presResultSource) el.presResultSource.textContent = [sourceLabel, ...extras].join(" · ");
  if (el.presRubricGrid) el.presRubricGrid.innerHTML = rubricItemsHtml(pres.scores);
  if (el.presSlideReport) {
    el.presSlideReport.innerHTML = (pres.slides || []).map((slide, i) => {
      const warn = pres.rambling?.includes(i + 1) || pres.reading?.some((r) => r.slide === i + 1);
      const note = pres.coverage?.items?.find((n) => n.slide === i + 1);
      return `<article class="${warn ? "warn" : ""}">Slide ${i + 1} · ${slide.seconds || 0}s`
        + `${pres.rambling?.includes(i + 1) ? " · rambling here" : ""}`
        + `${pres.reading?.some((r) => r.slide === i + 1) ? " · mostly reading the slide" : ""}`
        + `${note ? (note.presented === false ? " · never presented" : ` · notes ${note.covered ? "covered ✓" : "missed ✗"}`) : ""}</article>`;
    }).join("");
  }
  if (el.presResultFix) el.presResultFix.textContent = pres.fix ? `One fix: ${pres.fix}` : "";
}


// ===== Character select + Boss Fight =====


// Pixel splash fighters (assets/boss-pixel/*.png, 224x336 waist-up,
// grid matched to the LPC reference pixel size on the cards).
// Home tease: same pixel bosses darkened to silhouettes, red-eye hint.
function drawBossShadows() {
  const dark = { assistant: 0.32, professor: 0.18, external: 0.08 };
  const srcs = { assistant: "assets/boss-upper/boss-assistant.png",
    professor: "assets/boss-pixel/boss-professor.png",
    external: "assets/boss-pixel/boss-external.png" };
  (document.querySelectorAll?.("[data-boss-shadow]") || []).forEach((canvas) => {
    const level = canvas.dataset.bossShadow;
    const img = new Image();
    img.onload = () => {
      canvas.width = 224; canvas.height = 336;
      const ctx = canvas.getContext("2d");
      ctx.imageSmoothingEnabled = false;
      ctx.filter = `brightness(${dark[level] ?? 0.18}) saturate(.4)`;
      // Contain, not stretch: the Assistant sprite is not 2:3.
      const scale = Math.min(224 / img.naturalWidth, 336 / img.naturalHeight);
      const w = img.naturalWidth * scale, h = img.naturalHeight * scale;
      ctx.drawImage(img, (224 - w) / 2, 336 - h, w, h);
      ctx.filter = "none";
      ctx.fillStyle = "rgba(255,59,87,.95)"; // red eyes hint
      ctx.fillRect(93, 79, 12, 7); ctx.fillRect(121, 79, 12, 7);
      if (level !== "assistant") { // faint red tie hint
        ctx.fillStyle = level === "external" ? "rgba(200,30,58,.9)" : "rgba(200,30,58,.55)";
        ctx.fillRect(107, 135, 12, 42);
      }
    };
    img.src = srcs[level] || srcs.professor;
  });
}
drawBossShadows();
document.querySelector?.("#spriteCreditsBtn")?.addEventListener("click", async () => {
  const dialog = document.querySelector("#spriteCredits");
  const pre = document.querySelector("#spriteCreditsText");
  try { pre.textContent = await (await fetch("assets/boss/CREDITS.txt")).text(); }
  catch { pre.textContent = "Full LPC author/licence list: assets/boss/CREDITS.txt in the SpeakUp repo."; }
  dialog?.showModal();
});

function renderCharSelect() {
  const grid = document.querySelector("#charGrid");
  if (!grid || !window.SpeakUpPresentation) return;
  try { state.presCharacter = localStorage.getItem("speakup-pres-character") || state.presCharacter; } catch { /* ignore */ }
  if (!state.presCharacter) state.presCharacter = "cap-crusader";
  grid.innerHTML = window.SpeakUpPresentation.CHARACTERS.map((c) => {
    return `<button type="button" class="char-card" role="radio"
      aria-checked="${state.presCharacter === c.id}" data-char="${c.id}"
      style="--char-aura:${c.palette.A}">
      <img class="char-sprite-img" src="${c.sprite}" alt="" aria-hidden="true">
      <span class="char-overlay">
      <strong>${c.name}</strong>
      <span class="char-ability">${c.ability}</span>
      <span class="char-stats"><span>HP ${c.hp}</span><span>DMG x${c.damage}</span>
      <span>CRIT ${Math.round(c.crit * 100)}%</span><span>COMPOSURE ${c.composure >= 0 ? "+" : ""}${c.composure}s</span></span>
      </span>
    </button>`;
  }).join("");
  grid.querySelectorAll("[data-char]").forEach((card) => {
    card.addEventListener("click", () => {
      const c = window.SpeakUpPresentation.getCharacter(card.dataset.char);
      state.presCharacter = c.id;
      try { localStorage.setItem("speakup-pres-character", c.id); } catch { /* ignore */ }
      renderCharSelect();
      playButtonClickSound?.();
    });
    card.addEventListener("mousemove", (event) => {
      const r = card.getBoundingClientRect();
      const x = (event.clientX - r.left) / r.width - 0.5;
      const y = (event.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(700px) rotateY(${x * 14}deg) rotateX(${-y * 12}deg) translateY(-6px) scale(1.03)`;
    });
    card.addEventListener("mouseleave", () => { card.style.transform = ""; });
  });
}

async function startBossFight() {
  const result = state.activeResult;
  const pres = result?.presentation;
  const levelId = pres?.bossLevel || state.presBossLevel;
  const level = window.SpeakUpPresentation.getBossLevel(levelId);
  const character = window.SpeakUpPresentation.getCharacter(state.presCharacter || "cap-crusader");
  const slides = pres?.slides || state.challenge?.presentation?.slides || [];
  let questions = null;
  try {
    const response = await fetch("/api/boss-questions", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic: result?.challenge?.text || "", transcript: result?.transcript || "",
        slides, level: levelId })
    });
    const data = await response.json();
    if (response.ok && data.questions?.length) questions = data.questions;
  } catch { /* local fallback below */ }
  if (!questions) {
    questions = window.SpeakUpPresentation.fallbackBossQuestions(slides, result?.challenge?.text, levelId);
  }
  state.bossFight = {
    level, character, questions, round: 0,
    bossHp: level.hp, bossMax: level.hp,
    playerHp: character.hp, playerMax: character.hp,
    kills: [], answering: false, transitioning: false, timerId: null, typedTimerId: null, recognition: null, transcript: ""
  };
  showPage("bossFight");
  renderBoss();
}

function renderBoss(message) {
  const fight = state.bossFight;
  if (!fight) return;
  const $ = (id) => document.querySelector(id);
  $("#bossName").textContent = fight.level.name.toUpperCase();
  $("#bossFigureName").textContent = fight.level.name.toUpperCase();
  $("#bossHpFill").style.width = `${Math.max(0, (fight.bossHp / fight.bossMax) * 100)}%`;
  $("#bossHpText").textContent = `${Math.max(0, fight.bossHp)} / ${fight.bossMax}`;
  $("#playerHpFill").style.width = `${Math.max(0, (fight.playerHp / fight.playerMax) * 100)}%`;
  $("#playerHpText").textContent = `${Math.max(0, fight.playerHp)} / ${fight.playerMax}`;
  $("#playerSprite").src = fight.character.sprite;
  $("#bossSprite").src = fight.level.sprite;
  $("#bossSprite").classList.toggle("is-assistant", fight.level.variant === "assistant");
  const bossLine = $("#bossFigureLine");
  if (bossLine) bossLine.textContent = fight.level.id === "assistant"
    ? "“I'm only the assistant. Still — defend slide four.”"
    : fight.level.id === "external" ? "“Defend every slide.”" : "“Defend slide four.”";
  $("#playerName").textContent = fight.character.name;
  $("#playerFigure").style.setProperty("--char-aura", fight.character.palette.A);
  const q = fight.questions[fight.round];
  $("#bossQuestion").textContent = message || (q
    ? `Round ${fight.round + 1}/5 — ${q.question}` : "");
  $("#bossSource").textContent = q
    ? (q.source === "local" ? "Questions forged locally from your slides" : `Questions by ${labelForProvider(q.source)} from your slides`)
    : "";
  $("#bossTimer").textContent = formatTime(Math.max(10, fight.level.timer + fight.character.composure));
  const answerBtn = $("#bossAnswerBtn");
  if (answerBtn) answerBtn.disabled = Boolean(fight.transitioning);
  $("#bossEnd").hidden = true;
}

function revealBossTyped(message) {
  const fight = state.bossFight;
  const $ = (id) => document.querySelector(id);
  if (!fight || !fight.answering) return;
  $("#bossTyped").hidden = false;
  const typeBtn = $("#bossTypeBtn");
  if (typeBtn) typeBtn.hidden = true;
  if (message && !fight.transcript) $("#bossTranscript").textContent = message;
}

function bossAnswer() {
  const fight = state.bossFight;
  if (!fight || fight.answering || fight.transitioning) return;
  fight.answering = true;
  fight.transcript = "";
  const $ = (id) => document.querySelector(id);
  $("#bossAnswerBtn").hidden = true;
  $("#bossSubmitBtn").hidden = false;
  $("#bossTyped").hidden = true;
  $("#bossTyped").value = "";
  const typeBtn = $("#bossTypeBtn");
  if (typeBtn) typeBtn.hidden = false;
  $("#bossWave")?.classList.add("is-live");
  $("#bossTranscript").textContent = "Listening… speak your defence, or tap Type instead.";
  let remaining = Math.max(10, fight.level.timer + fight.character.composure);
  $("#bossTimer").textContent = formatTime(remaining);
  clearInterval(fight.timerId);
  fight.timerId = setInterval(() => {
    remaining -= 1;
    $("#bossTimer").textContent = formatTime(Math.max(remaining, 0));
    if (remaining <= 0) bossStrike(true);
  }, 1000);
  // Mic-blocked Chrome can leave SpeechRecognition hanging with no
  // result, error, or end event — never strand the player on
  // "Listening…". If nothing is heard quickly, offer typing while
  // recognition keeps running in case speech arrives late.
  clearTimeout(fight.typedTimerId);
  fight.typedTimerId = setTimeout(() => {
    if (fight.answering && !fight.transcript) {
      revealBossTyped("No speech heard yet — type your defence below, or keep speaking.");
    }
  }, 4000);
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (Recognition) {
    const rec = new Recognition();
    rec.continuous = true; rec.interimResults = true; rec.lang = "en-IN";
    rec.onresult = (event) => {
      let text = "";
      for (const res of event.results) text += res[0].transcript;
      fight.transcript = text;
      if (text) $("#bossTranscript").textContent = text;
    };
    rec.onerror = () => revealBossTyped("Microphone unavailable or blocked — type your defence below, then Strike.");
    rec.onend = () => {
      if (fight.answering && !fight.transcript) {
        revealBossTyped("No speech heard — type your defence below, then Strike.");
      }
    };
    try { rec.start(); fight.recognition = rec; }
    catch { revealBossTyped("Microphone unavailable or blocked — type your defence below, then Strike."); }
  } else {
    revealBossTyped("No live speech recognition here — type your defence, then Strike.");
  }
}

function bossStrike(timedOut = false) {
  const fight = state.bossFight;
  if (!fight || !fight.answering) return;
  fight.answering = false;
  fight.transitioning = true;
  clearInterval(fight.timerId);
  clearTimeout(fight.typedTimerId);
  try { fight.recognition?.stop(); } catch { /* already stopped */ }
  const $ = (id) => document.querySelector(id);
  const answer = ($("#bossTyped").value || fight.transcript || "").trim();
  $("#bossTyped").value = ""; $("#bossTyped").hidden = true;
  $("#bossAnswerBtn").hidden = false;
  $("#bossAnswerBtn").disabled = true;
  $("#bossSubmitBtn").hidden = true;
  const typeBtn = $("#bossTypeBtn");
  if (typeBtn) typeBtn.hidden = true;
  $("#bossWave")?.classList.remove("is-live");
  const pres = window.SpeakUpPresentation;
  // Equal stats: one shared strike path, no per-fighter bonuses.
  const outcome = pres.bossStrikeOutcome(answer, fight.level.id, fight.character.id);
  fight.bossHp -= outcome.damage;
  if (outcome.heal) fight.playerHp = Math.min(fight.playerMax, fight.playerHp + outcome.heal);
  const damageEl = $("#bossDamage");
  damageEl.textContent = outcome.strong
    ? `${outcome.crit ? "CRITICAL! " : ""}ORA ORA ORA! -${outcome.damage}`
    : `-${outcome.damage}`;
  damageEl.classList.remove("show"); void damageEl.offsetWidth; damageEl.classList.add("show");
  $("#bossFigure").classList.toggle("hit", outcome.strong);
  $("#playerFigure").classList.toggle("attack", outcome.strong);
  setTimeout(() => { $("#bossFigure").classList.remove("hit"); $("#playerFigure").classList.remove("attack"); }, 1500);
  if (!outcome.strong) {
    fight.playerHp -= outcome.counter;
    fight.kills.push(fight.questions[fight.round]?.question || "");
    $("#bossArena").classList.add("freeze");
    $("#playerFigure").classList.add("hurt");
    setTimeout(() => { $("#bossArena").classList.remove("freeze"); $("#playerFigure").classList.remove("hurt"); }, 1400);
    renderBoss(timedOut
      ? `Time's up. The ${fight.level.name} counters for ${outcome.counter}.`
      : answer
        ? `Not convincing enough. The ${fight.level.name} counters for ${outcome.counter}.`
        : `No defence given. The ${fight.level.name} counters for ${outcome.counter}.`);
  } else {
    renderBoss(outcome.crit ? `CRITICAL HIT. The ${fight.level.name} staggers…` : `The ${fight.level.name} staggers…`);
  }
  fight.round += 1;
  const won = fight.bossHp <= 0;
  const lost = fight.playerHp <= 0;
  const done = won || lost || fight.round >= fight.questions.length;
  if (done) {
    const victory = won || (!lost && fight.bossHp < fight.bossMax * 0.45);
    setTimeout(() => {
      fight.transitioning = false;
      $("#bossEnd").hidden = false;
      $("#bossEndTitle").textContent = victory ? "TO BE CONTINUED →" : "DEFEATED";
      $("#bossEndBody").textContent = victory
        ? `Boss defeated as ${fight.character.name}. ゴゴゴ…`
        : `The ${fight.level.name} wins. Questions that killed you: ${fight.kills.join(" | ") || "time itself"}`;
    }, 1300);
  } else {
    setTimeout(() => { fight.transitioning = false; renderBoss(); }, 1600);
  }
}

function renderStoryResult(result) {
  if (!el.storyResult) return;
  const story = result.story;
  if (!story) {
    el.storyResult.hidden = true;
    return;
  }
  el.storyResult.hidden = false;
  const sourceLabel = story.source === "local"
    ? "Local scoring — story-shape heuristics, no AI ran"
    : `Scored by ${labelForProvider(story.source)} — story rubric`;
  const extras = [];
  if (story.words?.length) extras.push(`${story.wordsUsed.length} of ${story.words.length} words woven in`);
  if (story.twist) extras.push(story.twistShown ? `Twist faced: ${story.twist}` : "Twist never reached");
  if (el.storyResultSource) el.storyResultSource.textContent = [sourceLabel, ...extras].join(" · ");
  if (el.storyRubricGrid) el.storyRubricGrid.innerHTML = rubricItemsHtml(story.scores);
  if (el.storyMap) {
    const parts = [["beginning", "Beginning"], ["turn", "Turn"], ["ending", "Ending"]];
    el.storyMap.innerHTML = parts.map(([key, label]) => `
      <article class="story-map-part${story.map?.weakest === key ? " is-weakest" : ""}">
        <strong>${label}</strong>
        <p>${escapeHtml(story.map?.[key] || "Nothing landed here — this part of the story is missing.")}</p>
      </article>`).join("");
  }
  if (el.storyMapFix) el.storyMapFix.textContent = story.map?.fix ? `One fix: ${story.map.fix}` : "";
}

function renderDrillResult(result) {
  if (!el.drillResult) return;
  const drill = result.drill;
  if (!drill) {
    el.drillResult.hidden = true;
    return;
  }
  el.drillResult.hidden = false;
  if (el.drillResultTitle) el.drillResultTitle.textContent = `Drill feedback · ${drill.title}`;
  if (el.drillResultBody) {
    el.drillResultBody.innerHTML = `
      <p class="drill-headline">${escapeHtml(drill.headline || "")}</p>
      <ul class="drill-lines">${(drill.lines || []).map((line) => `<li>${escapeHtml(line)}</li>`).join("")}</ul>
      ${drill.footer ? `<p class="drill-footer">${escapeHtml(drill.footer)}</p>` : ""}`;
  }
}

function beginDrill(drillId) {
  const drill = DRILLS[drillId];
  if (!drill) return;
  if (el.drillsMicFallback) el.drillsMicFallback.hidden = true;
  clearTypedMode();
  clearDrill();
  state.liveCoach = null;
  state.drill = drill;
  state.challenge = {
    mode: "drill",
    difficulty: "Medium",
    duration: drill.duration,
    text: pick(drill.prompts),
    label: `Drill · ${drill.name}`
  };
  state.remaining = drill.duration;
  el.timer.textContent = formatTime(drill.duration);
  setTopicDisplays(state.challenge.text);
  setSetupStatus(`Drill: ${drill.name} — checking your microphone…`);
  primeMicrophone().then((micReady) => {
    if (!micReady) {
      // Keep state.drill so the typed fallback still runs this drill.
      if (el.drillsMicFallback) el.drillsMicFallback.hidden = false;
      return;
    }
    setSetupStatus("");
    getSfxContext();
    showPage("tumbler");
    runTumbler();
  });
}

function setupReady() {
  return Boolean(el.mode.value && el.difficulty.value && el.duration.value);
}

function syncStartButton() {
  const ready = setupReady();
  el.startSession.disabled = !ready;
  if (el.startHint) {
    const missing = [];
    if (!el.difficulty.value) missing.push("a difficulty");
    if (!el.mode.value) missing.push("a section");
    if (!el.duration.value) missing.push("a speaking time");
    el.startHint.textContent = ready
      ? "Ready — press Start when you are."
      : `Pick ${missing.join(", ").replace(/, ([^,]*)$/, " and $1")} to enable Start.`;
    el.startHint.hidden = ready;
  }
}

function selectChoice(selector, attr, value) {
  document.querySelectorAll(selector).forEach((button) => {
    const selected = button.getAttribute(attr) === String(value);
    const wasSelected = button.getAttribute("aria-checked") === "true";
    button.setAttribute("aria-checked", String(selected));

    if (selected && !wasSelected && button.closest(".setup-inner")) {
      button.classList.remove("choice-selection-bounce");
      // Restart the short selection animation when the user picks a new option.
      void button.offsetWidth;
      button.classList.add("choice-selection-bounce");
    }
  });
}

document.querySelectorAll(".setup-inner .choice-card, .setup-inner .choice-chip").forEach((button) => {
  button.addEventListener("animationend", (event) => {
    if (event.animationName === "choice-selection-bounce") {
      button.classList.remove("choice-selection-bounce");
    }
  });
});

function setDifficulty(value) {
  el.difficulty.value = value;
  selectChoice("[data-difficulty]", "data-difficulty", value);
  syncStartButton();
  saveSetupPicks();
  updatePackHint();
  // The daily plan draws from the pool for the picked difficulty.
  renderDailyPlan();
}

function setMode(value) {
  el.mode.value = value;
  selectChoice("[data-mode]", "data-mode", value);
  syncStartButton();
  saveSetupPicks();
}

function setDuration(value) {
  el.duration.value = String(value);
  selectChoice("[data-duration]", "data-duration", String(value));
  syncStartButton();
  saveSetupPicks();
}

// Question packs live in packs.js (window.SpeakUpPacks). Picking a pack draws
// prompts from that pack's fixed list instead of the random pool; the pack's
// mode becomes the round's mode. Picking "No pack" returns to random.
function getActivePack() {
  return state.activePackId ? window.SpeakUpPacks?.getPack(state.activePackId) || null : null;
}

const PACK_CURSORS_KEY = "speakup-pack-cursors-v1";
function loadPackCursors() {
  try { const v = JSON.parse(localStorage.getItem(PACK_CURSORS_KEY) || "{}"); return v && typeof v === "object" ? v : {}; }
  catch { return {}; }
}
function packCursor(packId, difficulty) {
  return Number(loadPackCursors()[`${packId}:${difficulty}`]) || 0;
}
function advancePackCursor(challenge) {
  if (!challenge?.packId || !challenge.packText) return;
  const pack = window.SpeakUpPacks?.getPack(challenge.packId);
  if (!pack) return;
  const key = `${challenge.packId}:${challenge.difficulty}`;
  const cursors = loadPackCursors();
  const current = window.SpeakUpPacks.packPromptAt(pack, challenge.difficulty, cursors[key]);
  // Only advance past the prompt that was actually completed, so a
  // mic-fail retry or typed fallback redraws the same prompt.
  if (current?.text !== challenge.packText) return;
  cursors[key] = (Number(cursors[key]) || 0) + 1;
  try { localStorage.setItem(PACK_CURSORS_KEY, JSON.stringify(cursors)); } catch { /* session only */ }
}
function updatePackHint() {
  if (!el.packHint) return;
  const pack = getActivePack();
  if (!pack) { el.packHint.textContent = "Choose fixed questions, or stay random."; return; }
  const difficulty = el.difficulty.value || "Medium";
  const draw = window.SpeakUpPacks.packPromptAt(pack, difficulty, packCursor(pack.id, difficulty));
  el.packHint.textContent = `${pack.name}: ${pack.blurb} ${difficulty} draws ${draw ? draw.total : pack.prompts.length} questions in order — next is ${draw ? draw.index + 1 : 1} of ${draw ? draw.total : pack.prompts.length}.`;
}

function setPack(id) {
  if (id && !window.SpeakUpPacks) {
    state.activePackId = null;
    selectChoice("[data-pack]", "data-pack", "");
    if (el.packHint) el.packHint.textContent = "Question packs couldn't load — reload the page and try again.";
    if (!SETUP_MODES.includes(el.mode.value)) setMode(state.modeBeforePack || "topic");
    return;
  }
  const pack = id ? window.SpeakUpPacks?.getPack(id) || null : null;
  if (pack && SETUP_MODES.includes(el.mode.value)) state.modeBeforePack = el.mode.value;
  state.activePackId = pack ? pack.id : null;
  selectChoice("[data-pack]", "data-pack", state.activePackId || "");
  if (pack) {
    if (SETUP_MODES.includes(pack.mode)) setMode(pack.mode);
    else {
      el.mode.value = pack.mode;
      selectChoice("[data-mode]", "data-mode", pack.mode);
      syncStartButton();
    }
  } else if (!SETUP_MODES.includes(el.mode.value)) {
    // Clearing a pack (e.g. Interview Ready) must restore a real,
    // visible section — never leave the hidden interview mode selected.
    setMode(state.modeBeforePack && SETUP_MODES.includes(state.modeBeforePack) ? state.modeBeforePack : "topic");
  }
  updatePackHint();
  saveSetupPicks();
  updateRoundSetupCopy();
}
function updateRoundSetupCopy() {
  const title = document.querySelector("#roundSetupTitle");
  const lead = document.querySelector("#roundSetupLead");
  const pack = getActivePack();
  if (!title || !lead) return;
  const isStory = state.entryMode === "storytelling";
  title.textContent = isStory ? "Set your story" : state.entryMode === "presentation" ? "Present. Or perish." : "Set your round";
  lead.textContent = isStory
    ? "Pick a format and a time. Then tell a story with a beginning, turn, and ending."
    : pack?.id === "presentation"
      ? "Pick a difficulty and a time. Then hook your audience, explain, and land your point."
      : "Pick a difficulty, a section, and a time. Then start.";
}

// ==========================================
// Storytelling mode: format tiles + time picker replace the generic
// round setup. A built story challenge rides the normal flow
// (tumbler -> prep -> speaking -> evaluate -> history); only the
// prompt draw, prep beats, phase bar, twist/words, and rubric differ.
// ==========================================
function setStoryFormat(format) {
  if (el.storySetupStatus) el.storySetupStatus.textContent = "";
  state.storyFormat = window.SpeakUpStory?.getFormat(format).id || "personal";
  selectChoice("[data-story-format]", "data-story-format", state.storyFormat);
  if (el.storyEdgyRow) el.storyEdgyRow.hidden = state.storyFormat !== "twist";
}

function setStoryEdgy(on) {
  state.storyEdgy = Boolean(on);
  el.storyEdgyToggle?.setAttribute("aria-pressed", String(state.storyEdgy));
  el.storyEdgyToggle?.classList.toggle("is-on", state.storyEdgy);
  if (el.storyEdgyState) el.storyEdgyState.textContent = state.storyEdgy ? "On" : "Off";
}

function setStoryDuration(duration) {
  if (el.storySetupStatus) el.storySetupStatus.textContent = "";
  const value = Number(duration);
  state.storyDuration = [60, 120, 180].includes(value) ? value : 120;
  selectChoice("[data-story-duration]", "data-story-duration", String(state.storyDuration));
}

function buildStoryChallenge(format, duration, fixed) {
  const story = window.SpeakUpStory;
  const fmt = story?.getFormat(format) || { id: "personal", label: "Storytelling" };
  const personalPrompts = window.SpeakUpPacks?.getPack("storytelling")?.prompts || [];
  let text = fixed?.text || "";
  let words = fixed?.words || null;
  let twist = fixed?.twist || null;
  let twistScene = fixed?.twistScene || null;
  const edgy = fixed?.edgy ?? state.storyEdgy;
  let pool = personalPrompts;
  if (fmt.id === "fiction") {
    pool = story?.FICTION_STARTERS || personalPrompts;
    if (!text) text = pick(pool);
  } else if (fmt.id === "words") {
    if (!words?.length) {
      const shuffled = [...(story?.STORY_WORDS || [])].sort(() => Math.random() - 0.5);
      words = shuffled.slice(0, 3);
    }
    if (!text) text = `Tell a story that weaves in these three words: ${words.join(", ")}.`;
    pool = [text];
  } else {
    if (!text) text = pick(personalPrompts.length ? personalPrompts : ["Tell a story about a day that changed you."]);
    if (fmt.id === "twist" && !twist) {
      const deck = edgy && story?.EDGY_TWIST_CARDS?.length ? story.EDGY_TWIST_CARDS : story?.TWIST_CARDS;
      const card = pick(deck || [{ text: "Now something goes wrong.", scene: "burst" }]);
      twist = card.text;
      twistScene = card.scene;
    }
    if (twist && !twistScene) twistScene = story?.twistSceneFor(twist) || "burst";
  }
  return {
    mode: "story",
    difficulty: "Story",
    duration,
    text,
    label: fmt.label,
    packId: "storytelling",
    story: { format: fmt.id, words, twist, twistScene, edgy: Boolean(edgy) },
    storyPool: pool
  };
}

function beginStorySession(fixed) {
  if (!window.SpeakUpStory) {
    if (el.storySetupStatus) el.storySetupStatus.textContent = "Story mode couldn't load — reload the page and try again.";
    return;
  }
  const format = fixed?.format || state.storyFormat;
  const duration = fixed?.duration || state.storyDuration;
  state.storyRound = null;
  hideStoryLive();
  if (el.storySetupStatus) el.storySetupStatus.textContent = "";
  state.storyChallenge = buildStoryChallenge(format, duration, fixed);
  beginSession();
}

// ==========================================
// Presentation mode: upload slides / practice topics, notes per
// slide, presenting stage, slide-aware rubric, Boss Fight Q&A.
// Deck + notes persist locally; only slide text/notes/transcript
// go to the AI judge at scoring.
// ==========================================
const PRES_DECK_KEY = "speakup-pres-deck-v1";

// A setup error (no deck, mic blocked) describes the last attempt;
// once the user changes anything it is stale and must not linger.
function clearPresSetupStatus() {
  if (el.presSetupStatus) el.presSetupStatus.textContent = "";
}
function setPresPath(path) {
  clearPresSetupStatus();
  state.presPath = path === "topics" ? "topics" : "slides";
  selectChoice("[data-pres-path]", "data-pres-path", state.presPath);
  if (el.presUpload) el.presUpload.hidden = state.presPath !== "slides";
  if (el.presTopics) el.presTopics.hidden = state.presPath !== "topics";
}
function setPresFormat(format) {
  clearPresSetupStatus();
  state.presFormat = window.SpeakUpPresentation?.getFormat(format).id || "pitch";
  selectChoice("[data-pres-format]", "data-pres-format", state.presFormat);
}
function setPresTarget(target) {
  clearPresSetupStatus();
  const value = Number(target);
  state.presTarget = [180, 300, 600].includes(value) ? value : 180;
  selectChoice("[data-pres-target]", "data-pres-target", String(state.presTarget));
}
function setPresBoss(level) {
  clearPresSetupStatus();
  state.presBossLevel = window.SpeakUpPresentation?.getBossLevel(level).id || "professor";
  selectChoice("[data-pres-boss]", "data-pres-boss", state.presBossLevel);
}

function savePresDeck() {
  // Returns how many slide images were too large to persist, so the
  // upload flow can say so instead of dropping them silently.
  let droppedImages = 0;
  try {
    if (!state.presDeck) { localStorage.removeItem(PRES_DECK_KEY); return 0; }
    const slim = { name: state.presDeck.name, slides: state.presDeck.slides.map((s) => {
      const keepImage = s.image && s.image.length < 350000;
      if (s.image && !keepImage) droppedImages += 1;
      return { text: (s.text || "").slice(0, 4000), notes: (s.notes || "").slice(0, 2000),
        image: keepImage ? s.image : null };
    }) };
    localStorage.setItem(PRES_DECK_KEY, JSON.stringify(slim));
  } catch { /* deck too large for localStorage; session-only */ }
  return droppedImages;
}
function removePresDeck() {
  state.presDeck = null;
  savePresDeck();
  renderPresNotes();
  clearPresSetupStatus();
  if (el.presFile) el.presFile.value = "";
  if (el.presUploadStatus) el.presUploadStatus.textContent = "Deck removed. Upload slides, or switch to Practice topics.";
}
function loadPresDeck() {
  try {
    const saved = JSON.parse(localStorage.getItem(PRES_DECK_KEY) || "null");
    if (saved?.slides?.length) { state.presDeck = saved; renderPresNotes(); }
  } catch { /* ignore corrupt deck */ }
}

function renderPresNotes() {
  const deck = state.presDeck;
  if (!el.presNotes || !el.presNotesList) return;
  el.presNotes.hidden = !deck?.slides?.length;
  if (!deck?.slides?.length) {
    if (el.presDropTitle) el.presDropTitle.textContent = "Drop slides here or tap to upload";
    return;
  }
  if (el.presDropTitle) el.presDropTitle.textContent = `${deck.name} — ${deck.slides.length} slides loaded. Drop to replace.`;
  el.presNotesList.innerHTML = deck.slides.map((slide, i) => `
    <div class="pres-note-row">
      <div class="pres-note-slide">${slide.image
        ? `<img src="${slide.image}" alt="Slide ${i + 1}">`
        : escapeHtml((slide.text || `Slide ${i + 1}`).slice(0, 140))}<strong>Slide ${i + 1}</strong></div>
      <textarea data-pres-note="${i}" placeholder="Talking points for slide ${i + 1}…" aria-label="Notes for slide ${i + 1}">${escapeHtml(slide.notes || "")}</textarea>
    </div>`).join("");
  el.presNotesList.querySelectorAll("[data-pres-note]").forEach((box) => {
    box.addEventListener("input", () => {
      deck.slides[Number(box.dataset.presNote)].notes = box.value;
      savePresDeck();
    });
  });
}

async function parsePresPdf(file) {
  // pdf.js is self-hosted (vendor/, v4.2.67) and loads on demand only
  // when a PDF is uploaded; no CDN, works offline after first use.
  if (!window.pdfjsLib) {
    try {
      window.pdfjsLib = await import("./vendor/pdf.min.mjs");
    } catch {
      throw new Error("PDF engine couldn't load — export slides as images instead.");
    }
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = "./vendor/pdf.worker.min.mjs";
  }
  const pdf = await window.pdfjsLib.getDocument({ data: await file.arrayBuffer() }).promise;
  const slides = [];
  for (let n = 1; n <= pdf.numPages; n++) {
    const page = await pdf.getPage(n);
    const viewport = page.getViewport({ scale: 1.4 });
    const canvas = document.createElement("canvas");
    canvas.width = viewport.width; canvas.height = viewport.height;
    await page.render({ canvasContext: canvas.getContext("2d"), viewport }).promise;
    const textContent = await page.getTextContent();
    slides.push({ text: textContent.items.map((i) => i.str).join(" "), notes: "",
      image: canvas.toDataURL("image/jpeg", 0.72) });
  }
  return slides;
}

async function handlePresFiles(files) {
  const list = [...(files || [])];
  if (!list.length) return;
  const status = (msg) => { if (el.presUploadStatus) el.presUploadStatus.textContent = msg; };
  const notices = [];
  try {
    status("Reading your slides…");
    let slides = [];
    const first = list[0];
    const isPdf = /\.pdf$/i.test(first.name) || first.type === "application/pdf";
    const isPptx = /\.pptx$/i.test(first.name);
    if (isPdf || isPptx) {
      if (list.length > 1) notices.push(`Only ${first.name} was used — ${list.length - 1} extra file${list.length === 2 ? "" : "s"} ignored.`);
      if (isPdf) {
        slides = await parsePresPdf(first);
      } else {
        slides = await window.SpeakUpPresentation.parsePptx(await first.arrayBuffer());
        notices.push("PPTX imported: slide text + speaker notes. Layout renders as text cards — PDF renders exact.");
      }
    } else if (list.every((f) => f.type.startsWith("image/"))) {
      slides = await Promise.all(list.map((f) => new Promise((resolve, reject) => {
        const reader = new FileReader();
        // Filename is not slide content: leaving it as text made boss
        // questions and titles quote "IMG_2041" back at the user.
        reader.onload = () => resolve({ text: "", notes: "", image: reader.result });
        reader.onerror = reject; reader.readAsDataURL(f);
      })));
    } else if (list.some((f) => f.type.startsWith("image/"))) {
      status("Mixing slide images with other files isn't supported — upload one PDF/PPTX, or images only.");
      return;
    } else {
      status("Upload a PDF, a PPTX, or slide images.");
      return;
    }
    if (!slides.length) { status("No slides found in that file."); return; }
    if (slides.length > 60) notices.push(`Kept the first 60 of ${slides.length} slides.`);
    const kept = slides.slice(0, 60);
    state.presDeck = { name: first.name, slides: kept };
    const droppedImages = savePresDeck();
    if (droppedImages) {
      notices.push(`${droppedImages} slide image${droppedImages === 1 ? "" : "s"} too large to save for your next visit — still fine this session.`);
    }
    renderPresNotes();
    clearPresSetupStatus();
    status([`${kept.length} slides ready. Add notes, then present.`, ...notices].join(" "));
  } catch (error) {
    status(error.message || "Couldn't read that file.");
  }
}

function buildPresChallenge() {
  const pres = window.SpeakUpPresentation;
  if (state.presPath === "slides") {
    const deck = state.presDeck;
    const title = window.SpeakUpPresentation.deckTitle(deck.slides, deck.name);
    return {
      mode: "presentation", difficulty: "Presentation", duration: state.presTarget,
      text: `Present: ${title}`, label: "Presentation · Your slides",
      presentation: { path: "slides", format: "slides", deckName: deck.name,
        bossLevel: state.presBossLevel,
        slides: deck.slides.map((s) => ({ text: (s.text || "").slice(0, 1500), notes: s.notes || "" })) }
    };
  }
  const fmt = pres.getFormat(state.presFormat);
  return {
    mode: "presentation", difficulty: "Presentation", duration: state.presTarget,
    text: pick(pres.PROMPTS[fmt.id]), label: fmt.label,
    presentation: { path: "topics", format: fmt.id, bossLevel: state.presBossLevel, slides: [] }
  };
}

function beginPresSession() {
  if (!window.SpeakUpPresentation) {
    if (el.presSetupStatus) el.presSetupStatus.textContent = "Presentation mode couldn't load — reload and try again.";
    return;
  }
  if (state.presPath === "slides" && !state.presDeck?.slides?.length) {
    if (el.presSetupStatus) el.presSetupStatus.textContent = "Upload your slides first — or switch to Practice topics.";
    return;
  }
  state.presChallenge = buildPresChallenge();
  beginSession();
}

// ==========================================
// Daily plan
// ==========================================
// Today's plan is deterministic per calendar date (see packs.js): the same
// date always shows the same three prompts. A prompt counts as done when a
// saved session from today matches its mode and text, so finishing all three
// feeds the existing streak and weekly goal through the normal history.
function getDailyPlan() {
  if (!window.SpeakUpPacks) return [];
  return window.SpeakUpPacks.getDailyPlan(localDayKey(new Date()), el.difficulty.value || "Medium", prompts);
}

function isPlanItemDone(item, todayKey) {
  return state.history.some((session) => {
    if (!session || !session.date || !session.challenge) return false;
    return localDayKey(new Date(session.date)) === todayKey
      && session.challenge.mode === item.mode
      && session.challenge.text === item.text;
  });
}

function renderDailyPlan() {
  if (!el.dailyPlanList) return;
  const todayKey = localDayKey(new Date());
  // If packs.js failed to load, say so plainly instead of rendering an
  // empty plan ("0 of 0 done") that looks like there is nothing to do.
  if (!window.SpeakUpPacks) {
    if (el.dailyPlanDate) {
      el.dailyPlanDate.textContent = new Intl.DateTimeFormat(undefined, {
        weekday: "short", month: "short", day: "numeric"
      }).format(new Date());
    }
    el.dailyPlanList.innerHTML = `<p class="plan-load-error">Today's plan couldn't load — reload the page and try again.</p>`;
    if (el.dailyPlanProgress) el.dailyPlanProgress.textContent = "Today's plan couldn't load.";
    return;
  }
  const plan = getDailyPlan();
  if (el.dailyPlanDate) {
    el.dailyPlanDate.textContent = new Intl.DateTimeFormat(undefined, {
      weekday: "short", month: "short", day: "numeric"
    }).format(new Date());
  }
  const doneCount = plan.filter((item) => isPlanItemDone(item, todayKey)).length;
  el.dailyPlanList.innerHTML = plan.map((item, index) => {
    const done = isPlanItemDone(item, todayKey);
    const label = prompts[item.mode] ? prompts[item.mode].label : item.mode;
    return `<button type="button" class="plan-item${done ? " is-done" : ""}" data-plan-index="${index}" aria-label="${done ? "Done" : "Start"}: ${label} — ${escapeHtml(item.text)}">
      <span class="plan-item-check" aria-hidden="true">${done ? "✓" : `${index + 1}`}</span>
      <span class="plan-item-body"><small>${escapeHtml(label)}</small><strong>${escapeHtml(item.text)}</strong></span>
      <span class="plan-item-action" aria-hidden="true">${done ? "Done" : "Start →"}</span>
    </button>`;
  }).join("");
  if (el.dailyPlanProgress) {
    el.dailyPlanProgress.textContent = doneCount === plan.length && plan.length
      ? "Today's plan complete — nice work."
      : `${doneCount} of ${plan.length} done. Tap a prompt to start it.`;
  }
  el.dailyPlanList.querySelectorAll(".plan-item").forEach((button) => {
    button.addEventListener("click", () => {
      const item = plan[Number(button.dataset.planIndex)];
      if (!item) return;
      // A plan prompt is a fixed prompt, not a pack draw, so clear any pack.
      if (state.activePackId) setPack(null);
      if (!el.difficulty.value) setDifficulty("Medium");
      if (!el.duration.value) setDuration("60");
      if (SETUP_MODES.includes(item.mode)) setMode(item.mode);
      state.planChallenge = item;
      beginSession();
    });
  });
}

// Persist the setup picks (mode / difficulty / duration) so a reload restores
// the round the user had chosen instead of resetting the form. Interview mode
// is a transition state, not a setup pick, so it is never saved.
const SETUP_PICKS_KEY = "speakup-setup-picks-v1";
const SETUP_MODES = ["word", "topic", "situation", "debate", "followup"];
const SETUP_DIFFICULTIES = ["Easy", "Medium", "Hard", "Expert"];
const SETUP_DURATIONS = ["30", "60", "120"];

function saveSetupPicks() {
  // Interview mode entered via the interview side is not a practice pick;
  // don't let it overwrite the saved practice section/pack.
  if (!SETUP_MODES.includes(el.mode.value) && !state.activePackId) return;
  if (document.documentElement.dataset.side === "interview" && !state.activePackId) return;
  try {
    localStorage.setItem(SETUP_PICKS_KEY, JSON.stringify({
      mode: el.mode.value,
      difficulty: el.difficulty.value,
      duration: el.duration.value,
      pack: state.activePackId || ""
    }));
  } catch { /* Keep the picks for this session only. */ }
}

function restoreSetupPicks() {
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(SETUP_PICKS_KEY) || "null"); } catch { saved = null; }
  if (!saved || typeof saved !== "object") return;
  if (SETUP_DIFFICULTIES.includes(saved.difficulty)) setDifficulty(saved.difficulty);
  if (SETUP_DURATIONS.includes(String(saved.duration))) setDuration(saved.duration);
  if (SETUP_MODES.includes(saved.mode)) { state.modeBeforePack = saved.mode; setMode(saved.mode); }
  if (typeof saved.pack === "string" && saved.pack) setPack(saved.pack);
  else if (saved.pack) setPack(null);
}

function generateChallenge(forceMode, forceDifficulty) {
  if (state.presChallenge) {
    state.challenge = state.presChallenge;
    state.presChallenge = null;
    state.presRound = {
      path: state.challenge.presentation.path,
      slideIndex: 0, slideStartedAt: Date.now(), roundStartedAt: Date.now(),
      slideSeconds: [], slideTranscriptAt: [], notesVisible: true, lastNextAt: 0
    };
    state.remaining = state.challenge.duration;
    el.timer.textContent = formatTime(state.challenge.duration);
    setTopicDisplays(state.challenge.text);
    return;
  }
  // A built story challenge wins: format, words, and twist are fixed.
  if (state.storyChallenge) {
    state.challenge = state.storyChallenge;
    state.storyChallenge = null;
    state.storyRound = {
      format: state.challenge.story.format,
      words: state.challenge.story.words || [],
      usedWords: new Set(),
      twist: state.challenge.story.twist || null,
      twistScene: state.challenge.story.twistScene || null,
      edgy: Boolean(state.challenge.story.edgy),
      twistShown: false
    };
    state.remaining = state.challenge.duration;
    el.timer.textContent = formatTime(state.challenge.duration);
    setTopicDisplays(state.challenge.text);
    return;
  }
  // A tapped daily-plan prompt wins: the round uses that exact prompt.
  if (state.planChallenge) {
    const item = state.planChallenge;
    state.planChallenge = null;
    const duration = effectiveDuration();
    state.challenge = {
      mode: item.mode,
      difficulty: item.difficulty || el.difficulty.value,
      duration,
      text: item.text,
      label: prompts[item.mode].label,
      planDate: localDayKey(new Date())
    };
    state.remaining = duration;
    el.timer.textContent = formatTime(duration);
    setTopicDisplays(item.text);
    return;
  }
  // A picked question pack draws from the pack's fixed list, not the pool.
  const pack = getActivePack();
  if (pack && !forceMode) {
    const duration = effectiveDuration();
    const difficulty = forceDifficulty || el.difficulty.value;
    const draw = window.SpeakUpPacks.packPromptAt(pack, difficulty, packCursor(pack.id, difficulty));
    const text = draw?.text || pack.prompts[0];
    state.challenge = {
      mode: pack.mode,
      difficulty,
      duration,
      text,
      label: pack.label,
      packId: pack.id,
      packText: text
    };
    state.remaining = duration;
    el.timer.textContent = formatTime(duration);
    setTopicDisplays(text);
    return;
  }
  const mode = forceMode || el.mode.value;
  const difficulty = forceDifficulty || el.difficulty.value;
  const duration = effectiveDuration();
  const text = pick(prompts[mode][difficulty]);

  state.challenge = {
    mode,
    difficulty,
    duration,
    text,
    label: prompts[mode].label
  };
  state.remaining = duration;
  el.timer.textContent = formatTime(duration);
  setTopicDisplays(text);
}

function setTopicDisplays(text) {
  if (el.prepTopic) el.prepTopic.textContent = text;
  if (el.speakTopic) el.speakTopic.textContent = text;
}

function formatTime(seconds) {
  const min = String(Math.floor(seconds / 60)).padStart(2, "0");
  const sec = String(seconds % 60).padStart(2, "0");
  return `${min}:${sec}`;
}

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

async function primeMicrophone() {
  if (state.mediaStream) return true;
  try {
    state.mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    return true;
  } catch {
    state.mediaStream = null;
    return false;
  }
}

function releaseMicrophone() {
  if (state.isRecording) return;
  if (state.mediaStream) {
    state.mediaStream.getTracks().forEach((track) => track.stop());
    state.mediaStream = null;
  }
}

// In-page setup feedback. START must always visibly do something: a missing
// pick or a blocked mic shows a message on the Setup screen itself, never a
// silent return and never a bare window.alert.
function setSetupStatus(message, isError = false) {
  if (el.setupStatus) {
    el.setupStatus.textContent = message || "";
    el.setupStatus.classList.toggle("is-error", Boolean(isError && message));
  }
  if (el.startWithoutMic) el.startWithoutMic.hidden = true;
}

function showMicFallback(message) {
  setSetupStatus(message, true);
  if (el.startWithoutMic) el.startWithoutMic.hidden = false;
}

// Upfront no-API-key warning: if the deployment has no transcription key,
// say so on the practice setup screen before anyone records. In-page note
// only — never window.alert. A failed check just leaves the note hidden;
// the transcribe call itself still reports the real error afterwards.
async function checkTranscriptionKey() {
  if (!el.transcriptionKeyNote) return;
  try {
    const response = await fetch("/api/status");
    if (!response.ok) return;
    const status = await response.json().catch(() => ({}));
    el.transcriptionKeyNote.hidden = status.transcriptionConfigured !== false;
  } catch { /* Note stays hidden; recording will surface the real error. */ }
}

// First-time-guest onboarding tour: shown once, only to guests, explaining
// Practice vs Interview. "Seen" persists in localStorage; the Profile page
// offers a replay.
const TOUR_SEEN_KEY = "speakup-onboarding-tour-seen-v1";
function hasSeenOnboardingTour() {
  try { return localStorage.getItem(TOUR_SEEN_KEY) === "1"; } catch { return true; }
}
function markOnboardingTourSeen() {
  try { localStorage.setItem(TOUR_SEEN_KEY, "1"); } catch { /* Show again next visit. */ }
}
let tourReturnFocus = null;
function tourFocusables() {
  return [...(el.onboardingTour?.querySelectorAll("button, a[href], input, select, textarea, [tabindex]:not([tabindex='-1'])") || [])]
    .filter((node) => !node.disabled && node.offsetParent !== null);
}
function showOnboardingTour() {
  if (!el.onboardingTour || !el.onboardingTour.hidden) return;
  tourReturnFocus = document.activeElement;
  el.onboardingTour.hidden = false;
  el.tourDismiss?.focus();
}
function dismissOnboardingTour() {
  if (!el.onboardingTour || el.onboardingTour.hidden) return;
  el.onboardingTour.hidden = true;
  markOnboardingTourSeen();
  if (tourReturnFocus?.focus) tourReturnFocus.focus();
  tourReturnFocus = null;
}
function maybeShowOnboardingTour() {
  if (signedInToCloud || !guestAccessGranted || hasSeenOnboardingTour()) return;
  let splashSeen = false;
  try { splashSeen = localStorage.getItem(SPLASH_SEEN_KEY) === "1"; } catch { splashSeen = true; }
  const delay = splashSeen ? 300 : 3400;
  window.setTimeout(() => {
    if (!hasSeenOnboardingTour() && guestAccessGranted && !document.body.classList.contains("auth-gate")) showOnboardingTour();
  }, delay);
}
// Version stamp: version.json is the single source of truth, updated per
// release (or by the build step). Fills every [data-version-stamp] element;
// if the fetch fails the static fallback text in the HTML stays.
async function loadVersionStamp() {
  try {
    const response = await fetch("./version.json", { cache: "no-store" });
    if (!response.ok) return;
    const info = await response.json().catch(() => null);
    if (!info?.version || !info?.buildDate) return;
    const label = `Version ${info.version} · built ${info.buildDate}`;
    document.querySelectorAll("[data-version-stamp]").forEach((node) => { node.textContent = label; });
  } catch { /* Keep the static fallback stamp. */ }
}
checkTranscriptionKey();
restoreProbeSetting();
loadVersionStamp();
el.tourDismiss?.addEventListener("click", dismissOnboardingTour);
el.showTourAgain?.addEventListener("click", showOnboardingTour);
el.onboardingTour?.addEventListener("click", (event) => {
  if (event.target === el.onboardingTour) dismissOnboardingTour();
});
// Focus trap lives on document so Escape/Tab still work after focus
// somehow leaves the card; focus is restored on dismiss.
document.addEventListener("keydown", (event) => {
  if (!el.onboardingTour || el.onboardingTour.hidden) return;
  if (event.key === "Escape") { event.preventDefault(); dismissOnboardingTour(); return; }
  if (event.key !== "Tab") return;
  const focusables = tourFocusables();
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (event.shiftKey && (document.activeElement === first || !el.onboardingTour.contains(document.activeElement))) {
    event.preventDefault(); last.focus();
  } else if (!event.shiftKey && (document.activeElement === last || !el.onboardingTour.contains(document.activeElement))) {
    event.preventDefault(); first.focus();
  }
});

function setStartBusy(busy) {
  if (!el.startSession) return;
  el.startSession.disabled = busy || !setupReady();
  el.startSession.textContent = busy ? "Starting…" : "Start";
}

function stopTypedTimer() {
  if (state.typedTimerId) clearInterval(state.typedTimerId);
  state.typedTimerId = null;
}
function startTypedTimer() {
  stopTypedTimer();
  state.typedTimerId = setInterval(() => {
    if (!state.typedOnly) { stopTypedTimer(); return; }
    state.remaining -= 1;
    if (el.timer) el.timer.textContent = formatTime(Math.max(state.remaining, 0));
    if (state.storyRound) updateStoryLive();
    if (state.presRound) updatePresLive();
    if (state.drill) updateDrillLive(el.typedTranscript?.value || "");
    if (state.remaining <= 0) {
      stopTypedTimer();
      const typed = el.typedTranscript?.value.trim() || "";
      if (typed) {
        if (el.transcript) el.transcript.value = typed;
        evaluateCurrentSpeech();
      } else {
        if (el.recordingState) el.recordingState.textContent = "Time up";
        if (el.typedAnswerError) el.typedAnswerError.textContent = "Time is up — type your answer and press Evaluate, or go back to setup.";
        el.typedTranscript?.focus();
      }
    }
  }, 1000);
}
function clearTypedMode() {
  stopTypedTimer();
  state.typedOnly = false;
  document.body.classList.remove("typed-mode");
  if (el.typedAnswer) el.typedAnswer.hidden = true;
  if (el.typedAnswerError) el.typedAnswerError.textContent = "";
  // The drill panel is shown again by showDrillLive() when a drill round
  // starts; hiding it here keeps a finished typed drill from leaking its
  // panel into the next round.
  if (el.drillLive) el.drillLive.hidden = true;
  hideStoryLive();
}

async function beginSession() {
  clearTypedMode();
  clearDrill();
  state.liveCoach = null;
  // Story rounds carry their own format/time; no generic picks needed.
  const isStory = Boolean(state.storyChallenge);
  const isPres = Boolean(state.presChallenge);
  if (!isStory) state.storyRound = null;
  if (!isPres) state.presRound = null;
  if (!isStory && !isPres && !setupReady()) {
    setSetupStatus("Pick a difficulty, a section, and a time first.", true);
    return;
  }
  setSetupStatus("Checking your microphone…");
  if (isStory && el.storySetupStatus) el.storySetupStatus.textContent = "Checking your microphone…";
  if (isPres && el.presSetupStatus) el.presSetupStatus.textContent = "Checking your microphone…";
  setStartBusy(true);
  if (el.startStory) el.startStory.disabled = true;
  if (el.startPres) el.startPres.disabled = true;
  generateChallenge();
  const micReady = await primeMicrophone();
  if (!micReady) {
    setStartBusy(false);
    if (el.startStory) el.startStory.disabled = false;
    if (el.startPres) el.startPres.disabled = false;
    if (state.challenge?.planDate) state.planChallenge = state.challenge;
    if (isPres) {
      state.presChallenge = state.challenge;
      if (!el.setup.classList.contains("active")) showPage("presentation");
      if (el.presSetupStatus) el.presSetupStatus.textContent = "Microphone is unavailable or blocked. Type instead below, or allow the mic and press Start presenting again.";
      if (el.presStartWithoutMic) el.presStartWithoutMic.hidden = false;
      return;
    }
    if (isStory) {
      // Keep the built story so the typed fallback tells the same one.
      state.storyChallenge = state.challenge;
      if (!el.setup.classList.contains("active")) showPage("storytelling");
      if (el.storySetupStatus) el.storySetupStatus.textContent = "Microphone is unavailable or blocked. Type your story instead below, or allow the mic and press Start story again.";
      if (el.storyStartWithoutMic) el.storyStartWithoutMic.hidden = false;
      return;
    }
    if (!el.setup.classList.contains("active")) showPage("setup");
    showMicFallback("Microphone is unavailable or blocked. You can still practice by typing your answer — continue without a mic below, or allow the mic and press Start again.");
    return;
  }
  setSetupStatus("");
  if (el.storySetupStatus) el.storySetupStatus.textContent = "";
  if (el.presSetupStatus) el.presSetupStatus.textContent = "";
  if (el.storyStartWithoutMic) el.storyStartWithoutMic.hidden = true;
  if (el.presStartWithoutMic) el.presStartWithoutMic.hidden = true;
  setStartBusy(false);
  if (el.startStory) el.startStory.disabled = false;
  if (el.startPres) el.startPres.disabled = false;

  let started = false;
  const go = () => {
    if (started) return;
    started = true;
    getSfxContext();
    el.setup.classList.remove("is-leaving");
    showPage("tumbler");
    runTumbler();
  };

  if (reducedMotion() || !el.setup.classList.contains("active")) {
    go();
    return;
  }

  el.setup.classList.add("is-leaving");
  const generation = state.flowGeneration;
  const finish = () => {
    el.setup.removeEventListener("animationend", finish);
    if (generation !== state.flowGeneration) { el.setup.classList.remove("is-leaving"); return; }
    go();
  };
  el.setup.addEventListener("animationend", finish);
  window.setTimeout(finish, 500);
}

// Mic-free practice: reuse the existing manual-transcript evaluation path
// (evaluateCurrentSpeech reads #transcript). The typed answer is shown on the
// speaking screen and fed into #transcript only when the user evaluates it.
function beginTypedSession() {
  if (!state.drill && !state.storyChallenge && !state.presChallenge && !setupReady()) {
    setSetupStatus("Pick a difficulty, a section, and a time first.", true);
    return;
  }
  // Typed rounds have no live mic signals, so no live-coach run exists
  // for them; clear any stale timeline from an abandoned mic round.
  state.liveCoach = null;
  // A drill keeps its own prompt: the typed fallback must not regenerate a
  // practice challenge and lose the drill.
  if (state.storyChallenge || state.presChallenge) {
    generateChallenge();
  } else if (state.drill) {
    state.challenge = {
      mode: "drill",
      difficulty: "Medium",
      duration: state.drill.duration,
      text: pick(state.drill.prompts),
      label: `Drill · ${state.drill.name}`
    };
  } else {
    // Always regenerate: the user may have changed picks after a failed mic
    // attempt, and the challenge must match the current setup.
    generateChallenge();
  }
  state.typedOnly = true;
  state.startedAt = Date.now();
  state.remaining = state.challenge.duration;
  setSetupStatus("");
  if (el.typedTranscript) el.typedTranscript.value = "";
  if (el.transcript) el.transcript.value = "";
  document.body.classList.add("typed-mode");
  setTopicDisplays(state.challenge.text);
  if (el.timer) el.timer.textContent = formatTime(state.challenge.duration);
  if (el.recordingState) {
    el.recordingState.textContent = "Typing mode";
    el.recordingState.classList.remove("recording");
  }
  if (el.typedAnswer) el.typedAnswer.hidden = false;
  showPage("speaking");
  startTypedTimer();
  // A drill keeps its live panel while typing, too: the filler count and
  // structure steps are read from the typed text as it is written. The
  // pace meter is replaced by a typed note (see updateDrillLive).
  showStoryLive();
  showPresLive();
  showPresLive();
  if (state.drill) showDrillLive();
  if (el.typedTranscript) {
    el.typedTranscript.oninput = () => {
      if (state.drill) updateDrillLive(el.typedTranscript.value);
      if (state.storyRound) {
        // Chips auto-check from typed text too (transcriptTarget is the
        // hidden mic transcript, so mirror typed text into it first).
        if (el.transcript) el.transcript.value = el.typedTranscript.value;
        updateStoryLive();
      }
    };
    if (state.drill) updateDrillLive(el.typedTranscript.value);
  }
  if (el.typedTranscript) el.typedTranscript.focus();
}

function exitTypedMode() {
  clearTypedMode();
  showPage("setup");
}

// ==========================================
// Web Audio API Sound Effects
// ==========================================
let sfxAudioCtx = null;
let sfxIdleTimer = 0;

function scheduleSfxIdleSuspend(holdMs) {
  window.clearTimeout(sfxIdleTimer);
  sfxIdleTimer = window.setTimeout(() => {
    // Release the audio session when UI sounds are done so the phone does
    // not keep treating SpeakUp as the active media app.
    if (sfxAudioCtx?.state === "running") sfxAudioCtx.suspend().catch(() => {});
    clearMediaSession();
  }, holdMs);
}

function getSfxContext(holdMs = 1800) {
  try {
    setAudioSessionType("ambient");
    if (!sfxAudioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        sfxAudioCtx = new AudioCtx();
      }
    }
    if (sfxAudioCtx && sfxAudioCtx.state === "suspended") {
      sfxAudioCtx.resume().catch(() => {});
    }
    if (sfxAudioCtx) scheduleSfxIdleSuspend(holdMs);
    return sfxAudioCtx;
  } catch {
    return null;
  }
}

// 1. Tumbler rolling sound: realistic ratchet/slot-wheel mechanical clicks that decelerate smoothly
let tumblerSoftClipCurve = null;

function getTumblerSoftClipCurve() {
  if (tumblerSoftClipCurve) return tumblerSoftClipCurve;
  const points = 2048;
  const curve = new Float32Array(points);
  for (let i = 0; i < points; i += 1) {
    const x = (i * 2) / (points - 1) - 1;
    const magnitude = Math.abs(x);
    const softened = magnitude < 0.62
      ? magnitude
      : 0.62 + 0.38 * Math.tanh((magnitude - 0.62) / 0.2);
    curve[i] = Math.sign(x) * softened;
  }
  tumblerSoftClipCurve = curve;
  return curve;
}

function playTumblerRollSound(durationMs = 4000) {
  const ctx = getSfxContext(durationMs + 600);
  if (!ctx) return;

  try {
    const startTime = ctx.currentTime;
    const durationSec = durationMs / 1000;
    const endTime = startTime + durationSec;

    let when = startTime;
    let step = 0.055; // 55ms rapid start

    while (when < endTime - 0.15) {
      const progress = (when - startTime) / durationSec;
      scheduleMechanicalClick(ctx, when, progress, false);
      // Decelerate naturally like a spinning mechanical wheel
      step = 0.055 + Math.pow(progress, 2.8) * 0.42;
      when += step;
    }

    // Final satisfying latch lock click right when stopping
    scheduleMechanicalClick(ctx, endTime - 0.08, 1, true);
  } catch {}
}

function scheduleMechanicalClick(ctx, when, progress, isFinal) {
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    filter.type = "bandpass";
    // Keep the click's brighter harmonics present so the roll reads clearly at normal volume.
    filter.frequency.setValueAtTime(isFinal ? 720 : 1280 - progress * 430, when);
    filter.Q.setValueAtTime(isFinal ? 4.2 : 3.1, when);

    osc.type = isFinal ? "triangle" : "sawtooth";
    osc.frequency.setValueAtTime(isFinal ? 180 : 420 - progress * 180, when);
    osc.frequency.exponentialRampToValueAtTime(70, when + (isFinal ? 0.06 : 0.024));

    // Let the roll stay audible as it decelerates, with a stronger latch at the end.
    const vol = isFinal ? 2 : Math.max(0.55, 1.55 * (1 - progress * 0.18));
    gain.gain.setValueAtTime(vol, when);
    gain.gain.exponentialRampToValueAtTime(0.001, when + (isFinal ? 0.085 : 0.026));

    osc.connect(filter);
    filter.connect(gain);
    const softClip = ctx.createWaveShaper();
    softClip.curve = getTumblerSoftClipCurve();
    softClip.oversample = "4x";
    gain.connect(softClip);
    softClip.connect(ctx.destination);

    osc.start(when);
    osc.stop(when + (isFinal ? 0.06 : 0.025));
  } catch {}
}

// 2. Stopwatch countdown timer sound:
// For 10 down to 4: crisp woodblock / digital stopwatch tick
// For 3, 2, 1: urgent warning countdown beep
function playCountdownTick(isLow = false) {
  const ctx = getSfxContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    if (isLow) {
      // High-pitched warning countdown beep (for 3, 2, 1)
      osc.type = "sine";
      osc.frequency.setValueAtTime(1250, now);
      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.13);
    } else {
      // Crisp stopwatch click / tick (for 10 down to 4)
      osc.type = "sine";
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.exponentialRampToValueAtTime(240, now + 0.032);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.038);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.042);
    }
  } catch {}
}

// 3. Start speaking sound effect: "TING!" boxing bell / resonant chime buzzer
function playStartChime() {
  const ctx = getSfxContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    // Layered resonant bell harmonics for a crisp, punchy "TING!"
    const frequencies = [1046.5, 2093.0, 3135.9]; // C6 + octave + 5th overtone
    const volumes = [0.42, 0.26, 0.14];
    const decays = [1.25, 0.85, 0.45];

    frequencies.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = idx === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(volumes[idx], now + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + decays[idx]);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + decays[idx] + 0.05);
    });
  } catch {}
}

// A short rising brass-like fanfare gives the main Start action a clear cue.
function playGrandStartButtonSound() {
  const ctx = getSfxContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;

    // Soft low-end impact, kept short so the transition still feels immediate.
    const thump = ctx.createOscillator();
    const thumpGain = ctx.createGain();
    thump.type = "sine";
    thump.frequency.setValueAtTime(118, now);
    thump.frequency.exponentialRampToValueAtTime(54, now + 0.16);
    thumpGain.gain.setValueAtTime(0.22, now);
    thumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    thump.connect(thumpGain);
    thumpGain.connect(ctx.destination);
    thump.start(now);
    thump.stop(now + 0.19);

    // Three quick ascending notes make it feel like a confident "let's go".
    [392, 523.25, 783.99].forEach((frequency, index) => {
      const onset = now + index * 0.075;
      const oscillator = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      oscillator.type = "triangle";
      oscillator.frequency.setValueAtTime(frequency, onset);
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(2200, onset);
      gain.gain.setValueAtTime(0.001, onset);
      gain.gain.linearRampToValueAtTime(index === 2 ? 0.16 : 0.12, onset + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, onset + (index === 2 ? 0.34 : 0.22));
      oscillator.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      oscillator.start(onset);
      oscillator.stop(onset + (index === 2 ? 0.36 : 0.24));
    });
  } catch {}
}

// The hold-to-switch transition gets its own rising/falling, voice-like synth cue.
function playModeShiftSweep(direction) {
  const ctx = getSfxContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const rising = direction === "to-int";
    const voice = ctx.createOscillator();
    const formant = ctx.createBiquadFilter();
    const voiceGain = ctx.createGain();
    voice.type = "triangle";
    voice.frequency.setValueAtTime(rising ? 145 : 560, now);
    voice.frequency.exponentialRampToValueAtTime(rising ? 560 : 145, now + 0.9);
    formant.type = "bandpass";
    formant.frequency.setValueAtTime(rising ? 420 : 1080, now);
    formant.frequency.exponentialRampToValueAtTime(rising ? 1080 : 420, now + 0.82);
    formant.Q.setValueAtTime(1.1, now);
    voiceGain.gain.setValueAtTime(0.001, now);
    voiceGain.gain.linearRampToValueAtTime(0.58, now + 0.12);
    voiceGain.gain.setValueAtTime(0.5, now + 0.55);
    voiceGain.gain.exponentialRampToValueAtTime(0.001, now + 0.92);
    voice.connect(formant);
    formant.connect(voiceGain);
    voiceGain.connect(ctx.destination);
    voice.start(now);
    voice.stop(now + 0.94);

    const harmony = ctx.createOscillator();
    const harmonyGain = ctx.createGain();
    harmony.type = "sine";
    harmony.frequency.setValueAtTime(rising ? 218 : 650, now);
    harmony.frequency.exponentialRampToValueAtTime(rising ? 650 : 218, now + 0.86);
    harmonyGain.gain.setValueAtTime(0.001, now);
    harmonyGain.gain.linearRampToValueAtTime(0.17, now + 0.16);
    harmonyGain.gain.exponentialRampToValueAtTime(0.001, now + 0.88);
    harmony.connect(harmonyGain);
    harmonyGain.connect(ctx.destination);
    harmony.start(now);
    harmony.stop(now + 0.9);
  } catch {}
}

function playModeShiftPop(landing = false) {
  const ctx = getSfxContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const impact = ctx.createOscillator();
    const impactGain = ctx.createGain();
    impact.type = "sine";
    impact.frequency.setValueAtTime(landing ? 250 : 175, now);
    impact.frequency.exponentialRampToValueAtTime(landing ? 95 : 62, now + 0.13);
    impactGain.gain.setValueAtTime(landing ? 0.32 : 0.68, now);
    impactGain.gain.exponentialRampToValueAtTime(0.001, now + (landing ? 0.13 : 0.19));
    impact.connect(impactGain);
    impactGain.connect(ctx.destination);
    impact.start(now);
    impact.stop(now + 0.2);

    const snap = ctx.createOscillator();
    const snapGain = ctx.createGain();
    snap.type = "triangle";
    snap.frequency.setValueAtTime(landing ? 620 : 760, now);
    snap.frequency.exponentialRampToValueAtTime(landing ? 280 : 240, now + 0.055);
    snapGain.gain.setValueAtTime(landing ? 0.1 : 0.2, now);
    snapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
    snap.connect(snapGain);
    snapGain.connect(ctx.destination);
    snap.start(now);
    snap.stop(now + 0.08);
  } catch {}
}

// 4. Button click: original digital sample decoded into a Web Audio buffer.
// Never an <audio> element — media elements claim audio focus and duck other
// apps (Spotify); an ambient Web Audio buffer mixes instead.
let lastClickSoundTime = 0;
const BUTTON_CLICK_SRC = "./ksjsbwuil-digital-click-3-513897.mp3";
let buttonClickBuffer = null;
let buttonClickBufferLoading = null;

function loadButtonClickBuffer(ctx) {
  if (buttonClickBuffer || buttonClickBufferLoading) return;
  buttonClickBufferLoading = fetch(BUTTON_CLICK_SRC)
    .then((response) => (response.ok ? response.arrayBuffer() : Promise.reject(new Error("click sample"))))
    .then((bytes) => ctx.decodeAudioData(bytes))
    .then((buffer) => { buttonClickBuffer = buffer; })
    .catch(() => { /* Synthetic fallback below still plays. */ })
    .finally(() => { buttonClickBufferLoading = null; });
}

function playButtonClickSound() {
  const now = performance.now();
  if (now - lastClickSoundTime < 30) return;
  lastClickSoundTime = now;
  const ctx = getSfxContext(900);
  if (!ctx) return;
  loadButtonClickBuffer(ctx);
  try {
    const gain = ctx.createGain();
    gain.connect(ctx.destination);
    if (buttonClickBuffer) {
      const source = ctx.createBufferSource();
      source.buffer = buttonClickBuffer;
      gain.gain.setValueAtTime(0.32, ctx.currentTime);
      source.connect(gain);
      source.start();
      return;
    }
    // First click before the sample decodes: short quiet synthetic tick.
    const osc = ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(1560, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(820, ctx.currentTime + 0.04);
    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.045);
    osc.connect(gain);
    osc.start();
    osc.stop(ctx.currentTime + 0.05);
  } catch {}
}

// ==========================================
// Tumbler & Prep Flow
// ==========================================
function clearTumblerTimers() {
  (state.tumblerTimers || []).forEach((id) => clearTimeout(id));
  state.tumblerTimers = [];
}
function runTumbler() {
  backgroundMusic.pauseFor("tumbler");
  clearTumblerTimers();
  const generation = state.flowGeneration;
  const stillCurrent = () => generation === state.flowGeneration
    && document.querySelector("#tumbler.active");
  if (state.tumblerFrame) cancelAnimationFrame(state.tumblerFrame);
  const challenge = state.challenge;
  const pack = challenge.packId ? window.SpeakUpPacks?.getPack(challenge.packId) : null;
  const pool = state.drill ? [...state.drill.prompts]
    : challenge.mode === "presentation" ? [challenge.text]
    : challenge.storyPool?.length ? [...challenge.storyPool]
    : pack ? [...pack.prompts]
    : [...prompts[challenge.mode][effectiveDifficulty()]];
  const winner = challenge.text;
  const others = pool.filter((item) => item !== winner);

  const N = 30;
  const reel = [];
  for (let i = 0; i < N - 2; i += 1) {
    reel.push(others.length ? others[i % others.length] : winner);
  }
  const winIdx = N - 2;
  reel.push(winner);
  reel.push(others.length ? others[0] : winner);

  el.tumblerTrack.style.transition = "none";
  el.tumblerTrack.style.transform = "translateY(0)";
  el.tumblerTrack.innerHTML = reel
    .map((item, idx) => `<div class="item" id="reelItem${idx}">${escapeHtml(item)}</div>`)
    .join("");
  el.tumblerHint.textContent = "Spinning a prompt…";

  // Force layout to calculate exact row height
  void el.tumblerTrack.offsetWidth;
  const firstItem = el.tumblerTrack.querySelector(".item");
  const rowHeight = firstItem ? firstItem.offsetHeight : 78;
  const target = -(winIdx - 1) * rowHeight;

  // Play tumbler rolling mechanical sound effect
  playTumblerRollSound(4000);

  if (reducedMotion()) {
    el.tumblerTrack.style.transform = `translateY(${target}px)`;
    const winItem = document.getElementById(`reelItem${winIdx}`);
    if (winItem) winItem.classList.add("win");
    el.tumblerHint.textContent = "Your topic";
    state.tumblerTimers.push(window.setTimeout(() => { if (stillCurrent()) startPrepare(); }, 600));
    return;
  }

  // Smooth slot-machine reel spin with cubic-bezier over 4s
  el.tumblerTrack.style.transition = "transform 4s cubic-bezier(.12, .72, .14, 1)";
  el.tumblerTrack.style.transform = `translateY(${target}px)`;

  state.tumblerTimers.push(window.setTimeout(() => {
    if (!stillCurrent()) return;
    const winItem = document.getElementById(`reelItem${winIdx}`);
    if (winItem) winItem.classList.add("win");
    el.tumblerHint.textContent = "Your topic";
  }, 3900));

  state.tumblerTimers.push(window.setTimeout(() => {
    if (stillCurrent()) startPrepare();
  }, 5000));
}

function startPrepare() {
  showPage("prepare");
  backgroundMusic.resumeFrom("tumbler");
  setTopicDisplays(state.challenge.text);
  const isStory = state.challenge?.mode === "story";
  if (el.storyBeats) el.storyBeats.hidden = !isStory;
  if (el.prepSkip) el.prepSkip.hidden = false;
  if (el.prepDrillGoal) {
    if (state.drill) {
      el.prepDrillGoal.textContent = `Drill goal: ${state.drill.goal}`;
      el.prepDrillGoal.hidden = false;
    } else {
      el.prepDrillGoal.hidden = true;
    }
  }
  const prepSeconds = isStory ? STORY_PREP_SECONDS : PREP_SECONDS;
  let remaining = prepSeconds;
  el.prepCount.textContent = String(remaining);
  el.prepCount.classList.remove("low");

  if (el.prepBar) {
    el.prepBar.style.transition = "none";
    el.prepBar.style.transform = "scaleX(1)";
    void el.prepBar.offsetWidth;
    el.prepBar.style.transition = `transform ${prepSeconds}s linear`;
    el.prepBar.style.transform = "scaleX(0)";
  }

  // Initial countdown tick sound
  playCountdownTick(false);

  clearInterval(state.prepId);
  const generation = state.flowGeneration;
  state.prepId = setInterval(() => {
    if (generation !== state.flowGeneration || !document.querySelector("#prepare.active")) {
      clearInterval(state.prepId);
      return;
    }
    remaining -= 1;
    el.prepCount.textContent = String(Math.max(remaining, 0));
    if (remaining <= 3) {
      el.prepCount.classList.add("low");
    } else {
      el.prepCount.classList.remove("low");
    }

    if (remaining > 0) {
      playCountdownTick(remaining <= 3);
    } else {
      clearInterval(state.prepId);
      // Play the "TING!" start bell buzzer chime sound
      playStartChime();
      beginSpeaking();
    }
  }, 1000);
}

async function beginSpeaking() {
  showPage("speaking");
  setTopicDisplays(state.challenge.text);
  showStoryLive();
  showPresLive();
  showDrillLive();
  showLiveCoach();
  await startRecording();
}

async function startRecording() {
  stopActivePlayback();
  const interviewSession = state.interview;
  const interviewRecording = Boolean(state.interview && ["requesting_microphone", "recording"].includes(state.interview.status));
  let interviewStreamAcquired = null;
  transcriptTarget().value = "";
  state.audioChunks = [];
  state.audioBlob = null;
  state.autoEvaluateAfterStop = false;
  // Fresh pause capture for this attempt. Interview answers share one
  // session, so interview recordings keep accumulating until the session
  // starts over (reset where the interview starts instead).
  if (!interviewRecording) {
    state.pauseSamples = [];
    state.pauseSilenceSince = null;
  }
  state.startedAt = Date.now();
  state.remaining = interviewRecording ? state.interview.answerLimit : state.challenge.duration;
  state.isRecording = !interviewRecording;
  if (!interviewRecording) {
    setRecordingUi(true);
    startTimer();
  }

  try {
    if (!state.mediaStream) {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (interviewRecording && (state.interview !== interviewSession || state.interview.status !== "requesting_microphone")) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }
      state.mediaStream = stream;
      if (interviewRecording) interviewStreamAcquired = stream;
    }
    const mimeType = pickRecorderMimeType();
    state.recorder = mimeType
      ? new MediaRecorder(state.mediaStream, { mimeType })
      : new MediaRecorder(state.mediaStream);

    state.recorder.addEventListener("dataavailable", (event) => {
      if (event.data && event.data.size > 0) state.audioChunks.push(event.data);
    });
    state.recorder.addEventListener("stop", async () => {
      stopWaveform();
      if (state.mediaStream) {
        state.mediaStream.getTracks().forEach((track) => track.stop());
        state.mediaStream = null;
      }
      const type = state.recorder.mimeType || mimeType || "audio/webm";
      if (state.interview?.status === "interview_complete") {
        state.audioChunks = [];
        state.audioBlob = null;
        state.recorder = null;
        return;
      }
      state.audioBlob = new Blob(state.audioChunks, { type });
      if (state.interview?.status === "transcribing" && state.audioBlob.size) {
        // Keep this turn's audio on this device only, keyed by session and
        // turn index (the turn is appended to interview.turns after
        // evaluation, so turns.length is this turn's index right now).
        const turnKey = `${state.interview.sessionId}:turn-${state.interview.turns.length}`;
        state.interview.pendingAudioKey = turnKey;
        saveRecording(turnKey, state.audioBlob);
      }
      if (state.interview?.status === "transcribing") await transcribeInterviewAudio();
      else if (!state.interview || state.interview.status === "interview_complete") await transcribeRecordedAudio(state.autoEvaluateAfterStop);
      state.recorder = null;
    });
    state.recorder.start(1000);
    if (interviewRecording) {
      state.interview.answerStartedAt = Date.now();
      transitionInterview("recording");
      resetInterviewProbes();
      state.isRecording = true;
      startWaveform(state.mediaStream);
      startSpeechRecognition();
      setRecordingUi(true);
      startTimer();
    } else {
      startWaveform(state.mediaStream);
      startSpeechRecognition();
    }
  } catch (error) {
    if (interviewRecording && state.interview !== interviewSession) {
      interviewStreamAcquired?.getTracks().forEach((track) => track.stop());
      if (state.mediaStream === interviewStreamAcquired) state.mediaStream = null;
      return;
    }
    state.isRecording = false;
    stopWaveform();
    if (interviewRecording) {
      state.interview.retryAction = "record";
      transitionInterview("error");
      showRoomError("Microphone access is unavailable. Check browser permission and try recording again — or type your answer instead, or skip this question.");
      renderInterviewRoom();
      releaseMicrophone();
      return;
    }
    appendNotice("Microphone access was blocked. You can still type or paste a transcript.");
    stopRecording(true);
  }
}

function pickRecorderMimeType() {
  if (typeof MediaRecorder === "undefined" || !MediaRecorder.isTypeSupported) return "";
  const candidates = [
    "audio/webm;codecs=opus",
    "audio/webm",
    "audio/mp4",
    "audio/ogg;codecs=opus"
  ];
  return candidates.find((type) => MediaRecorder.isTypeSupported(type)) || "";
}

function startWaveform(stream) {
  stopWaveform();

  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  const waveform = state.interview && state.interview.status === "recording" ? el.roomWaveform : el.waveform;
  if (!AudioContextClass || !waveform) return;

  const audioContext = new AudioContextClass();
  const analyser = audioContext.createAnalyser();
  analyser.fftSize = 256;
  analyser.smoothingTimeConstant = 0.7;
  audioContext.createMediaStreamSource(stream).connect(analyser);

  if (audioContext.state === "suspended") {
    audioContext.resume().catch(() => {});
  }

  state.audioContext = audioContext;
  state.analyser = analyser;
  state.waveformBars = [...waveform.querySelectorAll("span")];
  state.waveformLevels = state.waveformBars.map(() => 0.5);

  const frequencyData = new Uint8Array(analyser.frequencyBinCount);

  const tick = () => {
    if (!state.analyser) return;

    state.analyser.getByteFrequencyData(frequencyData);
    const barCount = state.waveformBars.length;
    const usableBins = Math.max(8, Math.floor(frequencyData.length * 0.45));
    let levelTotal = 0;

    for (let index = 0; index < barCount; index += 1) {
      const start = Math.floor((index / barCount) * usableBins);
      const end = Math.max(start + 1, Math.floor(((index + 1) / barCount) * usableBins));
      let sum = 0;
      for (let bin = start; bin < end; bin += 1) sum += frequencyData[bin];
      levelTotal += sum;
      const average = sum / (end - start);
      // Normal speech sat far below the old /180 knee, so bars barely
      // moved ("decorative tiny squares"). Amplify normal levels and
      // keep a visible idle floor while live.
      const normalized = Math.min(1, Math.pow(average / 85, 0.7));
      const target = 0.5 + normalized * 2.7;
      state.waveformLevels[index] += (target - state.waveformLevels[index]) * 0.55;
      state.waveformBars[index].style.transform = `scaleY(${state.waveformLevels[index].toFixed(3)})`;
    }

    // Pause tracking reuses the mic level the waveform already samples:
    // a stretch below the silence level counts as a pause once speech
    // resumes. A silence still open when recording stops is discarded.
    trackPauseSample(levelTotal / usableBins);

    state.waveformFrameId = requestAnimationFrame(tick);
  };

  state.waveformFrameId = requestAnimationFrame(tick);
}

function trackPauseSample(meanLevel) {
  const now = performance.now();
  if (meanLevel < PAUSE_SILENCE_LEVEL) {
    if (state.pauseSilenceSince === null) state.pauseSilenceSince = now;
    // Live coach: a silence that stretches on gets one "keep going" nudge
    // per quiet stretch. The pause itself is still recorded for the
    // post-round analysis by the resume branch below.
    const coach = state.liveCoach;
    if (coach?.active && !coach.pauseNotified) {
      const thresholdMs = (coach.intensity === "standard" ? 2 : 3) * 1000;
      if (now - state.pauseSilenceSince >= thresholdMs) {
        coach.pauseNotified = true;
        noteLiveCoachCandidate("pause", "Long pause — keep going", "Pick up where you left off, or wrap up the point.", "Keep going");
        flushLiveCoachNudges();
      }
    }
    return;
  }
  if (state.pauseSilenceSince === null) return;
  const seconds = (now - state.pauseSilenceSince) / 1000;
  state.pauseSilenceSince = null;
  if (state.liveCoach) state.liveCoach.pauseNotified = false;
  if (seconds >= PAUSE_MIN_SECONDS) state.pauseSamples.push(round1(seconds));
}

function stopWaveform() {
  if (state.waveformFrameId) {
    cancelAnimationFrame(state.waveformFrameId);
    state.waveformFrameId = null;
  }

  // Discard any silence still open when the mic stops: trailing quiet
  // after the last word is not a pause.
  state.pauseSilenceSince = null;

  if (state.audioContext) {
    state.audioContext.close().catch(() => {});
    state.audioContext = null;
  }
  state.analyser = null;

  const bars = state.waveformBars.length
    ? state.waveformBars
    : el.waveform
      ? [...el.waveform.querySelectorAll("span")]
      : [];
  bars.forEach((bar) => {
    bar.style.transform = "scaleY(0.5)";
  });
  state.waveformBars = [];
  state.waveformLevels = [];
}

function startSpeechRecognition() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    if (state.liveCoach) {
      state.liveCoach.transcriptSupported = false;
      showLiveCoachStatus();
    }
    return;
  }

  let finalText = "";
  let restarting = false;

  const recognition = new SpeechRecognition();
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.lang = "en-US";
  state.recognition = recognition;

  recognition.onresult = (event) => {
    let interim = "";
    for (let index = event.resultIndex; index < event.results.length; index += 1) {
      const text = event.results[index][0].transcript;
      if (event.results[index].isFinal) finalText += `${text} `;
      else interim += text;
    }
    const live = `${finalText}${interim}`.trim();
    if (live) {
      transcriptTarget().value = live;
      updateDrillLive(live);
      if (state.interview?.status === "recording") noteInterviewTranscript(live);
      updateLiveCoach(live);
    }
  };

  recognition.onerror = (event) => {
    if (["not-allowed", "service-not-allowed", "network", "audio-capture"].includes(event.error) && state.liveCoach) {
      state.liveCoach.transcriptSupported = false;
      showLiveCoachStatus();
    }
    if (["no-speech", "aborted", "audio-capture"].includes(event.error)) return;
  };

  recognition.onend = () => {
    if (!state.isRecording || restarting) return;
    restarting = true;
    try {
      recognition.start();
    } catch {
      // Ignore restart races while the browser is still closing the session.
    } finally {
      restarting = false;
    }
  };

  try {
    recognition.start();
  } catch {
    if (state.liveCoach) {
      state.liveCoach.transcriptSupported = false;
      showLiveCoachStatus();
    }
    // Live preview is optional; cloud transcription still runs after Stop.
  }
}

function startTimer() {
  clearInterval(state.timerId);
  const interviewRecording = Boolean(state.interview && state.interview.status === "recording");
  const timerTarget = interviewRecording ? el.interviewAnswerTimer : el.timer;
  if (timerTarget) timerTarget.textContent = formatTime(state.remaining);
  state.timerId = setInterval(() => {
    state.remaining -= 1;
    if (timerTarget) timerTarget.textContent = formatTime(Math.max(state.remaining, 0));
    if (state.drill) updateDrillLive();
    if (state.storyRound) updateStoryLive();
    if (state.presRound) updatePresLive();
    if (state.liveCoach?.active) updateLiveCoach();
    if (interviewRecording && state.remaining <= 10 && el.roomRecordingLabel) {
      el.roomRecordingLabel.textContent = `${Math.max(0, state.remaining)} SECONDS LEFT · RECORDING`;
      el.roomRecordingLabel.classList.add("is-warning");
    }
    if (interviewRecording) checkInterviewProbes();
    if (state.remaining <= 0) stopRecording(true);
  }, 1000);
}

function stopRecording(autoEvaluate) {
  clearInterval(state.timerId);
  state.autoEvaluateAfterStop = autoEvaluate;
  const interviewRecording = Boolean(state.interview && state.interview.status === "recording");
  if (interviewRecording) {
    state.interview.recordedAnswerSeconds = Math.max(1, Math.round((Date.now() - state.interview.answerStartedAt) / 1000));
    cancelProbeSpeech();
    hideProbeChip();
    transitionInterview("transcribing");
    if (el.roomStateLabel) el.roomStateLabel.textContent = "Transcribing your answer…";
    if (el.transcriptState) el.transcriptState.textContent = "Finalizing transcript…";
    if (el.roomRecordingLabel) el.roomRecordingLabel.textContent = "TRANSCRIBING";
  }
  state.isRecording = false;
  stopLiveCoach();

  if (state.recognition) {
    const recognition = state.recognition;
    state.recognition = null;
    recognition.onend = null;
    try {
      recognition.stop();
    } catch {
      // Already stopped.
    }
  }

  if (state.recorder && state.recorder.state !== "inactive") {
    if (autoEvaluate && !interviewRecording) showProcessing("Transcribing", "Inking transcript…");
    state.recorder.stop();
  } else {
    stopWaveform();
    if (state.mediaStream) {
      state.mediaStream.getTracks().forEach((track) => track.stop());
      state.mediaStream = null;
    }
    if (interviewRecording) transcribeInterviewAudio();
    else if (autoEvaluate && el.transcript.value.trim()) {
      evaluateCurrentSpeech();
    }
  }
  setRecordingUi(false);
}

function setRecordingUi(isRecording) {
  if (el.stopRecording) el.stopRecording.disabled = !isRecording;
  if (el.startSession) el.startSession.disabled = isRecording || !setupReady();
  if (el.recordingState) {
    el.recordingState.textContent = isRecording ? "On air" : "Ready";
    el.recordingState.classList.toggle("recording", isRecording);
  }
  if (el.waveform) el.waveform.classList.toggle("is-live", isRecording && !(state.interview && state.interview.status === "recording"));
  if (el.roomWaveform) el.roomWaveform.classList.toggle("is-live", isRecording && Boolean(state.interview));
  if (!isRecording && el.roomRecordingLabel) el.roomRecordingLabel.classList.remove("is-warning");
  if (state.interview) renderInterviewRoom();
}

function transcriptTarget() {
  return state.interview && state.interview.status !== "interview_complete" && el.interviewTranscript ? el.interviewTranscript : el.transcript;
}

function appendNotice(message) {
  const current = el.transcript.value.trim();
  el.transcript.value = current ? `${current}\n\n[${message}]` : `[${message}]`;
}

function showProcessing(title, headline) {
  state.processingCancelled = false;
  showPage("processing");
  if (el.processingTitle) el.processingTitle.textContent = title;
  if (el.processingHeadline) el.processingHeadline.textContent = headline;
  if (el.cancelProcessing) el.cancelProcessing.hidden = false;
}

// Visible recovery after transcription/processing failure, routed back
// to the screen the round came from (story/drill/presentation/practice)
// with its typed fallback shown — never a hidden-panel error or a dump
// on Practice setup with the recovery below the fold.
function showRoundRecovery(message) {
  const mode = state.challenge?.mode;
  if (mode === "story") {
    state.storyChallenge = state.challenge;
    showPage("storytelling");
    if (el.storySetupStatus) el.storySetupStatus.textContent = `${message} Your recording could not be transcribed — type your story instead below, or press Start story to retry.`;
    if (el.storyStartWithoutMic) { el.storyStartWithoutMic.hidden = false; el.storyStartWithoutMic.focus(); }
    return;
  }
  if (mode === "presentation") {
    state.presChallenge = state.challenge;
    showPage("presentation");
    if (el.presSetupStatus) el.presSetupStatus.textContent = `${message} Type instead below, or press Start presenting to retry.`;
    if (el.presStartWithoutMic) { el.presStartWithoutMic.hidden = false; el.presStartWithoutMic.focus(); }
    return;
  }
  if (state.drill) {
    showPage("drills");
    if (el.drillsMicFallbackText) el.drillsMicFallbackText.textContent = `${message} You can complete this drill by typing your answer instead.`;
    if (el.drillsMicFallback) el.drillsMicFallback.hidden = false;
    el.drillsTypeInstead?.focus();
    return;
  }
  showPage("practice");
  showMicFallback(`${message} You can type your answer instead below.`);
  el.startWithoutMic?.focus();
}

// Cancel on the Processing screen: abort whatever is in flight and land
// back where the round started with the typed fallback offered.
function cancelProcessing() {
  state.processingCancelled = true;
  state.processingController?.abort();
  state.processingController = null;
  stopTranscribeProgress(false);
  if (el.recordingState) el.recordingState.textContent = "Ready";
  if (el.evaluate) el.evaluate.disabled = false;
  showRoundRecovery("Cancelled — nothing was scored.");
}

function failTranscription(message) {
  stopTranscribeProgress(false);
  if (el.recordingState) el.recordingState.textContent = "Ready";
  if (el.scoreSummary) el.scoreSummary.textContent = message;
  showRoundRecovery(message);
}
async function transcribeRecordedAudio(autoEvaluate) {
  if (!state.audioBlob || state.audioBlob.size === 0) {
    if (autoEvaluate && sanitizeTranscript(el.transcript.value)) {
      evaluateCurrentSpeech();
    } else if (autoEvaluate) {
      failTranscription("No audio was captured. Try Start Speaking again and allow the microphone.");
    }
    return;
  }

  const previewTranscript = sanitizeTranscript(el.transcript.value);
  el.recordingState.textContent = "Transcribing";
  el.transcript.value = previewTranscript;
  showProcessing("Transcribing", "Inking transcript…");
  if (el.scoreSummary) el.scoreSummary.textContent = "Inking your speech bubbles… hold for the reveal!";
  startTranscribeProgress();

  const controller = new AbortController();
  state.processingController = controller;
  const timeoutId = setTimeout(() => controller.abort(), 60000);
  let failureMessage = "";
  try {
    const response = await fetch("/api/transcribe", {
      method: "POST",
      headers: {
        "content-type": state.audioBlob.type || "audio/webm"
      },
      body: state.audioBlob,
      signal: controller.signal
    });
    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
      failureMessage = result.code === "no_api_key"
        ? "Cloud transcription isn't configured on this deployment, so your recording couldn't be transcribed."
        : response.status === 413
          ? "This recording is too large for the upload limit. Try a shorter take."
          : response.status === 504
            ? "Transcription timed out on the hosting service. Try a shorter take, then retry."
            : result.error || `Transcription service returned ${response.status}.`;
    } else {
      const text = (result.text || "").trim();
      if (text) {
        el.transcript.value = text;
        if (el.scoreSummary) el.scoreSummary.textContent = "Transcript unlocked! Scoring your speech.";
      } else {
        failureMessage = "Transcription returned an empty transcript. Try speaking a bit louder or longer.";
      }
    }
  } catch (error) {
    if (state.processingCancelled) return;
    failureMessage = error.name === "AbortError"
      ? "Transcription took too long and was stopped after 60 seconds. Try a shorter take, then retry."
      : "Could not reach the transcription service. Check your connection and try again.";
  } finally {
    clearTimeout(timeoutId);
    if (state.processingController === controller) state.processingController = null;
  }

  if (state.processingCancelled) return;
  stopTranscribeProgress(true);
  el.recordingState.textContent = "Ready";

  if (failureMessage) {
    // A live browser transcript is still usable — score that and say so.
    if (previewTranscript) {
      el.transcript.value = previewTranscript;
      if (el.scoreSummary) {
        el.scoreSummary.textContent = `${failureMessage} Using your browser's speech-recognition transcript instead.`;
      }
      if (autoEvaluate) evaluateCurrentSpeech();
      else showPage("setup");
      return;
    }
    el.transcript.value = "";
    failTranscription(failureMessage);
    return;
  }
  if (autoEvaluate && sanitizeTranscript(el.transcript.value)) evaluateCurrentSpeech();
  else if (autoEvaluate) failTranscription("No speech was recognized. Allow microphone access and try again.");
}

function startTranscribeProgress() {
  stopTranscribeProgress(false);
  if (!el.transcribeProgress) return;

  let progress = 8;
  const labels = [
    "Beaming audio to cloud transcription…",
    "Zap! Crunching audio frames…",
    "Still working — good takes take time…",
    "Final panel loading…"
  ];

  el.transcribeProgress.hidden = false;
  el.transcribeProgress.setAttribute("aria-busy", "true");
  el.transcribeProgressLabel.textContent = labels[0];
  el.transcribeMeterFill.style.width = `${progress}%`;
  el.transcribeMeter.setAttribute("aria-valuenow", String(progress));
  el.transcribeMeter.setAttribute("aria-valuetext", `${Math.round(progress)} percent`);
  if (el.evaluate) el.evaluate.disabled = true;

  state.transcribeProgressId = setInterval(() => {
    const remaining = 92 - progress;
    progress += Math.max(0.4, remaining * 0.045);
    if (progress > 92) progress = 92;
    el.transcribeMeterFill.style.width = `${progress}%`;
    el.transcribeMeter.setAttribute("aria-valuenow", String(Math.round(progress)));
    el.transcribeMeter.setAttribute("aria-valuetext", `${Math.round(progress)} percent`);

    if (progress < 30) el.transcribeProgressLabel.textContent = labels[0];
    else if (progress < 55) el.transcribeProgressLabel.textContent = labels[1];
    else if (progress < 78) el.transcribeProgressLabel.textContent = labels[2];
    else el.transcribeProgressLabel.textContent = labels[3];
  }, 280);
}

function stopTranscribeProgress(complete) {
  if (state.transcribeProgressId) {
    clearInterval(state.transcribeProgressId);
    state.transcribeProgressId = null;
  }
  if (!el.transcribeProgress) return;

  if (complete) {
    el.transcribeMeterFill.style.width = "100%";
    el.transcribeMeter.setAttribute("aria-valuenow", "100");
    el.transcribeMeter.setAttribute("aria-valuetext", "100 percent");
    el.transcribeProgressLabel.textContent = "Done";
    window.setTimeout(() => {
      el.transcribeProgress.setAttribute("aria-busy", "false");
      el.transcribeMeterFill.style.width = "0%";
      el.transcribeMeter.setAttribute("aria-valuenow", "0");
    el.transcribeMeter.setAttribute("aria-valuetext", "0 percent");
      if (el.evaluate) el.evaluate.disabled = false;
    }, 320);
  } else {
    el.transcribeProgress.setAttribute("aria-busy", "false");
    el.transcribeMeterFill.style.width = "0%";
    el.transcribeMeter.setAttribute("aria-valuenow", "0");
    el.transcribeMeter.setAttribute("aria-valuetext", "0 percent");
    if (el.evaluate) el.evaluate.disabled = false;
  }
}

function sanitizeTranscript(value) {
  return String(value || "")
    .replace(/^On air….*$/m, "")
    .replace(/^Listening….*$/m, "")
    .replace(/\[[^\]]+\]/g, "")
    .trim();
}

// Hard fillers only (um, uh, er, erm, hmm). Soft crutch words are counted
// separately by countCrutchWords, and only in filler positions.
function countFillerWords(transcript) {
  const lower = String(transcript || "").toLowerCase();
  return hardFillerRegExps.reduce((count, regexp) => {
    regexp.lastIndex = 0;
    return count + (lower.match(regexp)?.length || 0);
  }, 0);
}

// ==== Deeper speech analysis (pure functions) ====
// Extra signals for the feedback view. They use only the transcript and
// the pause durations captured from the mic analyser while recording —
// no new API, no new dependency — and they never change the rubric
// scores. Grammar checks are lightweight heuristics: every flag is
// labelled "possible", never a certain correction.
const PAUSE_SILENCE_LEVEL = 8; // mean analyser level below this counts as silent
const PAUSE_MIN_SECONDS = 1; // only silences at least this long count as a pause
const PAUSE_LONG_SECONDS = 2.5; // pauses at least this long are called out
const REPEAT_MIN_COUNT = 3;
const RUN_ON_WORDS = 35; // sentences longer than this are flagged as possible run-ons
const REPEAT_STOPWORDS = new Set([
  // Function words only: content words (very, really, important, people,
  // think, ...) are exactly the repeats worth flagging, so they stay in.
  "the", "and", "that", "this", "with", "from", "have", "been", "were", "they",
  "their", "there", "what", "when", "where", "which", "about", "into", "your",
  "yours", "them", "then", "than", "also", "more", "most", "some", "such", "will",
  "would", "could", "should", "because", "much", "many", "even", "still", "back",
  "over", "under", "after", "before", "between", "through", "during", "while",
  "around", "well", "yeah", "yes", "okay", "right", "each", "every", "both",
  "either", "neither", "those", "these", "here", "there"
]);
const GRAMMAR_FLAG_PATTERNS = [
  { id: "they-was", label: "Possible agreement slip", pattern: /\b(they|we|you)\s+was\b/i, detail: "“They / we / you was” is usually “were” in standard English." },
  { id: "he-dont", label: "Possible agreement slip", pattern: /\b(he|she|it)\s+don'?t\b/i, detail: "“He / she / it don't” is usually “doesn't” in standard English." },
  { id: "i-has", label: "Possible agreement slip", pattern: /\b(i|we|they|you)\s+has\b/i, detail: "“I / we / they has” is usually “have” in standard English." },
  { id: "could-of", label: "Possible word mix-up", pattern: /\b(could|should|would|must)\s+of\b/i, detail: "“Could of” is usually written “could have” (or “could've”)." }
];

function summarizePauses(pauseDurations) {
  const pauses = (Array.isArray(pauseDurations) ? pauseDurations : [])
    .filter((value) => Number.isFinite(value) && value >= PAUSE_MIN_SECONDS);
  if (!pauses.length) return null;
  const longest = Math.max(...pauses);
  const total = round1(pauses.reduce((sum, value) => sum + value, 0));
  const longCount = pauses.filter((value) => value >= PAUSE_LONG_SECONDS).length;
  const note = longCount === 0
    ? "Short pauses only — they give the listener room to breathe."
    : longCount === 1
      ? "One long pause stood out. A pause before a key point can add weight; a long one mid-thought can lose the listener."
      : `${longCount} long pauses stood out. Pauses before key points add weight; long ones mid-thought can lose the listener.`;
  return {
    count: pauses.length,
    longestSeconds: round1(longest),
    totalSeconds: total,
    longCount,
    note
  };
}

function analyzeRepeatedWords(transcript) {
  const allWords = (String(transcript || "").toLowerCase().match(wordRegex) || []);
  const counts = new Map();
  allWords.forEach((word) => {
    if (word.length < 3 || REPEAT_STOPWORDS.has(word) || fillerPatterns.includes(word)) return;
    counts.set(word, (counts.get(word) || 0) + 1);
  });
  const words = [...counts.entries()]
    .filter(([, count]) => count >= REPEAT_MIN_COUNT)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 5)
    .map(([word, count]) => ({ word, count }));

  const phraseCounts = new Map();
  for (let index = 0; index + 1 < allWords.length; index += 1) {
    const first = allWords[index];
    const second = allWords[index + 1];
    if (REPEAT_STOPWORDS.has(first) && REPEAT_STOPWORDS.has(second)) continue;
    if (fillerPatterns.includes(first) || fillerPatterns.includes(second)) continue;
    const phrase = `${first} ${second}`;
    phraseCounts.set(phrase, (phraseCounts.get(phrase) || 0) + 1);
  }
  const phrases = [...phraseCounts.entries()]
    .filter(([, count]) => count >= REPEAT_MIN_COUNT)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 3)
    .map(([phrase, count]) => ({ phrase, count }));

  return { words, phrases };
}

function analyzeGrammarFlags(transcript) {
  const text = String(transcript || "");
  const flags = [];
  const sentences = text.split(/[.!?]+/).map((sentence) => sentence.trim()).filter(Boolean);

  const iStarts = sentences.filter((sentence) => /^i\b/i.test(sentence)).length;
  if (sentences.length >= 4 && iStarts >= 3) {
    flags.push({
      id: "i-starts",
      label: "Possible style flag",
      detail: `${iStarts} of ${sentences.length} sentences start with “I”. Vary your openings to keep the listener engaged.`
    });
  }

  const longLengths = sentences
    .map((sentence) => (sentence.match(wordRegex) || []).length)
    .filter((length) => length > RUN_ON_WORDS);
  if (longLengths.length) {
    flags.push({
      id: "run-on",
      label: "Possible run-on",
      detail: `${longLengths.length} very long sentence${longLengths.length > 1 ? "s" : ""} (longest ${Math.max(...longLengths)} words). Try splitting ${longLengths.length > 1 ? "them" : "it"} into two shorter ones.`
    });
  }

  const doubled = [...new Set((text.match(/\b([a-z']+)\s+\1\b/gi) || []).map((match) => match.toLowerCase()))].slice(0, 3);
  doubled.forEach((match) => {
    flags.push({
      id: "doubled-word",
      label: "Possible slip",
      detail: `Repeated word in a row: “${match}”.`
    });
  });

  GRAMMAR_FLAG_PATTERNS.forEach(({ id, label, pattern, detail }) => {
    if (pattern.test(text)) flags.push({ id, label, detail });
  });

  return flags;
}

function buildDeepAnalysis(transcript, pauseDurations) {
  return {
    pauses: summarizePauses(pauseDurations),
    repeats: analyzeRepeatedWords(transcript),
    grammarFlags: analyzeGrammarFlags(transcript)
  };
}

function deepAnalysisSummaryLine(deepAnalysis) {
  if (!deepAnalysis) return "";
  const parts = [];
  if (deepAnalysis.pauses?.count) {
    parts.push(`${deepAnalysis.pauses.count} pause${deepAnalysis.pauses.count > 1 ? "s" : ""} · longest ${deepAnalysis.pauses.longestSeconds}s`);
  }
  if (deepAnalysis.repeats?.words?.length) {
    const top = deepAnalysis.repeats.words[0];
    parts.push(`top repeat “${top.word}” ×${top.count}`);
  }
  if (deepAnalysis.grammarFlags?.length) {
    parts.push(`${deepAnalysis.grammarFlags.length} possible grammar flag${deepAnalysis.grammarFlags.length > 1 ? "s" : ""}`);
  }
  return parts.join(" · ");
}

function deepAnalysisSectionHtml(deepAnalysis) {
  if (!deepAnalysis) return "";
  const { pauses, repeats, grammarFlags } = deepAnalysis;
  const blocks = [];

  blocks.push(pauses
    ? `<article class="deep-signal"><h3>Pauses</h3><p class="deep-metric">${Number(pauses.count) || 0} pause${Number(pauses.count) > 1 ? "s" : ""} of ${PAUSE_MIN_SECONDS}s or more · longest ${Number(pauses.longestSeconds) || 0}s · ${Number(pauses.totalSeconds) || 0}s total</p><p>${escapeHtml(pauses.note || "")}</p></article>`
    : `<article class="deep-signal"><h3>Pauses</h3><p>No pause data was captured for this attempt. Pauses are measured from the microphone while you record, so typed or pasted answers have none.</p></article>`);

  if (repeats.words.length || repeats.phrases.length) {
    const wordItems = repeats.words.map(({ word, count }) => `<li>“${escapeHtml(word)}” ×${Number(count) || 0}</li>`).join("");
    const phraseItems = repeats.phrases.map(({ phrase, count }) => `<li>“${escapeHtml(phrase)}” ×${Number(count) || 0}</li>`).join("");
    blocks.push(`<article class="deep-signal"><h3>Repeated words</h3><p>Words and phrases used again and again:</p><ul>${wordItems}${phraseItems}</ul><p>Swap one repeat for a more precise word next time.</p></article>`);
  } else {
    blocks.push(`<article class="deep-signal"><h3>Repeated words</h3><p>No word or phrase was repeated excessively.</p></article>`);
  }

  if (grammarFlags.length) {
    const items = grammarFlags.map((flag) => `<li><strong>${escapeHtml(flag.label)}:</strong> ${escapeHtml(flag.detail)}</li>`).join("");
    blocks.push(`<article class="deep-signal"><h3>Grammar flags</h3><p>Quick heuristic checks — possible flags, not certain corrections:</p><ul>${items}</ul></article>`);
  } else {
    blocks.push(`<article class="deep-signal"><h3>Grammar flags</h3><p>No possible grammar flags stood out in these quick checks.</p></article>`);
  }

  return `<p class="deep-note">Extra signals from this attempt — they do not change your rubric score.</p><div class="deep-signals">${blocks.join("")}</div>`;
}
// ==== end deeper speech analysis ====

async function evaluateCurrentSpeech() {
  // Snapshot this before clearTypedMode() drops it: a typed answer is
  // writing, not speech, so it must never be scored on speaking pace.
  // Typing speed (or a paste) says nothing about how fast someone talks —
  // the live site scored an 84-word typed answer as a 6-second speech,
  // 840 WPM. Typed rounds get wpm: null everywhere below instead.
  const wasTyped = state.typedOnly;
  clearTypedMode();
  const transcript = sanitizeTranscript(el.transcript.value);
  if (!transcript) {
    if (el.scoreSummary) el.scoreSummary.textContent = "Add a transcript first so the coach has something to evaluate.";
    showPage("setup");
    return;
  }
  // Snapshot the recording for this attempt now: saveAttempt (below) stores
  // it locally, and clearing state.audioBlob here keeps a later typed or
  // mic-free attempt from inheriting it.
  state.attemptAudioBlob = state.audioBlob?.size ? state.audioBlob : null;
  state.audioBlob = null;

  const duration = state.startedAt
    ? Math.max(1, Math.round((Date.now() - state.startedAt) / 1000))
    : state.challenge?.duration || 60;

  showProcessing("Scoring", "Coach is scoring your transcript...");
  if (el.scoreSummary) el.scoreSummary.textContent = "Coach is scoring your transcript...";
  if (el.evaluate) el.evaluate.disabled = true;

  try {
    const controller = new AbortController();
    state.processingController = controller;
    const timeoutId = setTimeout(() => controller.abort(), 40000);
    const response = await fetch("/api/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        transcript,
        challenge: state.challenge,
        duration,
        typed: wasTyped
      }),
      signal: controller.signal
    });
    clearTimeout(timeoutId);
    if (state.processingController === controller) state.processingController = null;
    if (state.processingCancelled) return;
    const result = await response.json();
    if (state.processingCancelled) return;

    if (!response.ok) {
      completeLocalEvaluation(transcript, duration, result.error || "API analysis unavailable. Used local scoring instead.", wasTyped);
      return;
    }

    const finalResult = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      date: new Date().toISOString(),
      challenge: state.challenge,
      transcript,
      typed: wasTyped,
      overall: result.overall,
      scores: result.scores,
      strengths: result.strengths,
      improvements: result.improvements,
      advice: result.advice,
      provider: result.provider || "api",
      metrics: {
        duration,
        words: (transcript.match(wordRegex) || []).length,
        // Typed answers have no speaking pace to measure.
        wpm: wasTyped ? null : Math.round(((transcript.match(wordRegex) || []).length / duration) * 60),
        // Filler metrics are computed locally on every path — the AI
        // scoring response does not include them.
        ...fillerMetricsFor(transcript, (transcript.match(wordRegex) || []).length)
      },
      deepAnalysis: buildDeepAnalysis(transcript, state.pauseSamples)
    };

    attachDrillFeedback(finalResult, transcript, duration, wasTyped);
    attachStoryFeedback(finalResult, transcript);
    attachPresFeedback(finalResult, transcript, duration);
    attachLiveCoachFeedback(finalResult);
    saveAttempt(finalResult);
    renderProgress();
    renderHistory();
    renderResult(finalResult);
    showPage("results");
  } catch (error) {
    if (state.processingCancelled) return;
    const message = error.name === "AbortError"
      ? "API analysis timed out. Used local scoring instead."
      : "API analysis unavailable. Used local scoring instead.";
    completeLocalEvaluation(transcript, duration, message, wasTyped);
  } finally {
    if (el.evaluate) el.evaluate.disabled = false;
  }
}

function completeLocalEvaluation(transcript, duration, message, isTyped) {
  const localResult = evaluateTranscript(transcript, duration, state.challenge, state.pauseSamples, isTyped);
  localResult.provider = "local";
  attachDrillFeedback(localResult, transcript, duration, isTyped);
  attachStoryFeedback(localResult, transcript);
  attachPresFeedback(localResult, transcript, duration);
  attachLiveCoachFeedback(localResult);
  saveAttempt(localResult);
  renderProgress();
  renderHistory();
  renderResult(localResult);
  if (el.scoreSummary) {
    el.scoreSummary.textContent = `${el.scoreSummary.textContent} ${message}`.trim();
  }
  showPage("results");
}

function labelForProvider(provider) {
  const labels = {
    openai: "OpenAI",
    gemini: "Gemini",
    local: "local scoring",
    api: "the configured API"
  };
  return labels[provider] || "the configured API";
}

function evaluateTranscript(transcript, duration, challenge, pauseDurations, isTyped) {
  const spokenText = removeTranscriptMarkers(transcript);
  const words = spokenText.match(wordRegex) || [];
  const lower = spokenText.toLowerCase();
  const sentences = spokenText.split(/[.!?]+/).map((item) => item.trim()).filter(Boolean);
  const uniqueWords = new Set(words.map((word) => word.toLowerCase()));
  const fillerCount = countFillerWords(spokenText);
  const crutchCount = countCrutchWords(spokenText);
  // Typed answers have no speaking pace: typing (or pasting) speed is not
  // how fast someone talks, so WPM stays null and fluency is not penalised
  // for pace. duration is still recorded — it is the typing time.
  const wpm = isTyped ? null : Math.round((words.length / Math.max(duration, 1)) * 60);
  const promptTerms = new Set((challenge?.text.toLowerCase().match(promptTermRegex) || []).map((term) => term.trim()));
  const relevanceHits = [...promptTerms].reduce((count, term) => count + (lower.includes(term) ? 1 : 0), 0);
  const transitionHits = transitionTerms.reduce((count, term) => count + (lower.includes(term) ? 1 : 0), 0);
  const conclusionHit = conclusionRegex.test(transcript);
  const exampleHit = exampleRegex.test(transcript);

  const content = words.length < 4 ? 1 : clampScore(4.2 + words.length / 38 + (exampleHit ? 1.1 : 0));
  const relevance = clampScore(5 + Math.min(3, relevanceHits * 1.4) + (words.length > 35 ? 0.8 : 0));
  const coherence = clampScore(4.5 + transitionHits * 0.8 + (sentences.length >= 3 ? 0.8 : 0));
  const vocabulary = clampScore(4.6 + (uniqueWords.size / Math.max(words.length, 1)) * 4.2 + (words.length > 80 ? 0.5 : 0));
  // Fluency is penalised for hard fillers; crutch words in filler
  // positions cost only a little, and normal usage costs nothing.
  const fillerPenalty = fillerCount * 0.28 + Math.min(crutchCount, 10) * 0.05;
  const fluency = isTyped
    ? clampScore(8.2 - fillerPenalty)
    : clampScore(8.2 - fillerPenalty - pacePenalty(wpm));
  const structure = clampScore(4.8 + (sentences.length >= 3 ? 1 : 0) + (conclusionHit ? 1.2 : 0) + transitionHits * 0.45);
  const argument = challenge?.mode === "debate"
    ? clampScore(4.5 + transitionHits * 0.55 + (exampleHit ? 1 : 0) + (/counter|although|while|opponent/i.test(transcript) ? 1 : 0))
    : null;

  const scores = { content, relevance, coherence, vocabulary, fluency, structure };
  if (words.length < 4) {
    scores.relevance = 1;
    scores.coherence = 1;
    scores.vocabulary = 1;
    scores.fluency = 1;
    scores.structure = 1;
  }
  if (argument !== null) scores.argument = argument;

  const weights = {
    content: 1.15,
    relevance: 1,
    coherence: 1.2,
    vocabulary: 0.75,
    fluency: 1,
    structure: 1.05,
    argument: challenge?.mode === "debate" ? 1 : 0
  };
  const totalWeight = Object.keys(scores).reduce((sum, key) => sum + weights[key], 0);
  const overall = round1(Object.entries(scores).reduce((sum, [key, value]) => sum + value * weights[key], 0) / totalWeight);

  const metricWords = words.length;
  return {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    date: new Date().toISOString(),
    challenge,
    transcript,
    typed: Boolean(isTyped),
    scores,
    overall,
    metrics: {
      duration,
      words: metricWords,
      wpm,
      fillerCount,
      fillerRate: metricWords ? round1((fillerCount / metricWords) * 100) : 0,
      crutchCount,
      sentenceCount: sentences.length
    },
    // Additional signals only — the rubric scores above are untouched.
    deepAnalysis: buildDeepAnalysis(spokenText, pauseDurations),
    strengths: buildStrengths(scores, { wpm, fillerCount, exampleHit, conclusionHit, wordCount: words.length, sentenceCount: sentences.length, relevanceHits, transitionHits }),
    improvements: buildImprovements(scores, { fillerCount, exampleHit, conclusionHit, transitionHits, wordCount: words.length, sentenceCount: sentences.length }),
    advice: buildRetryAdvice(scores, words.length)
  };
}

function removeTranscriptMarkers(transcript) {
  return String(transcript || "")
    .replace(/<\s*(?:noise|silence|inaudible|unintelligible|no speech detected)[^>]*>/gi, " ")
    .replace(/\[\s*(?:noise|silence|inaudible|unintelligible|background noise|no speech detected)[^\]]*\]/gi, " ")
    .trim();
}

function clampScore(value) {
  return round1(Math.max(1, Math.min(10, value)));
}

function round1(value) {
  return Math.round(value * 10) / 10;
}

function pacePenalty(wpm) {
  if (wpm < 85) return (85 - wpm) / 18;
  if (wpm > 175) return (wpm - 175) / 20;
  return 0;
}

function sortedScoreKeys(scores, ascending = false) {
  return Object.entries(scores)
    .sort((a, b) => ascending ? a[1] - b[1] : b[1] - a[1])
    .map(([key]) => key);
}

function buildStrengths(scores, facts) {
  const items = [];
  if (facts.wordCount < 8) return items;
  if (scores.relevance >= 7 && facts.relevanceHits >= 2) items.push("You addressed the prompt directly, using multiple relevant terms.");
  if (facts.exampleHit && scores.content >= 6.5) items.push("Your example made the point more concrete.");
  if (facts.sentenceCount >= 3 && facts.transitionHits >= 2 && scores.coherence >= 7) items.push("Your transitions made the answer easy to follow.");
  if (facts.fillerCount <= 2 && facts.wordCount >= 30 && scores.fluency >= 7) items.push("You kept filler words low across a substantive answer.");
  if (facts.wpm >= 100 && facts.wpm <= 160 && facts.wordCount >= 30 && scores.fluency >= 7.5) items.push("Your speaking pace stayed in a comfortable range.");
  return items.slice(0, 4);
}

function buildImprovements(scores, facts) {
  if (facts.wordCount < 4) return ["There was no usable spoken answer to assess. Check the microphone and try again."];
  const items = [];
  const [weakest] = sortedScoreKeys(scores, true);
  if (scores[weakest] < 6) items.push(`Your ${labelFor(weakest).toLowerCase()} score was ${scores[weakest].toFixed(1)}/10. Address this area directly in your next attempt.`);
  if (facts.fillerCount > 6) items.push(`You used ${facts.fillerCount} filler words. Replace them with silent pauses.`);
  if (!facts.exampleHit && facts.wordCount >= 20 && scores.content < 7) items.push("Add one specific example that supports your main point.");
  if (!facts.conclusionHit && facts.sentenceCount >= 3 && scores.structure < 7) items.push("End with a sentence that restates your main point.");
  if (facts.transitionHits < 2 && facts.sentenceCount >= 3 && scores.coherence < 7) items.push("Use a clear signpost between your main point and supporting details.");
  return items.slice(0, 5);
}

function buildRetryAdvice(scores, wordCount) {
  if (wordCount < 4) return "I could not assess this attempt because the transcript contained no usable speech. Check your microphone and record a short test before trying again.";
  const [weakest] = sortedScoreKeys(scores, true);
  if (scores[weakest] >= 7) return "No major weakness stood out in this attempt. Keep the same clear approach and try a more challenging prompt.";
  const structures = {
    content: "Use Point, Example, Impact. Make one idea specific instead of listing many ideas.",
    relevance: "Repeat the prompt in your first sentence, then connect every example back to it.",
    coherence: "Use Point, Reason, Example, Conclusion so the listener can follow the path.",
    vocabulary: "Replace repeated words with precise alternatives, but keep the answer natural.",
    fluency: "Slow down slightly and use silent pauses instead of filler words.",
    structure: "Open with your point, develop it with one reason, and end with a clear closing line.",
    argument: "State your claim, give evidence, address a counterpoint, and finish with impact."
  };
  return `Your main focus is ${labelFor(weakest).toLowerCase()}. Retry the same prompt and ${structures[weakest]}`;
}

// Score keys can come from the AI response, a share link, or stored
// history, and labels are interpolated into innerHTML — never echo a raw
// key back. Unknown keys get a generic label.
const SCORE_LABELS = {
  content: "Content",
  relevance: "Relevance",
  coherence: "Coherence",
  vocabulary: "Vocabulary",
  fluency: "Fluency",
  structure: "Structure",
  argument: "Argument Quality",
  accuracy: "Accuracy",
  depth: "Depth",
  reasoning: "Reasoning",
  clarity: "Clarity",
  hook: "Hook",
  arc: "Arc",
  detail: "Detail",
  payoff: "Payoff",
  slideFlow: "Slide Flow",
  timing: "Timing",
  takeaway: "Takeaway"
};

function labelFor(key) {
  return SCORE_LABELS[key] || "Score";
}

// Rubric markup shared by the result, print, share, and compare views.
// Values are coerced and clamped so a crafted score (string payload,
// 9999, NaN) renders as an inert number, never markup or a broken meter.
function rubricItemsHtml(scores, itemClass = "rubric-item", meterClass = "meter") {
  return Object.entries(scores || {})
    .filter(([key, value]) => SCORE_LABELS[key] && Number.isFinite(Number(value)))
    .map(([key, value]) => {
      const score = Math.max(0, Math.min(10, Number(value)));
      const band = score >= 7.5 ? "score-high" : score >= 5 ? "score-mid" : "score-low";
      return `
    <div class="${itemClass} ${band}">
      <span>${escapeHtml(labelFor(key))}</span>
      <strong>${score.toFixed(1)}</strong>
      <div class="${meterClass}" aria-hidden="true"><div style="width: ${score * 10}%"></div></div>
    </div>`;
    }).join("");
}

function renderResult(result) {
  state.activeResult = result;
  if (el.practiceAgain) el.practiceAgain.textContent = result.drill ? "Choose another drill" : result.story ? "New story" : "Practice again";
  const challenge = result.challenge || {};
  const hasSpeech = hasUsableResultSpeech(result);
  const hasScore = hasSpeech && Number.isFinite(result.overall) && result.overall > 0;
  el.overallScore.textContent = hasScore ? result.overall.toFixed(1) : "—";
  const wordsCount = result.metrics.words;
  const wpmValue = result.metrics.wpm;
  // Older saved sessions may predate local filler metrics; recount from
  // the transcript rather than printing a placeholder.
  const fillersValue = Number.isFinite(result.metrics.fillerCount)
    ? result.metrics.fillerCount
    : countFillerWords(result.transcript || "");
  const crutchValue = Number.isFinite(result.metrics.crutchCount) ? result.metrics.crutchCount : 0;
  const fillerSummary = crutchValue > 0
    ? `${fillersValue} filler words, ${crutchValue} crutch words`
    : `${fillersValue} filler words`;
  const source = result.provider ? ` Source: ${labelForProvider(result.provider)}.` : "";
  if (result.interview) {
    const evaluatedCount = result.interview.turns.filter((turn) => turn.evaluation).length;
    const skippedCount = result.interview.turns.filter((turn) => turn.skipped).length;
    el.scoreSummary.textContent = !hasSpeech
      ? "No usable speech was transcribed. Check your microphone before trying again."
      : evaluatedCount
      ? `${evaluatedCount} answers evaluated · ${skippedCount} skipped · ${labelForProvider(result.provider || "local")}.`
      : "No answers evaluated; no score was added to Progress.";
  } else {
    el.scoreSummary.textContent = hasSpeech
      ? wpmValue == null
        ? `${wordsCount} words, pace not measured (typed answer), ${fillerSummary}.${source}`
        : `${wordsCount} words, ${wpmValue} WPM, ${fillerSummary}.${source}`
      : "No usable speech was transcribed. Check your microphone before trying again.";
  }
  el.rubricGrid.innerHTML = rubricItemsHtml(result.scores);
  if (!hasScore) el.rubricGrid.innerHTML = "<p>No answer was evaluated, so no rubric score is available.</p>";
  const strengths = hasSpeech && Array.isArray(result.strengths) ? result.strengths.slice(0, 4) : [];
  const improvements = hasSpeech
    ? (Array.isArray(result.improvements) ? result.improvements.slice(0, 4) : [])
    : ["There was no usable spoken answer to assess. Check the microphone and try again."];
  renderList(el.strengths, strengths);
  renderList(el.improvements, improvements);
  const feedbackGrid = el.strengths.closest(".feedback-grid");
  if (feedbackGrid) {
    feedbackGrid.hidden = !strengths.length && !improvements.length;
    feedbackGrid.classList.toggle("has-one-feedback-list", Boolean(strengths.length) !== Boolean(improvements.length));
  }
  el.retryAdvice.textContent = hasSpeech
    ? result.advice
    : "I could not assess this attempt because the transcript contained no usable speech. Check your microphone and record a short test before trying again.";
  renderDrillResult(result);
  renderStoryResult(result);
  renderPresResult(result);
  const rubricSection = el.rubricGrid.closest(".report-rubric");
  if (rubricSection) rubricSection.hidden = Boolean(result.story || result.presentation);
  renderDeepAnalysis(result);
  renderLiveCoachResult(result);
  renderNextRep(result, hasSpeech && hasScore);
  if (el.resultKind) el.resultKind.textContent = result.interview ? "Interview report" : challenge.label || "Report";
  if (el.resultTopic) el.resultTopic.textContent = result.interview?.config?.position || challenge.text || "—";
  if (el.resultDifficulty) el.resultDifficulty.textContent = challenge.difficulty || "";
  if (el.resultSection) el.resultSection.textContent = result.interview
    ? `${result.interview.turns.filter((turn) => turn.evaluation).length} answers evaluated · ${result.interview.turns.filter((turn) => turn.skipped).length} skipped`
    : challenge.label || "";
  if (el.resultDuration) el.resultDuration.textContent = result.interview
    ? `${result.interview.config.durationMinutes} minute session · ${formatTime(challenge.duration || result.metrics.duration)} elapsed`
    : `${challenge.duration || result.metrics.duration} seconds`;
  if (el.resultDate) el.resultDate.textContent = new Date(result.date).toLocaleString();
  if (el.resultTranscript) el.resultTranscript.textContent = result.transcript || "No transcript saved.";
  renderResultPlayback(result);
  updateCoach(result);
}

function renderDeepAnalysis(result) {
  if (!el.deepAnalysis || !el.deepAnalysisBody) return;
  const hasSpeech = hasUsableResultSpeech(result);
  el.deepAnalysisBody.innerHTML = hasSpeech && result.deepAnalysis
    ? deepAnalysisSectionHtml(result.deepAnalysis)
    : "";
  el.deepAnalysis.hidden = !el.deepAnalysisBody.innerHTML;
}

function renderLiveCoachResult(result) {
  if (!el.liveCoachResult || !el.liveCoachResultBody) return;
  const coach = result.liveCoach;
  if (!coach) {
    el.liveCoachResult.hidden = true;
    return;
  }
  el.liveCoachResult.hidden = false;
  const nudges = Array.isArray(coach.nudges) ? coach.nudges : [];
  el.liveCoachResultBody.innerHTML = `
    <p class="live-coach-summary">${escapeHtml(coach.summary || "Live coach was on for this round.")}</p>
    ${nudges.length
      ? `<ol class="live-coach-timeline">${nudges.map((nudge) => `<li><span class="live-coach-time">${formatTime(Math.max(0, Math.round(nudge.t || 0)))}</span> — <strong>${escapeHtml(nudge.text || "")}</strong>${nudge.detail ? ` — ${escapeHtml(nudge.detail)}` : ""}${nudge.shown === false ? ` <em>(logged quietly)</em>` : ""}</li>`).join("")}</ol>`
      : `<p class="live-coach-empty">No nudges needed — a clean round.</p>`}`;
}

function renderNextRep(result, hasAssessment) {
  if (!el.nextRep || !el.nextRepFocus) return;
  const weakest = hasAssessment
    ? Object.entries(result.scores || {}).filter(([, score]) => Number.isFinite(score)).sort((a, b) => a[1] - b[1])[0]?.[0]
    : null;
  const focusCues = {
    relevance: "Answer the exact question in your first sentence, then support that answer.",
    coherence: "Connect each point with a clear reason so the listener can follow your thinking.",
    vocabulary: "Replace one broad word with a precise word that says exactly what you mean.",
    fluency: "Use a short pause between ideas instead of filling the gap with repeated words.",
    structure: "Try a clear opening, one supporting example, and a one sentence close.",
    argument: "State your position, give one reason, and address one reasonable counterpoint.",
    content: "Add one concrete detail or example that makes the main point easier to trust.",
    hook: "Open mid-scene — start at the moment something happened, not with background.",
    arc: "Give the middle a turn: a problem, a surprise, or a choice that changes things.",
    detail: "Add sensory specifics — what it looked, sounded, or felt like.",
    payoff: "Land the ending with one line that shows what changed or what you learned."
  };

  if (!weakest) {
    el.nextRepFocus.textContent = "This attempt could not be assessed. Check microphone permission and make a short test recording before relying on a score.";
    el.focusedRepButton.textContent = "Try a 30-sec rep";
    el.focusedRepButton.dataset.unassessed = "true";
    if (el.resultComparison) {
      el.resultComparison.hidden = true;
      el.resultComparison.textContent = "";
    }
    return;
  }

  el.focusedRepButton.textContent = "Try a focused rep";
  delete el.focusedRepButton.dataset.unassessed;
  el.nextRepFocus.textContent = `Focus on ${labelFor(weakest)} (${Number(result.scores[weakest]).toFixed(1)}/10): ${focusCues[weakest] || "Make one specific improvement, then compare the next attempt."}`;

  if (!el.resultComparison) return;
  const previous = state.history.find((item) => item.id !== result.id
    && Boolean(item.interview) === Boolean(result.interview)
    && Number.isFinite(item.overall) && item.overall > 0);
  if (!previous) {
    el.resultComparison.textContent = "Baseline saved. Your next scored session will show what changed.";
    el.resultComparison.hidden = false;
    return;
  }

  const changes = [];
  if (Number.isFinite(previous.overall)) changes.push(`score ${formatDelta(result.overall - previous.overall)}/10`);
  const currentWpm = Number(result.metrics?.wpm);
  const previousWpm = Number(previous.metrics?.wpm);
  if (currentWpm > 0 && previousWpm > 0) changes.push(`pace ${formatDelta(currentWpm - previousWpm)} WPM`);
  const currentFillers = fillerRate(result);
  const previousFillers = fillerRate(previous);
  if (currentFillers != null && previousFillers != null) changes.push(`filler rate ${formatDelta(currentFillers - previousFillers)} points`);
  el.resultComparison.textContent = changes.length
    ? `Since your previous scored session: ${changes.join(" · ")}.`
    : "Previous scored session found; there are not enough matching metrics to compare yet.";
  el.resultComparison.hidden = false;
}

function formatDelta(value) {
  const rounded = round1(value);
  return `${rounded > 0 ? "+" : ""}${rounded}`;
}

function fillerRate(result) {
  const metrics = result.metrics || {};
  if (Number.isFinite(metrics.fillerRate)) return metrics.fillerRate;
  if (Number.isFinite(metrics.fillerCount) && Number(metrics.words) > 0) return round1((metrics.fillerCount / metrics.words) * 100);
  return null;
}

function renderList(target, items) {
  if (!target) return;
  const entries = Array.isArray(items) ? items.map((item) => String(item).trim()).filter(Boolean) : [];
  target.innerHTML = entries.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
  const article = target.closest("article");
  if (article) article.hidden = entries.length === 0;
}

function hasUsableResultSpeech(result) {
  if (result?.interview) {
    return (result.interview.turns || []).some((turn) => {
      if (turn.skipped) return false;
      return (removeTranscriptMarkers(turn.transcript || turn.answer).match(wordRegex) || []).length >= 4;
    });
  }
  if (!result?.transcript) return true;
  return (removeTranscriptMarkers(result.transcript).match(wordRegex) || []).length >= 4;
}

function saveAttempt(result) {
  advancePackCursor(result?.challenge);
  state.history.unshift(result);
  state.history = state.history.slice(0, 25);
  recordPracticeSession(result);
  persistHistory();
  // Store this attempt's audio on this device only. The blob is never added
  // to the result object, so it never reaches localStorage history or the
  // cloud sync in saveSession below. Interview answers are stored per turn
  // (see the recorder stop handler) and skipped here.
  const attemptBlob = state.attemptAudioBlob;
  state.attemptAudioBlob = null;
  if (!result.interview && attemptBlob?.size) {
    saveRecording(result.id, attemptBlob).then(() => {
      if (state.activeResult?.id === result.id) renderResultPlayback(state.activeResult);
      if (document.querySelector("[data-page=\"history\"].active")) renderHistory();
    });
  }
  window.SpeakUpFirebase?.saveSession(result).catch((error) => {
    if (el.profileSaveStatus) el.profileSaveStatus.textContent = `Saved on this device. Cloud history sync failed: ${error.message}`;
  });
}

// --- Stored-data validation ---------------------------------------------
// History/profile JSON in localStorage (and history arriving from cloud
// sync) is untrusted shape-wise: old app versions, partial writes, or a
// crafted payload must be repaired or dropped item-by-item, never crash
// rendering. Corrupt JSON is backed up raw before resetting.

// Visible storage notice (corrupt data cleaned, quota full): a banner the
// user can actually see on whatever page they are on, not just a console
// warning or a status line buried on the profile page.
function showStorageNotice(message) {
  try {
    let banner = document.querySelector("#storageNotice");
    if (!banner) {
      banner = document.createElement("div");
      banner.id = "storageNotice";
      banner.className = "storage-notice";
      banner.setAttribute("role", "alert");
      banner.innerHTML = `<span class="storage-notice-text"></span><button type="button" class="storage-notice-dismiss" aria-label="Dismiss storage notice">✕</button>`;
      banner.querySelector(".storage-notice-dismiss").addEventListener("click", () => { banner.hidden = true; });
      document.body.appendChild(banner);
    }
    banner.querySelector(".storage-notice-text").textContent = message;
    banner.hidden = false;
  } catch { /* DOM not ready; console warning still stands. */ }
}

function backupCorruptStorage(key, backupKey, raw) {
  try {
    if (raw != null && localStorage.getItem(backupKey) !== raw) {
      localStorage.setItem(backupKey, raw);
    }
    // Clean the corrupt value out so it is not re-read (and re-failed)
    // on every load; the raw copy stays in the backup key.
    localStorage.removeItem(key);
  } catch { /* Backup is best-effort; the reset below still proceeds. */ }
  console.warn(`SpeakUp: stored value for ${key} was unreadable and has been backed up to ${backupKey} before resetting.`);
  showStorageNotice("Some saved SpeakUp data on this device was unreadable, so it was backed up and cleaned. Your other data is untouched.");
}

function notifyStorageError(error) {
  console.warn("SpeakUp: could not save to local storage.", error);
  showStorageNotice("Could not save on this device — browser storage may be full. Your latest result is still shown, but may not survive a reload. Export your history, then delete old sessions to free space.");
  try {
    if (el.profileSaveStatus) {
      el.profileSaveStatus.textContent = "Couldn't save on this device — browser storage may be full. Your latest result is still shown, but may not survive a reload.";
    }
  } catch { /* UI not ready yet (early load); banner above stands. */ }
}

function persistHistory() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.history));
    return true;
  } catch (error) {
    notifyStorageError(error);
    return false;
  }
}

function cleanNumber(value, min, max) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.max(min, Math.min(max, number)) : null;
}

function cleanStringList(value, maxItems = 10, maxChars = 1000) {
  return Array.isArray(value)
    ? value.filter((item) => typeof item === "string").slice(0, maxItems).map((item) => item.slice(0, maxChars))
    : [];
}

function normalizeScores(scores) {
  const clean = {};
  if (scores && typeof scores === "object") {
    KNOWN_SCORE_KEYS.forEach((key) => {
      const value = cleanNumber(scores[key], 0, 10);
      if (value != null) clean[key] = Math.round(value * 10) / 10;
    });
  }
  return clean;
}

function normalizeDeepAnalysis(deep) {
  if (!deep || typeof deep !== "object") return null;
  const pauses = deep.pauses && typeof deep.pauses === "object"
    ? {
        count: cleanNumber(deep.pauses.count, 0, 10000) || 0,
        longestSeconds: cleanNumber(deep.pauses.longestSeconds, 0, 86400) || 0,
        totalSeconds: cleanNumber(deep.pauses.totalSeconds, 0, 86400) || 0,
        longCount: cleanNumber(deep.pauses.longCount, 0, 10000) || 0,
        note: typeof deep.pauses.note === "string" ? deep.pauses.note.slice(0, 1000) : ""
      }
    : null;
  const repeats = deep.repeats && typeof deep.repeats === "object" ? deep.repeats : {};
  const repeatList = (list, field) => (Array.isArray(list) ? list : [])
    .filter((item) => item && typeof item[field] === "string")
    .slice(0, 20)
    .map((item) => ({ [field]: item[field].slice(0, 200), count: cleanNumber(item.count, 0, 100000) || 0 }));
  return {
    pauses,
    repeats: { words: repeatList(repeats.words, "word"), phrases: repeatList(repeats.phrases, "phrase") },
    grammarFlags: (Array.isArray(deep.grammarFlags) ? deep.grammarFlags : [])
      .filter((flag) => flag && typeof flag.label === "string" && typeof flag.detail === "string")
      .slice(0, 20)
      .map((flag) => ({ id: String(flag.id || ""), label: flag.label.slice(0, 200), detail: flag.detail.slice(0, 1000) }))
  };
}

function normalizeInterview(interview) {
  if (!interview || typeof interview !== "object") return undefined;
  const config = interview.config && typeof interview.config === "object" ? interview.config : {};
  const turns = (Array.isArray(interview.turns) ? interview.turns : [])
    .filter((turn) => turn && typeof turn === "object")
    .slice(0, 100)
    .map((turn) => {
      const question = turn.question && typeof turn.question === "object" ? turn.question : {};
      const evaluation = turn.evaluation && typeof turn.evaluation === "object"
        ? {
            ...turn.evaluation,
            overall: cleanNumber(turn.evaluation.overall, 0, 10),
            scores: normalizeScores(turn.evaluation.scores),
            feedback: typeof turn.evaluation.feedback === "string" ? turn.evaluation.feedback.slice(0, 2000) : "",
            strengths: cleanStringList(turn.evaluation.strengths),
            improvements: cleanStringList(turn.evaluation.improvements)
          }
        : null;
      return {
        ...turn,
        question: {
          ...question,
          question: typeof question.question === "string" ? question.question.slice(0, 1000) : "Question unavailable.",
          category: typeof question.category === "string" ? question.category.slice(0, 100) : "Interview",
          topic: typeof question.topic === "string" ? question.topic.slice(0, 200) : "",
          difficulty: typeof question.difficulty === "string" ? question.difficulty.slice(0, 50) : "Medium"
        },
        transcript: typeof turn.transcript === "string" ? turn.transcript.slice(0, 20000) : "",
        skipped: Boolean(turn.skipped),
        duration: cleanNumber(turn.duration, 0, 86400) || 0,
        evaluation,
        probes: (Array.isArray(turn.probes) ? turn.probes : [])
          .filter((probe) => probe && typeof probe.text === "string")
          .slice(0, 20)
          .map((probe) => ({
            text: probe.text.slice(0, 500),
            trigger: typeof probe.trigger === "string" ? probe.trigger.slice(0, 100) : "",
            at: cleanNumber(probe.at, 0, 86400) || 0,
            partial: typeof probe.partial === "string" ? probe.partial.slice(0, 500) : ""
          }))
      };
    });
  return {
    ...interview,
    turns,
    config: {
      ...config,
      position: typeof config.position === "string" ? config.position.slice(0, 200) : "Interview",
      difficulty: typeof config.difficulty === "string" ? config.difficulty.slice(0, 50) : "Medium",
      durationMinutes: cleanNumber(config.durationMinutes, 0, 600) || 0,
      durationSeconds: cleanNumber(config.durationSeconds, 0, 86400) || 0,
      maxQuestions: cleanNumber(config.maxQuestions, 0, 100) || turns.length
    },
    completionReason: typeof interview.completionReason === "string" ? interview.completionReason.slice(0, 500) : ""
  };
}

// Repair one history item, or return null to drop it. An item with no
// usable date cannot be placed in history/streaks, so it is dropped;
// everything else gets safe defaults instead of crashing a render.
function normalizeHistoryItem(item, index = 0) {
  if (!item || typeof item !== "object" || Array.isArray(item)) return null;
  const date = new Date(item.date);
  if (!Number.isFinite(date.getTime())) return null;
  const challenge = item.challenge && typeof item.challenge === "object" ? item.challenge : {};
  const metrics = item.metrics && typeof item.metrics === "object" ? item.metrics : {};
  const normalized = {
    ...item,
    id: item.id != null && String(item.id) ? String(item.id).slice(0, 200) : `recovered-${date.getTime()}-${index}`,
    date: date.toISOString(),
    challenge: {
      ...challenge,
      label: typeof challenge.label === "string" ? challenge.label.slice(0, 200) : "Practice",
      text: typeof challenge.text === "string" ? challenge.text.slice(0, 2000) : "",
      difficulty: typeof challenge.difficulty === "string" ? challenge.difficulty.slice(0, 50) : "",
      mode: typeof challenge.mode === "string" ? challenge.mode.slice(0, 50) : "",
      duration: cleanNumber(challenge.duration, 0, 86400) || 0
    },
    transcript: typeof item.transcript === "string" ? item.transcript.slice(0, 50000) : "",
    typed: Boolean(item.typed),
    overall: cleanNumber(item.overall, 0, 10),
    scores: normalizeScores(item.scores),
    strengths: cleanStringList(item.strengths),
    improvements: cleanStringList(item.improvements),
    advice: Array.isArray(item.advice) ? cleanStringList(item.advice) : (typeof item.advice === "string" ? item.advice.slice(0, 5000) : ""),
    provider: typeof item.provider === "string" ? item.provider.slice(0, 50) : "local",
    metrics: {
      ...metrics,
      duration: cleanNumber(metrics.duration, 0, 86400) || 0,
      words: cleanNumber(metrics.words, 0, 1000000) || 0,
      wpm: metrics.wpm == null ? null : cleanNumber(metrics.wpm, 0, 2000),
      fillerCount: metrics.fillerCount == null ? null : cleanNumber(metrics.fillerCount, 0, 1000000),
      fillerRate: metrics.fillerRate == null ? null : cleanNumber(metrics.fillerRate, 0, 100),
      crutchCount: metrics.crutchCount == null ? null : cleanNumber(metrics.crutchCount, 0, 1000000),
      sentenceCount: cleanNumber(metrics.sentenceCount, 0, 100000) || 0
    },
    deepAnalysis: normalizeDeepAnalysis(item.deepAnalysis)
  };
  const interview = normalizeInterview(item.interview);
  if (interview) normalized.interview = interview;
  else delete normalized.interview;
  if (item.drill && typeof item.drill === "object") {
    normalized.drill = {
      id: String(item.drill.id || "").slice(0, 50),
      title: String(item.drill.title || "").slice(0, 200),
      headline: String(item.drill.headline || "").slice(0, 1000),
      lines: cleanStringList(item.drill.lines, 20, 500),
      footer: String(item.drill.footer || "").slice(0, 500)
    };
  } else delete normalized.drill;
  if (item.story && typeof item.story === "object") {
    const storyScores = {};
    ["hook", "arc", "detail", "payoff"].forEach((key) => {
      const value = cleanNumber(item.story.scores?.[key], 0, 10);
      if (value != null) storyScores[key] = Math.round(value * 10) / 10;
    });
    const map = item.story.map && typeof item.story.map === "object" ? item.story.map : {};
    normalized.story = {
      format: String(item.story.format || "personal").slice(0, 50),
      words: cleanStringList(item.story.words, 10, 100),
      wordsUsed: cleanStringList(item.story.wordsUsed, 10, 100),
      twist: typeof item.story.twist === "string" ? item.story.twist.slice(0, 500) : null,
      twistShown: Boolean(item.story.twistShown),
      scores: storyScores,
      source: String(item.story.source || "local").slice(0, 50),
      map: {
        beginning: String(map.beginning || "").slice(0, 10000),
        turn: String(map.turn || "").slice(0, 10000),
        ending: String(map.ending || "").slice(0, 10000),
        weakest: ["beginning", "turn", "ending"].includes(map.weakest) ? map.weakest : "turn",
        fix: String(map.fix || "").slice(0, 500)
      }
    };
    // Keep the challenge's story meta (format/words/twist) in sync.
    normalized.challenge.story = {
      format: normalized.story.format,
      words: normalized.story.words,
      twist: normalized.story.twist
    };
    delete normalized.challenge.storyPool;
  } else delete normalized.story;
  if (item.presentation && typeof item.presentation === "object") {
    const presScores = {};
    ["hook", "slideFlow", "clarity", "timing", "takeaway"].forEach((key) => {
      const value = cleanNumber(item.presentation.scores?.[key], 0, 10);
      if (value != null) presScores[key] = Math.round(value * 10) / 10;
    });
    normalized.presentation = {
      path: String(item.presentation.path || "topics").slice(0, 30),
      format: String(item.presentation.format || "pitch").slice(0, 30),
      bossLevel: String(item.presentation.bossLevel || "professor").slice(0, 30),
      deckName: typeof item.presentation.deckName === "string" ? item.presentation.deckName.slice(0, 200) : null,
      scores: presScores,
      source: String(item.presentation.source || "local").slice(0, 50),
      fix: String(item.presentation.fix || "").slice(0, 500),
      coverage: item.presentation.coverage && typeof item.presentation.coverage === "object"
        ? { covered: cleanNumber(item.presentation.coverage.covered, 0, 100) || 0,
            total: cleanNumber(item.presentation.coverage.total, 0, 100) || 0,
            percent: cleanNumber(item.presentation.coverage.percent, 0, 100),
            items: (Array.isArray(item.presentation.coverage.items) ? item.presentation.coverage.items : [])
              .slice(0, 60).map((n) => ({ slide: cleanNumber(n?.slide, 1, 100) || 1,
                text: String(n?.text || "").slice(0, 500), covered: Boolean(n?.covered) })) }
        : null,
      reading: (Array.isArray(item.presentation.reading) ? item.presentation.reading : [])
        .slice(0, 60).map((r) => ({ slide: cleanNumber(r?.slide, 1, 100) || 1 })),
      rambling: (Array.isArray(item.presentation.rambling) ? item.presentation.rambling : [])
        .slice(0, 60).map((n) => cleanNumber(n, 1, 100)).filter(Boolean),
      slides: (Array.isArray(item.presentation.slides) ? item.presentation.slides : [])
        .slice(0, 60).map((sl) => ({ text: String(sl?.text || "").slice(0, 600),
          notes: String(sl?.notes || "").slice(0, 1000),
          seconds: cleanNumber(sl?.seconds, 0, 3600) || 0,
          spoken: String(sl?.spoken || "").slice(0, 1200) }))
    };
    normalized.challenge.presentation = {
      path: normalized.presentation.path, format: normalized.presentation.format,
      bossLevel: normalized.presentation.bossLevel, deckName: normalized.presentation.deckName,
      slides: normalized.presentation.slides.map((sl) => ({ text: sl.text, notes: sl.notes }))
    };
  } else delete normalized.presentation;
  if (item.liveCoach && typeof item.liveCoach === "object") {
    normalized.liveCoach = {
      enabled: Boolean(item.liveCoach.enabled),
      intensity: item.liveCoach.intensity === "standard" ? "standard" : "gentle",
      summary: String(item.liveCoach.summary || "").slice(0, 1000),
      nudges: (Array.isArray(item.liveCoach.nudges) ? item.liveCoach.nudges : [])
        .filter((nudge) => nudge && typeof nudge.text === "string")
        .slice(0, 50)
        .map((nudge) => ({
          t: cleanNumber(nudge.t, 0, 86400) || 0,
          type: String(nudge.type || "").slice(0, 50),
          text: nudge.text.slice(0, 500),
          detail: String(nudge.detail || "").slice(0, 1000),
          shown: Boolean(nudge.shown)
        }))
    };
  } else delete normalized.liveCoach;
  return normalized;
}

function normalizeHistory(value) {
  if (!Array.isArray(value)) return [];
  const seen = new Set();
  return value
    .map((item, index) => normalizeHistoryItem(item, index))
    .filter((item) => {
      if (!item || seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 25);
}

function loadHistory() {
  let raw = null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
    if (raw == null) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      backupCorruptStorage(STORAGE_KEY, STORAGE_BACKUP_KEY, raw);
      return [];
    }
    const normalized = normalizeHistory(parsed);
    // Persist the cleaned/capped (25) history back, so dropped or
    // repaired items do not linger in storage load after load.
    try {
      const cleaned = JSON.stringify(normalized);
      if (cleaned !== raw) localStorage.setItem(STORAGE_KEY, cleaned);
    } catch { /* Quota: in-memory history still works this session. */ }
    return normalized;
  } catch {
    if (raw != null) backupCorruptStorage(STORAGE_KEY, STORAGE_BACKUP_KEY, raw);
    return [];
  }
}

function loadProfile() {
  let raw = null;
  try {
    raw = localStorage.getItem(PROFILE_STORAGE_KEY);
    const saved = JSON.parse(raw || "null");
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) {
      if (raw != null) backupCorruptStorage(PROFILE_STORAGE_KEY, PROFILE_BACKUP_KEY, raw);
      return { ...PROFILE_DEFAULTS, mascot: { ...MASCOT_DEFAULTS } };
    }
    const profile = {
      ...PROFILE_DEFAULTS,
      name: typeof saved.name === "string" ? saved.name.trim().slice(0, 32) : "",
      handle: typeof saved.handle === "string" ? saved.handle.trim().replace(/^@/, "").toLowerCase().slice(0, 20) : "",
      weeklyGoal: Math.min(7, Math.max(1, Number(saved.weeklyGoal) || 3)),
      mascot: { ...MASCOT_DEFAULTS, ...(saved.mascot && typeof saved.mascot === "object" ? saved.mascot : {}) }
    };
    try {
      const cleaned = JSON.stringify(profile);
      if (cleaned !== raw) localStorage.setItem(PROFILE_STORAGE_KEY, cleaned);
    } catch { /* In-memory profile still works this session. */ }
    return profile;
  } catch {
    if (raw != null) backupCorruptStorage(PROFILE_STORAGE_KEY, PROFILE_BACKUP_KEY, raw);
    return { ...PROFILE_DEFAULTS, mascot: { ...MASCOT_DEFAULTS } };
  }
}

function saveProfile() {
  try {
    localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(state.profile));
    window.SpeakUpFirebase?.saveProfile(state.profile).catch((error) => {
      if (el.profileSaveStatus) el.profileSaveStatus.textContent = `Saved on this device. Cloud save failed: ${error.message}`;
    });
    return true;
  } catch (error) {
    notifyStorageError(error);
    if (el.profileSaveStatus) el.profileSaveStatus.textContent = "Couldn’t save here. Check this browser’s storage settings.";
    return false;
  }
}

function localDayKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function shiftDayKey(key, amount) {
  const [year, month, day] = key.split("-").map(Number);
  const date = new Date(year, month - 1, day, 12);
  date.setDate(date.getDate() + amount);
  return localDayKey(date);
}

// --- Streak aggregates ---------------------------------------------------
// { dayKeys, dayCounts, totalSessions, totalScoredSessions, totalSeconds,
//   bestStreak, recentSessionIds } persisted under its own key. History
// stays capped at 25 sessions; these aggregates are not.

function isValidDayKey(key) {
  if (typeof key !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(key)) return false;
  const [year, month, day] = key.split("-").map(Number);
  const date = new Date(year, month - 1, day, 12);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}

function emptyStreakAggregates() {
  return {
    v: 2, dayKeys: [], dayCounts: {}, totalSessions: 0,
    totalScoredSessions: 0, totalSeconds: 0, bestStreak: 0, recentSessionIds: []
  };
}

// One rule everywhere (streak, weekly goal, growth totals): only scored
// sessions on or before today count. Unscored attempts (no usable speech)
// and future-dated sessions never complete a goal or extend a streak.
function isScoredSession(item) {
  return Number.isFinite(item?.overall) && item.overall > 0;
}
function isFutureSession(item) {
  const date = new Date(item?.date);
  return Number.isFinite(date.getTime()) && localDayKey(date) > localDayKey(new Date());
}
function countsTowardProgress(item) {
  return isScoredSession(item) && !isFutureSession(item);
}

function historyDayCounts(history) {
  const counts = {};
  (Array.isArray(history) ? history : []).forEach((item) => {
    if (!countsTowardProgress(item)) return;
    const key = localDayKey(new Date(item.date));
    counts[key] = (counts[key] || 0) + 1;
  });
  return counts;
}

function finalizeStreakAggregates(aggregates) {
  const dayCounts = {};
  const todayKey = localDayKey(new Date());
  Object.entries(aggregates.dayCounts || {}).forEach(([key, count]) => {
    if (isValidDayKey(key) && key <= todayKey) dayCounts[key] = Math.max(1, Math.min(10000, Math.round(Number(count) || 1)));
  });
  (aggregates.dayKeys || []).forEach((key) => {
    if (isValidDayKey(key) && key <= todayKey && !dayCounts[key]) dayCounts[key] = 1;
  });
  const dayKeys = Object.keys(dayCounts).sort();
  const computedBest = streakStats(dayKeys).best;
  return {
    v: 2,
    dayKeys,
    dayCounts,
    totalSessions: Math.max(0, Math.round(Number(aggregates.totalSessions) || 0)),
    totalScoredSessions: Math.max(0, Math.round(Number(aggregates.totalScoredSessions) || 0)),
    totalSeconds: Math.max(0, Math.round(Number(aggregates.totalSeconds) || 0)),
    bestStreak: Math.max(computedBest, Math.round(Number(aggregates.bestStreak) || 0)),
    recentSessionIds: (Array.isArray(aggregates.recentSessionIds) ? aggregates.recentSessionIds : [])
      .filter((id) => typeof id === "string" && id).slice(-100)
  };
}

function seedStreakAggregates(history) {
  const items = Array.isArray(history) ? history : [];
  const scored = items.filter(countsTowardProgress);
  return finalizeStreakAggregates({
    dayCounts: historyDayCounts(items),
    totalSessions: scored.length,
    totalScoredSessions: scored.length,
    totalSeconds: scored.reduce((sum, item) => sum + (Number(item.metrics?.duration) || 0), 0),
    recentSessionIds: items.map((item) => String(item.id || "")).filter(Boolean)
  });
}

// Fold history items into aggregates without double-counting: day counts
// take the per-day max, and only session ids never seen before add to the
// totals. Safe to call on every load and every cloud merge.
function mergeHistoryIntoAggregates(aggregates, history) {
  const items = Array.isArray(history) ? history : [];
  const next = { ...aggregates, dayCounts: { ...aggregates.dayCounts }, recentSessionIds: [...aggregates.recentSessionIds] };
  Object.entries(historyDayCounts(items)).forEach(([key, count]) => {
    next.dayCounts[key] = Math.max(next.dayCounts[key] || 0, count);
  });
  items.forEach((item) => {
    const id = String(item?.id || "");
    if (!id || next.recentSessionIds.includes(id)) return;
    next.recentSessionIds.push(id);
    if (!countsTowardProgress(item)) return;
    next.totalSessions += 1;
    next.totalScoredSessions += 1;
    next.totalSeconds += Number(item.metrics?.duration) || 0;
  });
  return finalizeStreakAggregates(next);
}

// Union with aggregates carried by a cloud payload, if it ever sends them.
// If the cloud sends none, local aggregates are left exactly as they are.
function mergeCloudAggregates(aggregates, cloud) {
  if (!cloud || typeof cloud !== "object") return aggregates;
  const dayCounts = { ...aggregates.dayCounts };
  const cloudCounts = cloud.dayCounts && typeof cloud.dayCounts === "object" ? cloud.dayCounts : {};
  Object.entries(cloudCounts).forEach(([key, count]) => {
    if (isValidDayKey(key)) dayCounts[key] = Math.max(dayCounts[key] || 0, Math.round(Number(count) || 0));
  });
  (Array.isArray(cloud.dayKeys) ? cloud.dayKeys : []).forEach((key) => {
    if (isValidDayKey(key) && !dayCounts[key]) dayCounts[key] = 1;
  });
  return finalizeStreakAggregates({
    dayCounts,
    totalSessions: Math.max(aggregates.totalSessions, Math.round(Number(cloud.totalSessions) || 0)),
    totalScoredSessions: Math.max(aggregates.totalScoredSessions, Math.round(Number(cloud.totalScoredSessions) || 0)),
    totalSeconds: Math.max(aggregates.totalSeconds, Math.round(Number(cloud.totalSeconds) || 0)),
    bestStreak: Math.max(aggregates.bestStreak, Math.round(Number(cloud.bestStreak) || 0)),
    recentSessionIds: [...aggregates.recentSessionIds,
      ...(Array.isArray(cloud.recentSessionIds) ? cloud.recentSessionIds.filter((id) => typeof id === "string") : [])]
  });
}

function persistStreakAggregates() {
  try {
    localStorage.setItem(STREAK_AGGREGATES_KEY, JSON.stringify(state.streakAggregates));
    return true;
  } catch (error) {
    notifyStorageError(error);
    return false;
  }
}

function loadStreakAggregates(history) {
  let raw = null;
  try {
    raw = localStorage.getItem(STREAK_AGGREGATES_KEY);
    if (raw == null) {
      const seeded = seedStreakAggregates(history);
      state.streakAggregates = seeded;
      persistStreakAggregates();
      return seeded;
    }
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      backupCorruptStorage(STREAK_AGGREGATES_KEY, STREAK_AGGREGATES_BACKUP_KEY, raw);
      const seeded = seedStreakAggregates(history);
      state.streakAggregates = seeded;
      persistStreakAggregates();
      return seeded;
    }
    let base = parsed;
    if (Number(parsed.v) < 2) {
      // v1 counted unscored/future sessions toward streaks. Subtract the
      // ones still visible in history; older aggregate days stay intact.
      const dayCounts = { ...(parsed.dayCounts || {}) };
      let totalSessions = Math.round(Number(parsed.totalSessions) || 0);
      (Array.isArray(history) ? history : []).forEach((item) => {
        if (countsTowardProgress(item)) return;
        const date = new Date(item?.date);
        if (!Number.isFinite(date.getTime())) return;
        const key = localDayKey(date);
        if (dayCounts[key] > 1) dayCounts[key] -= 1;
        else delete dayCounts[key];
        totalSessions = Math.max(0, totalSessions - 1);
      });
      base = { ...parsed, dayCounts, totalSessions };
    }
    const merged = mergeHistoryIntoAggregates(finalizeStreakAggregates(base), history);
    state.streakAggregates = merged;
    persistStreakAggregates();
    return merged;
  } catch {
    if (raw != null) backupCorruptStorage(STREAK_AGGREGATES_KEY, STREAK_AGGREGATES_BACKUP_KEY, raw);
    return seedStreakAggregates(history);
  }
}

function recordPracticeSession(result) {
  if (!state.streakAggregates) state.streakAggregates = seedStreakAggregates(state.history);
  const before = JSON.stringify(state.streakAggregates);
  state.streakAggregates = mergeHistoryIntoAggregates(state.streakAggregates, [result]);
  if (JSON.stringify(state.streakAggregates) !== before) persistStreakAggregates();
}

// Practice days with per-day session counts, from aggregates unioned with
// whatever history still holds (per-day max, so nothing double-counts).
function attemptDayKeys() {
  const counts = { ...(state.streakAggregates?.dayCounts || {}) };
  Object.entries(historyDayCounts(state.history)).forEach(([key, count]) => {
    counts[key] = Math.max(counts[key] || 0, count);
  });
  return Object.entries(counts).sort(([a], [b]) => a.localeCompare(b))
    .flatMap(([key, count]) => Array.from({ length: count }, () => key));
}

function streakStats(dayKeys, storedBest = 0) {
  const todayKey = localDayKey(new Date());
  const uniqueDays = [...new Set(dayKeys)].filter((day) => day <= todayKey).sort();
  const days = new Set(uniqueDays);
  const today = localDayKey(new Date());
  const start = days.has(today) ? today : days.has(shiftDayKey(today, -1)) ? shiftDayKey(today, -1) : null;
  let current = 0;
  if (start) {
    let day = start;
    while (days.has(day)) {
      current += 1;
      day = shiftDayKey(day, -1);
    }
  }

  let best = 0;
  let run = 0;
  let previous = "";
  uniqueDays.forEach((day) => {
    run = previous && shiftDayKey(previous, 1) === day ? run + 1 : 1;
    best = Math.max(best, run);
    previous = day;
  });
  return { current, best: Math.max(best, Math.round(Number(storedBest) || 0)), days };
}

function weekBounds(now = new Date()) {
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12);
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
  return { start, startKey: localDayKey(start) };
}

function renderProfile() {
  const profile = state.profile;
  profile.mascot = { ...MASCOT_DEFAULTS, ...(profile.mascot || {}) };
  const goal = Math.min(7, Math.max(1, Number(profile.weeklyGoal) || 3));

  if (el.profileName && document.activeElement !== el.profileName) el.profileName.value = profile.name || "";
  if (el.profileHandleInput && document.activeElement !== el.profileHandleInput) el.profileHandleInput.value = profile.handle || "";
  if (el.weeklyGoal) el.weeklyGoal.value = String(goal);
  if (el.profileDisplayName) el.profileDisplayName.textContent = profile.name || "The next big voice";
  if (el.profileHandle) el.profileHandle.textContent = profile.handle ? `@${profile.handle}` : "A profile that stays on this device";
  const mascot = profile.mascot;
  if (el.profileMascot) {
    window.SpeakUpCoach?.setConfig(mascot);
    el.profileMascot.setAttribute("aria-label", "Selected Croodles Neutral profile picture");
  }

  const dayKeys = attemptDayKeys();
  const streak = streakStats(dayKeys, state.streakAggregates?.bestStreak);
  const { startKey } = weekBounds();
  const weekDays = Array.from({ length: 7 }, (_, index) => shiftDayKey(startKey, index));
  const weekCount = dayKeys.filter((day) => day >= startKey && day <= weekDays[6]).length;
  const complete = weekCount >= goal;
  const progress = Math.min(100, Math.round((weekCount / goal) * 100));

  if (el.weeklyGoalCount) el.weeklyGoalCount.textContent = String(weekCount);
  if (el.weeklyGoalTarget) el.weeklyGoalTarget.textContent = `of ${goal} session${goal === 1 ? "" : "s"}`;
  if (el.weeklyGoalProgress) {
    el.weeklyGoalProgress.setAttribute("aria-valuemax", String(goal));
    el.weeklyGoalProgress.setAttribute("aria-valuenow", String(Math.min(goal, weekCount)));
    el.weeklyGoalProgress.setAttribute("aria-valuetext", `${weekCount} of ${goal} sessions this week`);
  }
  if (el.weeklyGoalFill) el.weeklyGoalFill.style.width = `${progress}%`;
  if (el.weeklyGoalMessage) {
    el.weeklyGoalMessage.textContent = complete
      ? "Goal complete. Give yourself credit, then keep the good thing going."
      : `${goal - weekCount} more session${goal - weekCount === 1 ? "" : "s"} to hit your weekly goal.`;
  }
  if (el.goalWeek) {
    const today = localDayKey(new Date());
    el.goalWeek.innerHTML = weekDays.map((day, index) => {
      const count = dayKeys.filter((key) => key === day).length;
      const date = new Date(`${day}T12:00:00`);
      const label = new Intl.DateTimeFormat(undefined, { weekday: "short" }).format(date);
      const dayName = new Intl.DateTimeFormat(undefined, { weekday: "long" }).format(date);
      return `<span class="goal-day${count ? " is-active" : ""}${day === today ? " is-today" : ""}" role="img" aria-label="${dayName}${day === today ? " (today)" : ""}: ${count} session${count === 1 ? "" : "s"}" title="${label}: ${count} session${count === 1 ? "" : "s"}"><small aria-hidden="true">${["M", "T", "W", "T", "F", "S", "S"][index]}</small><i aria-hidden="true">${count ? "✓" : ""}</i></span>`;
    }).join("");
  }
  if (el.currentStreak) el.currentStreak.textContent = String(streak.current);
  if (el.bestStreak) el.bestStreak.textContent = `${streak.best} day${streak.best === 1 ? "" : "s"}`;
  if (el.streakMessage) {
    el.streakMessage.textContent = streak.current
      ? "You’re keeping the promise you made to yourself."
      : "One small practice session is enough to start a fresh streak.";
  }
  renderStreakNudge(streak, dayKeys);
}

// Streak reminder: one in-app nudge, shown in the profile area only while
// today's practice is still missing and a live streak would break. It reuses
// the streak computed above — no separate streak system. Dismissing it stores
// today's date, so it stays quiet for the rest of the day; finishing a
// session today (or the day rolling over) hides it again on the next render.
function streakNudgeDismissedToday() {
  try {
    return localStorage.getItem(STREAK_NUDGE_DISMISSED_KEY) === localDayKey(new Date());
  } catch {
    return false;
  }
}

function dismissStreakNudge() {
  try {
    localStorage.setItem(STREAK_NUDGE_DISMISSED_KEY, localDayKey(new Date()));
  } catch { /* The nudge still hides for this render even if storage is unavailable. */ }
  if (el.streakNudge) el.streakNudge.hidden = true;
}

function renderStreakNudge(streak, dayKeys) {
  const nudge = el.streakNudge;
  if (!nudge) return;
  const today = localDayKey(new Date());
  const practicedToday = streak.days.has(today);
  const todayCount = dayKeys.filter((day) => day === today).length;
  const atRisk = !practicedToday && streak.current > 0;
  if (!atRisk || streakNudgeDismissedToday()) {
    nudge.hidden = true;
    return;
  }
  if (el.streakNudgeCount) el.streakNudgeCount.textContent = String(streak.current);
  if (el.streakNudgeMessage) {
    el.streakNudgeMessage.textContent = streak.current === 1
      ? "One session today keeps your streak alive — miss today and it resets to zero."
      : `One session today keeps your ${streak.current}-day streak alive — miss today and it resets to zero.`;
  }
  if (el.streakNudgeProgress) {
    el.streakNudgeProgress.setAttribute("aria-valuenow", String(Math.min(1, todayCount)));
    el.streakNudgeProgress.setAttribute("aria-valuetext", `${todayCount} of 1 session today`);
  }
  if (el.streakNudgeFill) el.streakNudgeFill.style.width = `${Math.min(100, todayCount * 100)}%`;
  if (el.streakNudgeToday) el.streakNudgeToday.textContent = `${todayCount} of 1 session today`;
  nudge.hidden = false;
}

function renderProgress() {
  renderTrends();
  renderProfile();
  const attempts = state.history.filter(countsTowardProgress);
  const aggregates = state.streakAggregates || emptyStreakAggregates();
  if (!attempts.length) {
    if (el.totalSpeeches) el.totalSpeeches.textContent = String(aggregates.totalScoredSessions || 0);
    if (el.bestScore) el.bestScore.textContent = "--";
    if (el.totalTime) el.totalTime.textContent = `${Math.round((aggregates.totalSeconds || 0) / 60)}m`;
    if (el.avgPace) el.avgPace.textContent = "--";
    return;
  }

  const best = Math.max(...attempts.map((item) => item.overall));
  const totalSeconds = Math.max(
    attempts.reduce((sum, item) => sum + (item.metrics.duration || 0), 0),
    aggregates.totalSeconds || 0
  );
  const validWpms = attempts.map((item) => item.metrics.wpm || 0).filter(Boolean);
  const avgPace = validWpms.length ? Math.round(validWpms.reduce((sum, v) => sum + v, 0) / validWpms.length) : "--";

  el.totalSpeeches.textContent = Math.max(attempts.length, aggregates.totalScoredSessions || 0);
  el.bestScore.textContent = best.toFixed(1);
  el.totalTime.textContent = `${Math.round(totalSeconds / 60)}m`;
  el.avgPace.textContent = avgPace !== "--" ? `${avgPace} WPM` : "--";
}

function renderTrends() {
  const container = el.trends;
  if (!container) return;

  const attempts = state.history.filter(countsTowardProgress).reverse();
  if (!attempts.length) {
    container.innerHTML = `
      <div class="growth-empty">
        <span class="growth-empty-ghost" aria-hidden="true">00</span>
        <p class="growth-empty-sticker">Issue #01 — unwritten</p>
        <h3>No reps<br>yet.</h3>
        <p class="growth-empty-copy">Your first curve starts with one loud minute. Speak, get scored,
          and this page fills up with proof.</p>
        <a class="button primary growth-empty-cta" href="#practice">Start your first speech \u2192</a>
        <ul class="growth-empty-tracks" aria-label="What this page tracks">
          <li>01 \u00b7 Score</li>
          <li>02 \u00b7 Pace</li>
          <li>03 \u00b7 Fillers</li>
        </ul>
      </div>`;
    return;
  }

  const overall = attempts.map((item) => item.overall);
  // Typed rounds and sessions saved before pace tracking have no measured
  // pace: plot a gap (null), never a fake 0 WPM cliff.
  const wpm = attempts.map((item) => {
    const value = item.metrics.wpm;
    return Number.isFinite(value) && value > 0 ? value : null;
  });
  // Sessions saved before filler metrics existed have no filler data:
  // plot a gap (null), never a fake 0% that looks like a perfect round.
  const fillers = attempts.map((item) => {
    if (Number.isFinite(item.metrics.fillerRate)) return item.metrics.fillerRate;
    if (Number.isFinite(item.metrics.fillerCount) && item.metrics.words) {
      return round1((item.metrics.fillerCount / item.metrics.words) * 100);
    }
    return null;
  });

  const sessions = attempts.map((item) => ({
    date: item.date || "",
    label: (item.challenge && (item.challenge.label || item.challenge.text)) || ""
  }));
  const cards = [
    { title: "Overall score", values: overall, sessions, opts: { min: 0, max: 10, unit: "", kind: "overall", bestLabel: "Best", note: "Scored out of 10" } },
    { title: "Speaking pace", values: wpm, sessions, opts: { unit: " WPM", kind: "pace", bestLabel: "Fastest", floorZero: true, gapNote: "typed rounds have no pace" } },
    { title: "Filler rate", values: fillers, sessions, opts: { unit: "%", kind: "filler", bestLabel: "Best", lowerBetter: true, floorZero: true, note: "Lower is better" } }
  ];
  container.innerHTML = cards.map((card) => trendCard(card.title, card.values, card.opts)).join("");
  // Charts are drawn at the card's real pixel size so labels stay crisp and
  // legible at any viewport instead of scaling a fixed viewBox.
  container.querySelectorAll(".trend-plot").forEach((plot, index) => {
    const card = cards[index];
    if (!card || !card.values.some((value) => Number.isFinite(value))) return;
    plot.innerHTML = buildTrendSvg(card.values, card.opts, card.title, plot.clientWidth, plot.clientHeight, card.sessions);
    wireTrendInteractions(plot, card);
  });
}

// Charts are measured, not scaled, so redraw when their box changes size:
// window resizes, the page becoming visible, font swaps settling layout.
let trendBoxSize = "";
if (typeof ResizeObserver === "function" && el.trends) {
  new ResizeObserver((entries) => {
    const box = entries[0]?.contentRect;
    if (!box || box.width < 50 || box.height < 50) return;
    const size = `${Math.round(box.width)}x${Math.round(box.height)}`;
    if (size === trendBoxSize) return;
    trendBoxSize = size;
    if (document.querySelector("#progress.active")) requestAnimationFrame(renderTrends);
  }).observe(el.trends);
}

function trendCard(title, values, opts) {
  const finite = values.filter((value) => Number.isFinite(value));
  const hasData = finite.length > 0;
  const latest = hasData ? finite[finite.length - 1] : null;
  const best = hasData ? (opts.lowerBetter ? Math.min(...finite) : Math.max(...finite)) : null;
  const chips = hasData ? `
      <div class="trend-chips">
        <span class="trend-chip trend-chip-latest">Latest <strong>${fmtAxis(latest)}${opts.unit}</strong></span>
        <span class="trend-chip">${opts.bestLabel} <strong>${fmtAxis(best)}${opts.unit}</strong></span>
      </div>` : "";
  const plot = hasData
    ? '<div class="trend-plot"></div>'
    : `<div class="trend-plot trend-plot-empty"><p><strong>No data yet</strong><span>${opts.gapNote ? `Every round so far was typed — ${opts.gapNote}.` : "Speak a round and this curve appears."}</span></p></div>`;
  return `
    <article class="trend-card trend-card-${opts.kind}">
      <div class="trend-head">
        <h3>${title}</h3>
        ${chips}
      </div>
      ${plot}
      <p class="trend-summary">${summarizeTrend(values, opts)}</p>
    </article>
  `;
}

function summarizeTrend(values, opts) {
  const finite = values.filter((value) => Number.isFinite(value));
  if (!finite.length) return "No sessions with this metric yet.";
  const gaps = values.length - finite.length;
  const parts = [`${finite.length} session${finite.length === 1 ? "" : "s"} plotted`];
  if (finite.length === 1) parts.push("one more draws the line");
  else if (gaps > 0 && opts.gapNote) parts.push(opts.gapNote);
  else if (opts.note) parts.push(opts.note);
  if (finite.length > 1) parts.push("scrub the curve");
  return parts.join(" \u00b7 ");
}

function fmtAxis(value) {
  return String(Number(Number(value).toFixed(1)));
}

// Round axis ticks (0 / 25 / 50 / 75 / 100 / 125, never 26.5 / 53 / 79.5):
// pick the 1 / 2 / 2.5 / 5 / 10 step closest to a quarter of the span, then
// snap the axis ends outward to whole steps.
function trendAxis(values, opts) {
  const finite = values.filter((value) => Number.isFinite(value));
  let lo = opts.min != null ? opts.min : Math.min(...finite);
  let hi = opts.max != null ? opts.max : Math.max(...finite);
  if (opts.floorZero) lo = Math.min(0, lo);
  if (!(hi > lo)) hi = lo + 1;
  const rawStep = (hi - lo) / 4;
  const magnitude = Math.pow(10, Math.floor(Math.log10(rawStep)));
  const step = [1, 2, 2.5, 5, 10]
    .map((factor) => factor * magnitude)
    .reduce((best, candidate) => (Math.abs(candidate - rawStep) < Math.abs(best - rawStep) ? candidate : best));
  if (opts.min == null) lo = Math.floor(lo / step) * step;
  if (opts.max == null) hi = Math.ceil(hi / step) * step;
  if (!(hi > lo)) hi = lo + step;
  const ticks = [];
  for (let tick = lo; tick <= hi + step / 1000; tick += step) {
    ticks.push(Math.round(tick * 1000) / 1000);
  }
  return { lo, hi, ticks };
}

function buildTrendSvg(values, opts, title, width, height, sessions = []) {
  const W = Math.max(Math.round(width) || 640, 280);
  const H = Math.max(Math.round(height) || 300, 90);
  const compact = H < 160;
  const pad = { l: 46, r: 20, t: compact ? 22 : 30, b: compact ? 20 : 26 };
  const plotW = W - pad.l - pad.r;
  const plotH = H - pad.t - pad.b;
  const n = values.length;
  const axis = trendAxis(values, opts);
  const span = axis.hi - axis.lo;
  const x = (i) => (n === 1 ? pad.l + plotW / 2 : pad.l + (i / (n - 1)) * plotW);
  const y = (v) => pad.t + plotH - ((v - axis.lo) / span) * plotH;
  const baseY = pad.t + plotH;

  const gridLines = axis.ticks.map((tick) => {
    const gy = y(tick).toFixed(1);
    return `<line class="chart-grid" x1="${pad.l}" y1="${gy}" x2="${W - pad.r}" y2="${gy}"/>
      <text class="chart-axis" x="${pad.l - 8}" y="${Number(gy) + 4}" text-anchor="end">${fmtAxis(tick)}</text>`;
  }).join("");

  // Null values are gaps (metric not recorded for that session): solid line
  // over measured runs, a dashed bridge across the gap so the curve still
  // reads left-to-right without pretending the missing round was zero.
  const runs = [];
  let run = [];
  values.forEach((v, i) => {
    if (Number.isFinite(v)) run.push(i);
    else if (run.length) { runs.push(run); run = []; }
  });
  if (run.length) runs.push(run);
  const point = (i) => `${x(i).toFixed(1)},${y(values[i]).toFixed(1)}`;
  const finiteIndexes = values.map((v, i) => (Number.isFinite(v) ? i : -1)).filter((i) => i >= 0);
  const bridges = [];
  for (let k = 1; k < finiteIndexes.length; k += 1) {
    if (finiteIndexes[k] - finiteIndexes[k - 1] > 1) {
      bridges.push(`<line class="chart-bridge" x1="${x(finiteIndexes[k - 1]).toFixed(1)}" y1="${y(values[finiteIndexes[k - 1]]).toFixed(1)}" x2="${x(finiteIndexes[k]).toFixed(1)}" y2="${y(values[finiteIndexes[k]]).toFixed(1)}"/>`);
    }
  }
  const areas = runs.filter((indexes) => indexes.length > 1).map((indexes) => {
    const pts = indexes.map(point);
    return `<path class="chart-area" d="M${pts[0]} L${pts.join(" L")} L${x(indexes[indexes.length - 1]).toFixed(1)},${baseY.toFixed(1)} L${x(indexes[0]).toFixed(1)},${baseY.toFixed(1)} Z"/>`;
  }).join("");
  const lines = runs.filter((indexes) => indexes.length > 1)
    .map((indexes) => `<polyline class="chart-line" points="${indexes.map(point).join(" ")}"/>`).join("");

  const latestIndex = finiteIndexes[finiteIndexes.length - 1];
  // Poster ghost numeral: huge and faint behind the line. It rests on the
  // latest value and follows whichever session the user scrubs to, so the
  // big number is live data, not decoration.
  const ghost = `<text class="chart-ghost" x="${W - pad.r - 4}" y="${baseY - 6}" text-anchor="end" font-size="${ghostFontSize(fmtAxis(values[latestIndex]), plotW, plotH)}">${fmtAxis(values[latestIndex])}</text>`;
  const crosshair = `<line class="chart-crosshair" x1="0" y1="${pad.t}" x2="0" y2="${baseY}" hidden/>`;
  // Thin value labels by real pixel spacing so neighbouring sessions
  // never collide on mobile (or merge at the right edge on desktop):
  // latest always shows, then walk left keeping a minimum gap.
  const labelGap = compact ? 50 : 68;
  const shownValues = new Set([latestIndex]);
  let lastShownX = x(latestIndex);
  for (let k = finiteIndexes.length - 2; k >= 0; k -= 1) {
    const i = finiteIndexes[k];
    if (lastShownX - x(i) >= labelGap) { shownValues.add(i); lastShownX = x(i); }
  }
  const valueLabels = values.map((v, i) => {
    if (!Number.isFinite(v) || !shownValues.has(i)) return "";
    const text = fmtAxis(v);
    const halfText = Math.max(14, text.length * (compact ? 6 : 8));
    const above = y(v) > pad.t + 16;
    const ly = Math.min(baseY - 4, Math.max(pad.t + 12, above ? y(v) - 14 : y(v) + 28));
    const lx = Math.min(Math.max(x(i), pad.l + halfText), W - pad.r - halfText);
    return `<text class="chart-value${i === latestIndex ? " chart-value-latest" : ""}" data-index="${i}" x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle">${text}</text>`;
  }).join("");
  const dots = values.map((v, i) => Number.isFinite(v)
    ? `<circle class="chart-dot${i === latestIndex ? " chart-dot-latest" : ""}" data-index="${i}" cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="${i === latestIndex ? 8 : 6}"/>` : "").join("");
  // Generous invisible hit targets: hover, tap and keyboard all land here.
  const hits = values.map((v, i) => {
    if (!Number.isFinite(v)) return "";
    const when = sessions[i] && sessions[i].date ? `, ${formatSessionDate(sessions[i].date)}` : "";
    const what = sessions[i] && sessions[i].label ? `, ${sessions[i].label}` : "";
    return `<circle class="chart-hit" data-index="${i}" cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="${compact ? 17 : 20}" tabindex="${i === latestIndex ? "0" : "-1"}" focusable="true" role="button" aria-label="${escapeHtml(`${title}, session ${i + 1} of ${n}: ${fmtAxis(v)}${opts.unit}${when}${what}. Use left and right arrow keys to inspect other sessions.`)}"/>`;
  }).join("");
  const shownSessions = new Set([n - 1]);
  let lastSessionX = x(n - 1);
  for (let i = n - 2; i >= 0; i -= 1) {
    if (lastSessionX - x(i) >= 36) { shownSessions.add(i); lastSessionX = x(i); }
  }
  const xLabels = values.map((v, i) => {
    if (!shownSessions.has(i)) return "";
    const lx = Math.min(Math.max(x(i), pad.l + 12), W - pad.r - 12);
    return `<text class="chart-session" x="${lx.toFixed(1)}" y="${H - 6}" text-anchor="middle">${String(i + 1).padStart(2, "0")}</text>`;
  }).join("");

  return `<svg class="chart-svg${compact ? " chart-compact" : ""}" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" data-plot-w="${plotW}" data-plot-h="${plotH}" data-pad-l="${pad.l}" data-pad-r="${pad.r}" role="img" aria-label="${title} — ${titleForTrend(values)}. Hover, tap, or tab in and use arrow keys to inspect a session.">
    ${gridLines}
    <line class="chart-baseline" x1="${pad.l}" y1="${baseY}" x2="${W - pad.r}" y2="${baseY}"/>
    ${areas}
    ${ghost}
    ${crosshair}
    ${bridges.join("")}
    ${lines}
    ${dots}
    ${valueLabels}
    ${xLabels}
    ${hits}
  </svg>`;
}

function ghostFontSize(text, plotW, plotH) {
  // Bebas numerals are narrow (~0.55em each); cap by both plot height and
  // a share of plot width so even a single-session ghost (huge plot,
  // one value) stays fully inside the card instead of clipping.
  const chars = Math.max(String(text).length, 1);
  const byWidth = (plotW * 0.6) / (0.55 * chars);
  return Math.max(28, Math.round(Math.min(plotH * 0.82, byWidth)));
}

function formatSessionDate(iso) {
  const date = new Date(iso);
  if (!Number.isFinite(date.getTime())) return "";
  return date.toLocaleDateString(undefined, { day: "numeric", month: "short" });
}

// Scrubbing a chart: ghost numeral, crosshair, highlighted point and a
// sticker tooltip all follow the session under the cursor / finger /
// keyboard focus. Leaving the chart rests everything back on the latest.
function wireTrendInteractions(plot, card) {
  const svg = plot.querySelector(".chart-svg");
  if (!svg) return;
  const ghost = svg.querySelector(".chart-ghost");
  const crosshair = svg.querySelector(".chart-crosshair");
  const hits = [...svg.querySelectorAll(".chart-hit")];
  if (!ghost || !hits.length) return;
  const values = card.values;
  const finiteIndexes = values.map((v, i) => (Number.isFinite(v) ? i : -1)).filter((i) => i >= 0);
  const latestIndex = finiteIndexes[finiteIndexes.length - 1];
  const plotW = Number(svg.dataset.plotW) || 600;
  const plotH = Number(svg.dataset.plotH) || 240;
  const W = svg.viewBox.baseVal.width || plot.clientWidth;
  const H = svg.viewBox.baseVal.height || plot.clientHeight;

  const tooltip = document.createElement("div");
  tooltip.className = "chart-tooltip";
  tooltip.hidden = true;
  tooltip.setAttribute("aria-hidden", "true");
  plot.appendChild(tooltip);

  let pinnedIndex = null;

  const dotFor = (i) => svg.querySelector(`.chart-dot[data-index="${i}"]`);
  const labelFor = (i) => svg.querySelector(`.chart-value[data-index="${i}"]`);

  function activate(index) {
    const value = values[index];
    if (!Number.isFinite(value)) return;
    const dot = dotFor(index);
    if (!dot) return;
    const cx = Number(dot.getAttribute("cx"));
    const cy = Number(dot.getAttribute("cy"));
    ghost.textContent = fmtAxis(value);
    ghost.setAttribute("font-size", String(ghostFontSize(fmtAxis(value), plotW, plotH)));
    plot.classList.add("is-scrubbing");
    svg.querySelectorAll(".chart-dot.is-active, .chart-value.is-active")
      .forEach((node) => node.classList.remove("is-active"));
    dot.classList.add("is-active");
    const label = labelFor(index);
    if (label) label.classList.add("is-active");
    if (crosshair) {
      crosshair.setAttribute("x1", cx);
      crosshair.setAttribute("x2", cx);
      crosshair.hidden = false;
    }
    const session = (card.sessions && card.sessions[index]) || {};
    const bits = [`Session ${String(index + 1).padStart(2, "0")}`, `${fmtAxis(value)}${card.opts.unit}`];
    if (session.date) bits.push(formatSessionDate(session.date));
    if (session.label) bits.push(session.label.length > 30 ? `${session.label.slice(0, 30)}\u2026` : session.label);
    tooltip.textContent = bits.join(" \u00b7 ");
    tooltip.style.top = `${(cy / H) * 100}%`;
    tooltip.classList.toggle("is-below", cy < H * 0.34);
    tooltip.hidden = false;
    // Clamp by the tooltip's real width so session 01 / latest never clip.
    const halfPct = plot.clientWidth ? (tooltip.offsetWidth / 2 / plot.clientWidth) * 100 : 14;
    tooltip.style.left = `${Math.min(99 - halfPct, Math.max(1 + halfPct, (cx / W) * 100))}%`;
  }

  function reset() {
    pinnedIndex = null;
    ghost.textContent = fmtAxis(values[latestIndex]);
    ghost.setAttribute("font-size", String(ghostFontSize(fmtAxis(values[latestIndex]), plotW, plotH)));
    plot.classList.remove("is-scrubbing");
    svg.querySelectorAll(".chart-dot.is-active, .chart-value.is-active")
      .forEach((node) => node.classList.remove("is-active"));
    if (crosshair) crosshair.hidden = true;
    tooltip.hidden = true;
  }

  function nearestIndex(clientX) {
    const rect = svg.getBoundingClientRect();
    if (!rect.width) return latestIndex;
    const px = ((clientX - rect.left) / rect.width) * W;
    let best = finiteIndexes[0];
    let bestDist = Infinity;
    finiteIndexes.forEach((i) => {
      const dot = dotFor(i);
      if (!dot) return;
      const dist = Math.abs(Number(dot.getAttribute("cx")) - px);
      if (dist < bestDist) { bestDist = dist; best = i; }
    });
    return best;
  }

  // Mouse / pen: scrub anywhere across the plot, ghost follows live.
  svg.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;
    activate(nearestIndex(event.clientX));
  });
  svg.addEventListener("pointerleave", (event) => {
    if (event.pointerType === "touch") return;
    if (pinnedIndex == null) reset();
  });

  hits.forEach((hit, hitPos) => {
    const index = Number(hit.dataset.index);
    hit.addEventListener("focus", () => {
      hits.forEach((other) => { other.tabIndex = other === hit ? 0 : -1; });
      activate(index);
    });
    hit.addEventListener("keydown", (event) => {
      if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      const nextPos = event.key === "Home" ? 0
        : event.key === "End" ? hits.length - 1
          : Math.min(hits.length - 1, Math.max(0, hitPos + (["ArrowRight", "ArrowDown"].includes(event.key) ? 1 : -1)));
      hits[nextPos]?.focus();
    });
    hit.addEventListener("blur", () => { if (pinnedIndex == null) reset(); });
    hit.addEventListener("click", (event) => {
      event.stopPropagation();
      if (pinnedIndex === index) reset();
      else { pinnedIndex = index; activate(index); }
    });
  });

  // Tap elsewhere on the page unpins (touch has no hover-out).
  plot.addEventListener("pointerdown", (event) => event.stopPropagation());
  document.addEventListener("pointerdown", (event) => {
    if (!plot.isConnected) return;
    if (pinnedIndex != null && !plot.contains(event.target)) reset();
  });
}

function titleForTrend(values) {
  return `Trend across ${values.length} session${values.length === 1 ? "" : "s"}`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[ch]));
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

function loadReportLogo() {
  // Print is always on white paper: always the on-light logo, never the
  // dark-theme variant (which printed as a black blob).
  const logoSrc = "./speakup-logo-on-light.svg";
  if (state.reportLogo && state.reportLogoSource === logoSrc) return Promise.resolve(state.reportLogo);
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      state.reportLogo = img;
      state.reportLogoSource = logoSrc;
      try {
        const c = document.createElement("canvas");
        const scale = Math.min(1, 512 / img.naturalWidth);
        c.width = Math.round(img.naturalWidth * scale);
        c.height = Math.round(img.naturalHeight * scale);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        state.reportLogoDataUrl = c.toDataURL("image/png");
      } catch (err) {
        state.reportLogoDataUrl = null;
      }
      resolve(img);
    };
    img.onerror = () => resolve(null);
    img.src = logoSrc;
  });
}

function waitForImage(img, timeoutMs = 2500) {
  if (img.complete && img.naturalWidth > 0) return Promise.resolve();
  return new Promise((resolve) => {
    const deadline = Date.now() + timeoutMs;
    const tick = () => {
      if ((img.complete && img.naturalWidth > 0) || Date.now() > deadline) resolve();
      else setTimeout(tick, 50);
    };
    tick();
  });
}

async function printReport(result) {
  if (!el.printSheet) return;
  el.printSheet.innerHTML = buildPrintMarkup(result);
  await loadReportLogo();
  const imgs = Array.from(el.printSheet.querySelectorAll("img"));
  await Promise.all(imgs.map(waitForImage));
  try { await document.fonts?.ready; } catch {}
  document.body.classList.add("print-report");
  const cleanup = () => document.body.classList.remove("print-report");
  window.addEventListener("afterprint", cleanup, { once: true });
  try { window.print(); }
  catch (error) { cleanup(); throw error; }
}

// Real PNG export: a canvas-drawn report card (no extra dependency).
// The old "Download report" button only opened the print dialog.
function downloadReportPng(result) {
  const W = 1200, H = 800;
  const canvas = document.createElement("canvas");
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");
  const ink = "#141b2b", paper = "#fff8e6", yellow = "#ffe600", red = "#e62e50";
  ctx.fillStyle = paper; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = yellow; ctx.fillRect(0, 0, W, 150);
  ctx.strokeStyle = ink; ctx.lineWidth = 8; ctx.strokeRect(4, 4, W - 8, H - 8);
  ctx.beginPath(); ctx.moveTo(0, 150); ctx.lineTo(W, 150); ctx.stroke();
  ctx.fillStyle = ink;
  ctx.font = "900 44px system-ui, sans-serif";
  ctx.fillText("SpeakUp AI — Speech Report", 48, 72);
  ctx.font = "700 26px system-ui, sans-serif";
  const title = String(result.interview?.config?.position || result.challenge?.text || "Speech report");
  const wrap = (text, x, y, maxWidth, lineHeight, maxLines) => {
    const words = String(text).split(/\s+/); let line = "", lines = 0;
    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > maxWidth && line) {
        ctx.fillText(line, x, y); y += lineHeight; lines += 1; line = word;
        if (lines >= maxLines) return y;
      } else line = test;
    }
    if (line) { ctx.fillText(line, x, y); y += lineHeight; }
    return y;
  };
  wrap(title, 48, 118, W - 96, 32, 1);
  const hasScore = Number.isFinite(result.overall) && result.overall > 0;
  ctx.fillStyle = red; ctx.font = "900 150px system-ui, sans-serif";
  ctx.fillText(hasScore ? result.overall.toFixed(1) : "—", 48, 360);
  ctx.fillStyle = ink; ctx.font = "800 34px system-ui, sans-serif";
  ctx.fillText("/ 10 overall", 48, 410);
  const m = result.metrics || {};
  ctx.font = "700 28px system-ui, sans-serif";
  const metricBits = [
    Number.isFinite(m.words) ? `${m.words} words` : null,
    Number.isFinite(m.wpm) && m.wpm != null ? `${m.wpm} WPM` : null,
    Number.isFinite(m.fillerCount) && m.fillerCount != null ? `${m.fillerCount} fillers` : null
  ].filter(Boolean).join("  ·  ");
  if (metricBits) ctx.fillText(metricBits, 48, 470);
  let y = 210;
  ctx.font = "800 28px system-ui, sans-serif";
  Object.entries(result.scores || {})
    .filter(([key, value]) => SCORE_LABELS[key] && Number.isFinite(Number(value)))
    .slice(0, 6)
    .forEach(([key, value]) => {
      ctx.fillStyle = ink;
      ctx.fillText(labelFor(key), 560, y);
      ctx.strokeRect(560, y + 12, 420, 22);
      ctx.fillStyle = yellow;
      ctx.fillRect(564, y + 16, Math.max(0, Math.min(10, Number(value))) / 10 * 412, 14);
      ctx.fillStyle = ink;
      ctx.fillText(Number(value).toFixed(1), 1000, y + 30);
      y += 64;
    });
  ctx.font = "700 26px system-ui, sans-serif";
  const strength = (result.strengths || [])[0];
  if (strength) { ctx.fillText("Strength:", 48, 560); wrap(strength, 48, 600, W - 96, 34, 2); }
  ctx.font = "600 22px system-ui, sans-serif";
  ctx.fillText(new Date(result.date || Date.now()).toLocaleDateString(), 48, H - 40);
  canvas.toBlob((blob) => {
    if (blob) downloadBlob(blob, `speakup-report-${localDayKey(new Date())}.png`);
  }, "image/png");
}

function buildPrintMarkup(result) {
  const hasSpeech = hasUsableResultSpeech(result);
  const strengths = hasSpeech && Array.isArray(result.strengths) ? result.strengths.slice(0, 4) : [];
  const improvements = hasSpeech
    ? (Array.isArray(result.improvements) ? result.improvements.slice(0, 4) : [])
    : ["There was no usable spoken answer to assess. Check the microphone and try again."];
  const advice = hasSpeech
    ? result.advice
    : "I could not assess this attempt because the transcript contained no usable speech. Check your microphone and record a short test before trying again.";
  const rubric = hasSpeech ? rubricItemsHtml(result.scores, "print-rubric-item", "print-meter") : "<p>No usable answer was available to score.</p>";

  const transcript = result.transcript
    ? `<section class="print-section"><h3>Transcript</h3><p class="print-transcript">${escapeHtml(result.transcript)}</p></section>`
    : "";
  const fallbackLogo = "./speakup-logo-on-light.svg";
  const title = result.interview?.config?.position || result.challenge.text;
  const scoreText = hasSpeech && Number.isFinite(result.overall) && result.overall > 0 ? `${result.overall.toFixed(1)}<small>/10</small>` : "Not scored";
  const durationLabel = result.interview
    ? `${result.interview.config.durationMinutes} minute session · ${formatTime(result.challenge.duration || result.metrics.duration)} elapsed`
    : `${result.challenge.duration} seconds`;
  const feedbackColumns = [
    strengths.length ? `<div class="print-section"><h3>Strengths</h3><ul>${strengths.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></div>` : "",
    improvements.length ? `<div class="print-section"><h3>Improve Next</h3><ul>${improvements.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></div>` : ""
  ].filter(Boolean).join("");
  const deepAnalysis = hasSpeech && result.deepAnalysis
    ? `<section class="print-section"><h3>Deeper signals</h3>${deepAnalysisSectionHtml(result.deepAnalysis)}</section>`
    : "";
  const probeTurns = result.interview
    ? (result.interview.turns || []).map((turn, index) => ({ turn, index })).filter(({ turn }) => Array.isArray(turn.probes) && turn.probes.length)
    : [];
  const printProbes = probeTurns.length
    ? `<section class="print-section"><h3>Interviewer probes</h3>${probeTurns.map(({ turn, index }) => `<p><strong>Question ${index + 1}:</strong> ${turn.probes.map((probe) => `${escapeHtml(probe.text)} (${Math.round(Number(probe.at) || 0)}s, ${escapeHtml(probe.trigger)})`).join("; ")}</p>`).join("")}</section>`
    : "";
  const liveCoach = result.liveCoach && Array.isArray(result.liveCoach.nudges) && result.liveCoach.nudges.length
    ? `<section class="print-section"><h3>Live coach</h3><p>${escapeHtml(result.liveCoach.summary || "")}</p><ul>${result.liveCoach.nudges.map((nudge) => `<li>${formatTime(Math.max(0, Math.round(nudge.t || 0)))} — ${escapeHtml(nudge.text || "")}</li>`).join("")}</ul></section>`
    : "";

  return `
    <header class="print-header">
      <div class="print-brand">
        <img class="print-logo" src="${state.reportLogoDataUrl || fallbackLogo}" alt="SpeakUp AI logo">
        <div class="print-brand-copy">
          <p class="print-kicker">SpeakUp AI</p>
          <h1>${result.interview ? "Interview Report" : "Speech Report"}</h1>
        </div>
      </div>
      <p class="print-date">${new Date(result.date).toLocaleString()}</p>
    </header>
    <section class="print-challenge">
      <span class="print-tag">${escapeHtml(result.challenge.label)}</span>
      <h2>${escapeHtml(title)}</h2>
      <p class="print-meta">Difficulty: ${escapeHtml(result.challenge.difficulty)} · ${escapeHtml(durationLabel)} · Source: ${labelForProvider(result.provider || "local")}</p>
    </section>
    <section class="print-score-row">
      <div class="print-overall">
        <span>Overall</span>
        <strong>${scoreText}</strong>
      </div>
      <div class="print-metrics">
        <div><span>Words</span><strong>${Number.isFinite(Number(result.metrics.words)) ? Number(result.metrics.words) : "—"}</strong></div>
        <div><span>WPM</span><strong>${Number.isFinite(Number(result.metrics.wpm)) && result.metrics.wpm != null ? Number(result.metrics.wpm) : "—"}</strong></div>
        <div><span>Fillers</span><strong>${Number.isFinite(Number(result.metrics.fillerCount)) && result.metrics.fillerCount != null ? Number(result.metrics.fillerCount) : "—"}</strong></div>
      </div>
    </section>
    <section class="print-section"><h3>Rubric</h3><div class="print-rubric">${rubric}</div></section>
    ${deepAnalysis}
    ${liveCoach}
    ${feedbackColumns ? `<section class="print-columns">${feedbackColumns}</section>` : ""}
    <section class="print-section print-advice"><h3>Coach's advice</h3><p>${escapeHtml(advice)}</p></section>
    ${transcript}
    ${printProbes}
    <footer class="print-footer">Generated with SpeakUp AI</footer>
  `;
}

// ==========================================
// Shareable reports / peer review
// ==========================================
// A share link is a plain URL whose hash carries the report itself
// (base64url JSON). No audio, no account, no resume data and no
// credentials ever go into the link — only whitelisted report fields
// below. The shared view is read-only and never reads or writes the
// viewer's own history. Peer feedback is the same idea in reverse:
// reactions + a short note encoded into a reply link (or copied text)
// the reviewer sends back. Nothing is stored on the server.

const SHARE_MAX_URL_CHARS = 8000;
const SHARE_NOTE_MAX = 500;
const SHARE_REACTIONS = ["Clear", "Confident", "Great examples", "Too fast", "Too many fillers", "Needs structure"];

let shareViewOpen = false;
let currentSharedPayload = null;
let currentShareBaseUrl = "";
const shareFeedback = { reactions: new Set(), note: "" };
let shareStatusTimer = null;

function encodeSharePayload(value) {
  const bytes = new TextEncoder().encode(JSON.stringify(value));
  let binary = "";
  bytes.forEach((byte) => { binary += String.fromCharCode(byte); });
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decodeSharePayload(encoded) {
  const normalized = String(encoded || "").replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(normalized);
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}

function pickShareNumber(value, min = 0, max = 100000) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.max(min, Math.min(max, number)) : null;
}

function pickShareText(value, max = 500) {
  return typeof value === "string" ? value.slice(0, max) : "";
}

// Whitelist only report fields. The interview config holds no resume
// data, but resume summaries and built resumes live next to it on the
// result object, so nothing is ever spread or copied wholesale here.
function buildSharePayload(result, transcriptCap = 3000, turnAnswerCap = 1200) {
  const isInterview = Boolean(result.interview);
  const challenge = result.challenge || {};
  const config = result.interview?.config || {};
  const scores = {};
  Object.entries(result.scores || {}).forEach(([key, value]) => {
    const number = Number(value);
    if (SCORE_LABELS[key] && Number.isFinite(number)) scores[key] = round1(Math.max(0, Math.min(10, number)));
  });
  const metrics = result.metrics || {};
  const transcript = isInterview ? "" : String(result.transcript || "");
  const turns = isInterview ? (result.interview.turns || []).map((turn) => {
    const question = turn.question || {};
    const answer = turn.skipped ? "" : String(turn.transcript || turn.answer || "");
    const score = turn.evaluation
      ? Number(turn.evaluation.overall || averageScores(turn.evaluation.scores))
      : null;
    return {
      q: pickShareText(question.question, 500),
      a: answer.slice(0, turnAnswerCap),
      skipped: Boolean(turn.skipped),
      score: Number.isFinite(score) ? round1(Math.max(0, Math.min(10, score))) : null,
      feedback: pickShareText(turn.evaluation?.feedback, 500)
    };
  }) : null;
  return {
    v: 1,
    kind: isInterview ? "interview" : "speech",
    date: result.date || new Date().toISOString(),
    title: pickShareText(isInterview ? config.position : challenge.text, 200) || "Speech report",
    label: pickShareText(challenge.label, 80),
    difficulty: pickShareText(challenge.difficulty, 20),
    position: isInterview ? pickShareText(config.position, 120) : "",
    durationMinutes: isInterview ? pickShareNumber(config.durationMinutes) : null,
    overall: pickShareNumber(result.overall, 0, 10),
    scores,
    strengths: (result.strengths || []).filter((item) => typeof item === "string").slice(0, 4),
    improvements: (result.improvements || []).filter((item) => typeof item === "string").slice(0, 4),
    advice: Array.isArray(result.advice)
      ? result.advice.filter((item) => typeof item === "string").slice(0, 3).join(" ")
      : pickShareText(result.advice, 600),
    metrics: {
      duration: pickShareNumber(metrics.duration, 0, 86400),
      words: pickShareNumber(metrics.words, 0, 100000),
      wpm: pickShareNumber(metrics.wpm, 0, 1000),
      fillerCount: pickShareNumber(metrics.fillerCount, 0, 100000)
    },
    transcript: transcript.slice(0, transcriptCap),
    transcriptTruncated: transcript.length > transcriptCap,
    turns
  };
}

function buildShareUrl(result) {
  // Shrink the payload until the whole URL fits comfortably in a link.
  const attempts = [[3000, 1200], [1200, 400], [0, 0]];
  let encoded = "";
  for (const [transcriptCap, turnAnswerCap] of attempts) {
    encoded = encodeSharePayload(buildSharePayload(result, transcriptCap, turnAnswerCap));
    if (`${location.origin}${location.pathname}#share=${encoded}`.length <= SHARE_MAX_URL_CHARS) break;
  }
  return `${location.origin}${location.pathname}#share=${encoded}`;
}

function buildReportSummary(result, shareUrl) {
  const payload = buildSharePayload(result);
  const lines = [`SpeakUp report — ${payload.title}`];
  const scoreBits = [`Score: ${Number.isFinite(payload.overall) && payload.overall > 0 ? `${payload.overall.toFixed(1)}/10` : "not scored"}`];
  if (payload.metrics.words != null) scoreBits.push(`${payload.metrics.words} words`);
  if (payload.metrics.wpm != null) scoreBits.push(`${payload.metrics.wpm} WPM`);
  if (payload.metrics.fillerCount != null) scoreBits.push(`${payload.metrics.fillerCount} filler words`);
  lines.push(scoreBits.join(" · "));
  const rubric = Object.entries(payload.scores)
    .map(([key, value]) => `${labelFor(key)} ${Number(value).toFixed(1)}/10`).join(", ");
  if (rubric) lines.push(`Rubric: ${rubric}`);
  if (payload.strengths.length) lines.push(`Strengths: ${payload.strengths.slice(0, 3).join("; ")}`);
  if (payload.improvements.length) lines.push(`Improve next: ${payload.improvements.slice(0, 3).join("; ")}`);
  if (payload.advice) lines.push(`Coach tip: ${payload.advice.slice(0, 200)}`);
  lines.push(`Full report: ${shareUrl}`);
  return lines.join("\n");
}

async function copyTextToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Clipboard API unavailable or blocked (e.g. non-secure context):
    // fall back to a temporary textarea selection.
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const copied = document.execCommand("copy");
      area.remove();
      return copied;
    } catch {
      return false;
    }
  }
}

function showShareStatus(message, target = el.shareStatus) {
  if (!target) return;
  target.textContent = message;
  clearTimeout(shareStatusTimer);
  shareStatusTimer = setTimeout(() => { if (target) target.textContent = ""; }, 5000);
}

async function copyShareLinkFor(result, statusTarget) {
  if (!result) return;
  const copied = await copyTextToClipboard(buildShareUrl(result));
  showShareStatus(copied
    ? "Share link copied — anyone with the link can read this report. No audio or account needed."
    : "Couldn’t copy automatically — your browser blocked clipboard access.", statusTarget);
}

// A share link is attacker-controlled input: rebuild the payload from
// whitelisted fields only, with score keys whitelisted, numbers clamped,
// and every string length-capped, before anything reaches innerHTML.
function sanitizeSharePayload(payload) {
  if (!payload || typeof payload !== "object" || payload.v !== 1 || typeof payload.title !== "string") return null;
  const scores = {};
  if (payload.scores && typeof payload.scores === "object") {
    Object.entries(payload.scores).forEach(([key, value]) => {
      const number = Number(value);
      if (SCORE_LABELS[key] && Number.isFinite(number)) scores[key] = round1(Math.max(0, Math.min(10, number)));
    });
  }
  const metrics = payload.metrics && typeof payload.metrics === "object" ? payload.metrics : {};
  const date = new Date(payload.date);
  const textList = (value) => (Array.isArray(value)
    ? value.filter((item) => typeof item === "string").slice(0, 4).map((item) => item.slice(0, 500))
    : []);
  return {
    v: 1,
    kind: payload.kind === "interview" ? "interview" : "speech",
    date: Number.isFinite(date.getTime()) ? date.toISOString() : "",
    title: payload.title.slice(0, 200) || "Speech report",
    label: pickShareText(payload.label, 80),
    difficulty: pickShareText(payload.difficulty, 20),
    position: pickShareText(payload.position, 120),
    durationMinutes: pickShareNumber(payload.durationMinutes, 0, 600),
    overall: pickShareNumber(payload.overall, 0, 10),
    scores,
    strengths: textList(payload.strengths),
    improvements: textList(payload.improvements),
    advice: pickShareText(payload.advice, 600),
    metrics: {
      duration: pickShareNumber(metrics.duration, 0, 86400),
      words: pickShareNumber(metrics.words, 0, 100000),
      wpm: pickShareNumber(metrics.wpm, 0, 1000),
      fillerCount: pickShareNumber(metrics.fillerCount, 0, 100000)
    },
    transcript: pickShareText(payload.transcript, 3000),
    transcriptTruncated: Boolean(payload.transcriptTruncated),
    turns: Array.isArray(payload.turns) ? payload.turns.slice(0, 50).map((turn) => ({
      q: pickShareText(turn?.q, 500),
      a: pickShareText(turn?.a, 1200),
      skipped: Boolean(turn?.skipped),
      score: pickShareNumber(turn?.score, 0, 10),
      feedback: pickShareText(turn?.feedback, 500)
    })) : null
  };
}

function sanitizeShareReply(reply) {
  if (!reply || typeof reply !== "object" || reply.v !== 1) return null;
  return {
    v: 1,
    reactions: Array.isArray(reply.reactions)
      ? reply.reactions.filter((item) => SHARE_REACTIONS.includes(item)).slice(0, SHARE_REACTIONS.length)
      : [],
    note: pickShareText(reply.note, SHARE_NOTE_MAX)
  };
}

function parseShareHash(hash) {
  const raw = String(hash || "").replace(/^#/, "");
  if (!raw.startsWith("share=")) return null;
  const rest = raw.slice("share=".length);
  const replyIndex = rest.indexOf("&reply=");
  const encoded = replyIndex === -1 ? rest : rest.slice(0, replyIndex);
  const replyEncoded = replyIndex === -1 ? "" : rest.slice(replyIndex + "&reply=".length);
  try {
    const payload = sanitizeSharePayload(decodeSharePayload(encoded));
    if (!payload) return { error: true };
    let reply = null;
    if (replyEncoded) reply = sanitizeShareReply(decodeSharePayload(replyEncoded));
    return { payload, reply };
  } catch {
    return { error: true };
  }
}

function buildShareReportMarkup(payload) {
  const hasScore = Number.isFinite(payload.overall) && payload.overall > 0;
  const rubric = rubricItemsHtml(payload.scores);
  const metaBits = [
    payload.difficulty,
    payload.kind === "interview" && payload.durationMinutes
      ? `${payload.durationMinutes} minute session`
      : (payload.metrics.duration != null ? `${payload.metrics.duration} seconds` : ""),
    payload.date ? new Date(payload.date).toLocaleString() : ""
  ].filter(Boolean);
  const metricBits = [];
  if (payload.metrics.words != null) metricBits.push(`${payload.metrics.words} words`);
  if (payload.metrics.wpm != null) metricBits.push(`${payload.metrics.wpm} WPM`);
  if (payload.metrics.fillerCount != null) metricBits.push(`${payload.metrics.fillerCount} filler words`);
  const turns = Array.isArray(payload.turns) ? payload.turns.map((turn, index) => `
    <article class="interview-turn-report">
      <header class="interview-turn-heading">
        <div><span class="turn-index">Question ${index + 1}</span></div>
        ${turn.score != null
          ? `<span class="turn-score">${Number(turn.score).toFixed(1)}<small>/10</small></span>`
          : `<span class="turn-skipped">${turn.skipped ? "Skipped" : "Not scored"}</span>`}
      </header>
      <div class="turn-report-content">
        <section class="turn-report-question"><h3>Question</h3><p>${escapeHtml(turn.q || "Question unavailable.")}</p></section>
        <section class="turn-report-answer"><h3>Your answer</h3><p>${escapeHtml(turn.skipped ? "This question was skipped." : turn.a || "No answer transcript was saved.")}</p></section>
        ${turn.feedback ? `<section class="turn-report-feedback"><h3>Interviewer feedback</h3><p>${escapeHtml(turn.feedback)}</p></section>` : ""}
      </div>
    </article>`).join("") : "";
  return `
  <article class="report">
    <header class="report-header report-hero">
      <p class="kicker">${payload.kind === "interview" ? "Interview report" : "Speech report"} · Shared</p>
      <h1>${escapeHtml(payload.title)}</h1>
      <ul class="report-meta">${metaBits.map((bit) => `<li>${escapeHtml(bit)}</li>`).join("")}</ul>
    </header>
    <div class="score-card report-score">
      <p class="kicker">Overall score</p>
      <strong>${hasScore ? Number(payload.overall).toFixed(1) : "—"}</strong>
      <span>/ 10</span>
      ${metricBits.length ? `<p>${escapeHtml(metricBits.join(" · "))}</p>` : ""}
    </div>
    <section class="report-section report-rubric">
      <h2>Rubric</h2>
      <div class="rubric-grid">${rubric || "<p>No rubric score is available for this report.</p>"}</div>
    </section>
    ${payload.transcript ? `
    <section class="report-section report-transcript">
      <h2>Transcript</h2>
      <div class="transcript-block">${escapeHtml(payload.transcript)}</div>
      ${payload.transcriptTruncated ? `<p class="share-truncated-note">Transcript shortened for sharing — the full answer lives in the speaker’s history.</p>` : ""}
    </section>` : ""}
    ${turns ? `<section class="report-section"><h2>Answers</h2>${turns}</section>` : ""}
    <section class="report-section feedback-grid report-feedback">
      <article>
        <h2>Strengths</h2>
        <ul>${(payload.strengths || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("") || "<li>—</li>"}</ul>
      </article>
      <article>
        <h2>Improve next</h2>
        <ul>${(payload.improvements || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("") || "<li>—</li>"}</ul>
      </article>
    </section>
    ${payload.advice ? `
    <section class="report-section advice-block report-advice">
      <h2>Coaching tips</h2>
      <p>${escapeHtml(payload.advice)}</p>
    </section>` : ""}
  </article>`;
}

function renderShareReactions() {
  if (!el.shareReactions) return;
  el.shareReactions.innerHTML = "";
  SHARE_REACTIONS.forEach((reaction) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `button ghost share-reaction${shareFeedback.reactions.has(reaction) ? " is-selected" : ""}`;
    button.textContent = reaction;
    button.setAttribute("aria-pressed", String(shareFeedback.reactions.has(reaction)));
    button.addEventListener("click", () => {
      if (shareFeedback.reactions.has(reaction)) shareFeedback.reactions.delete(reaction);
      else shareFeedback.reactions.add(reaction);
      renderShareReactions();
    });
    el.shareReactions.appendChild(button);
  });
}

function renderReceivedReply(reply) {
  const box = el.sharePeerReceived;
  if (!box) return;
  const reactions = Array.isArray(reply.reactions)
    ? reply.reactions.filter((item) => typeof item === "string")
    : [];
  const note = typeof reply.note === "string" ? reply.note : "";
  if (!reactions.length && !note) {
    box.hidden = true;
    box.innerHTML = "";
    return;
  }
  box.hidden = false;
  box.innerHTML = `
    <p class="kicker">Peer feedback on this report</p>
    ${reactions.length ? `<p><strong>Reactions:</strong> ${reactions.map((item) => escapeHtml(item)).join(", ")}</p>` : ""}
    ${note ? `<p>${escapeHtml(note)}</p>` : ""}`;
}

function enterShareView(payload, reply) {
  shareViewOpen = true;
  currentSharedPayload = payload;
  currentShareBaseUrl = payload
    ? `${location.origin}${location.pathname}#share=${encodeSharePayload(payload)}`
    : "";
  shareFeedback.reactions.clear();
  shareFeedback.note = "";
  if (el.shareNote) el.shareNote.value = "";
  if (el.shareReplyStatus) el.shareReplyStatus.textContent = "";
  // The share view stands alone: no sign-in, no splash, no app chrome.
  document.body.classList.remove("auth-check", "auth-gate", "splash-active");
  document.body.classList.add("share-view");
  initialEntryResolved = true;
  if (el.shareView) el.shareView.hidden = false;
  if (!payload) {
    if (el.shareReport) el.shareReport.innerHTML = "";
    if (el.sharePeerReceived) el.sharePeerReceived.hidden = true;
    if (el.shareFeedbackSection) el.shareFeedbackSection.hidden = true;
    if (el.shareError) {
      el.shareError.hidden = false;
      el.shareError.textContent = "This share link couldn’t be opened — it may be incomplete or damaged. Ask the speaker to copy the link again.";
    }
    window.scrollTo(0, 0);
    return;
  }
  if (el.shareError) el.shareError.hidden = true;
  if (el.shareFeedbackSection) el.shareFeedbackSection.hidden = false;
  if (el.shareReport) el.shareReport.innerHTML = buildShareReportMarkup(payload);
  if (reply) renderReceivedReply(reply);
  else if (el.sharePeerReceived) el.sharePeerReceived.hidden = true;
  renderShareReactions();
  window.scrollTo(0, 0);
}

function exitShareView() {
  shareViewOpen = false;
  currentSharedPayload = null;
  currentShareBaseUrl = "";
  document.body.classList.remove("share-view");
  if (el.shareView) el.shareView.hidden = true;
}

function readPeerFeedbackInput() {
  return {
    reactions: [...shareFeedback.reactions],
    note: (el.shareNote?.value || "").trim().slice(0, SHARE_NOTE_MAX)
  };
}

function buildReplyText() {
  const payload = currentSharedPayload;
  const { reactions, note } = readPeerFeedbackInput();
  const lines = [`Peer feedback on your SpeakUp report “${payload?.title || "Speech report"}”${Number.isFinite(payload?.overall) && payload.overall > 0 ? ` (${Number(payload.overall).toFixed(1)}/10)` : ""}:`];
  if (reactions.length) lines.push(`Reactions: ${reactions.join(", ")}`);
  if (note) lines.push(`Note: ${note}`);
  lines.push(`Report: ${currentShareBaseUrl}`);
  return lines.join("\n");
}

function buildReplyUrl() {
  const { reactions, note } = readPeerFeedbackInput();
  return `${currentShareBaseUrl}&reply=${encodeSharePayload({ v: 1, reactions, note })}`;
}

async function copyPeerReply(asLink) {
  const { reactions, note } = readPeerFeedbackInput();
  if (!reactions.length && !note) {
    showShareStatus("Pick a reaction or write a note first.", el.shareReplyStatus);
    return;
  }
  const copied = await copyTextToClipboard(asLink ? buildReplyUrl() : buildReplyText());
  showShareStatus(copied
    ? (asLink ? "Reply link copied — send it back and the speaker will see your note on the report." : "Reply copied — paste it into any chat to send it back.")
    : "Couldn’t copy automatically — your browser blocked clipboard access.", el.shareReplyStatus);
}

// --- Recording playback: local-only audio storage -------------------------
// MediaRecorder captures audio into state.audioBlob, which is then posted to
// /api/transcribe and discarded. This store keeps a copy on this device only
// (IndexedDB), so History entries can be played back. Audio is never added
// to a saved session object, so it never reaches localStorage history or
// Firestore; only the lightweight audioKey string travels with interview
// turns, and players only render when the blob actually exists locally.
// Storage is capped: audio is kept for the 5 most recent sessions only.
const RECORDINGS_DB = "speakup-recordings-v1";
const RECORDINGS_STORE = "recordings";
const MAX_RECORDED_SESSIONS = 5;
const MAX_RECORDING_BYTES = 10 * 1024 * 1024;
const recordingIds = new Set();
let recordingsDbPromise = null;
let activePlayback = null;
const compareSelection = new Set();

function idbRequest(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function idbTransactionDone(tx) {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
}

function openRecordingsDb() {
  if (recordingsDbPromise) return recordingsDbPromise;
  recordingsDbPromise = new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) {
      reject(new Error("IndexedDB unavailable"));
      return;
    }
    const request = indexedDB.open(RECORDINGS_DB, 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore(RECORDINGS_STORE, { keyPath: "id" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    request.onblocked = () => reject(new Error("IndexedDB blocked"));
  });
  recordingsDbPromise.catch(() => { recordingsDbPromise = null; });
  return recordingsDbPromise;
}

async function refreshRecordingIndex() {
  try {
    const db = await openRecordingsDb();
    const keys = await idbRequest(db.transaction(RECORDINGS_STORE, "readonly").objectStore(RECORDINGS_STORE).getAllKeys());
    recordingIds.clear();
    keys.forEach((key) => recordingIds.add(String(key)));
  } catch {
    // Recording storage is best-effort; history still works without it.
  }
}

async function saveRecording(key, blob) {
  if (!key || !blob || !blob.size || blob.size > MAX_RECORDING_BYTES) return;
  try {
    const db = await openRecordingsDb();
    const tx = db.transaction(RECORDINGS_STORE, "readwrite");
    tx.objectStore(RECORDINGS_STORE).put({ id: key, blob, type: blob.type || "audio/webm", savedAt: Date.now() });
    await idbTransactionDone(tx);
    recordingIds.add(key);
    await pruneRecordings();
  } catch {
    // Best-effort: a failed store must never break saving the attempt.
  }
}

async function pruneRecordings() {
  try {
    const db = await openRecordingsDb();
    const records = await idbRequest(db.transaction(RECORDINGS_STORE, "readonly").objectStore(RECORDINGS_STORE).getAll());
    const bySession = new Map();
    records.forEach((record) => {
      const sessionId = String(record.id).split(":turn-")[0];
      const list = bySession.get(sessionId) || [];
      list.push(record);
      bySession.set(sessionId, list);
    });
    const sessions = [...bySession.entries()].sort((a, b) => {
      const latestA = Math.max(...a[1].map((record) => record.savedAt || 0));
      const latestB = Math.max(...b[1].map((record) => record.savedAt || 0));
      return latestB - latestA;
    });
    const doomed = sessions.slice(MAX_RECORDED_SESSIONS).flatMap(([, list]) => list.map((record) => record.id));
    if (!doomed.length) return;
    const tx = db.transaction(RECORDINGS_STORE, "readwrite");
    const store = tx.objectStore(RECORDINGS_STORE);
    doomed.forEach((id) => {
      store.delete(id);
      recordingIds.delete(id);
    });
    await idbTransactionDone(tx);
  } catch {
    // Best-effort pruning.
  }
}

async function getRecordingBlob(key) {
  try {
    const db = await openRecordingsDb();
    const record = await idbRequest(db.transaction(RECORDINGS_STORE, "readonly").objectStore(RECORDINGS_STORE).get(key));
    return record?.blob || null;
  } catch {
    return null;
  }
}

async function clearRecordings() {
  stopActivePlayback();
  recordingIds.clear();
  try {
    const db = await openRecordingsDb();
    const tx = db.transaction(RECORDINGS_STORE, "readwrite");
    tx.objectStore(RECORDINGS_STORE).clear();
    await idbTransactionDone(tx);
  } catch {
    // Best-effort: the in-memory index is already cleared.
  }
}

// Recording keys for a history entry that actually exist on this device.
// Practice attempts store one blob under the session id; interview turns
// store one blob each under "<sessionId>:turn-<n>".
function audioKeysFor(item) {
  if (!item) return [];
  if (item.interview) {
    const turns = Array.isArray(item.interview.turns) ? item.interview.turns : [];
    return turns
      .map((turn, index) => turn.audioKey || `${item.id}:turn-${index}`)
      .filter((key) => key && recordingIds.has(key));
  }
  return recordingIds.has(item.id) ? [item.id] : [];
}

function stopActivePlayback() {
  if (!activePlayback) return;
  const current = activePlayback;
  activePlayback = null;
  try { current.audio.pause(); } catch { /* Already stopped. */ }
  setAudioSessionType("ambient");
  clearMediaSession();
  if (current.url) URL.revokeObjectURL(current.url);
  current.audio.remove();
  if (current.button) {
    current.button.disabled = false;
    current.button.textContent = `▶ ${current.label}`;
    current.button.classList.remove("is-playing");
  }
}

async function togglePlayback(key, button, label) {
  if (activePlayback?.key === key) {
    if (activePlayback.audio.paused) {
      try {
        setAudioSessionType("playback");
        await activePlayback.audio.play();
        button.textContent = "⏸ Pause";
        button.classList.add("is-playing");
      } catch {
        stopActivePlayback();
      }
    } else {
      activePlayback.audio.pause();
      setAudioSessionType("ambient");
      clearMediaSession();
      button.textContent = `▶ ${label}`;
      button.classList.remove("is-playing");
    }
    return;
  }
  stopActivePlayback();
  button.disabled = true;
  button.textContent = "Loading…";
  const blob = await getRecordingBlob(key);
  if (!blob) {
    button.disabled = false;
    button.textContent = "Recording not on this device";
    return;
  }
  const url = URL.createObjectURL(blob);
  const audio = document.createElement("audio");
  audio.src = url;
  audio.className = "playback-audio";
  audio.preload = "metadata";
  button.parentElement?.appendChild(audio);
  activePlayback = { key, audio, button, url, label };
  button.disabled = false;
  button.textContent = "⏸ Pause";
  button.classList.add("is-playing");
  audio.addEventListener("ended", () => { if (activePlayback?.key === key) stopActivePlayback(); });
  audio.addEventListener("error", () => { if (activePlayback?.key === key) stopActivePlayback(); });
  try {
    // Explicit recording playback may take focus; stop/pause restores ambient.
    setAudioSessionType("playback");
    await audio.play();
  } catch {
    stopActivePlayback();
  }
}

// --- Attempt comparison ---------------------------------------------------
function updateCompareBar() {
  if (!el.compareBar) return;
  const count = compareSelection.size;
  el.compareBar.hidden = count === 0;
  if (el.compareBarText) {
    el.compareBarText.textContent = count === 2
      ? "Two attempts selected — ready to compare."
      : "One attempt selected — pick one more to compare.";
  }
  if (el.compareSelected) el.compareSelected.disabled = count !== 2;
  el.historyList?.querySelectorAll(".history-compare-check").forEach((box) => {
    box.disabled = count >= 2 && !box.checked;
  });
}

function openCompare() {
  const selected = state.history.filter((item) => compareSelection.has(item.id));
  if (selected.length !== 2) return;
  renderCompare(selected[0], selected[1]);
  showPage("compare");
}

function compareMetricRow(label, value) {
  const show = (item) => (item === undefined || item === null || item === "" || Number.isNaN(item) ? "—" : item);
  return `<div><span>${escapeHtml(label)}</span><strong>${escapeHtml(show(value))}</strong></div>`;
}

function compareCard(item, position) {
  const metrics = item.metrics || {};
  const rubric = rubricItemsHtml(item.scores) || "<p>No rubric score for this attempt.</p>";
  const keys = audioKeysFor(item);
  let audioSection = "";
  if (item.interview) {
    const turns = Array.isArray(item.interview.turns) ? item.interview.turns : [];
    const claimed = turns.some((turn) => turn.audioKey);
    const players = turns.map((turn, index) => {
      const key = turn.audioKey || `${item.id}:turn-${index}`;
      if (!keys.includes(key)) return "";
      return `<button class="button ghost playback-btn" type="button" data-play-key="${escapeHtml(key)}" data-play-label="Play answer ${index + 1}">▶ Play answer ${index + 1}</button>`;
    }).join("");
    if (players) audioSection = `<div class="compare-audio"><p class="kicker">Recordings</p>${players}</div>`;
    else if (claimed) audioSection = `<p class="compare-audio-note">Answers were recorded on another device — recordings stay in the browser where they were made.</p>`;
  } else if (keys.length) {
    audioSection = `<div class="compare-audio"><p class="kicker">Recording</p><button class="button ghost playback-btn" type="button" data-play-key="${escapeHtml(keys[0])}" data-play-label="Play recording">▶ Play recording</button></div>`;
  }
  return `
    <article class="compare-card">
      <p class="kicker">Attempt ${position + 1}</p>
      <h3>${escapeHtml(item.challenge?.label || "Attempt")}: ${escapeHtml(item.challenge?.text || "")}</h3>
      <p class="compare-date">${new Date(item.date).toLocaleString()}</p>
      <p class="compare-overall"><strong>${Number.isFinite(item.overall) && item.overall > 0 ? `${item.overall.toFixed(1)}/10` : "Not scored"}</strong></p>
      <div class="compare-metrics">
        ${compareMetricRow("Duration", metrics.duration !== undefined ? `${metrics.duration}s` : null)}
        ${compareMetricRow("Words", metrics.words)}
        ${compareMetricRow("Pace", metrics.wpm != null ? `${metrics.wpm} WPM` : null)}
        ${compareMetricRow("Fillers", metrics.fillerCount)}
      </div>
      <div class="rubric-grid">${rubric}</div>
      ${audioSection}
      <h4>Transcript</h4>
      <div class="compare-transcript">${escapeHtml(item.transcript || "No transcript saved.")}</div>
    </article>
  `;
}

function renderCompare(first, second) {
  if (!el.compareGrid) return;
  stopActivePlayback();
  const changes = [];
  if (Number.isFinite(first.overall) && Number.isFinite(second.overall) && first.overall > 0 && second.overall > 0) {
    changes.push(`score ${formatDelta(first.overall - second.overall)}/10`);
  }
  const firstWpm = Number(first.metrics?.wpm);
  const secondWpm = Number(second.metrics?.wpm);
  if (firstWpm > 0 && secondWpm > 0) changes.push(`pace ${formatDelta(firstWpm - secondWpm)} WPM`);
  const firstFillers = fillerRate(first);
  const secondFillers = fillerRate(second);
  if (firstFillers != null && secondFillers != null) changes.push(`filler rate ${formatDelta(firstFillers - secondFillers)} points`);
  if (el.compareSummary) {
    el.compareSummary.textContent = changes.length
      ? `Newest attempt vs the earlier one: ${changes.join(" · ")}.`
      : "Two attempts side by side. Not enough matching metrics to summarise the change yet.";
  }
  el.compareGrid.innerHTML = `${compareCard(first, 0)}${compareCard(second, 1)}`;
  el.compareGrid.querySelectorAll("[data-play-key]").forEach((button) => {
    button.addEventListener("click", () => togglePlayback(button.dataset.playKey, button, button.dataset.playLabel || "Play recording"));
  });
}

function renderResultPlayback(result) {
  const container = el.resultPlayback;
  if (!container) return;
  container.innerHTML = "";
  if (!result || result.interview || !recordingIds.has(result.id)) {
    container.hidden = true;
    return;
  }
  container.hidden = false;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "button secondary playback-btn";
  button.textContent = "▶ Play recording";
  button.addEventListener("click", () => togglePlayback(result.id, button, "Play recording"));
  container.appendChild(button);
  const note = document.createElement("p");
  note.className = "playback-note";
  note.textContent = "Recording stored only in this browser.";
  container.appendChild(note);
}

function renderHistory() {
  updateHistoryExportButtons();
  // History changed, so the daily plan's progress ticks may have changed too.
  renderDailyPlan();
  if (!state.history.length) {
    el.historyList.innerHTML = "<p>Empty archive — your first issue drops here after you speak.</p>";
    compareSelection.clear();
    updateCompareBar();
    return;
  }

  // Drop picks for attempts that are no longer in history (e.g. after a
  // cloud merge or a clear on another device).
  [...compareSelection].forEach((id) => {
    if (!state.history.some((item) => item.id === id)) compareSelection.delete(id);
  });

  el.historyList.innerHTML = state.history.map((item) => {
    const keys = audioKeysFor(item);
    const playButton = keys.length
      ? `<button class="button ghost history-play" type="button" title="Play this recording">▶ Play</button>`
      : "";
    return `
    <article class="history-item" data-history-id="${escapeHtml(item.id)}" tabindex="0" role="button">
      <label class="history-compare" title="Select to compare">
        <input type="checkbox" class="history-compare-check" data-history-id="${escapeHtml(item.id)}" aria-label="Select this attempt for comparison"${compareSelection.has(item.id) ? " checked" : ""}>
        <span>Compare</span>
      </label>
      <div class="history-main">
        <strong>${escapeHtml(item.challenge.label)}: ${escapeHtml(item.challenge.text)}</strong>
        <span>${new Date(item.date).toLocaleString()} - ${Number.isFinite(Number(item.metrics?.words)) ? Number(item.metrics.words) : 0} words - ${labelForProvider(item.provider || "local")}${deepAnalysisSummaryLine(item.deepAnalysis) ? ` - ${escapeHtml(deepAnalysisSummaryLine(item.deepAnalysis))}` : ""}${escapeHtml(interviewProbeSummary(item))}${liveCoachSummaryLine(item.liveCoach) ? ` - ${escapeHtml(liveCoachSummaryLine(item.liveCoach))}` : ""}</span>
        ${playButton}
      </div>
      <strong class="history-score">${Number.isFinite(item.overall) && item.overall > 0 ? `${item.overall.toFixed(1)}/10` : "Not scored"}</strong>
      <button class="button ghost history-share" type="button" data-history-id="${escapeHtml(item.id)}">Share</button>
      <button class="button ghost history-delete" type="button" data-history-id="${escapeHtml(item.id)}" aria-label="Delete this attempt">Delete</button>
    </article>
  `;
  }).join("");

  el.historyList.querySelectorAll(".history-share").forEach((button) => {
    button.addEventListener("click", async (event) => {
      event.stopPropagation();
      const matched = state.history.find((item) => item.id === button.getAttribute("data-history-id"));
      if (!matched) return;
      const copied = await copyTextToClipboard(buildShareUrl(matched));
      button.textContent = copied ? "Link copied!" : "Copy failed";
      setTimeout(() => { button.textContent = "Share"; }, 2500);
    });
  });

  el.historyList.querySelectorAll(".history-delete").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      deleteHistoryItem(button.getAttribute("data-history-id"));
    });
  });
  el.historyList.querySelectorAll(".history-item").forEach((element) => {
    const historyId = element.getAttribute("data-history-id");
    const matched = state.history.find((item) => item.id === historyId);
    const open = () => {
      if (matched) {
        renderResult(matched);
        showPage("results");
      }
    };
    element.addEventListener("click", (event) => {
      // Compare checkbox/label and action buttons must not bubble into
      // opening the result — that made Compare unreachable by mouse/touch.
      if (event.target.closest("button, input, label, a")) return;
      open();
    });
    element.addEventListener("keydown", (event) => {
      if (event.target.closest("button, input, label")) return;
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    });
    element.querySelector(".history-compare-check")?.addEventListener("change", (event) => {
      event.stopPropagation();
      if (event.target.checked) {
        if (compareSelection.size >= 2) {
          event.target.checked = false;
          return;
        }
        compareSelection.add(historyId);
      } else {
        compareSelection.delete(historyId);
      }
      updateCompareBar();
    });
    element.querySelector(".history-play")?.addEventListener("click", (event) => {
      event.stopPropagation();
      const keys = audioKeysFor(matched);
      if (keys.length) togglePlayback(keys[0], event.currentTarget, "Play recording");
    });
  });
  updateCompareBar();
}

function updateCoach(result) {
  if (!el.coachHeadline || !el.coachBody) return;
  const weakest = Object.entries(result.scores || {}).sort((a, b) => a[1] - b[1])[0]?.[0];
  if (!weakest) {
    el.coachHeadline.textContent = "No evaluated answers yet";
    el.coachBody.textContent = result.advice || "Complete an interview answer to receive coaching feedback.";
    return;
  }
  el.coachHeadline.textContent = `Today's focus: ${labelFor(weakest)}`;
  el.coachBody.textContent = result.advice;
}

// History export (CSV / JSON). Reuses state.history as-is — the same merged
// 25-session set the app keeps — and the existing downloadBlob helper.
// All rubric keys, incl. story (hook/arc/detail/payoff) and presentation
// (slideFlow/timing/takeaway) — those scores used to vanish from exports.
const HISTORY_EXPORT_SCORE_KEYS = [...KNOWN_SCORE_KEYS];

const HISTORY_CSV_COLUMNS = [
  "date", "mode", "type", "prompt", "difficulty", "duration_seconds",
  "word_count", "wpm", "filler_count", "filler_rate", "overall_score",
  ...HISTORY_EXPORT_SCORE_KEYS.map((key) => `score_${key}`),
  "provider", "transcript"
];

function historyExportSession(session) {
  const challenge = session?.challenge || {};
  const metrics = session?.metrics || {};
  const scores = session?.scores || {};
  const derivedFillerRate = fillerRate(session);
  return {
    date: session?.date || "",
    mode: challenge.mode || "",
    type: challenge.label || "",
    prompt: challenge.text || "",
    difficulty: challenge.difficulty || "",
    durationSeconds: Number.isFinite(metrics.duration) ? metrics.duration : null,
    wordCount: Number.isFinite(metrics.words) ? metrics.words : null,
    wpm: Number.isFinite(metrics.wpm) ? metrics.wpm : null,
    fillerCount: Number.isFinite(metrics.fillerCount) ? metrics.fillerCount : null,
    fillerRate: Number.isFinite(metrics.fillerRate) ? metrics.fillerRate : derivedFillerRate,
    overall: Number.isFinite(session?.overall) ? session.overall : null,
    scores: Object.fromEntries(HISTORY_EXPORT_SCORE_KEYS.map((key) => [key, Number.isFinite(scores[key]) ? scores[key] : null])),
    provider: session?.provider || "",
    transcript: session?.transcript || ""
  };
}

function csvCell(value) {
  if (value == null) return "";
  let text = String(value);
  // Formula injection: a prompt/transcript starting with = + - @ (or tab/CR)
  // would execute as a spreadsheet formula. Neutralize text cells only;
  // real numbers (scores) stay numeric.
  if (typeof value === "string" && /^[=+\-@\t\r]/.test(text.trimStart())) text = `'${text}`;
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function historySessionToCsvRow(session) {
  const entry = historyExportSession(session);
  const values = [
    entry.date, entry.mode, entry.type, entry.prompt, entry.difficulty,
    entry.durationSeconds, entry.wordCount, entry.wpm, entry.fillerCount, entry.fillerRate,
    entry.overall,
    ...HISTORY_EXPORT_SCORE_KEYS.map((key) => entry.scores[key]),
    entry.provider, entry.transcript
  ];
  return values.map(csvCell).join(",");
}

function buildHistoryCsv() {
  const rows = state.history.map(historySessionToCsvRow);
  // UTF-8 BOM so spreadsheet apps open non-ASCII text correctly; CRLF per RFC 4180.
  return `\uFEFF${[HISTORY_CSV_COLUMNS.join(","), ...rows].join("\r\n")}\r\n`;
}

function buildHistoryJson() {
  return JSON.stringify({
    app: "SpeakUp AI",
    exportedAt: new Date().toISOString(),
    sessionCount: state.history.length,
    sessions: state.history.map(historyExportSession)
  }, null, 2);
}

function historyExportFilename(extension) {
  return `speakup-history-${localDayKey(new Date())}.${extension}`;
}

function setHistoryExportStatus(message) {
  if (!el.historyExportStatus) return;
  el.historyExportStatus.textContent = message;
  el.historyExportStatus.hidden = !message;
}

function updateHistoryExportButtons() {
  const empty = !state.history.length;
  if (el.exportHistoryCsv) el.exportHistoryCsv.disabled = empty;
  if (el.exportHistoryJson) el.exportHistoryJson.disabled = empty;
}

function exportHistoryAsCsv() {
  if (!state.history.length) return;
  downloadBlob(new Blob([buildHistoryCsv()], { type: "text/csv;charset=utf-8" }), historyExportFilename("csv"));
  setHistoryExportStatus(`Exported ${state.history.length} session${state.history.length === 1 ? "" : "s"} as CSV.`);
}

function exportHistoryAsJson() {
  if (!state.history.length) return;
  downloadBlob(new Blob([buildHistoryJson()], { type: "application/json;charset=utf-8" }), historyExportFilename("json"));
  setHistoryExportStatus(`Exported ${state.history.length} session${state.history.length === 1 ? "" : "s"} as JSON.`);
}

async function deleteRecordingsFor(item) {
  const keys = audioKeysFor(item);
  keys.forEach((key) => recordingIds.delete(key));
  if (!keys.length) return;
  try {
    const db = await openRecordingsDb();
    const tx = db.transaction(RECORDINGS_STORE, "readwrite");
    keys.forEach((key) => tx.objectStore(RECORDINGS_STORE).delete(key));
    await idbTransactionDone(tx);
  } catch { /* best effort */ }
}
function deleteHistoryItem(id) {
  const item = state.history.find((entry) => entry.id === id);
  if (!item) return;
  if (!window.confirm("Delete this attempt? Its transcript, score and local recording will be removed. This cannot be undone.")) return;
  state.history = state.history.filter((entry) => entry.id !== id);
  compareSelection.delete(id);
  if (state.activeResult?.id === id) state.activeResult = null;
  deleteRecordingsFor(item);
  persistHistory();
  window.SpeakUpFirebase?.syncHistory?.(state.history)?.catch?.(() => {});
  renderProgress();
  renderHistory();
  setHistoryExportStatus("Attempt deleted.");
}
function clearHistory() {
  if (!state.history.length && !loadBuiltResume()) {
    setHistoryExportStatus("Nothing to delete yet.");
    return;
  }
  if (!window.confirm("Delete all history? This also removes your built resume, saved interview draft, presentation deck and local recordings. This cannot be undone.")) return;
  state.history = [];
  state.activeResult = null;
  compareSelection.clear();
  clearRecordings();
  state.streakAggregates = emptyStreakAggregates();
  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(STORAGE_BACKUP_KEY);
    localStorage.removeItem(STREAK_AGGREGATES_KEY);
    localStorage.removeItem(STREAK_AGGREGATES_BACKUP_KEY);
    localStorage.removeItem(INTERVIEW_DRAFT_KEY);
    localStorage.removeItem(BUILT_RESUME_KEY);
    localStorage.removeItem(PRES_DECK_KEY);
    localStorage.removeItem(PACK_CURSORS_KEY);
  } catch { /* History is already cleared in memory. */ }
  state.presDeck = null;
  renderPresNotes();
  renderBuiltResumeCard();
  if (el.resumeInterviewDraft) el.resumeInterviewDraft.hidden = true;
  if (el.resumeFile) el.resumeFile.value = "";
  if (el.resumeFileName) el.resumeFileName.textContent = "Click to upload or drag and drop";
  if (typeof window.SpeakUpFirebase?.clearInterviewDraft === "function") {
    window.SpeakUpFirebase.clearInterviewDraft()?.catch(() => {});
  }
  window.SpeakUpFirebase?.clearHistory().catch((error) => {
    if (el.profileSaveStatus) el.profileSaveStatus.textContent = `Cleared on this device. Cloud history clear failed: ${error.message}`;
  });
  setHistoryExportStatus("History deleted.");
  renderProgress();
  renderHistory();
}

async function focusedPrompt(targetResult = state.history[0]) {
  const latest = targetResult;
  clearDrill();
  if (state.activePackId) setPack(null);
  if (!latest || !Object.keys(latest.scores || {}).length) {
    setMode("topic");
    setDifficulty("Medium");
    if (!el.duration.value) setDuration("60");
  } else {
    const weakest = Object.entries(latest.scores).sort((a, b) => a[1] - b[1])[0][0];
    const focusMap = {
      coherence: ["topic", "Medium"],
      structure: ["topic", "Medium"],
      fluency: ["word", "Easy"],
      vocabulary: ["word", "Hard"],
      relevance: ["situation", "Medium"],
      content: ["topic", "Hard"],
      argument: ["debate", "Hard"]
    };
    const [mode, difficulty] = focusMap[weakest] || ["topic", "Medium"];
    setMode(mode);
    setDifficulty(difficulty);
    if (!el.duration.value) setDuration("60");
  }
  generateChallenge(el.mode.value, effectiveDifficulty());
  const micReady = await primeMicrophone();
  if (!micReady) {
    showPage("setup");
    showMicFallback("Microphone is unavailable or blocked. You can still practice by typing your answer — continue without a mic below, or allow the mic and press Start again.");
    return;
  }
  showPage("tumbler");
  runTumbler();
}

function getPreferredTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "dark" || saved === "light") return saved;
  } catch {
    /* ignore */
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(theme, { persist = false } = {}) {
  const next = theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", next);
  const logoSrc = next === "dark" ? "./speakup-logo.svg" : "./speakup-logo-on-light.svg";
  document.querySelectorAll("[data-theme-logo]").forEach((img) => {
    if (img.getAttribute("src") !== logoSrc && img.getAttribute("href") !== logoSrc) {
      img.setAttribute(img.tagName.toLowerCase() === "image" ? "href" : "src", logoSrc);
    }
  });
  // Only an explicit toggle persists. Boot/OS-derived theme is NOT
  // written, so later OS light/dark changes keep being followed.
  if (persist) {
    try { localStorage.setItem(THEME_KEY, next); } catch { /* ignore */ }
  }

  const switchTo = next === "dark" ? "light" : "dark";
  const label = switchTo === "dark" ? "Dark" : "Light";
  const aria = `Switch to ${switchTo} theme`;

  if (el.themeToggle) {
    const text = el.themeToggle.querySelector(".theme-toggle-label");
    if (text) text.textContent = label;
    el.themeToggle.setAttribute("aria-label", aria);
  }
  const settingsTheme = document.getElementById("settingsThemeToggle");
  if (settingsTheme) {
    settingsTheme.textContent = `Theme: ${next} — tap for ${switchTo}`;
    settingsTheme.setAttribute("aria-label", aria);
  }
  const roomThemeToggle = document.getElementById("roomThemeToggle");
  if (roomThemeToggle) {
    const text = roomThemeToggle.querySelector(".room-theme-label");
    if (text) text.textContent = label;
    roomThemeToggle.setAttribute("aria-label", aria);
  }
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  applyTheme(current === "dark" ? "light" : "dark", { persist: true });
}

// Follow live OS theme changes until the user makes an explicit choice.
try {
  const osTheme = window.matchMedia("(prefers-color-scheme: dark)");
  const onOsThemeChange = (event) => {
    let saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch { /* ignore */ }
    if (saved !== "dark" && saved !== "light") applyTheme(event.matches ? "dark" : "light");
  };
  if (osTheme.addEventListener) osTheme.addEventListener("change", onOsThemeChange);
  else if (osTheme.addListener) osTheme.addListener(onOsThemeChange);
} catch { /* matchMedia unavailable: boot theme stands. */ }

function abortFlow() {
  state.flowGeneration += 1;
  clearInterval(state.prepId);
  clearTumblerTimers();
  if (state.tumblerFrame) cancelAnimationFrame(state.tumblerFrame);
  clearDrill();
  if (state.isRecording) stopRecording(false);
  else releaseMicrophone();
}

function showPage(pageName) {
  stopActivePlayback();
  const homeModes = ["practice", "interview", "storytelling", "presentation"];
  if (homeModes.includes(pageName)) {
    state.entryMode = pageName;
    document.documentElement.dataset.entryMode = pageName;
    if (pageName === "interview") {
      document.documentElement.dataset.side = "interview";
      setMode("interview");
    } else {
      delete document.documentElement.dataset.side;
      if (pageName === "storytelling") {
        setStoryFormat(state.storyFormat);
        setStoryDuration(state.storyDuration);
      } else if (pageName === "presentation") {
        setPresPath(state.presPath);
        setPresFormat(state.presFormat);
        setPresTarget(state.presTarget);
        setPresBoss(state.presBossLevel);
        loadPresDeck();
      } else if (state.activePackId) {
        // Returning to Practice restores the pack's mode (persisted
        // across navigation/reload instead of being wiped here).
        setPack(state.activePackId);
      } else if (!SETUP_MODES.includes(el.mode.value)) {
        setMode(state.modeBeforePack || "topic");
      }
    }
    updateRoundSetupCopy();
  } else if (pageName === "home") {
    delete document.documentElement.dataset.side;
    delete document.documentElement.dataset.entryMode;
  } else if (!FLOW_PAGES.has(pageName) && pageName !== "setup") {
    // Interview serif/navy chrome belongs to interview setup + room only;
    // it must not leak onto growth/profile/history/results (dark or light).
    delete document.documentElement.dataset.side;
  }
  const aliases = { practice: "setup", interview: "setup", storytelling: "setup", presentation: "setup", login: "auth", signup: "auth" };
  const requested = aliases[pageName] || pageName;
  const known = ["home", "setup", "drills", "plan", "tumbler", "prepare", "speaking", "processing", "interviewAnalyzing", "interviewRoom", "results", "progress", "history", "compare", "profile", "doodles", "auth", "bossFight", "charSelect"];
  let safePage = known.includes(requested) ? requested : "home";
  if (document.body.classList.contains("auth-gate") && safePage !== "auth") {
    history.replaceState(null, "", "#auth");
    safePage = "auth";
  }
  backgroundMusic.setPage(safePage);

  if (!FLOW_PAGES.has(safePage)) {
    abortFlow();
    backgroundMusic.resumeFrom("tumbler");
    backgroundMusic.resumeFrom("interview");
  }

  document.body.classList.toggle("flow-active", FLOW_PAGES.has(safePage));
  document.body.classList.toggle("doodles-active", safePage === "doodles");
  el.setup?.classList.remove("is-leaving");

  el.pages.forEach((page) => {
    page.classList.toggle("active", page.dataset.page === safePage);
  });

  // Growth charts are drawn at their card's measured size, so redraw once
  // the page is actually on screen (the boot render happens while hidden).
  if (safePage === "progress") requestAnimationFrame(renderTrends);
  if (safePage === "profile" || safePage === "doodles") ensureCoach();
  if (safePage === "profile") ensureFirebase().catch(() => {});

  // A busy START label ("Starting…") never survives a return to Setup.
  if (safePage === "setup" && el.startSession) el.startSession.textContent = "Start";

  el.pageLinks.forEach((link) => {
    const isActive = ["practice", "interview"].includes(link.dataset.pageLink)
      ? safePage === "setup" && link.dataset.pageLink === state.entryMode
      : link.dataset.pageLink === "drills"
        ? safePage === "drills" || (safePage === "results" && Boolean(state.activeResult?.drill))
        : link.dataset.pageLink === safePage;
    link.classList.toggle("active", isActive);
    if (isActive) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  document.querySelectorAll(".menu-more").forEach((node) => {
    node.removeAttribute("open");
  });

  const visiblePage = document.body.classList.contains("auth-gate") ? "auth" : safePage;
  const hashPage = FLOW_PAGES.has(visiblePage) ? (state.drill ? "drills" : state.entryMode) : visiblePage === "setup" ? state.entryMode : visiblePage;
  if (location.hash !== `#${hashPage}`) {
    history.replaceState(null, "", `#${hashPage}`);
  }

  // Every navigation starts at the top — retained scroll left headings
  // hidden under the sticky topbar on hash navigation. The rAF pass
  // beats the browser's native anchor jump for #results/#profile etc.
  window.scrollTo(0, 0);
  requestAnimationFrame(() => window.scrollTo(0, 0));

  // A realtime update that arrived mid-session is applied once it is safe.
  if (!FLOW_PAGES.has(safePage)) applyPendingCloudUpdate();

  // Screen-reader page change: announce the new page and, when navigation
  // came from a link/menu (or nothing is focused), move focus to its
  // heading instead of leaving it on a now-hidden control.
  const announcer = document.querySelector("#pageAnnouncer");
  const activeSection = document.querySelector(`[data-page="${safePage}"]`);
  const heading = activeSection?.querySelector("h1, h2");
  const pageLabel = heading?.textContent?.trim().replace(/\s+/g, " ") || safePage;
  if (announcer && showPage.lastAnnounced !== safePage) {
    announcer.textContent = `${pageLabel} page`;
  }
  const cameFromNav = !document.activeElement || document.activeElement === document.body
    || document.activeElement.closest?.("[data-page-link], .menu-panel, .top-nav, [data-page]:not(.active)");
  if (heading && cameFromNav && !FLOW_PAGES.has(safePage) && safePage !== "auth"
      && showPage.lastAnnounced !== safePage) {
    heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
  }
  showPage.lastAnnounced = safePage;
}

const DEEP_LINK_PAGES = ["home", "practice", "interview", "storytelling", "presentation", "drills", "plan", "progress", "history", "profile", "results", "compare", "doodles"];
function resolveDeepLink(name) {
  if (!DEEP_LINK_PAGES.includes(name)) return null;
  if (name === "compare" && compareSelection.size !== 2) return "history";
  if (name === "results") {
    if (!state.activeResult && !state.history[0]) return "home";
    if (!state.activeResult && state.history[0]) renderResult(state.history[0]);
  }
  if (name === "compare") {
    const selected = state.history.filter((item) => compareSelection.has(item.id));
    if (selected.length === 2) renderCompare(selected[0], selected[1]);
  }
  return name;
}
function showPageFromHash() {
  const shared = parseShareHash(location.hash);
  if (shared) {
    if (shared.error) enterShareView(null, null);
    else enterShareView(shared.payload, shared.reply);
    return;
  }
  if (shareViewOpen) exitShareView();
  const name = location.hash.replace("#", "") || "home";
  showPage(resolveDeepLink(name) || "home");
}

function bindChoiceGroup(selector, onPick) {
  const buttons = [...document.querySelectorAll(selector)];
  buttons.forEach((button, index) => {
    button.addEventListener("click", () => onPick(button));
    button.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft" && event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
      event.preventDefault();
      const delta = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1;
      const next = buttons[(index + delta + buttons.length) % buttons.length];
      next.focus();
      onPick(next);
      playButtonClickSound();
    });
  });
}

bindChoiceGroup("[data-difficulty]", (button) => setDifficulty(button.dataset.difficulty));
bindChoiceGroup("[data-mode]", (button) => { if (state.activePackId) setPack(null); setMode(button.dataset.mode); });
bindChoiceGroup("[data-duration]", (button) => setDuration(button.dataset.duration));
bindChoiceGroup("[data-pack]", (button) => setPack(button.dataset.pack));
bindChoiceGroup("[data-story-format]", (button) => setStoryFormat(button.dataset.storyFormat));
bindChoiceGroup("[data-story-duration]", (button) => setStoryDuration(button.dataset.storyDuration));
el.storyEdgyToggle?.addEventListener("click", () => setStoryEdgy(!state.storyEdgy));
el.startStory?.addEventListener("click", () => {
  // A pending story (retell after mic denial / transcribe failure) is
  // resumed as-is — Start must not discard it for a fresh random prompt.
  if (state.storyChallenge) { beginSession(); return; }
  beginStorySession();
});
el.storyStartWithoutMic?.addEventListener("click", beginTypedSession);
bindChoiceGroup("[data-pres-path]", (button) => setPresPath(button.dataset.presPath));
bindChoiceGroup("[data-pres-format]", (button) => setPresFormat(button.dataset.presFormat));
bindChoiceGroup("[data-pres-target]", (button) => setPresTarget(button.dataset.presTarget));
bindChoiceGroup("[data-pres-boss]", (button) => setPresBoss(button.dataset.presBoss));
el.startPres?.addEventListener("click", () => beginPresSession());
el.presStartWithoutMic?.addEventListener("click", beginTypedSession);
el.presFile?.addEventListener("change", () => handlePresFiles(el.presFile.files));
el.presRemoveDeck?.addEventListener("click", removePresDeck);
["dragover", "dragleave", "drop"].forEach((name) => el.presDrop?.addEventListener(name, (event) => {
  event.preventDefault();
  el.presDrop.classList.toggle("drag", name === "dragover");
  if (name === "drop") handlePresFiles(event.dataTransfer.files);
}));
el.presPrev?.addEventListener("click", () => presGoSlide(-1));
el.presNext?.addEventListener("click", () => presGoSlide(1));
el.presNotesToggle?.addEventListener("click", () => {
  if (!state.presRound) return;
  state.presRound.notesVisible = !state.presRound.notesVisible;
  el.presNotesToggle.textContent = state.presRound.notesVisible ? "Notes on" : "Notes off";
  el.presNotesToggle.setAttribute("aria-pressed", String(state.presRound.notesVisible));
  renderPresSlide();
});
document.addEventListener("keydown", (event) => {
  // Slide keys must never fire while the user is editing text
  // (typed answer, notes, any input) or using a modifier shortcut.
  const target = event.target;
  const editing = target && (target.isContentEditable
    || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
  if (editing || event.metaKey || event.ctrlKey || event.altKey) return;
  if ((event.code === "ArrowRight" || event.code === "ArrowLeft") && state.presRound
    && document.querySelector("#speaking.active")) {
    presGoSlide(event.code === "ArrowRight" ? 1 : -1);
    return;
  }
  if (event.code === "Space" && state.presRound && state.challenge?.mode === "presentation"
    && document.querySelector("#speaking.active") && !state.typedOnly
    && target?.tagName !== "BUTTON") {
    event.preventDefault();
    presGoSlide(1);
  }
});
el.presHero?.addEventListener("mousemove", (event) => {
  const r = el.presHero.getBoundingClientRect();
  const x = (event.clientX - r.left) / r.width - 0.5;
  const y = (event.clientY - r.top) / r.height - 0.5;
  el.presHero.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 5}deg)`;
});
el.presHero?.addEventListener("mouseleave", () => { el.presHero.style.transform = ""; });
el.presBossStart?.addEventListener("click", () => { renderCharSelect(); showPage("charSelect"); });
el.presAgain?.addEventListener("click", () => showPage("presentation"));
document.querySelector("#charBack")?.addEventListener("click", () => showPage("results"));
document.querySelector("#charFight")?.addEventListener("click", () => startBossFight());
document.querySelector("#bossAnswerBtn")?.addEventListener("click", bossAnswer);
document.querySelector("#bossSubmitBtn")?.addEventListener("click", () => bossStrike(false));
document.querySelector("#bossTypeBtn")?.addEventListener("click", () => {
  revealBossTyped("Type your defence below, then Strike.");
  document.querySelector("#bossTyped")?.focus();
});
document.querySelector("#bossFlee")?.addEventListener("click", () => {
  if (state.bossFight) { clearInterval(state.bossFight.timerId); clearTimeout(state.bossFight.typedTimerId); try { state.bossFight.recognition?.stop(); } catch {} }
  showPage("results");
});
document.querySelector("#bossEndBtn")?.addEventListener("click", () => showPage("results"));
bindChoiceGroup("[data-live-coach-intensity]", (button) => setLiveCoachIntensity(button.dataset.liveCoachIntensity));
el.liveCoachToggle?.addEventListener("click", () => setLiveCoachEnabled(!loadLiveCoachSettings().enabled));
el.liveCoachVoice?.addEventListener("change", () => {
  const settings = loadLiveCoachSettings();
  settings.voice = Boolean(el.liveCoachVoice.checked);
  saveLiveCoachSettings(settings);
});
el.liveCoachQuiet?.addEventListener("change", () => {
  const settings = loadLiveCoachSettings();
  settings.quiet = Boolean(el.liveCoachQuiet.checked);
  saveLiveCoachSettings(settings);
});
el.liveCoachMute?.addEventListener("click", toggleLiveCoachMute);

el.startSession.addEventListener("click", beginSession);
document.querySelectorAll("[data-drill]").forEach((button) => {
  button.addEventListener("click", () => beginDrill(button.dataset.drill));
});
el.drillsTypeInstead?.addEventListener("click", () => {
  if (el.drillsMicFallback) el.drillsMicFallback.hidden = true;
  beginTypedSession();
});
el.startWithoutMic?.addEventListener("click", beginTypedSession);
el.evaluateTyped?.addEventListener("click", () => {
  const typed = el.typedTranscript?.value.trim() || "";
  if (!typed) {
    if (el.typedAnswerError) el.typedAnswerError.textContent = "Type your answer first, then press Evaluate my answer.";
    el.typedTranscript?.focus();
    return;
  }
  if (el.transcript) el.transcript.value = typed;
  evaluateCurrentSpeech();
});
el.cancelTyped?.addEventListener("click", exitTypedMode);
el.stopRecording.addEventListener("click", () => stopRecording(true));
el.storyRetell?.addEventListener("click", () => {
  const challenge = state.activeResult?.challenge;
  if (!challenge?.story) return;
  beginStorySession({
    format: challenge.story.format,
    duration: Math.max(30, Math.round((challenge.duration || 120) / 2)),
    text: challenge.text,
    words: challenge.story.words,
    twist: challenge.story.twist,
    twistScene: challenge.story.twistScene,
    edgy: challenge.story.edgy
  });
});
el.storyNew?.addEventListener("click", () => {
  state.storyChallenge = null;
  state.storyRound = null;
  setStoryEdgy(false);
  if (el.storySetupStatus) el.storySetupStatus.textContent = "";
  if (el.storyStartWithoutMic) el.storyStartWithoutMic.hidden = true;
  hideStoryLive();
  showPage("storytelling");
});
el.storyTwistDismiss?.addEventListener("click", () => {
  stopStoryTwistPixel();
  if (el.storyTwistCard) el.storyTwistCard.hidden = true;
});
el.prepSkip?.addEventListener("click", () => {
  clearInterval(state.prepId);
  playStartChime();
  beginSpeaking();
});
function cancelRound() {
  const mode = state.challenge?.mode;
  const wasDrill = Boolean(state.drill);
  abortFlow();
  releaseMicrophone();
  state.storyChallenge = null;
  state.presChallenge = null;
  state.storyRound = null;
  state.presRound = null;
  hideStoryLive();
  hidePresLive();
  backgroundMusic.resumeFrom("tumbler");
  showPage(wasDrill ? "drills" : mode === "story" ? "storytelling" : mode === "presentation" ? "presentation" : "practice");
}
el.prepCancel?.addEventListener("click", cancelRound);
el.tumblerCancel?.addEventListener("click", cancelRound);
el.cancelProcessing?.addEventListener("click", cancelProcessing);
el.typeAnswerInstead?.addEventListener("click", typeInterviewAnswerInstead);
// Typing (or editing) an interview answer must surface Submit/Skip
// immediately — including after a mic denial, without recording first.
el.interviewTranscript?.addEventListener("input", () => {
  if (state.interview && ["asking_question", "error"].includes(state.interview.status)) {
    renderInterviewRoom();
    persistInterviewDraft();
  }
});
el.evaluate.addEventListener("click", evaluateCurrentSpeech);
el.coachChallenge.addEventListener("click", focusedPrompt);
el.clearHistory.addEventListener("click", clearHistory);
el.exportHistoryCsv.addEventListener("click", exportHistoryAsCsv);
el.exportHistoryJson.addEventListener("click", exportHistoryAsJson);
el.compareSelected?.addEventListener("click", openCompare);
el.compareClear?.addEventListener("click", () => {
  compareSelection.clear();
  renderHistory();
});
el.compareBack?.addEventListener("click", () => showPage("history"));
el.googleSignIn?.addEventListener("click", async () => {
  el.googleSignIn.disabled = true;
  markLoginAttempt();
  try {
    await ensureFirebase();
    await window.SpeakUpFirebase.signIn();
    completeExplicitLogin();
  }
  catch (error) { cancelLoginAttempt(); if (el.profileSaveStatus) el.profileSaveStatus.textContent = `Google sign-in failed: ${error.message}`; }
  finally { el.googleSignIn.disabled = false; }
});
el.googleSignOut?.addEventListener("click", async () => {
  try { setGuestAccess(false); } catch { /* ignore unavailable storage */ }
  try { await window.SpeakUpFirebase?.signOut(); }
  catch (error) { if (el.profileSaveStatus) el.profileSaveStatus.textContent = `Could not sign out: ${error.message}`; }
});
const GUEST_ACCESS_KEY = "speakup-guest-access-v1";
let initialEntryResolved = false;
let explicitLoginPending = false;
// Guest access is persisted in localStorage so a reload restores the guest
// session (and the setup picks) instead of dropping back to the auth gate.
// It is only cleared on explicit sign-out or sign-in — never on load.
function readGuestAccess() {
  try { return localStorage.getItem(GUEST_ACCESS_KEY) === "1"; } catch { return false; }
}
function setGuestAccess(value) {
  try {
    if (value) localStorage.setItem(GUEST_ACCESS_KEY, "1");
    else localStorage.removeItem(GUEST_ACCESS_KEY);
  } catch { /* Keep guest access for this session only. */ }
}
let guestAccessGranted = readGuestAccess();
// --- Lazy heavy bundles ---------------------------------------------------
// firebase-auth.bundle.js (1.3MB) and coach.bundle.js (388KB) used to load
// on every visit. Firebase now loads immediately only when it can change
// the entry decision (new visitor or a possibly signed-in user); returning
// guests and share-link viewers skip it until they actually ask to sign in.
// The coach/doodle bundle loads on first Profile/Doodles visit.
let firebaseLoadPromise = null;
function ensureFirebase() {
  if (window.SpeakUpFirebase) return Promise.resolve(window.SpeakUpFirebase);
  if (!firebaseLoadPromise) {
    firebaseLoadPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "./firebase-auth.bundle.js?v=firebase-standalone-20261020";
      script.onload = () => window.SpeakUpFirebase
        ? resolve(window.SpeakUpFirebase)
        : reject(new Error("Sign-in couldn’t load. Check your connection and try again."));
      script.onerror = () => {
        firebaseLoadPromise = null;
        const error = new Error("Sign-in couldn’t load. Check your connection and try again.");
        window.dispatchEvent(new CustomEvent("speakup:firebase-load-error", { detail: { error } }));
        reject(error);
      };
      document.head.appendChild(script);
    });
  }
  return firebaseLoadPromise;
}
let coachLoadPromise = null;
function ensureCoach() {
  if (window.SpeakUpCoach) return Promise.resolve(window.SpeakUpCoach);
  if (!coachLoadPromise) {
    coachLoadPromise = new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "./coach/coach.bundle.js?v=curated-doodles-20261028";
      script.onload = () => {
        try { window.SpeakUpCoach?.setConfig(state.profile.mascot); } catch { /* preview only */ }
        resolve(window.SpeakUpCoach || null);
      };
      script.onerror = () => { coachLoadPromise = null; resolve(null); };
      document.head.appendChild(script);
    });
  }
  return coachLoadPromise;
}
(function maybeLoadFirebaseAtBoot() {
  if (location.hash.startsWith("#share=")) return;
  let cloudMarker = false;
  try { cloudMarker = Boolean(localStorage.getItem("speakup-cloud-user-v1")); } catch { cloudMarker = false; }
  if (!guestAccessGranted || cloudMarker) ensureFirebase().catch(() => { /* gate/guest handled by load-error listener */ });
  else setTimeout(() => { if (!initialEntryResolved) enterWebsite("home"); }, 0);
})();
let entryIntroStarted = false;
function markLoginAttempt() { explicitLoginPending = true; backgroundMusic.primeFromGesture(); }
function cancelLoginAttempt() { explicitLoginPending = false; backgroundMusic.cancelPrimer(); }
const SPLASH_SEEN_KEY = "speakup-splash-seen-v1";
// First-time intro: short hold so the whole intro (hold + iris exit) lands
// in ~2.8s instead of ~6.3s. The walk-in and speech bubbles are done by
// ~2s; the exit starts before the stage empties out (walkers used to leave
// at 3.1s and the logo only arrived at 3.6s, leaving a blank cream phase
// followed by a solid yellow iris). Returning visitors skip it entirely.
const SPLASH_MIN_HOLD_MS = 2200;
const SPLASH_SAFETY_MS = 4500;

function playEntryIntro() {
  if (entryIntroStarted) return;
  const splash = document.getElementById("splashScreen");
  if (!splash) return;
  // Returning visitors have already seen the intro: skip it entirely.
  let seenIntro = false;
  try { seenIntro = localStorage.getItem(SPLASH_SEEN_KEY) === "1"; } catch { seenIntro = false; }
  if (seenIntro) return;
  entryIntroStarted = true;
  document.body.classList.add("splash-active");
  splash.classList.add("is-visible");
  initSplashScreen();
  try { localStorage.setItem(SPLASH_SEEN_KEY, "1"); } catch { /* Show the intro again next visit. */ }
}
function enterWebsite(page = "home") {
  const requested = location.hash.replace(/^#/, "");
  // Guest/sign-in entry must land on the deep-linked destination
  // (#profile/#results/#compare included), not dump the user on Home.
  const landingPage = page === "home" ? (resolveDeepLink(requested) || page) : page;
  initialEntryResolved = true;
  document.body.classList.remove("auth-check", "auth-gate", "splash-active");
  backgroundMusic.enter();
  showPage(landingPage);
  maybeShowOnboardingTour();
}
function enterAuthGate() {
  initialEntryResolved = true;
  entryIntroStarted = false;
  backgroundMusic.leave();
  document.body.classList.remove("auth-check", "splash-active");
  document.body.classList.add("auth-gate");
  showPage("auth");
}
function completeExplicitLogin() {
  explicitLoginPending = false;
  setGuestAccess(false);
  if (document.body.classList.contains("auth-gate") || !initialEntryResolved) enterWebsite("home");
  else backgroundMusic.enter();
  playEntryIntro();
}
document.querySelector("#authGuestEntry")?.addEventListener("click", () => {
  guestAccessGranted = true;
  setGuestAccess(true);
  enterWebsite("home");
  playEntryIntro();
});
let authMode = "login";
function setAuthMode(mode) {
  authMode = mode === "signup" ? "signup" : "login";
  const signup = authMode === "signup";
  const loginTab = document.querySelector("#authLoginTab");
  const signupTab = document.querySelector("#authSignupTab");
  loginTab?.classList.toggle("is-active", !signup);
  signupTab?.classList.toggle("is-active", signup);
  loginTab?.setAttribute("aria-selected", String(!signup));
  signupTab?.setAttribute("aria-selected", String(signup));
  if (el.authName) { el.authName.hidden = !signup; el.authName.required = signup; }
  if (el.authNameLabel) el.authNameLabel.hidden = !signup;
  if (el.authPassword) el.authPassword.autocomplete = signup ? "new-password" : "current-password";
  if (el.authTitle) el.authTitle.textContent = signup ? "Make room for your voice." : "Welcome back.";
  if (el.authSubtitle) el.authSubtitle.textContent = signup ? "Create your free account. Your progress travels with you." : "Pick up right where your voice left off.";
  if (el.authSubmit) el.authSubmit.innerHTML = `${signup ? "Create account" : "Log in"} <span aria-hidden="true">↗</span>`;
  if (el.authFeedback) el.authFeedback.textContent = "";
}
document.querySelectorAll("[data-auth-mode]").forEach((button) => button.addEventListener("click", () => setAuthMode(button.dataset.authMode)));
function authErrorMessage(error) {
  const messages = {
    "auth/email-already-in-use": "An account already uses this email. Try logging in instead.",
    "auth/invalid-credential": "That email or password didn’t match. Check them and try again.",
    "auth/user-not-found": "That email or password didn’t match. Check them and try again, or sign up.",
    "auth/invalid-email": "That email address doesn’t look valid. Check it and try again.",
    "auth/weak-password": "Choose a stronger password with at least 8 characters.",
    "auth/operation-not-allowed": "This sign-in method isn’t available right now. Continue as a guest or try Google."
  };
  return messages[error.code] || error.message || "We couldn’t complete that request. Try again.";
}
el.authForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!el.authFeedback || !el.authEmail || !el.authPassword) return;
  try { await ensureFirebase(); } catch { el.authFeedback.textContent = "Sign-in couldn’t load. Check your connection, or continue as a guest."; return; }
  const email = el.authEmail.value.trim();
  const password = el.authPassword.value;
  if (!el.authEmail.checkValidity() || !password || (authMode === "signup" && (!el.authName.value.trim() || password.length < 8))) {
    el.authFeedback.textContent = authMode === "signup" && !el.authName.value.trim()
      ? "Add your name to create your account."
      : authMode === "signup" && password.length < 8
        ? "Choose a password with at least 8 characters."
        : "Enter a valid email and password.";
    return;
  }
  el.authSubmit.disabled = true;
  el.authFeedback.textContent = authMode === "signup" ? "Creating your account…" : "Logging you in…";
  markLoginAttempt();
  try {
    if (authMode === "signup") await window.SpeakUpFirebase.createAccount(email, password, el.authName.value.trim());
    else await window.SpeakUpFirebase.signInWithEmail(email, password);
    completeExplicitLogin();
    el.authFeedback.textContent = "You’re in. Loading your SpeakUp space…";
  } catch (error) {
    cancelLoginAttempt();
    el.authFeedback.textContent = authErrorMessage(error);
  } finally {
    el.authSubmit.disabled = false;
  }
});
el.authGoogleSignIn?.addEventListener("click", async () => {
  try { await ensureFirebase(); } catch { if (el.authFeedback) el.authFeedback.textContent = "Sign-in couldn’t load. Check your connection, or continue as a guest."; return; }
  el.authGoogleSignIn.disabled = true;
  if (el.authFeedback) el.authFeedback.textContent = "Opening Google sign-in…";
  markLoginAttempt();
  try {
    await window.SpeakUpFirebase.signIn();
    completeExplicitLogin();
  }
  catch (error) { cancelLoginAttempt(); if (el.authFeedback) el.authFeedback.textContent = authErrorMessage(error); }
  finally { el.authGoogleSignIn.disabled = false; }
});
el.authForgotPassword?.addEventListener("click", async () => {
  try { await ensureFirebase(); } catch { if (el.authFeedback) el.authFeedback.textContent = "Sign-in couldn’t load. Check your connection, or continue as a guest."; return; }
  const email = el.authEmail?.value.trim();
  if (!email || !el.authEmail.checkValidity()) { if (el.authFeedback) el.authFeedback.textContent = "Enter your email above and we’ll send a reset link."; el.authEmail?.focus(); return; }
  try { await window.SpeakUpFirebase.resetPassword(email); if (el.authFeedback) el.authFeedback.textContent = "Password reset email sent. Check your inbox."; }
  catch (error) { if (el.authFeedback) el.authFeedback.textContent = authErrorMessage(error); }
});
// --- Cloud sync: realtime updates, interview drafts, retry status --------
// These handlers only merge remote data into local state and re-render.
// They never call saveProfile / syncHistory / saveSession, so a local write
// echoing back through the onSnapshot listener cannot start a sync loop.

function readLocalInterviewDraft() {
  try { return JSON.parse(localStorage.getItem(INTERVIEW_DRAFT_KEY) || "null"); }
  catch { return null; }
}

function isCloudUpdateSafe() {
  if (state.isRecording) return false;
  if (state.interview && state.interview.status !== "interview_complete") return false;
  const visiblePage = document.querySelector("[data-page].active")?.dataset.page;
  if (visiblePage && FLOW_PAGES.has(visiblePage)) return false;
  return true;
}

function cloudHistoryFingerprint(history) {
  return (Array.isArray(history) ? history : []).map((item) => `${item?.id}:${item?.date}`).join("|");
}

function isEditingProfileForm() {
  return [el.profileName, el.profileHandleInput, el.weeklyGoal].includes(document.activeElement);
}

// Apply a cloud interview draft (from sign-in or a realtime update).
// Rules: a draft for a different session that was started on this device
// wins (it will be pushed on the next persist); the same session is
// refreshed from the cloud; a draft deleted on another device clears the
// matching local draft. Never touches an active interview.
function applyCloudInterviewDraft(draft) {
  if (draft === undefined) return;
  if (state.interview && state.interview.status !== "interview_complete") return;
  if (draft === null) {
    const local = readLocalInterviewDraft();
    if (lastCloudDraftSessionId && local?.sessionId === lastCloudDraftSessionId) {
      try { localStorage.removeItem(INTERVIEW_DRAFT_KEY); } catch { /* ignore */ }
      if (el.resumeInterviewDraft) el.resumeInterviewDraft.hidden = true;
      lastCloudDraftSessionId = null;
    }
    return;
  }
  if (!draft.config || !draft.currentQuestion || !Array.isArray(draft.turns)) return;
  lastCloudDraftSessionId = String(draft.sessionId || "");
  const local = readLocalInterviewDraft();
  if (local?.sessionId && draft.sessionId && local.sessionId !== draft.sessionId) return;
  const { updatedAt: _updatedAt, ...stored } = draft;
  try {
    localStorage.setItem(INTERVIEW_DRAFT_KEY, JSON.stringify(stored));
    if (el.resumeInterviewDraft) el.resumeInterviewDraft.hidden = false;
  } catch { /* In-memory session remains available if storage is unavailable. */ }
}

function applyCloudUpdate(detail) {
  if (!detail) return;
  const cloudAggregates = detail.streakAggregates || detail.aggregates;
  if (cloudAggregates) {
    state.streakAggregates = mergeCloudAggregates(
      state.streakAggregates || emptyStreakAggregates(), cloudAggregates);
    persistStreakAggregates();
  }
  if (Array.isArray(detail.history)) {
    const merged = new Map();
    [...detail.history, ...state.history].forEach((item) => {
      if (item?.id) merged.set(String(item.id), item);
    });
    const next = normalizeHistory([...merged.values()]);
    const fingerprint = cloudHistoryFingerprint(next);
    if (fingerprint !== lastAppliedCloudFingerprint && fingerprint !== cloudHistoryFingerprint(state.history)) {
      state.history = next;
      lastAppliedCloudFingerprint = fingerprint;
      persistHistory();
      // Fold merged sessions into aggregates; local day-keys/totals are
      // unioned, never replaced by the capped cloud history.
      state.streakAggregates = mergeHistoryIntoAggregates(
        state.streakAggregates || emptyStreakAggregates(), state.history);
      persistStreakAggregates();
      renderProgress();
      renderHistory();
    }
  }
  if (detail.profile && typeof detail.profile === "object") {
    if (isEditingProfileForm()) {
      pendingCloudProfile = detail.profile;
    } else {
      // Drop the Firestore server timestamp; it is not part of the profile.
      const { updatedAt: _updatedAt, ...cloudProfile } = detail.profile;
      state.profile = { ...state.profile, ...cloudProfile, mascot: { ...MASCOT_DEFAULTS, ...(detail.profile.mascot || {}) } };
      try { localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(state.profile)); } catch { /* Keep it in memory. */ }
      renderProfile();
    }
  }
  applyCloudInterviewDraft(detail.draft);
}

function deferOrApplyCloudUpdate(detail) {
  if (isCloudUpdateSafe()) {
    applyCloudUpdate(detail);
    return;
  }
  // Merge partial updates: a field that is undefined in this event must
  // not erase a newer pending value for the same field.
  const pending = pendingCloudUpdate || {};
  if (detail.history !== undefined) pending.history = detail.history;
  if (detail.profile !== undefined) pending.profile = detail.profile;
  if (detail.draft !== undefined) pending.draft = detail.draft;
  if (detail.streakAggregates !== undefined) pending.streakAggregates = detail.streakAggregates;
  if (detail.aggregates !== undefined) pending.aggregates = detail.aggregates;
  pendingCloudUpdate = pending;
}

function applyPendingCloudUpdate() {
  if (!pendingCloudUpdate && !pendingCloudProfile) return;
  if (!isCloudUpdateSafe()) return;
  const pending = pendingCloudUpdate;
  pendingCloudUpdate = null;
  applyCloudUpdate(pending || {});
  if (pendingCloudProfile && !isEditingProfileForm()) {
    const profile = pendingCloudProfile;
    pendingCloudProfile = null;
    applyCloudUpdate({ profile });
  }
}

window.addEventListener("speakup:auth-state", (event) => {
  // A shared report opens read-only with no sign-in; the auth flow
  // must never pull the viewer into the auth gate or the app.
  if (shareViewOpen) return;
  const { user, profile, history, cloudError, isolateLocal, pending, draft, streakAggregates, aggregates } = event.detail || {};
  signedInToCloud = Boolean(user);
  if (!user) {
    pendingCloudUpdate = null;
    pendingCloudProfile = null;
    lastAppliedCloudFingerprint = "";
  }
  const explicitLogin = Boolean(user && explicitLoginPending);
  if (user) {
    explicitLoginPending = false;
    setGuestAccess(false);
  }
  if (!initialEntryResolved || document.body.classList.contains("auth-check")) {
    if (user) {
      // Explicit login AND a restored signed-in session both enter.
      const requested = location.hash.replace(/^#/, "");
      const initialPage = ["auth", "login", "signup"].includes(requested) ? "home" : undefined;
      enterWebsite(initialPage || undefined);
    } else if (!user && guestAccessGranted) {
      enterWebsite("home");
    } else {
      enterAuthGate();
    }
  } else if (!user && !guestAccessGranted) {
    enterAuthGate();
  } else if (user && document.body.classList.contains("auth-gate")) {
    enterWebsite("home");
  }
  if (explicitLogin) playEntryIntro();
  if (el.googleSignIn) el.googleSignIn.hidden = Boolean(user);
  if (el.googleSignOut) el.googleSignOut.hidden = !user;
  if (el.accountStatus) {
    el.accountStatus.textContent = user ? `Signed in as ${user.displayName || user.email || "Google user"}` : "Saved on this device";
  }
  if (pending) return;
  if (user && isolateLocal) {
    state.profile = { ...PROFILE_DEFAULTS, mascot: { ...MASCOT_DEFAULTS }, ...(profile || {}) };
    state.history = normalizeHistory(history);
    // A different account's data replaces local data, aggregates included:
    // reseed from that account's history, then union any cloud aggregates.
    state.streakAggregates = mergeCloudAggregates(
      seedStreakAggregates(state.history), streakAggregates || aggregates);
    persistStreakAggregates();
  } else if (user && Array.isArray(history)) {
    const merged = new Map();
    [...history, ...state.history].forEach((item) => {
      if (item?.id) merged.set(String(item.id), item);
    });
    state.history = normalizeHistory([...merged.values()]);
    state.streakAggregates = mergeHistoryIntoAggregates(
      mergeCloudAggregates(state.streakAggregates || emptyStreakAggregates(), streakAggregates || aggregates),
      state.history);
    persistStreakAggregates();
  }
  if (user && profile) {
    state.profile = { ...state.profile, ...profile, mascot: { ...MASCOT_DEFAULTS, ...(profile.mascot || {}) } };
  }
  if (user && !cloudError) {
    if (!profile && !state.profile.name && user.displayName) state.profile.name = user.displayName.slice(0, 32);
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(state.profile));
    } catch (error) { notifyStorageError(error); }
    persistHistory();
    lastAppliedCloudFingerprint = cloudHistoryFingerprint(state.history);
    // A cloud interview draft makes the resume button available on this
    // device too. A local draft for another session is left alone.
    if (!state.interview) applyCloudInterviewDraft(draft);
    if (!profile) saveProfile();
    window.SpeakUpFirebase?.syncHistory(state.history).catch((error) => {
      if (el.profileSaveStatus) el.profileSaveStatus.textContent = `Profile loaded, but history sync failed: ${error.message}`;
    });
    renderProfile();
    renderProgress();
    renderHistory();
    if (el.profileSaveStatus) el.profileSaveStatus.textContent = "Profile, avatar, and practice history are synced to your Google account.";
    if (location.hash === "#auth" || location.hash === "#login" || location.hash === "#signup") showPage("setup");
  } else if (user && cloudError) {
    if (el.profileSaveStatus) el.profileSaveStatus.textContent = `Google sign-in is active, but cloud profile sync failed. Enable Firestore and add its rules. ${cloudError}`;
  }
});
window.addEventListener("speakup:cloud-update", (event) => {
  const detail = event.detail || {};
  if (!signedInToCloud) return;
  if (detail.cloudError) {
    if (el.profileSaveStatus) el.profileSaveStatus.textContent = `Live cloud updates paused: ${detail.cloudError}`;
    return;
  }
  deferOrApplyCloudUpdate(detail);
});
window.addEventListener("speakup:cloud-sync-status", (event) => {
  const { status, pendingCount } = event.detail || {};
  if (!el.profileSaveStatus) return;
  if (status === "syncing") el.profileSaveStatus.textContent = "Syncing to the cloud…";
  else if (status === "failed") el.profileSaveStatus.textContent = `Cloud sync failed — will retry automatically. (${pendingCount} change${pendingCount === 1 ? "" : "s"} pending)`;
  else if (status === "synced") el.profileSaveStatus.textContent = "Cloud sync is up to date.";
});
window.addEventListener("speakup:firebase-load-error", () => {
  if (shareViewOpen) return;
  // Guests and anyone already inside stay inside: cloud sync is optional,
  // local practice/history must keep working when Firebase fails to load.
  if (guestAccessGranted) {
    if (!initialEntryResolved) enterWebsite("home");
    return;
  }
  if (initialEntryResolved && !document.body.classList.contains("auth-gate")) return;
  enterAuthGate();
  if (el.authFeedback) {
    el.authFeedback.textContent = "Sign-in couldn’t load. Check your connection, or continue as a guest — your practice still saves on this device.";
  }
});
window.addEventListener("speakup:coach-change", (event) => {
  if (!event.detail?.config) return;
  state.profile.mascot = event.detail.config;
  saveProfile();
  renderProfile();
});
el.profileForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = el.profileName.value.trim().replace(/\s+/g, " ").slice(0, 32);
  const handle = el.profileHandleInput.value.trim().replace(/^@/, "").toLowerCase();
  const error = document.querySelector("#profileFormError");
  const fail = (message, field) => {
    if (error) { error.textContent = message; error.hidden = false; }
    field?.setAttribute("aria-invalid", "true");
    field?.focus();
  };
  [el.profileName, el.profileHandleInput].forEach((field) => field?.removeAttribute("aria-invalid"));
  if (error) error.hidden = true;
  if (!name) return fail("Enter a display name — spaces alone do not count.", el.profileName);
  if (handle && !/^[a-z0-9_]{3,20}$/.test(handle)) {
    return fail("Username must be 3–20 letters, numbers or underscores (no spaces or symbols).", el.profileHandleInput);
  }
  state.profile.name = name;
  state.profile.handle = handle;
  state.profile.weeklyGoal = Math.min(7, Math.max(1, Number(el.weeklyGoal.value) || 3));
  const saved = saveProfile();
  if (saved && el.profileSaveStatus) el.profileSaveStatus.textContent = "Saved on this device. Your weekly goal is now updated.";
  renderProfile();
});
el.weeklyGoal?.addEventListener("change", () => {
  if (el.profileSaveStatus) el.profileSaveStatus.textContent = "Weekly goal changed — press Save my profile to apply it.";
});
document.querySelector("#settingsThemeToggle")?.addEventListener("click", toggleTheme);
document.querySelector("#settingsMusicToggle")?.addEventListener("click", () => backgroundMusic.toggle());
document.querySelector("#settingsTrackButton")?.addEventListener("click", () => backgroundMusic.openMenu());
document.querySelectorAll("[data-settings-link]").forEach((link) => link.addEventListener("click", () => {
  window.setTimeout(() => {
    const settings = document.querySelector("#settings");
    settings?.scrollIntoView({ block: "start" });
    settings?.querySelector("h2")?.focus({ preventScroll: true });
  }, 60);
}));
el.streakNudgePractice?.addEventListener("click", () => showPage("setup"));
el.streakNudgeDismiss?.addEventListener("click", dismissStreakNudge);
el.themeToggle.addEventListener("click", toggleTheme);
el.exportPdf.addEventListener("click", () => {
  if (state.activeResult) printReport(state.activeResult);
});
el.exportPng?.addEventListener("click", () => {
  if (state.activeResult) downloadReportPng(state.activeResult);
});
el.copyShareLink?.addEventListener("click", () => copyShareLinkFor(state.activeResult, el.shareStatus));
el.copySummary?.addEventListener("click", async () => {
  if (!state.activeResult) return;
  const copied = await copyTextToClipboard(buildReportSummary(state.activeResult, buildShareUrl(state.activeResult)));
  showShareStatus(copied
    ? "Summary copied — paste it into any chat."
    : "Couldn’t copy automatically — your browser blocked clipboard access.");
});
el.copyReplyText?.addEventListener("click", () => copyPeerReply(false));
el.copyReplyLink?.addEventListener("click", () => copyPeerReply(true));
el.openSpeakUp?.addEventListener("click", () => {
  // Decision: a share link alone grants nothing. Clicking "Practice
  // yourself" is the recipient explicitly choosing guest access.
  guestAccessGranted = true;
  setGuestAccess(true);
  exitShareView();
  history.replaceState(null, "", "#setup");
  showPage("setup");
});
el.practiceAgain.addEventListener("click", () => showPage(state.activeResult?.drill ? "drills" : "setup"));
el.viewHistory.addEventListener("click", () => showPage("history"));
el.focusedRepButton?.addEventListener("click", () => {
  if (el.focusedRepButton.dataset.unassessed === "true") {
    setDuration("30");
    showPage("setup");
    return;
  }
  focusedPrompt(state.activeResult || state.history[0]);
});
window.addEventListener("hashchange", showPageFromHash);

applyTheme(getPreferredTheme());
document.body.classList.remove("splash-active");
setTimeout(() => {
  if (!initialEntryResolved) {
    if (guestAccessGranted) {
      // Firebase hasn't resolved yet, but this is a returning guest.
      enterWebsite("home");
    } else {
      enterAuthGate();
      if (!window.SpeakUpFirebase && el.authFeedback) {
        el.authFeedback.textContent = "Sign-in is taking a while. You can continue as a guest — your practice saves on this device.";
      }
    }
  }
}, 4000);
loadReportLogo();
restoreSetupPicks();
syncLiveCoachSettingsUI();
syncStartButton();
renderProgress();
renderHistory();
renderDailyPlan();
// Recordings live in IndexedDB, so the history list is re-rendered once the
// local recording index has loaded and the play buttons can be shown.
refreshRecordingIndex().then(() => renderHistory());
try {
  const savedDraft = JSON.parse(localStorage.getItem(INTERVIEW_DRAFT_KEY) || "null");
  if (savedDraft) updateResumeDraftButton(savedDraft);
} catch { /* ignore unavailable storage */ }

function initSplashScreen() {
  const splash = document.getElementById("splashScreen");
  if (!splash) return;

  splash.classList.add("is-visible");
  splash.classList.remove("exit");
  const motionReduced = reducedMotion();
  const startedAt = performance.now();
  const minHold = motionReduced ? 120 : SPLASH_MIN_HOLD_MS;
  let exited = false;
  const skipButton = document.getElementById("splashSkip");
  const onSkip = () => exitSplash();
  const onKeydown = (event) => { if (event.key === "Escape") exitSplash(); };

  const exitSplash = () => {
    if (exited) return;
    exited = true;
    skipButton?.removeEventListener("click", onSkip);
    document.removeEventListener("keydown", onKeydown);
    document.body.classList.remove("splash-active");
    splash.classList.add("exit");
    const hideSplash = () => {
      splash.classList.remove("exit", "is-visible");
    };
    const hideOnExit = (event) => {
      if (event.target !== splash) return;
      splash.removeEventListener("animationend", hideOnExit);
      hideSplash();
    };
    splash.addEventListener("animationend", hideOnExit);
    setTimeout(hideSplash, 700);
  };

  const scheduleExit = () => {
    const wait = Math.max(0, minHold - (performance.now() - startedAt));
    setTimeout(exitSplash, wait);
  };

  if (document.readyState === "complete") {
    scheduleExit();
  } else {
    window.addEventListener("load", scheduleExit);
  }

  skipButton?.addEventListener("click", onSkip);
  document.addEventListener("keydown", onKeydown);

  setTimeout(() => {
    if (!exited) exitSplash();
  }, SPLASH_SAFETY_MS);
}

// ---- Interview side: hold-to-enter button + story transition ----
(function initModeSwitch() {
  const btn = document.getElementById("modeSwitch");
  const overlay = document.getElementById("modeShift");
  if (!btn || !overlay) return;

  const root = document.documentElement;
  const wrap = btn.parentElement;
  const capA = document.getElementById("msCapA");
  const capB = document.getElementById("msCapB");
  const HOLD_MS = 700;
  let holdTimer = null;
  let startedAt = 0;
  let charging = false;
  let shifting = false;
  let raf = 0;
  let timeline = null;
  let direction = "";
  let prevMode = "";

  const inInterview = () => root.dataset.side === "interview";

  function showHint() {
    wrap.classList.add("hint");
    btn.classList.remove("nudge");
    void btn.offsetWidth;
    btn.classList.add("nudge");
    setTimeout(() => wrap.classList.remove("hint"), 1700);
  }

  function startCharge() {
    if (shifting || charging || inInterview()) return;
    playButtonClickSound();
    getSfxContext(); // Resume Web Audio during the user gesture so the later transition cue is ready.
    charging = true;
    startedAt = performance.now();
    btn.classList.add("charging");
    document.body.classList.add("charging");
    holdTimer = setTimeout(() => {
      stopCharge(true);
      runShift("to-int");
    }, HOLD_MS);
  }

  function stopCharge(completed) {
    if (!charging) return;
    charging = false;
    clearTimeout(holdTimer);
    btn.classList.remove("charging");
    document.body.classList.remove("charging");
    if (!completed && performance.now() - startedAt < HOLD_MS) showHint();
  }

  function applySide() {
    if (direction === "to-int") {
      prevMode = el.mode.value;
      root.dataset.side = "interview";
      setMode("interview");
      btn.setAttribute("aria-label", "Back to practice mode");
    } else {
      delete root.dataset.side;
      setMode(prevMode || "");
      btn.setAttribute("aria-label", "Interview mode. Press and hold to enter.");
    }
    try {
      showPage("setup");
    } catch (error) {
      /* page switch is best-effort */
    }
    window.scrollTo(0, 0);
    root.classList.add("side-in");
    setTimeout(() => root.classList.remove("side-in"), 1600);
  }

  function stopTimeline() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    if (timeline) {
      timeline.dispose();
      timeline = null;
    }
  }

  function swap() {
    if (overlay.classList.contains("swapped")) return;
    overlay.classList.add("swapped");
    applySide();
  }

  function endShift() {
    stopTimeline();
    overlay.className = "mode-shift";
    document.body.classList.remove("shifting");
    shifting = false;
    btn.blur();
    wrap.classList.remove("hint");
  }

  function runShift(dir) {
    if (shifting) return;
    shifting = true;
    direction = dir;
    playModeShiftSweep(dir);
    document.body.classList.add("shifting");

    if (dir === "to-int") {
      const cs = getComputedStyle(root);
      overlay.style.setProperty("--ms-paper", cs.getPropertyValue("--paper").trim());
      overlay.style.setProperty("--ms-ink", cs.getPropertyValue("--ink").trim());
      capA.textContent = "Playtime\u2019s over.";
      capB.textContent = "Interview mode.";
    } else {
      capA.textContent = "Loosen up.";
      capB.textContent = "Practice mode.";
    }

    const rect = btn.getBoundingClientRect();
    overlay.style.setProperty("--ox", `${rect.left + rect.width / 2}px`);
    overlay.style.setProperty("--oy", `${rect.top + rect.height / 2}px`);

    overlay.className = "mode-shift";
    void overlay.offsetWidth;
    overlay.className = `mode-shift run ${dir}`;

    if (reducedMotion() || typeof window.buildShiftTimeline !== "function") {
      playModeShiftPop();
      swap();
      setTimeout(() => {
        playModeShiftPop(true);
        endShift();
      }, 180);
      return;
    }

    try {
      timeline = window.buildShiftTimeline(overlay, dir, {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2
      });
      timeline.evaluate(0);
    } catch (error) {
      stopTimeline();
      playModeShiftPop();
      swap();
      setTimeout(() => {
        playModeShiftPop(true);
        endShift();
      }, 180);
      return;
    }

    let firstFrame = null;
    let swapped = false;
    let impactSoundPlayed = false;
    const step = (now) => {
      if (!timeline) return;
      if (firstFrame === null) firstFrame = now;
      const t = Math.max(0, (now - firstFrame) / 1000) * 1.18;
      timeline.evaluate(t);
      if (!impactSoundPlayed && t >= timeline.impactAt) {
        impactSoundPlayed = true;
        playModeShiftPop();
      }
      if (!swapped && t >= timeline.swapAt) {
        swapped = true;
        playModeShiftPop(true);
        swap();
      }
      if (t >= timeline.endAt) {
        endShift();
        return;
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  }

  btn.addEventListener("pointerdown", (event) => {
    if (inInterview() || (event.pointerType === "mouse" && event.button !== 0)) return;
    event.preventDefault();
    btn.focus({ preventScroll: true });
    startCharge();
  });
  ["pointerup", "pointerleave", "pointercancel"].forEach((type) => {
    btn.addEventListener(type, () => stopCharge(false));
  });
  btn.addEventListener("contextmenu", (event) => event.preventDefault());

  btn.addEventListener("keydown", (event) => {
    if (inInterview() || (event.key !== "Enter" && event.key !== " ")) return;
    event.preventDefault();
    if (!event.repeat) startCharge();
  });
  btn.addEventListener("keyup", (event) => {
    if (event.key === "Enter" || event.key === " ") stopCharge(false);
  });
  btn.addEventListener("blur", () => stopCharge(false));

  btn.addEventListener("click", () => {
    if (inInterview() && !shifting) {
      playButtonClickSound();
      runShift("to-cas");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && shifting) {
      swap();
      endShift();
    }
  });
})();

// Resume selection feedback for the interview setup screen.
function resumeDropDefaultText() {
  return window.matchMedia?.("(pointer: coarse)").matches
    ? "Tap to upload your resume"
    : "Click to upload or drag and drop";
}
function clearInterviewFormError() {
  if (el.interviewFormError) { el.interviewFormError.hidden = true; el.interviewFormError.textContent = ""; }
}
function showInterviewFormError(message) {
  if (!el.interviewFormError) return;
  el.interviewFormError.textContent = message;
  el.interviewFormError.hidden = false;
  el.interviewFormError.scrollIntoView({ block: "nearest", behavior: "smooth" });
}
function resetResumeUpload() {
  if (el.resumeFile) el.resumeFile.value = "";
  if (el.resumeFileName) el.resumeFileName.textContent = resumeDropDefaultText();
  if (el.resumeFileMeta) el.resumeFileMeta.textContent = "PDF, DOCX (Max 3 MB)";
  if (el.removeResumeFile) el.removeResumeFile.hidden = true;
}
async function resumeFileLooksValid(file) {
  try {
    const head = new Uint8Array(await file.slice(0, 4).arrayBuffer());
    if (/\.pdf$/i.test(file.name)) return String.fromCharCode(...head) === "%PDF";
    if (/\.docx$/i.test(file.name)) return head[0] === 0x50 && head[1] === 0x4b;
  } catch { return false; }
  return false;
}
(function initInterviewResumeUpload() {
  const input = document.getElementById("resumeFile");
  const name = document.getElementById("resumeFileName");
  const drop = document.querySelector(".resume-drop");
  if (!input || !name || !drop) return;
  name.textContent = resumeDropDefaultText();

  async function showFile(file) {
    if (!file) return;
    const reject = (message) => { resetResumeUpload(); showInterviewFormError(message); };
    if (file.size > 3 * 1024 * 1024) return reject("Please choose a resume no larger than 3 MB so it can be uploaded reliably.");
    if (!/\.(pdf|docx)$/i.test(file.name)) return reject("Please choose a PDF or DOCX resume.");
    if (!(await resumeFileLooksValid(file))) return reject(`"${file.name}" doesn't look like a real ${/\.pdf$/i.test(file.name) ? "PDF" : "DOCX"} file. Choose the original resume file and try again.`);
    if (loadBuiltResume() && !window.confirm("Use this uploaded resume instead of your built resume? The built resume will be cleared.")) {
      resetResumeUpload();
      return;
    }
    clearBuiltResume();
    clearInterviewFormError();
    name.textContent = file.name;
    if (el.resumeFileMeta) el.resumeFileMeta.textContent = `${(file.size / 1024).toFixed(0)} KB · ready — tap the box to replace it`;
    if (el.removeResumeFile) el.removeResumeFile.hidden = false;
  }

  input.addEventListener("change", () => showFile(input.files?.[0]));
  el.removeResumeFile?.addEventListener("click", () => { resetResumeUpload(); clearInterviewFormError(); });
  el.interviewPosition?.addEventListener("input", clearInterviewFormError);
  el.interviewTargetCompany?.addEventListener("input", clearInterviewFormError);
  ["dragenter", "dragover"].forEach((type) => drop.addEventListener(type, (event) => {
    event.preventDefault();
    drop.classList.add("is-dragging");
  }));
  ["dragleave", "drop"].forEach((type) => drop.addEventListener(type, (event) => {
    event.preventDefault();
    drop.classList.remove("is-dragging");
  }));
  drop.addEventListener("drop", (event) => {
    const file = event.dataTransfer?.files?.[0];
    if (!file) return;
    try { input.files = event.dataTransfer.files; } catch (error) { /* name feedback still works */ }
    showFile(file);
  });
  el.startInterview?.addEventListener("click", startInterviewSession);
  document.getElementById("startAnswer")?.addEventListener("click", beginInterviewAnswer);
  el.probeChipDismiss?.addEventListener("click", () => { cancelProbeSpeech(); hideProbeChip(); });
  document.getElementById("endAnswer")?.addEventListener("click", () => stopRecording(true));
  document.getElementById("retryAnswer")?.addEventListener("click", beginInterviewAnswer);
  document.getElementById("submitAnswer")?.addEventListener("click", () => submitInterviewTurn());
  document.getElementById("skipQuestion")?.addEventListener("click", () => submitInterviewTurn({ skipped: true }));
  document.getElementById("retryInterviewRequest")?.addEventListener("click", retryInterviewRequest);
  document.getElementById("endInterview")?.addEventListener("click", endInterviewWithConfirm);
  document.getElementById("resumeInterviewDraft")?.addEventListener("click", resumeInterviewDraft);
  document.getElementById("roomThemeToggle")?.addEventListener("click", toggleTheme);
  document.getElementById("returnToInterviewSetup")?.addEventListener("click", () => showPage("interview"));
  document.getElementById("cancelInterviewAnalyzing")?.addEventListener("click", () => {
    const interview = state.interview;
    interview?.requestController?.abort();
    state.interview = null;
    backgroundMusic.resumeFrom("interview");
    showPage("interview");
    showInterviewFormError("Interview setup cancelled. Your resume and picks are still here — start again when ready.");
  });
  document.getElementById("roomBrand")?.addEventListener("click", (event) => {
    event.preventDefault();
    endInterviewWithConfirm();
  });
  el.interviewPosition?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") { event.preventDefault(); startInterviewSession(); }
  });
})();

// In-app resume builder for interview mode (no uploaded file needed).
// A built resume produces a plain-text summary in the same shape as the
// summary the server returns for an uploaded resume, so the interview flow
// downstream is identical. It is stored under BUILT_RESUME_KEY and travels
// with the interview draft (persistInterviewDraft / resumeInterviewDraft).
const BUILDER_EXPERIENCE_LABELS = {
  fresher: "Fresher",
  "0-2": "0–2 years of experience",
  "2-5": "2–5 years of experience",
  "5+": "5+ years of experience"
};
const BUILDER_EXPERIENCE_TO_INTERVIEW = { fresher: "entry", "0-2": "entry", "2-5": "mid", "5+": "senior" };

function loadBuiltResume() {
  try {
    const parsed = JSON.parse(localStorage.getItem(BUILT_RESUME_KEY) || "null");
    if (!parsed || parsed.source !== "built" || typeof parsed.summary !== "string") return null;
    return parsed;
  } catch {
    try { localStorage.removeItem(BUILT_RESUME_KEY); } catch { /* ignore */ }
    showStorageNotice("Your saved built resume was unreadable and has been cleaned. You can build it again in Interview setup.");
    return null;
  }
}

function saveBuiltResume(built) {
  try { localStorage.setItem(BUILT_RESUME_KEY, JSON.stringify(built)); } catch { /* Builder still works in-memory for this session. */ }
}

function clearBuiltResume() {
  try { localStorage.removeItem(BUILT_RESUME_KEY); } catch { /* ignore unavailable storage */ }
  renderBuiltResumeCard();
}

function readBuilderForm() {
  const skills = (el.builderSkills?.value || "").split(",").map((skill) => skill.trim()).filter(Boolean);
  const projects = [1, 2, 3].map((index) => ({
    title: (el[`builderProjectTitle${index}`]?.value || "").trim(),
    detail: (el[`builderProjectDetail${index}`]?.value || "").trim()
  })).filter((project) => project.title || project.detail);
  return {
    source: "built",
    name: (el.builderName?.value || "").trim(),
    email: (el.builderEmail?.value || "").trim(),
    phone: (el.builderPhone?.value || "").trim(),
    location: (el.builderLocation?.value || "").trim(),
    link: (el.builderLink?.value || "").trim(),
    targetRole: (el.builderTargetRole?.value || "").trim(),
    experience: BUILDER_EXPERIENCE_LABELS[el.builderExperience?.value] ? el.builderExperience.value : "2-5",
    currentRole: (el.builderCurrentRole?.value || "").trim(),
    company: (el.builderCompany?.value || "").trim(),
    skills,
    projects,
    education: {
      degree: (el.builderDegree?.value || "").trim(),
      institution: (el.builderInstitution?.value || "").trim(),
      year: (el.builderYear?.value || "").trim()
    },
    summary: ""
  };
}

function buildResumeSummary(data) {
  const contact = [data.email, data.phone, data.location, data.link].filter(Boolean).join(" | ");
  const lines = [data.name, ...(contact ? [contact] : []), `Target role: ${data.targetRole}`, `Experience: ${BUILDER_EXPERIENCE_LABELS[data.experience] || data.experience}`];
  if (data.currentRole || data.company) lines.push(`Current role: ${[data.currentRole, data.company].filter(Boolean).join(" at ")}`);
  lines.push(`Skills: ${data.skills.join(", ")}`);
  if (data.projects.length) {
    lines.push("Projects:");
    data.projects.forEach((project) => lines.push(`- ${[project.title, project.detail].filter(Boolean).join(": ")}`));
  }
  const education = [data.education.degree, data.education.institution, data.education.year].filter(Boolean).join(", ");
  if (education) lines.push(`Education: ${education}`);
  return lines.join("\n").slice(0, 5000);
}

function fillBuilderForm(built) {
  if (!built) return;
  if (el.builderName) el.builderName.value = built.name || "";
  if (el.builderEmail) el.builderEmail.value = built.email || "";
  if (el.builderPhone) el.builderPhone.value = built.phone || "";
  if (el.builderLocation) el.builderLocation.value = built.location || "";
  if (el.builderLink) el.builderLink.value = built.link || "";
  if (el.builderTargetRole) el.builderTargetRole.value = built.targetRole || "";
  if (el.builderExperience) el.builderExperience.value = built.experience || "2-5";
  if (el.builderCurrentRole) el.builderCurrentRole.value = built.currentRole || "";
  if (el.builderCompany) el.builderCompany.value = built.company || "";
  if (el.builderSkills) el.builderSkills.value = (built.skills || []).join(", ");
  [1, 2, 3].forEach((index) => {
    const project = (built.projects || [])[index - 1] || {};
    if (el[`builderProjectTitle${index}`]) el[`builderProjectTitle${index}`].value = project.title || "";
    if (el[`builderProjectDetail${index}`]) el[`builderProjectDetail${index}`].value = project.detail || "";
  });
  if (el.builderDegree) el.builderDegree.value = built.education?.degree || "";
  if (el.builderInstitution) el.builderInstitution.value = built.education?.institution || "";
  if (el.builderYear) el.builderYear.value = built.education?.year || "";
}

function renderAtsPdfButton() {
  if (!el.downloadAtsPdf) return;
  if (isAtsPdfUnlocked()) {
    el.downloadAtsPdf.textContent = "DOWNLOAD ATS-FRIENDLY PDF — FREE FOR NOW";
    if (el.atsPdfNote) el.atsPdfNote.hidden = false;
    if (el.atsPaywallNote) el.atsPaywallNote.hidden = true;
  } else {
    el.downloadAtsPdf.textContent = "DOWNLOAD ATS-FRIENDLY PDF — LOCKED";
    if (el.atsPdfNote) el.atsPdfNote.hidden = true;
    if (el.atsPaywallNote) el.atsPaywallNote.hidden = false;
  }
}

function renderBuiltResumeCard() {
  const built = loadBuiltResume();
  if (el.builtResumeCard) el.builtResumeCard.hidden = !built;
  if (!built) return;
  if (el.builtResumeSummaryText) {
    el.builtResumeSummaryText.textContent = `${built.name} — ${built.targetRole} · ${(built.skills || []).slice(0, 4).join(", ")}`;
  }
  renderAtsPdfButton();
}

function openResumeBuilder() {
  clearInterviewFormError();
  fillBuilderForm(loadBuiltResume());
  if (el.builderFormError) el.builderFormError.hidden = true;
  if (el.resumeBuilderPanel) el.resumeBuilderPanel.hidden = false;
  el.builderName?.focus();
}

function closeResumeBuilder() {
  if (el.resumeBuilderPanel) el.resumeBuilderPanel.hidden = true;
  if (el.builderFormError) el.builderFormError.hidden = true;
}

function useBuiltResume() {
  const data = readBuilderForm();
  const fail = (message) => {
    if (el.builderFormError) {
      el.builderFormError.textContent = message;
      el.builderFormError.hidden = false;
    }
  };
  if (el.builderFormError) el.builderFormError.hidden = true;
  if (!data.name) return fail("Enter your full name.");
  if (!data.targetRole) return fail("Enter the role you’re interviewing for.");
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return fail("That email does not look complete — check it, or leave it blank.");
  if (!data.skills.length) return fail("Add at least one key skill, separated by commas.");
  if (el.resumeFile?.files?.[0] && !window.confirm("Use this built resume instead of the uploaded file? The upload will be removed.")) return;
  data.summary = buildResumeSummary(data);
  saveBuiltResume(data);
  resetResumeUpload();
  clearInterviewFormError();
  // Carry the builder's role and level into the interview setup.
  if (el.interviewPosition && !el.interviewPosition.value.trim()) el.interviewPosition.value = data.targetRole;
  if (el.interviewExperience) el.interviewExperience.value = BUILDER_EXPERIENCE_TO_INTERVIEW[data.experience] || "mid";
  closeResumeBuilder();
  renderBuiltResumeCard();
}

function buildAtsResumeMarkup(built) {
  const education = [built.education?.degree, built.education?.institution, built.education?.year].filter(Boolean).join(", ");
  const sections = [];
  sections.push(`<h1>${escapeHtml(built.name)}</h1>`);
  sections.push(`<p class="ats-role">${escapeHtml(built.targetRole)}</p>`);
  const contact = [built.email, built.phone, built.location, built.link].filter(Boolean);
  if (contact.length) sections.push(`<p class="ats-contact">${contact.map((part) => escapeHtml(part)).join(" | ")}</p>`);
  sections.push(`<section class="ats-section"><h2>Summary</h2><p>${escapeHtml(`${built.name} is applying for a ${built.targetRole} role with ${BUILDER_EXPERIENCE_LABELS[built.experience] || built.experience}.`)}${built.currentRole ? ` ${escapeHtml(`Most recent role: ${[built.currentRole, built.company].filter(Boolean).join(" at ")}.`)}` : ""}</p></section>`);
  if (built.currentRole || built.company) {
    sections.push(`<section class="ats-section"><h2>Experience</h2><p>${escapeHtml([built.currentRole, built.company].filter(Boolean).join(" — "))}</p></section>`);
  }
  sections.push(`<section class="ats-section"><h2>Skills</h2><p>${escapeHtml((built.skills || []).join(", "))}</p></section>`);
  if ((built.projects || []).length) {
    sections.push(`<section class="ats-section"><h2>Projects</h2><ul>${(built.projects || []).map((project) => `<li><strong>${escapeHtml(project.title)}</strong>${project.detail ? ` — ${escapeHtml(project.detail)}` : ""}</li>`).join("")}</ul></section>`);
  }
  if (education) sections.push(`<section class="ats-section"><h2>Education</h2><p>${escapeHtml(education)}</p></section>`);
  sections.push(`<footer class="ats-footer">Built with SpeakUp AI</footer>`);
  return `<article class="ats-resume">${sections.join("")}</article>`;
}

function printAtsResume() {
  const built = loadBuiltResume();
  if (!built) return;
  if (!isAtsPdfUnlocked()) {
    // Paywall is active: show the locked state instead of downloading.
    if (el.atsPaywallNote) el.atsPaywallNote.hidden = false;
    renderAtsPdfButton();
    return;
  }
  if (!el.atsPrintSheet) return;
  el.atsPrintSheet.innerHTML = buildAtsResumeMarkup(built);
  document.body.classList.add("print-ats-resume");
  const cleanup = () => document.body.classList.remove("print-ats-resume");
  window.addEventListener("afterprint", cleanup, { once: true });
  setTimeout(cleanup, 5000);
  window.print();
}

(function initResumeBuilder() {
  el.buildResumeBtn?.addEventListener("click", openResumeBuilder);
  el.useBuiltResume?.addEventListener("click", useBuiltResume);
  el.cancelResumeBuilder?.addEventListener("click", closeResumeBuilder);
  el.editBuiltResume?.addEventListener("click", openResumeBuilder);
  el.clearBuiltResume?.addEventListener("click", () => {
    clearBuiltResume();
    resetResumeUpload();
    clearInterviewFormError();
  });
  el.downloadAtsPdf?.addEventListener("click", printAtsResume);
  renderBuiltResumeCard();
})();

const INTERVIEW_TRANSITIONS = {
  ready: ["generating_question", "interview_complete", "error"],
  generating_question: ["asking_question", "interview_complete", "error"],
  asking_question: ["requesting_microphone", "evaluating", "interview_complete", "error"],
  requesting_microphone: ["recording", "error", "interview_complete"],
  recording: ["transcribing", "error", "interview_complete"],
  transcribing: ["asking_question", "error", "interview_complete"],
  evaluating: ["preparing_follow_up", "interview_complete", "error"],
  preparing_follow_up: ["generating_question", "interview_complete", "error"],
  interview_complete: ["ready"],
  error: ["generating_question", "asking_question", "evaluating", "preparing_follow_up", "ready", "interview_complete"]
};

// ==========================================
// Mid-answer interviewer probes
// ==========================================
// The interviewer interjects DURING a spoken answer — like a real
// interviewer — instead of only asking the next question after the answer
// ends. Probes fire from the live interim transcript and the mic analyser,
// never from typed or mic-free answers, and never while the answer is
// being evaluated. Everything here is client-side except one short
// generation call to POST /api/interview/probe, raced against a 3s timer:
// if the AI text is slow, the built-in rule probe is used instead, so a
// probe never stalls the answer.
const INTERVIEW_PROBES_KEY = "speakup-interview-probes-v1";
const PROBE_FETCH_TIMEOUT_MS = 3000;

// Per-answer limits. The brief's hard limits are max 2 probes per answer,
// never in the first 10 seconds, at least 15 seconds between probes.
// Gentle is stricter than that on every axis and skips vague-claim probes.
const PROBE_LIMITS = {
  gentle: { maxProbes: 1, minGapSeconds: 20, minStartSeconds: 15, pauseSeconds: 4, rambleSeconds: 75, vague: false },
  standard: { maxProbes: 2, minGapSeconds: 15, minStartSeconds: 10, pauseSeconds: 3, rambleSeconds: 60, vague: true }
};

// Vague claims without a specific example behind them. Mirrored in
// server.js (localProbe) so the server fallback can name the same phrase.
const PROBE_VAGUE_PHRASES = [
  "improved things", "made things better", "led the team", "handled it",
  "took care of", "managed the project", "worked on", "helped with",
  "was responsible for", "did a lot", "drove results", "made an impact",
  "streamlined", "improved"
];

function loadProbeSetting() {
  try {
    const saved = localStorage.getItem(INTERVIEW_PROBES_KEY);
    if (["gentle", "standard", "off"].includes(saved)) return saved;
  } catch { /* Gentle default below. */ }
  return "gentle";
}

function restoreProbeSetting() {
  if (!el.interviewProbes) return;
  el.interviewProbes.value = loadProbeSetting();
}

function probeLimitsFor(setting) {
  return PROBE_LIMITS[setting] || PROBE_LIMITS.gentle;
}

// Pure: does this text contain a vague claim? Returns the phrase that
// appears first in the text, or null.
function findVaguePhrase(text) {
  const lower = ` ${String(text || "").toLowerCase().replace(/[^a-z0-9' ]+/g, " ")} `;
  let best = null;
  let bestIndex = Infinity;
  PROBE_VAGUE_PHRASES.forEach((phrase) => {
    const index = lower.indexOf(` ${phrase} `);
    if (index !== -1 && index < bestIndex) { best = phrase; bestIndex = index; }
  });
  return best;
}

// Pure: the built-in probe for a trigger. Used when no API key is
// configured, when the AI call is slow, or when it returns nothing usable.
function ruleProbeText(trigger, detail) {
  if (trigger === "pause") return "Take your time — could you add an example to that?";
  if (trigger === "ramble") return "Great detail — can you wrap this one up with the result?";
  if (detail?.phrase) return `You mentioned "${detail.phrase}" — could you give a concrete example?`;
  return "Could you give a specific example of that?";
}

// Pure: validate AI probe text. Rejects anything that is not a short
// question, and anything that mostly repeats the question being answered
// (a probe must never be the upcoming follow-up in disguise).
function cleanProbeText(text, currentQuestion) {
  if (typeof text !== "string") return null;
  const cleaned = text.trim().replace(/^["“]+|["”]+$/g, "").trim();
  if (cleaned.length < 8 || cleaned.length > 160) return null;
  if (/[{}]/.test(cleaned) || /json/i.test(cleaned)) return null;
  if (!cleaned.includes("?")) return null;
  if (currentQuestion && probeWordOverlap(cleaned, currentQuestion) > 0.7) return null;
  return cleaned;
}

function probeWordOverlap(a, b) {
  const wordsA = new Set(String(a).toLowerCase().match(/\b[a-z]{3,}\b/g) || []);
  const wordsB = new Set(String(b).toLowerCase().match(/\b[a-z]{3,}\b/g) || []);
  if (!wordsA.size || !wordsB.size) return 0;
  let shared = 0;
  wordsA.forEach((word) => { if (wordsB.has(word)) shared += 1; });
  return shared / Math.min(wordsA.size, wordsB.size);
}

// Pure: are the hard limits satisfied for one more probe right now?
function probeAllowed(runtime, limits, elapsedSeconds) {
  if (!runtime || !limits) return false;
  if (runtime.probes.length >= limits.maxProbes) return false;
  if (elapsedSeconds < limits.minStartSeconds) return false;
  if (runtime.probes.length && performance.now() - runtime.lastProbeAtMs < limits.minGapSeconds * 1000) return false;
  return true;
}

// Pure: a small, safe copy of the probes for storage on a turn (at most 4,
// text capped, partial transcript trimmed). The partial is the user's own
// answer text, already stored on the turn itself.
function cleanProbeList(probes) {
  if (!Array.isArray(probes)) return [];
  return probes.slice(0, 4).map((probe) => ({
    at: Math.max(0, Number(probe.at) || 0),
    trigger: ["pause", "vague", "ramble"].includes(probe.trigger) ? probe.trigger : "pause",
    text: String(probe.text || "").slice(0, 160),
    partial: String(probe.partial || "").slice(0, 300),
    source: probe.source === "ai" ? "ai" : "rule"
  }));
}

// Pure: one-line history summary for interview sessions with probes.
function interviewProbeSummary(item) {
  if (!item?.interview) return "";
  const count = (item.interview.turns || []).reduce(
    (sum, turn) => sum + (Array.isArray(turn.probes) ? turn.probes.length : 0), 0);
  return count ? ` - ${count} interviewer probe${count === 1 ? "" : "s"}` : "";
}

function resetInterviewProbes() {
  state.probe = {
    probes: [],
    lastProbeAtMs: 0,
    silenceStretchId: null,
    rambleFired: false,
    vagueFired: [],
    lastCheckedLength: 0,
    chipTimerId: null
  };
  hideProbeChip();
}

// Called on every live-transcript update while recording an interview
// answer. Only the vague-claim trigger lives here — pause and ramble are
// checked on the 1s timer tick, where silence and elapsed time are known.
function noteInterviewTranscript(live) {
  const interview = state.interview;
  const runtime = state.probe;
  if (!interview || interview.status !== "recording" || !runtime) return;
  if (probeLimitsFor(interview.probeSetting || "gentle").vague === false) {
    runtime.lastCheckedLength = live.length;
    return;
  }
  const scanFrom = Math.max(0, runtime.lastCheckedLength - 40);
  const tail = live.slice(scanFrom);
  runtime.lastCheckedLength = live.length;
  const phrase = findVaguePhrase(tail);
  if (!phrase || runtime.vagueFired.includes(phrase)) return;
  const words = (live.match(wordRegex) || []).length;
  if (words < 25) return;
  runtime.vagueFired.push(phrase);
  fireInterviewProbe("vague", { phrase });
}

// Called on the 1s timer tick while recording an interview answer.
function checkInterviewProbes() {
  const interview = state.interview;
  const runtime = state.probe;
  if (!interview || interview.status !== "recording" || !state.isRecording || !runtime) return;
  if ((interview.probeSetting || "gentle") === "off") return;
  if (!state.recognition) return; // No live transcript, no probes.
  const limits = probeLimitsFor(interview.probeSetting || "gentle");
  const elapsed = interview.answerStartedAt
    ? Math.max(0, Math.round((Date.now() - interview.answerStartedAt) / 1000))
    : 0;
  if (!runtime.rambleFired && elapsed >= limits.rambleSeconds) {
    runtime.rambleFired = true;
    fireInterviewProbe("ramble", {});
    return;
  }
  if (state.pauseSilenceSince !== null) {
    const silenceSeconds = (performance.now() - state.pauseSilenceSince) / 1000;
    const words = (el.interviewTranscript?.value.match(wordRegex) || []).length;
    if (silenceSeconds >= limits.pauseSeconds && words >= 10
      && runtime.silenceStretchId !== state.pauseSilenceSince) {
      runtime.silenceStretchId = state.pauseSilenceSince;
      fireInterviewProbe("pause", {});
    }
  }
}

async function fireInterviewProbe(trigger, detail) {
  const interview = state.interview;
  if (!interview || interview.status !== "recording" || !state.isRecording) return;
  const setting = interview.probeSetting || "gentle";
  if (setting === "off") return;
  if (!state.recognition) return;
  const limits = probeLimitsFor(setting);
  const runtime = state.probe;
  if (!runtime) return;
  const elapsed = interview.answerStartedAt
    ? Math.max(0, Math.round((Date.now() - interview.answerStartedAt) / 1000))
    : 0;
  if (!probeAllowed(runtime, limits, elapsed)) return;
  const partial = String(el.interviewTranscript?.value || "").trim().slice(-1500);
  const probe = {
    at: elapsed,
    trigger,
    text: ruleProbeText(trigger, detail),
    partial: partial.slice(0, 300),
    source: "rule"
  };
  runtime.probes.push(probe);
  runtime.lastProbeAtMs = performance.now();
  showProbeChip(probe.text);
  speakProbe(probe.text);
  // Try to upgrade the wording with the AI probe service. The rule probe
  // is already shown and spoken, so a slow or failed call changes nothing;
  // a fast one swaps the chip text (not the spoken words) and the log.
  const better = await requestProbeText(trigger, partial);
  if (better && state.interview === interview && interview.status === "recording"
    && runtime.probes[runtime.probes.length - 1] === probe
    && el.probeChip && !el.probeChip.hidden) {
    probe.text = better;
    probe.source = "ai";
    el.probeChipText.textContent = better;
  }
}

// One probe-generation attempt, raced against a short timer. Returns the
// cleaned AI text, or null when the call is slow, fails, or unusable.
async function requestProbeText(trigger, partial) {
  const interview = state.interview;
  if (!interview?.currentQuestion) return null;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), PROBE_FETCH_TIMEOUT_MS);
  try {
    const response = await fetch("/api/interview/probe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        question: interview.currentQuestion.question,
        partialTranscript: partial,
        trigger,
        position: interview.config?.position || ""
      }),
      signal: controller.signal
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) return null;
    return cleanProbeText(data.probe, interview.currentQuestion.question);
  } catch { return null; }
  finally { clearTimeout(timeoutId); }
}

function showProbeChip(text) {
  if (!el.probeChip || !el.probeChipText) return;
  el.probeChipText.textContent = text;
  el.probeChip.hidden = false;
  const runtime = state.probe;
  if (runtime) {
    if (runtime.chipTimerId) clearTimeout(runtime.chipTimerId);
    runtime.chipTimerId = setTimeout(() => hideProbeChip(), 7000);
  }
}

function hideProbeChip() {
  if (el.probeChip) el.probeChip.hidden = true;
  const runtime = state.probe;
  if (runtime?.chipTimerId) {
    clearTimeout(runtime.chipTimerId);
    runtime.chipTimerId = null;
  }
}

function speakProbe(text) {
  if (!("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1;
    utterance.pitch = 1;
    window.speechSynthesis.speak(utterance);
  } catch { /* Spoken probes are optional. */ }
}

function cancelProbeSpeech() {
  try { window.speechSynthesis?.cancel(); } catch { /* Nothing to stop. */ }
}

function transitionInterview(next) {
  const interview = state.interview;
  if (!interview || interview.status === next) return Boolean(interview);
  if (!INTERVIEW_TRANSITIONS[interview.status]?.includes(next)) {
    console.warn(`Rejected interview transition: ${interview.status} -> ${next}`);
    return false;
  }
  interview.status = next;
  renderInterviewRoom();
  return true;
}

function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  const chunkSize = 0x8000;
  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + chunkSize));
  }
  return btoa(binary);
}

async function startInterviewSession() {
  if (el.startInterview?.disabled) return;
  const file = el.resumeFile?.files?.[0];
  const built = file ? null : loadBuiltResume();
  const position = el.interviewPosition?.value.trim();
  const fail = (message) => showInterviewFormError(message);
  clearInterviewFormError();
  if (!file && !built) return fail("Upload a PDF or DOCX resume, or build one, to personalize your interview.");
  if (file) {
    if (file.size > 3 * 1024 * 1024) return fail("Your resume must be 3 MB or smaller so it fits the interview upload limit.");
    if (!/\.(pdf|docx)$/i.test(file.name)) return fail("Choose a PDF or DOCX resume.");
  }
  if (!position || position.length > 120) return fail("Enter the position you’re interviewing for (up to 120 characters).");

  el.startInterview.disabled = true;
  el.startInterview.setAttribute("aria-busy", "true");
  backgroundMusic.pauseFor("interview");
  if (el.interviewAnalysisTitle) el.interviewAnalysisTitle.textContent = built ? "Preparing your interview" : "Analyzing your resume";
  if (el.interviewAnalysisCopy) el.interviewAnalysisCopy.textContent = built
    ? "Using your built resume to tailor your first interview question."
    : "We’re reviewing your experience and tailoring your first interview question.";
  showPage("interviewAnalyzing");
  let interviewCreated = false;
  try {
    const resumeData = file ? arrayBufferToBase64(await file.arrayBuffer()) : "";
    const durationMinutes = Number(el.interviewDuration.value) || 20;
    const probeSetting = ["gentle", "standard", "off"].includes(el.interviewProbes?.value)
      ? el.interviewProbes.value
      : loadProbeSetting();
    try { localStorage.setItem(INTERVIEW_PROBES_KEY, probeSetting); } catch { /* Setting stays in memory. */ }
    state.interview = {
      sessionId: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      status: "ready",
      config: {
        position,
        targetCompany: (el.interviewTargetCompany?.value || "").trim().slice(0, 120),
        type: el.interviewType.value,
        experience: el.interviewExperience.value,
        difficulty: el.interviewDifficulty.value,
        durationMinutes,
        durationSeconds: durationMinutes * 60,
        maxQuestions: durationMinutes === 10 ? 5 : durationMinutes === 30 ? 10 : 8
      },
      resume: file
        ? { name: file.name, mimeType: file.type || "application/octet-stream", data: resumeData }
        : { name: "Built resume", mimeType: "", data: "" },
      resumeSource: built ? "built" : "uploaded",
      builtResume: built,
      resumeSummary: built ? built.summary : "",
      turns: [],
      currentQuestion: null,
      questionNumber: 0,
      topics: [],
      startedAt: null,
      elapsedTimer: null,
      answerLimit: 120,
      answerStartedAt: null,
      recordedAnswerSeconds: 0,
      pendingTurn: null,
      requestController: null,
      transcriptionController: null,
      requestPromise: null,
      transcriptionPromise: null,
      retryAction: "start",
      probeSetting
    };
    interviewCreated = true;
    await generateInterviewOpening();
  } catch (error) {
    if (interviewCreated && state.interview) {
      transitionInterview("error");
      showRoomError(error.message || "Could not read the selected resume.");
      showPage("interviewRoom");
    } else {
      backgroundMusic.resumeFrom("interview");
      showPage("setup");
      fail("Could not read the selected resume. Choose it again and retry.");
    }
  } finally {
    if (el.startInterview) {
      el.startInterview.disabled = false;
      el.startInterview.removeAttribute("aria-busy");
    }
  }
}

async function interviewRequest(path, payload, timeoutMs = 60000) {
  const interview = state.interview;
  const controller = new AbortController();
  interview.requestController = controller;
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(path, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, sessionId: interview.sessionId }), signal: controller.signal
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      if (response.status === 413) throw new Error("This resume is too large for the interview service. Choose a PDF or DOCX under 3 MB and try again.");
      throw new Error(result.error || `Interview service returned ${response.status}.`);
    }
    return result;
  } catch (error) {
    if (error.name === "AbortError") throw new Error("The interview service took too long to respond. Your answer is saved here; try again.");
    throw error;
  } finally {
    clearTimeout(timeoutId);
    if (interview.requestController === controller) interview.requestController = null;
  }
}

async function generateInterviewOpening() {
  const interview = state.interview;
  if (!interview || !transitionInterview("generating_question")) return;
  interview.retryAction = "start";
  el.roomError.hidden = true;
  el.roomError.textContent = "";
  showPage("interviewAnalyzing");
  const promise = interviewRequest("/api/interview/start", {
    config: interview.config,
    resume: interview.resume,
    resumeSummary: interview.resumeSummary
  });
  interview.requestPromise = promise;
  try {
    const result = await promise;
    if (state.interview !== interview || interview.status !== "generating_question") return;
    const question = validateInterviewQuestion(result.question);
    if (!question) throw new Error("The interviewer returned an invalid first question. Please retry.");
    interview.resumeSummary = String(result.resume_summary || interview.resumeSummary || "").slice(0, 5000);
    interview.provider = result.provider || "api";
    interview.providerWarning = String(result.providerWarning || "");
    interview.currentQuestion = question;
    interview.questionNumber = 1;
    interview.startedAt = Date.now();
    // Fresh pause capture for the whole interview session; answers
    // accumulate into state.pauseSamples until the session ends.
    state.pauseSamples = [];
    state.pauseSilenceSince = null;
    startInterviewElapsedTimer();
    showPage("interviewRoom");
    transitionInterview("asking_question");
    persistInterviewDraft();
    renderInterviewRoom();
  } catch (error) {
    if (state.interview !== interview || interview.status === "interview_complete") return;
    interview.retryAction = "start";
    transitionInterview("error");
    showPage("interviewRoom");
    showRoomError(error.message || "Could not prepare the interview question.");
  } finally {
    interview.requestPromise = null;
  }
}

function validateInterviewQuestion(question) {
  if (!question || typeof question !== "object") return null;
  const text = String(question.question || "").trim();
  if (text.length < 8 || text.length > 500) return null;
  return {
    id: String(question.id || crypto.randomUUID?.() || Date.now()),
    question: text,
    category: String(question.category || "behavioral").slice(0, 40),
    topic: String(question.topic || "general").slice(0, 80),
    difficulty: String(question.difficulty || state.interview.config.difficulty).slice(0, 20),
    isFollowUp: Boolean(question.is_follow_up ?? question.isFollowUp),
    followUpDepth: Math.max(0, Math.min(3, Number(question.follow_up_depth ?? question.followUpDepth) || 0)),
    reason: String(question.reason || "").slice(0, 300),
    evaluationFocus: Array.isArray(question.evaluation_focus || question.evaluationFocus) ? (question.evaluation_focus || question.evaluationFocus).slice(0, 6) : []
  };
}

function startInterviewElapsedTimer() {
  const interview = state.interview;
  clearInterval(interview.elapsedTimer);
  interview.elapsedTimer = setInterval(() => {
    if (state.interview !== interview || !interview.startedAt || interview.status === "interview_complete") return;
    const elapsed = Math.floor((Date.now() - interview.startedAt) / 1000);
    el.roomElapsed.textContent = `${formatTime(elapsed)} / ${formatTime(interview.config.durationSeconds)}`;
    if (elapsed >= interview.config.durationSeconds) {
      if (interview.status === "recording") stopRecording(true);
      else if (interview.status === "requesting_microphone") finishInterview("Your planned interview time has ended.");
      else if (interview.status === "asking_question" && !el.interviewTranscript.value.trim()) finishInterview("Your planned interview time has ended.");
    }
  }, 1000);
}

function updateResumeDraftButton(draft) {
  if (!el.resumeInterviewDraft) return;
  if (!draft) { el.resumeInterviewDraft.hidden = true; return; }
  const when = draft.savedAt ? new Date(draft.savedAt).toLocaleString() : "";
  el.resumeInterviewDraft.textContent = `RESUME SAVED INTERVIEW — Q${draft.questionNumber || 1} · ${draft.config?.position || "Interview"}${when ? ` · saved ${when}` : ""}`;
  el.resumeInterviewDraft.hidden = false;
}
function persistInterviewDraft() {
  const interview = state.interview;
  if (!interview || !interview.currentQuestion || interview.status === "interview_complete") return;
  const draft = {
    sessionId: interview.sessionId,
    config: interview.config,
    resumeSummary: interview.resumeSummary,
    resumeSource: interview.resumeSource || "uploaded",
    builtResume: interview.builtResume || null,
    turns: interview.turns,
    currentQuestion: interview.currentQuestion,
    questionNumber: interview.questionNumber,
    topics: interview.topics,
    elapsedSeconds: Math.floor((Date.now() - interview.startedAt) / 1000),
    provider: interview.provider,
    pendingTranscript: el.interviewTranscript?.value || "",
    savedAt: new Date().toISOString()
  };
  try {
    localStorage.setItem(INTERVIEW_DRAFT_KEY, JSON.stringify(draft));
    updateResumeDraftButton(draft);
  } catch { /* In-memory session remains available if storage is unavailable. */ }
  // Signed in: the same draft is saved to Firestore so the interview can
  // be resumed on another device. A failure is queued for retry there.
  if (typeof window.SpeakUpFirebase?.saveInterviewDraft === "function") {
    window.SpeakUpFirebase.saveInterviewDraft(draft)?.catch(() => { /* Queued for retry inside firebase-auth.js. */ });
  }
}

function resumeInterviewDraft() {
  let draft;
  try { draft = JSON.parse(localStorage.getItem(INTERVIEW_DRAFT_KEY) || "null"); }
  catch { draft = null; }
  if (!draft?.config || !draft.currentQuestion || !Array.isArray(draft.turns)) {
    localStorage.removeItem(INTERVIEW_DRAFT_KEY);
    el.resumeInterviewDraft.hidden = true;
    return;
  }
  state.interview = {
    sessionId: draft.sessionId || String(Date.now()),
    status: "ready",
    config: draft.config,
    resume: { name: draft.resumeSource === "built" ? "Built resume" : "Resume", mimeType: "", data: "" },
    resumeSource: draft.resumeSource || "uploaded",
    builtResume: draft.builtResume || null,
    resumeSummary: String(draft.resumeSummary || "").slice(0, 5000),
    turns: draft.turns,
    currentQuestion: validateInterviewQuestion(draft.currentQuestion),
    questionNumber: Math.max(1, Number(draft.questionNumber) || 1),
    topics: Array.isArray(draft.topics) ? draft.topics.slice(0, 30) : [],
    startedAt: Date.now() - Math.max(0, Number(draft.elapsedSeconds) || 0) * 1000,
    elapsedTimer: null,
    answerLimit: 120,
    answerStartedAt: null,
    recordedAnswerSeconds: 0,
    pendingTurn: null,
    requestController: null,
    transcriptionController: null,
    requestPromise: null,
    transcriptionPromise: null,
    provider: draft.provider || "local",
    retryAction: "record"
  };
  if (draft.builtResume) {
    saveBuiltResume(draft.builtResume);
    renderBuiltResumeCard();
  }
  // Restore setup fields so position/experience never silently reset.
  if (el.interviewPosition) el.interviewPosition.value = draft.config.position || "";
  if (el.interviewTargetCompany) el.interviewTargetCompany.value = draft.config.targetCompany || "";
  if (el.interviewType && draft.config.type) el.interviewType.value = draft.config.type;
  if (el.interviewExperience && draft.config.experience) el.interviewExperience.value = draft.config.experience;
  if (el.interviewDifficulty && draft.config.difficulty) el.interviewDifficulty.value = draft.config.difficulty;
  if (el.interviewDuration && draft.config.durationMinutes) el.interviewDuration.value = String(draft.config.durationMinutes);
  transitionInterview("generating_question");
  startInterviewElapsedTimer();
  transitionInterview("asking_question");
  el.interviewTranscript.value = draft.pendingTranscript || "";
  el.transcriptState.textContent = draft.pendingTranscript ? "Draft answer restored — review and submit" : "Waiting for your answer";
  showPage("interviewRoom");
  renderInterviewRoom();
}

function interviewAnswerLimit(question) {
  const remaining = Math.max(15, state.interview.config.durationSeconds - Math.floor((Date.now() - state.interview.startedAt) / 1000));
  const category = String(question?.category || "").toLowerCase();
  const suggested = /technical|behavioral|project|situational/.test(category) ? 120 : 90;
  return Math.min(suggested, remaining);
}

async function beginInterviewAnswer() {
  const interview = state.interview;
  if (!interview || !["asking_question", "error"].includes(interview.status) || !interview.currentQuestion || state.isRecording) return;
  if (interview.startedAt && Date.now() - interview.startedAt >= interview.config.durationSeconds * 1000) {
    await finishInterview("Your planned interview time has ended.");
    return;
  }
  el.roomError.hidden = true;
  if (interview.status === "error" && !transitionInterview("asking_question")) return;
  interview.answerLimit = interviewAnswerLimit(interview.currentQuestion);
  interview.recordedAnswerSeconds = 0;
  interview.retryAction = "record";
  if (!transitionInterview("requesting_microphone")) return;
  el.roomStateLabel.textContent = "Waiting for microphone permission…";
  el.roomRecordingLabel.textContent = "CONNECTING MICROPHONE";
  el.roomRecordingHint.textContent = "Approve microphone access in your browser. Recording starts after permission is granted.";
  renderInterviewRoom();
  if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
    interview.retryAction = "record";
    transitionInterview("error");
    showRoomError("This browser cannot record audio here. You can type your answer instead, or skip this question.");
    renderInterviewRoom();
    return;
  }
  await startRecording();
}

async function transcribeInterviewAudio() {
  const interview = state.interview;
  if (!interview || interview.status !== "transcribing") return;
  const preview = sanitizeTranscript(el.interviewTranscript.value);
  el.roomStateLabel.textContent = "Transcribing your answer…";
  el.transcriptState.textContent = "Transcribing…";
  renderInterviewRoom();
  let transcript = "";
  let errorMessage = "";
  if (state.audioBlob?.size) {
    const controller = new AbortController();
    interview.transcriptionController = controller;
    try {
      const response = await fetch("/api/transcribe", {
        method: "POST", headers: { "content-type": state.audioBlob.type || "audio/webm" }, body: state.audioBlob, signal: controller.signal
      });
      const result = await response.json().catch(() => ({}));
      if (response.ok) transcript = String(result.text || "").trim();
      else if (result.code !== "no_api_key") {
        errorMessage = response.status === 413
          ? "This recording is too large for Vercel’s 4.5 MB upload limit. Try a shorter take."
          : response.status === 504
            ? "Transcription timed out on the hosting service. Try a shorter take."
            : result.error || `Transcription service returned ${response.status}.`;
      }
    } catch (error) {
      if (state.interview !== interview || interview.status !== "transcribing") return;
      errorMessage = "Could not reach transcription. Your live transcript is still available to review.";
    } finally {
      if (interview.transcriptionController === controller) interview.transcriptionController = null;
    }
  }
  if (state.interview !== interview || interview.status !== "transcribing") return;
  const usedBrowserTranscript = !transcript && Boolean(preview);
  if (!transcript) transcript = preview;
  if (!transcript) {
    interview.retryAction = "record";
    transitionInterview("error");
    el.transcriptState.textContent = "No speech recognized";
    showRoomError(errorMessage || "No speech was recognized. Try recording again, type your answer instead, or skip this question.");
    return;
  }
  el.interviewTranscript.value = transcript;
  el.transcriptState.textContent = usedBrowserTranscript ? "Browser transcript · verify before submitting" : "Review and edit before submitting";
  interview.retryAction = "record";
  transitionInterview("asking_question");
  if (errorMessage) showRoomError(`${errorMessage} The browser transcript is available below; review it before submitting.`);
  renderInterviewRoom();
}

async function submitInterviewTurn(options = {}) {
  const interview = state.interview;
  if (!interview || !["asking_question", "error"].includes(interview.status) || !interview.currentQuestion) return;
  const skipped = Boolean(options.skipped);
  const transcript = skipped ? "" : sanitizeTranscript(el.interviewTranscript.value);
  if (!skipped && transcript.split(/\s+/).filter(Boolean).length < 5) {
    showRoomError("Please add a little more to your answer, or choose Skip question.");
    return;
  }
  el.roomError.hidden = true;
  if (interview.status === "error" && !transitionInterview("asking_question")) return;
  interview.pendingTurn = interview.pendingTurn || {
    id: interview.currentQuestion.id,
    question: { ...interview.currentQuestion },
    transcript,
    skipped,
    timestamp: new Date().toISOString(),
    duration: interview.recordedAnswerSeconds || 0,
    evaluation: null
  };
  // Point the turn at its locally stored audio (if this answer was recorded
  // on this device). The key is metadata only — the audio itself stays in
  // IndexedDB and is never synced.
  interview.pendingTurn.audioKey = skipped ? null : (interview.pendingAudioKey || null);
  // Attach this answer's mid-answer probes (already capped and cleaned).
  // A skipped answer keeps none; a retried submit re-reads the same list.
  interview.pendingTurn.probes = skipped ? [] : cleanProbeList(state.probe?.probes);
  if (!transitionInterview("evaluating")) return;
  interview.retryAction = "continue";
  renderInterviewRoom();
  const elapsedSeconds = Math.floor((Date.now() - interview.startedAt) / 1000);
  const payload = {
    config: interview.config,
    resumeSummary: interview.resumeSummary,
    turns: [...interview.turns, interview.pendingTurn].map((turn) => ({
      question: turn.question.question,
      category: turn.question.category,
      topic: turn.question.topic,
      answer: turn.transcript,
      skipped: turn.skipped,
      evaluation: turn.evaluation
    })),
    currentTurn: {
      question: interview.pendingTurn.question.question,
      category: interview.pendingTurn.question.category,
      topic: interview.pendingTurn.question.topic,
      answer: interview.pendingTurn.transcript,
      skipped: interview.pendingTurn.skipped
    },
    questionNumber: interview.questionNumber,
    elapsedSeconds,
    topicsCovered: interview.topics,
    timeRemainingSeconds: Math.max(0, interview.config.durationSeconds - elapsedSeconds)
  };
  const promise = interviewRequest("/api/interview/continue", payload);
  interview.requestPromise = promise;
  try {
    const result = await promise;
    if (state.interview !== interview || interview.status !== "evaluating") return;
    if (result.evaluation && !validateInterviewEvaluation(result.evaluation)) throw new Error("The answer evaluation was incomplete. Retry to preserve this turn.");
    const isComplete = Boolean(result.complete) || interview.questionNumber >= interview.config.maxQuestions || Number(result.time_remaining_seconds) <= 0;
    const nextQuestion = isComplete ? null : validateInterviewQuestion(result.next_question);
    if (!isComplete && !nextQuestion) throw new Error("The interviewer could not prepare a valid follow-up. Retry to keep going.");
    if (!isComplete) {
      transitionInterview("preparing_follow_up");
      await new Promise((resolve) => requestAnimationFrame(resolve));
    }
    interview.pendingTurn.evaluation = result.evaluation || null;
    interview.turns.push(interview.pendingTurn);
    if (!interview.pendingTurn.skipped && interview.pendingTurn.question.topic) interview.topics.push(interview.pendingTurn.question.topic);
    interview.pendingTurn = null;
    interview.pendingAudioKey = null;
    interview.provider = result.provider || interview.provider;
    interview.providerWarning = String(result.providerWarning || "");
    if (isComplete) {
      await finishInterview("Interview complete.");
      return;
    }
    transitionInterview("generating_question");
    interview.currentQuestion = nextQuestion;
    interview.questionNumber += 1;
    interview.recordedAnswerSeconds = 0;
    interview.retryAction = "record";
    transitionInterview("asking_question");
    persistInterviewDraft();
    el.interviewTranscript.value = "";
    el.transcriptState.textContent = "Waiting for your answer";
    renderInterviewRoom();
  } catch (error) {
    if (state.interview !== interview || interview.status === "interview_complete") return;
    interview.retryAction = "continue";
    transitionInterview("error");
    showRoomError(error.message || "Could not evaluate this answer. It is saved in this session; retry when ready.");
  } finally {
    interview.requestPromise = null;
  }
}

function validateInterviewEvaluation(evaluation) {
  const scores = evaluation?.scores;
  if (!scores || !["relevance", "accuracy", "depth", "reasoning", "clarity"].every((key) => Number.isFinite(Number(scores[key])))) return false;
  return true;
}

function retryInterviewRequest() {
  const interview = state.interview;
  if (!interview || interview.status !== "error") return;
  el.roomError.hidden = true;
  if (interview.retryAction === "start") generateInterviewOpening();
  else if (interview.retryAction === "continue") submitInterviewTurn({ retry: true });
  else if (interview.retryAction === "record") beginInterviewAnswer();
}

function showRoomError(message) {
  if (!el.roomError) return;
  el.roomError.textContent = message;
  el.roomError.hidden = false;
  el.roomError.scrollIntoView({ block: "nearest", behavior: "smooth" });
}

// Mic denied (or no transcript): typing is a first-class way to answer.
// Moves the room back to asking_question so Submit/Skip behave normally,
// and focuses the transcript box ready for typing.
function typeInterviewAnswerInstead() {
  const interview = state.interview;
  if (!interview || interview.status !== "error") return;
  if (!transitionInterview("asking_question")) return;
  if (el.roomError) el.roomError.hidden = true;
  if (el.transcriptState) el.transcriptState.textContent = "Typing your answer — submit when you're ready";
  if (el.roomRecordingHint) el.roomRecordingHint.textContent = "Type your answer in the transcript box below, then submit it. You can also skip this question.";
  renderInterviewRoom();
  el.interviewTranscript?.focus();
}

function renderInterviewRoom() {
  const interview = state.interview;
  if (!interview || !el.interviewRoom) return;
  const status = interview.status;
  const question = interview.currentQuestion;
  const count = interview.questionNumber || 1;
  const total = interview.config.maxQuestions;
  const complete = status === "interview_complete";
  const recording = status === "recording";
  const micError = status === "error" && interview.retryAction === "record";
  const reviewReady = (status === "asking_question" || micError) && Boolean(el.interviewTranscript.value.trim());
  const waiting = ["generating_question", "requesting_microphone", "evaluating", "preparing_follow_up", "transcribing"].includes(status);
  const stateLabels = {
    ready: "Ready to begin", generating_question: "Preparing your question…", requesting_microphone: "Waiting for microphone permission…", asking_question: "Your turn to answer",
    recording: "Recording your answer", transcribing: "Transcribing your answer…", evaluating: "Evaluating your response…",
    preparing_follow_up: "Preparing your next question…", interview_complete: "Interview complete", error: "Action needed"
  };
  el.roomStateLabel.textContent = stateLabels[status] || "Interview ready";
  el.roomStateDot.dataset.state = recording ? "recording" : status === "error" ? "error" : status;
  if (question) {
    el.roomQuestion.textContent = question.question;
    el.roomQuestionNumber.textContent = `QUESTION ${count} OF ${total}`;
    el.roomQuestionCategory.textContent = question.category.replace(/[_-]/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
    el.roomQuestionDifficulty.textContent = question.difficulty.charAt(0).toUpperCase() + question.difficulty.slice(1).toLowerCase();
    el.roomInstruction.textContent = interview.provider === "local"
      ? interview.providerWarning || "AI service is not configured; this session is using local role-based prompts and heuristic feedback."
      : question.isFollowUp ? "Follow-up · Build on the detail you just shared." : "Take a moment to think. Start when you’re ready.";
  }
  el.roomProgress.textContent = `Question ${Math.min(count, total)} of ${total}`;
  el.roomProgressSteps.innerHTML = Array.from({ length: total }, (_, index) => {
    const step = index + 1;
    const stateName = step <= interview.turns.length ? "completed" : step === count ? "current" : "upcoming";
    return `<li class="${stateName}"><span aria-label="Question ${step}, ${stateName}"${stateName === "current" ? ' aria-current="step"' : ""}>${step}</span></li>`;
  }).join("");
  el.roomTurnCount.textContent = `${interview.turns.length} ${interview.turns.length === 1 ? "turn" : "turns"}`;
  el.roomTurnHistory.innerHTML = interview.turns.length ? interview.turns.slice().reverse().map((turn, index) => `
    <article class="room-turn"><strong>${escapeHtml(turn.question.question)}</strong><p>${escapeHtml(turn.skipped ? "Skipped" : turn.transcript || "No transcript saved.")}</p>${Array.isArray(turn.probes) && turn.probes.length ? `<p class="room-turn-probes">${turn.probes.length} interviewer probe${turn.probes.length === 1 ? "" : "s"} — ${escapeHtml(turn.probes.map((probe) => probe.text).join(" · "))}</p>` : ""}</article>
  `).join("") : '<p class="room-empty">Your completed answers will appear here.</p>';
  el.startAnswer.hidden = !(status === "asking_question" && !reviewReady) && !(status === "error" && interview.retryAction === "record");
  el.startAnswer.textContent = status === "error" && interview.retryAction === "record" ? "Try again" : "Start answer";
  el.startAnswer.disabled = recording || waiting || complete;
  el.endAnswer.hidden = !recording;
  el.retryAnswer.hidden = !reviewReady;
  el.submitAnswer.hidden = !reviewReady;
  el.returnToInterviewSetup.hidden = !complete;
  document.getElementById("endInterview").hidden = complete;
  el.skipQuestion.hidden = !((status === "asking_question" || micError) && !reviewReady);
  if (el.typeAnswerInstead) el.typeAnswerInstead.hidden = !micError;
  el.retryInterviewRequest.hidden = status !== "error" || interview.retryAction === "record";
  el.retryInterviewRequest.textContent = interview.retryAction === "start" ? "Retry question" : "Retry evaluation";
  el.roomRecordingLabel.textContent = recording ? "RECORDING" : reviewReady ? "ANSWER READY TO SUBMIT" : status === "transcribing" ? "TRANSCRIBING" : status === "evaluating" || status === "preparing_follow_up" ? "EVALUATING" : "YOUR TURN TO ANSWER";
  if (!recording && question && status !== "transcribing") {
    interview.answerLimit = interviewAnswerLimit(question);
    if (el.interviewAnswerTimer) el.interviewAnswerTimer.textContent = formatTime(interview.answerLimit);
  }
  if (recording) el.roomRecordingHint.textContent = "Recording — speak now. Press End answer when you finish.";
  else if (status === "transcribing") el.roomRecordingHint.textContent = "Transcribing your answer…";
  else if (status === "evaluating" || status === "preparing_follow_up") el.roomRecordingHint.textContent = "Evaluating your answer and preparing what comes next…";
  else if (reviewReady) el.roomRecordingHint.textContent = "Review your transcript, edit if needed, then submit.";
  else if (status === "asking_question") el.roomRecordingHint.textContent = `Up to ${formatTime(interview.answerLimit)} for this answer. Your microphone starts only when you choose.`;
  if (complete) el.roomRecordingHint.textContent = "Your interview summary is ready.";
  // API-error trap: no real question yet — say so and offer setup return
  // instead of a fake placeholder question with dead controls.
  const noQuestion = !question && status === "error";
  if (noQuestion) {
    el.roomQuestion.textContent = "We couldn't prepare your first question.";
    el.roomInstruction.textContent = "Retry, or return to setup to check your resume and picks.";
    el.startAnswer.hidden = true;
    el.skipQuestion.hidden = true;
    el.returnToInterviewSetup.hidden = false;
  }
  if (el.roomError.hidden) el.roomError.textContent = "";
}

function endInterviewWithConfirm() {
  const interview = state.interview;
  if (!interview || interview.status === "interview_complete") return;
  const recording = state.isRecording;
  const pending = Boolean(interview.pendingTurn);
  const message = recording
    ? "End this interview? The answer currently recording will be discarded; completed answers will be saved."
    : pending
      ? "End this interview now? The answer currently being evaluated will not be included. Earlier completed answers will be saved."
      : el.interviewTranscript.value.trim()
      ? "End this interview now? The current unsubmitted answer will not be evaluated or included. Completed answers will be saved in your History."
      : "End this interview now? Completed answers will be saved in your History.";
  if (!window.confirm(message)) return;
  if (recording) stopRecording(false);
  if (interview.requestController) interview.requestController.abort();
  if (interview.transcriptionController) interview.transcriptionController.abort();
  finishInterview("Interview ended early.");
}

async function finishInterview(reason) {
  const interview = state.interview;
  if (!interview || interview.status === "interview_complete") return;
  if (state.isRecording) stopRecording(false);
  clearInterval(interview.elapsedTimer);
  interview.elapsedTimer = null;
  cancelProbeSpeech();
  hideProbeChip();
  if (interview.requestController) interview.requestController.abort();
  if (interview.transcriptionController) interview.transcriptionController.abort();
  releaseMicrophone();
  if (!transitionInterview("interview_complete")) return;
  stopWaveform();
  try { localStorage.removeItem(INTERVIEW_DRAFT_KEY); } catch { /* ignore unavailable storage */ }
  if (typeof window.SpeakUpFirebase?.clearInterviewDraft === "function") {
    window.SpeakUpFirebase.clearInterviewDraft()?.catch(() => { /* Queued for retry inside firebase-auth.js. */ });
  }
  if (el.resumeInterviewDraft) el.resumeInterviewDraft.hidden = true;
  interview.resume.data = "";
  if (!interview.turns.length) {
    el.roomStateLabel.textContent = reason;
    el.roomInstruction.textContent = "No interview turns were completed, so nothing was added to History.";
    backgroundMusic.resumeFrom("interview");
    return;
  }
  if (!interview.turns.some((turn) => turn.evaluation)) {
    const answerText = interview.turns.map((turn, index) => `Question ${index + 1}: ${turn.question.question}\n${turn.skipped ? "[Skipped]" : `Answer: ${turn.transcript}`}`).join("\n\n");
    const duration = Math.max(1, Math.floor((Date.now() - interview.startedAt) / 1000));
    const speakingSeconds = interview.turns.reduce((sum, turn) => sum + Number(turn.duration || 0), 0);
    const answerTranscript = interview.turns.filter((turn) => !turn.skipped).map((turn) => turn.transcript).join(" ");
    const words = (answerTranscript.match(wordRegex) || []).length;
    const fillerCount = countFillerWords(answerTranscript);
    const result = {
      id: interview.sessionId, date: new Date().toISOString(),
      challenge: { label: `Interview · ${interview.config.position}`, mode: "interview", text: interview.turns[0]?.question.question || "Interview session", difficulty: interview.config.difficulty, duration, position: interview.config.position },
      transcript: answerText, overall: null, scores: {}, strengths: [], improvements: [],
      advice: "No answers were evaluated. Skipped turns are recorded without a score.",
      provider: interview.provider || "local",
      metrics: { duration: speakingSeconds, words, wpm: speakingSeconds ? Math.round((words / speakingSeconds) * 60) : 0, fillerCount, fillerRate: words ? round1((fillerCount / words) * 100) : 0, crutchCount: countCrutchWords(answerTranscript) },
      deepAnalysis: buildDeepAnalysis(answerTranscript, state.pauseSamples),
      interview: { turns: interview.turns, config: interview.config, completionReason: reason }
    };
    saveAttempt(result);
    renderProgress();
    renderHistory();
    renderResult(result);
    showPage("results");
    backgroundMusic.resumeFrom("interview");
    return;
  }
  const evaluated = interview.turns.filter((turn) => turn.evaluation);
  const keys = ["relevance", "accuracy", "depth", "reasoning", "clarity"];
  const scores = Object.fromEntries(keys.map((key) => [key, Number((evaluated.reduce((sum, turn) => sum + Number(turn.evaluation.scores[key] || 0), 0) / evaluated.length).toFixed(1))]));
  const overall = Number((evaluated.reduce((sum, turn) => sum + Number(turn.evaluation.overall || averageScores(turn.evaluation.scores)), 0) / evaluated.length).toFixed(1));
  const answerText = interview.turns.map((turn, index) => `Question ${index + 1}: ${turn.question.question}\n${turn.skipped ? "[Skipped]" : `Answer: ${turn.transcript}`}\n${turn.evaluation?.feedback ? `Feedback: ${turn.evaluation.feedback}\nAnswer score: ${Number(turn.evaluation.overall || averageScores(turn.evaluation.scores)).toFixed(1)}/10` : ""}`).join("\n\n");
  const answerTranscript = interview.turns.filter((turn) => !turn.skipped).map((turn) => turn.transcript).join(" ");
  const words = (answerTranscript.match(wordRegex) || []).length;
  const fillerCount = countFillerWords(answerTranscript);
  const duration = Math.max(1, Math.floor((Date.now() - interview.startedAt) / 1000));
  const speakingSeconds = Math.max(1, interview.turns.reduce((sum, turn) => sum + Number(turn.duration || 0), 0));
  const result = {
    id: interview.sessionId,
    date: new Date().toISOString(),
    challenge: { label: `Interview · ${interview.config.position}`, mode: "interview", text: interview.turns[0]?.question.question || "Interview session", difficulty: interview.config.difficulty, duration, position: interview.config.position },
    transcript: answerText,
    overall, scores,
    strengths: [...new Set(evaluated.flatMap((turn) => turn.evaluation.strengths || []))].slice(0, 6),
    improvements: [...new Set(evaluated.flatMap((turn) => turn.evaluation.improvements || []))].slice(0, 6),
    advice: [...new Set(evaluated.flatMap((turn) => turn.evaluation.improvements || []))].slice(0, 3),
    provider: interview.provider || "api",
    metrics: { duration: speakingSeconds, words, wpm: Math.round((words / speakingSeconds) * 60), fillerCount, fillerRate: words ? round1((fillerCount / words) * 100) : 0, crutchCount: countCrutchWords(answerTranscript) },
    deepAnalysis: buildDeepAnalysis(answerTranscript, state.pauseSamples),
    interview: { turns: interview.turns, config: interview.config, completionReason: reason }
  };
  saveAttempt(result);
  renderProgress();
  renderHistory();
  renderResult(result);
  el.resultKind.textContent = "Interview report";
  el.resultSection.textContent = `${evaluated.length} answers evaluated · ${interview.turns.filter((turn) => turn.skipped).length} skipped`;
  el.resultDuration.textContent = `${interview.config.durationMinutes} minute session · ${formatTime(duration)} elapsed`;
  if (el.resultTranscript) el.resultTranscript.innerHTML = renderInterviewReportTurns(interview.turns);
  if (el.retryAdvice) {
    const practicePlan = result.advice.length ? result.advice : ["Keep using specific examples and a clear beginning, middle, and outcome in each answer."];
    el.retryAdvice.innerHTML = `<ul class="practice-plan-list">${practicePlan.map((tip) => `<li>${escapeHtml(tip)}</li>`).join("")}</ul>`;
  }
  el.scoreSummary.textContent = `${evaluated.length} evaluated answers · ${interview.turns.length} turns · ${reason}`;
  showPage("results");
  backgroundMusic.resumeFrom("interview");
}

function renderInterviewReportTurns(turns) {
  return turns.map((turn, index) => {
    const question = turn.question || {};
    const score = turn.evaluation
      ? Number(turn.evaluation.overall || averageScores(turn.evaluation.scores)).toFixed(1)
      : null;
    return `<article class="interview-turn-report">
      <header class="interview-turn-heading">
        <div><span class="turn-index">Question ${index + 1}</span><span class="turn-category">${escapeHtml(question.category || "Interview")}</span></div>
        ${score ? `<span class="turn-score">${score}<small>/10</small></span>` : `<span class="turn-skipped">${turn.skipped ? "Skipped" : "Not scored"}</span>`}
      </header>
      <div class="turn-report-content">
        <section class="turn-report-question"><h3>Question</h3><p>${escapeHtml(question.question || "Question unavailable.")}</p></section>
        <section class="turn-report-answer"><h3>Your answer</h3><p>${escapeHtml(turn.skipped ? "This question was skipped." : turn.transcript || "No answer transcript was saved.")}</p></section>
        ${turn.evaluation?.feedback ? `<section class="turn-report-feedback"><h3>Interviewer feedback</h3><p>${escapeHtml(turn.evaluation.feedback)}</p></section>` : ""}
        ${Array.isArray(turn.probes) && turn.probes.length ? `<section class="turn-report-probes"><h3>Interviewer probes · ${turn.probes.length}</h3><ul>${turn.probes.map((probe) => `<li>${escapeHtml(probe.text)} <span>— ${Math.round(Number(probe.at) || 0)}s into your answer · ${escapeHtml(probe.trigger)}${probe.partial ? ` · after: “${escapeHtml(String(probe.partial).slice(0, 120))}”` : ""}</span></li>`).join("")}</ul></section>` : ""}
      </div>
    </article>`;
  }).join("");
}

function averageScores(scores) {
  const values = Object.values(scores || {}).map(Number).filter(Number.isFinite);
  return values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0;
}

window.addEventListener("beforeunload", (event) => {
  if (state.interview && !["interview_complete", "ready"].includes(state.interview.status)) {
    persistInterviewDraft();
    if (state.isRecording) stopRecording(false);
    releaseMicrophone();
    event.preventDefault();
    event.returnValue = "";
  }
});

// ==========================================
// The original button sample plays in both themes on every screen.
// ==========================================
(function initHomeScreenButtonClickSound() {
  // No preloading on page load; the sample decodes on the first click.
  document.addEventListener(
    "click",
    (event) => {
      if (!(event.target instanceof Element)) return;
      const btn = event.target.closest("button, [role='button'], a, summary, input[type='button'], input[type='submit'], input[type='reset'], .resume-drop");
      if (!btn || btn.id === "modeSwitch" || btn.matches(":disabled, [aria-disabled='true']")) return;

      playButtonClickSound();
    },
    true
  );
})();

(function initHomeSceneInteractions() {
  const cards = Array.from(document.querySelectorAll(".home-mode-card"));
  if (!cards.length) return;

  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) return;

  cards.forEach((card) => {
    let rafId = 0;

    const resetParallax = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      card.classList.remove("is-pointer-active");
      card.style.setProperty("--px", "0");
      card.style.setProperty("--py", "0");
    };

    card.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return;
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1));
      const py = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1));
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        card.classList.add("is-pointer-active");
        card.style.setProperty("--px", px.toFixed(3));
        card.style.setProperty("--py", py.toFixed(3));
      });
    });

    card.addEventListener("pointerleave", resetParallax);
    card.addEventListener("pointercancel", resetParallax);
  });

  const isTouchOrNarrow =
    (window.matchMedia && window.matchMedia("(hover: none)").matches) ||
    window.innerWidth <= 768;

  if (isTouchOrNarrow && "IntersectionObserver" in window) {
    const ratios = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratios.set(entry.target, entry.isIntersecting ? entry.intersectionRatio : 0);
        });

        let bestCard = null;
        let bestRatio = 0.65;
        cards.forEach((card) => {
          const ratio = ratios.get(card) || 0;
          if (ratio >= bestRatio) {
            bestRatio = ratio;
            bestCard = card;
          }
        });

        cards.forEach((card) => {
          card.classList.toggle("is-active-scene", card === bestCard);
        });
      },
      { threshold: [0, 0.35, 0.65, 0.85, 1] }
    );

    cards.forEach((card) => observer.observe(card));
  }
})();

// A shared report link opens the read-only share view straight away,
// with no sign-in. This runs before Firebase reports its auth state,
// and the auth handlers above leave the share view alone.
(function openSharedReportFromLink() {
  const shared = parseShareHash(location.hash);
  if (!shared) return;
  if (shared.error) enterShareView(null, null);
  else enterShareView(shared.payload, shared.reply);
})();

/* ---- PWA: service worker registration, install prompt, offline note ----
 * Everything here is guarded: if service workers, the install event, or
 * storage are unavailable the app simply carries on without PWA features.
 * No window.alert is used; the install prompt is an in-app button.
 */
(function initPwa() {
  "use strict";

  var banner = document.getElementById("offlineBanner");
  var installWrap = document.getElementById("installAppWrap");
  var installButton = document.getElementById("installAppButton");
  var installDismiss = document.getElementById("installAppDismiss");
  var deferredPrompt = null;
  var dismissed = false;

  try {
    dismissed = window.localStorage.getItem("speakup-install-dismissed") === "1";
  } catch (error) {
    dismissed = false;
  }

  function updateOfflineBanner() {
    if (!banner) return;
    var offline = false;
    try {
      offline = navigator.onLine === false;
    } catch (error) {
      offline = false;
    }
    banner.hidden = !offline;
    document.body.classList.toggle("is-offline", offline);
  }

  function maybeShowInstall() {
    if (!installWrap || !deferredPrompt || dismissed) return;
    installWrap.hidden = false;
  }

  if (installButton) {
    installButton.addEventListener("click", function () {
      if (!deferredPrompt) return;
      var promptEvent = deferredPrompt;
      deferredPrompt = null;
      installWrap.hidden = true;
      try {
        var result = promptEvent.prompt();
        if (result && typeof result.catch === "function") result.catch(function () {});
      } catch (error) {
        /* The browser declined the prompt; nothing to do. */
      }
    });
  }

  if (installDismiss) {
    installDismiss.addEventListener("click", function () {
      dismissed = true;
      if (installWrap) installWrap.hidden = true;
      try {
        window.localStorage.setItem("speakup-install-dismissed", "1");
      } catch (error) {
        /* Dismissal simply won't persist; the prompt can show again. */
      }
    });
  }

  window.addEventListener("beforeinstallprompt", function (event) {
    event.preventDefault();
    deferredPrompt = event;
    maybeShowInstall();
  });

  window.addEventListener("appinstalled", function () {
    deferredPrompt = null;
    if (installWrap) installWrap.hidden = true;
  });

  window.addEventListener("online", updateOfflineBanner);
  window.addEventListener("offline", updateOfflineBanner);
  updateOfflineBanner();

  // Service workers need a secure context (https or localhost). On plain
  // http the registration is skipped silently — the app works as before.
  if (!("serviceWorker" in navigator)) return;
  var secure = false;
  try {
    secure = window.isSecureContext === true;
  } catch (error) {
    secure = false;
  }
  if (!secure) return;

  window.addEventListener("load", function () {
    navigator.serviceWorker
      .register("./sw.js", { scope: "./" })
      .then(function (registration) {
        var banner = document.getElementById("swUpdate");
        var reloadButton = document.getElementById("swUpdateReload");
        function offerUpdate(worker) {
          if (!banner || !worker) return;
          banner.hidden = false;
          if (reloadButton) reloadButton.onclick = function () {
            worker.postMessage({ type: "SKIP_WAITING" });
          };
        }
        if (registration.waiting && navigator.serviceWorker.controller) offerUpdate(registration.waiting);
        registration.addEventListener("updatefound", function () {
          var worker = registration.installing;
          if (!worker) return;
          worker.addEventListener("statechange", function () {
            if (worker.state === "installed" && navigator.serviceWorker.controller) offerUpdate(worker);
          });
        });
        var reloading = false;
        var hadController = Boolean(navigator.serviceWorker.controller);
        navigator.serviceWorker.addEventListener("controllerchange", function () {
          if (reloading || !hadController) return; // first install claim: no reload
          reloading = true;
          window.location.reload();
        });
      })
      .catch(function () {
        /* Offline support is best-effort; a failed registration must never
           break the app, so the error is swallowed silently. */
      });
  });
})();
