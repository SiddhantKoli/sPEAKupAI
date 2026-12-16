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

const CACHE_VERSION = "speakup-v30";
const CACHE_NAME = "speakup-" + CACHE_VERSION;

// App shell: the minimum needed to open the app offline. The small button
// click is precached so button feedback works without a connection.
// Precache the exact versioned URLs index.html requests (the old list was
// unversioned while HTML asked for ?v=..., so a first-visit offline reload
// missed every stylesheet/script). Firebase/coach bundles are deliberately
// NOT precached: they lazy-load, and runtime caching stores them after
// first real use instead of taxing every first visit.
const PRECACHE_URLS = [
  "/",
  "/index.html",
  "/manifest.json",
  "/theme-init.js",
  "/styles.css?v=center-start-live-coach-20261213",
  "/coach/coach.css?v=big-doodle-gallery-20261028",
  "/comic-theme.css?v=ghost-hover-20261214",
  "/auth-pwa.css?v=auth-pwa-20261216",
  "/mode-shift.js?v=comic-impact-20261121",
  "/packs.js?v=four-modes-20261213",
  "/story.js?v=pixel-twist-20261214",
  "/presentation.js?v=pres-boss-20261215",
  "/app.js?v=ghost-hover-20261214",
  "/ksjsbwuil-digital-click-3-513897.mp3",
  "/speakup-logo-on-light.svg",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/assets/fonts/Inter-Variable-latin.woff2",
  "/assets/fonts/BebasNeue-Regular-latin.woff2",
  "/assets/boss-pixel/cap-crusader.png",
  "/assets/boss-pixel/spin-rider.png",
  "/assets/boss-pixel/nail-gunner.png",
  "/assets/boss-pixel/quiet-killer.png",
  "/assets/boss-pixel/string-fighter.png",
  "/assets/boss-pixel/vampire-lord.png",
  "/assets/boss-pixel/boss-professor.png",
  "/assets/boss-pixel/boss-external.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        // One failed asset must not fail the whole install.
        Promise.all(PRECACHE_URLS.map((url) => cache.add(url).catch(() => null)))
      )
      // No skipWaiting: an update waits until the user accepts the
      // in-app "new version" prompt (SKIP_WAITING message below).
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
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

  // Same-origin static assets: stale-while-revalidate. ignoreSearch so a
  // ?v= request matches the precached shell (and vice versa) offline;
  // the background fetch refreshes the entry so nothing is stale forever.
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      const network = fetch(request).then((response) => {
        if (response && response.ok && response.type === "basic") {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
        }
        return response;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
