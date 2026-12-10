/* HodderNet Offline Service Worker (Network-First with Offline Cache Fallback) */
var CACHE_NAME = "hoddernet-offline-v64";
var CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./assets/icon.svg",
  "./assets/kidnet.css",
  "./assets/kidnet.js",
  "./assets/portal.js",
  "./assets/campaigns-passport.js",
  "./assets/art-studio-lab.js",
  "./assets/five-senses-lab.js",
  "./assets/black-hole-quantum-lab.js",
  "./assets/recycling-sorter-lab.js",
  "./assets/emotion-studio-lab.js",
  "./assets/kindness-ripple-lab.js",
  "./assets/teamwork-crew-lab.js",
  "./assets/holidays-wheel-lab.js",
  "./assets/minecraft-science-lab.js",
  "./assets/empathy-lab.js",
  "./assets/jobs-helpers-lab.js",
  "./assets/plants-growth-lab.js",
  "./assets/extreme-elements-lab.js",
  "./assets/rocks-mohs-lab.js",
  "./assets/microscope-lab.js",
  "./assets/shapes-tessellation-lab.js",
  "./assets/riddles-scale-lab.js",
  "./assets/measuring-lab.js",
  "./assets/dinosaurs-fossil-lab.js",
  "./assets/ocean-reef-lab.js",
  "./assets/bugs-metamorphosis-lab.js",
  "./assets/birds-beak-lab.js",
  "./assets/farm-animals-lab.js",
  "./assets/pets-translator-lab.js",
  "./assets/endangered-ranger-lab.js",
  "./assets/sea-monsters-lab.js",
  "./assets/egypt-hieroglyphs-lab.js",
  "./assets/rome-numerals-lab.js",
  "./assets/knights-shield-lab.js",
  "./assets/vikings-runes-lab.js",
  "./assets/inventors-match-lab.js",
  "./assets/explorers-compass-lab.js",
  "./assets/greece-lever-lab.js",
  "./assets/medieval-machines-lab.js",
  "./assets/wonders-scale-lab.js",
  "./assets/transport-race-lab.js",
  "./assets/australia-map-lab.js",
  "./assets/legends-mashup-lab.js",
  "./assets/wordplay-lab.js",
  "./assets/factory-line-lab.js",
  "./assets/time-zones-lab.js",
  "./assets/wild-facts-buzzer-lab.js",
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
  "./assets/laser-optics.js",
  "./assets/synth-piano.js",
  "./assets/ai-trainer-lab.js",
  "./assets/power-grid-sim.js",
  "./assets/ecosystem-sim.js",
  "./assets/logic-gates-lab.js",
  "./assets/rocket-orbit-lab.js",
  "./assets/solar-orrery-lab.js",
  "./assets/world-atlas-lab.js",
  "./assets/ocean-depth-lab.js",
  "./assets/turtle-fractal-lab.js",
  "./assets/canada-atlas-lab.js",
  "./assets/volcano-tectonics-lab.js",
  "./assets/states-matter-lab.js",
  "./assets/human-body-lab.js",
  "./assets/weather-storm-lab.js",
  "./assets/chemistry-molecule-lab.js",
  "./assets/electromagnet-lab.js",
  "./assets/equation-balancer-lab.js",
  "./assets/pixel-art-lab.js",
  "./assets/moon-phases-lab.js",
  "./assets/sound-waves-lab.js",
  "./assets/colors-light-lab.js",
  "./assets/dna-genetics-lab.js",
  "./assets/fractions-pizza-lab.js"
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

/* Network-First: always serve fresh updates when online (no hard-refresh needed!),
   and seamlessly fall back to the offline cache whenever there is no internet. */
self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request, { cache: "no-cache" }).then(function (resp) {
      if (resp && resp.status === 200 && resp.type === "basic") {
        var clone = resp.clone();
        caches.open(CACHE_NAME).then(function (cache) { cache.put(event.request, clone); });
      }
      return resp;
    }).catch(function () {
      return caches.match(event.request).then(function (cached) {
        return cached || caches.match("./index.html");
      });
    })
  );
});
