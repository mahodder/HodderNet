/* HodderNet Offline Service Worker (cache-first for offline PWA support) */
var CACHE_NAME = "hoddernet-offline-v18";
var CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./assets/icon.svg",
  "./assets/kidnet.css",
  "./assets/kidnet.js",
  "./assets/portal.js",
  "./assets/sites-index.js",
  "./assets/facts-data.js",
  "./assets/elements-data.js",
  "./assets/quiz-bank.js",
  "./assets/i18n-fr.js",
  "./assets/i18n.js",
  "./assets/robot-maze.js",
  "./assets/game-of-life.js",
  "./assets/chiptune-lab.js",
  "./assets/bridge-builder.js",
  "./assets/lego-gears.js",
  "./assets/laser-optics.js"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(CORE_ASSETS);
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (k) { return k !== CACHE_NAME; }).map(function (k) { return caches.delete(k); })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then(function (cached) {
      if (cached) return cached;
      return fetch(event.request).then(function (resp) {
        if (resp && resp.status === 200 && resp.type === "basic") {
          var clone = resp.clone();
          caches.open(CACHE_NAME).then(function (cache) { cache.put(event.request, clone); });
        }
        return resp;
      }).catch(function () {
        return caches.match("./index.html");
      });
    })
  );
});
