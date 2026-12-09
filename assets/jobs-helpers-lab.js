/* HodderNet Community Helpers & Tool-Kit Matcher (100% Offline, Bilingual EN / FR-CA) */
(function () {
  var bar = document.getElementById("job-choices");
  if (!bar) return;

  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };

  var HELPERS = [
    { id: "fire", en: "👩‍🚒 Firefighter", fr: "👩‍🚒 Pompier / Pompière", toolEn: "🌡️ Thermal Imaging Camera & 1,000°C Heat Suit — sees through thick smoke to rescue people!", toolFr: "🌡️ Caméra thermique et habit résistant à 1 000 °C — voit à travers la fumée pour sauver des gens !" },
    { id: "doc", en: "👩‍⚕️ Doctor / Nurse", fr: "👩‍⚕️ Médecin / Infirmier", toolEn: "🩺 Stethoscope — listens to heartbeats and lungs to help keep bodies healthy!", toolFr: "🩺 Stéthoscope — écoute le cœur et les poumons pour garder tout le monde en santé !" },
    { id: "bio", en: "👩‍🔬 Marine Biologist", fr: "👩‍🔬 Biologiste marin", toolEn: "🔬 Underwater Microscope & Submersible — studies whales, coral reefs, and deep-sea fish!", toolFr: "🔬 Microscope et sous-marin — étudie les baleines, les coraux et les poissons abyssaux !" },
    { id: "mech", en: "🔧 Mechanic", fr: "🔧 Mécanicien", toolEn: "🔧 Torque Wrench & Diagnostic Scanner — acts like a detective to repair engines & bikes!", toolFr: "🔧 Clé dynamométrique et scanner — joue les détectives pour réparer moteurs et vélos !" },
    { id: "astro", en: "👩‍🚀 Astronaut", fr: "👩‍🚀 Astronaute", toolEn: "🛰️ Spacewalk Jetpack & Pressurized Suit — repairs the Space Station in zero gravity!", toolFr: "🛰️ Combinaison spatiale pressurisée — répare la Station spatiale en apesanteur !" }
  ];

  var promptEl = document.getElementById("job-prompt");
  var infoEl = document.getElementById("job-info");

  var state = { idx: 0, score: 0, fb: "", starred: false };

  function updateUI() {
    var fr = isFr();
    var lang = fr ? "fr" : "en";
    var cur = HELPERS[state.idx];

    if (promptEl) {
      if (state.score >= 4) {
        promptEl.textContent = fr
          ? "🏆 EXPERT DES MÉTIERS ! 4/4 outils associés ! ⭐ Étoile gagnée !"
          : "🏆 COMMUNITY HELPER EXPERT! 4/4 tools matched! ⭐ Star earned!";
      } else {
        promptEl.textContent = (fr ? "🔎 Qui utilise cet outil ? (" : "🔎 Who uses this tool? (") + state.score + "/4): " + (fr ? cur.toolFr : cur.toolEn);
      }
    }

    bar.innerHTML = "";
    HELPERS.forEach(function (h) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "game-pill";
      b.textContent = h[lang];
      b.addEventListener("click", function () {
        if (state.score >= 4) return;
        if (h.id === cur.id) {
          state.score += 1;
          state.fb = fr ? "✅ Exact ! " + h.fr + " !" : "✅ Spot on! " + h.en + "!";
          if (state.score >= 4 && !state.starred) {
            state.starred = true;
            if (window.HodderNet && window.HodderNet.markStar) {
              window.HodderNet.markStar("jobs");
              if (window.HodderNet.celebrate) window.HodderNet.celebrate();
            }
          } else {
            state.idx = (state.idx + 1) % HELPERS.length;
          }
        } else {
          state.fb = fr ? "👀 Ralentis et relis l'indice sur l'outil ci-dessus !" : "👀 Slow down & re-read the tool clue above!";
          updateUI();
          if (window.HodderNet && window.HodderNet.wrongPause) window.HodderNet.wrongPause(bar, promptEl, 1400);
          return;
        }
        updateUI();
      });
      bar.appendChild(b);
    });

    if (infoEl) infoEl.textContent = state.fb || (fr ? "🛠️ Associe 4 outils aux bons métiers pour gagner une ⭐ étoile !" : "🛠️ Match 4 real-world tools to the helper who uses them to earn a ⭐ Star!");
  }

  window.addEventListener("hoddernet:langchange", updateUI);
  updateUI();
})();
