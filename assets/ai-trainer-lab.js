/* HodderNet Interactive AI Trainer & Next-Word Predictor Lab (100% Offline, Bilingual EN + fr-CA) */
(function () {
  var tabTrain = document.getElementById("ai-tab-train");
  var tabLlm = document.getElementById("ai-tab-llm");
  var trainOut = document.getElementById("ai-train-out");
  var trainBars = document.getElementById("ai-train-bars");
  var llmPromptSel = document.getElementById("ai-llm-prompt");
  var llmTempIn = document.getElementById("ai-llm-temp");
  var llmTempOut = document.getElementById("ai-llm-temp-out");
  var llmSentence = document.getElementById("ai-llm-sentence");
  var llmChoices = document.getElementById("ai-llm-choices");
  var statusEl = document.getElementById("ai-status");
  if (!tabTrain || !tabLlm) return;

  function isFr() { return window.HODDERNET_LANG === "fr"; }

  // Tab switching
  document.querySelectorAll("[data-ai-tab]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var which = btn.dataset.aiTab;
      document.querySelectorAll("[data-ai-tab]").forEach(function (x) { x.classList.toggle("active", x === btn); });
      tabTrain.hidden = (which !== "train");
      tabLlm.hidden = (which !== "llm");
    });
  });

  // ===== TAB 1: Mini Perceptron Classifier (Rocket vs Dinosaur) =====
  var FEATURES = [
    { id: "thrusters", en: "🔥 Thrusters", fr: "🔥 Propulseurs" },
    { id: "metal",     en: "⚙️ Metal Hull", fr: "⚙️ Coque en métal" },
    { id: "scales",    en: "🦎 Scales",     fr: "🦎 Écailles" },
    { id: "teeth",     en: "🦷 Sharp Teeth",fr: "🦷 Dents pointues" },
    { id: "fins",      en: "✈️ Fins / Tail",fr: "✈️ Ailerons / Queue" }
  ];
  // Weights > 0 => Rocket, < 0 => Dinosaur
  var weights = { thrusters: 0, metal: 0, scales: 0, teeth: 0, fins: 0 };
  var selected = {};
  var trainedCount = 0;

  var featWrap = document.getElementById("ai-feat-btns");
  function renderFeatures() {
    if (!featWrap) return;
    featWrap.innerHTML = "";
    FEATURES.forEach(function (f) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "game-pill" + (selected[f.id] ? " active" : "");
      b.textContent = isFr() ? f.fr : f.en;
      b.addEventListener("click", function () {
        selected[f.id] = !selected[f.id];
        renderFeatures();
        predict();
      });
      featWrap.appendChild(b);
    });
  }

  function predict() {
    var score = 0;
    FEATURES.forEach(function (f) {
      if (selected[f.id]) score += weights[f.id];
    });
    // Sigmoid probability for Rocket
    var probRocket = 1 / (1 + Math.exp(-score * 0.9));
    var rPct = Math.round(probRocket * 100);
    var dPct = 100 - rPct;
    var fr = isFr();
    if (trainOut) {
      var activeAny = Object.keys(selected).some(function (k) { return selected[k]; });
      if (!activeAny) {
        trainOut.textContent = fr
          ? "Touche 1 ou 2 caractéristiques ci-dessus, puis entraîne l'IA à reconnaître une 🚀 Fusée ou un 🦖 Dinosaure !"
          : "Tap 1–2 features above, then teach the AI whether that's a 🚀 Rocket or a 🦖 Dinosaur!";
      } else if (trainedCount === 0) {
        trainOut.textContent = fr
          ? "🤖 L'IA n'est pas encore entraînée (50% / 50%) — clique sur un bouton d'entraînement !"
          : "🤖 AI isn't trained yet (50% / 50%) — click a Train button below to teach it!";
      } else {
        var guess = rPct >= 55 ? (fr ? "🚀 FUSÉE" : "🚀 ROCKET") : (dPct >= 55 ? (fr ? "🦖 DINOSAURE" : "🦖 DINOSAUR") : (fr ? "🤔 PAS SÛR" : "🤔 UNSURE"));
        trainOut.textContent = (fr ? "🤖 Prédiction de l'IA : " : "🤖 AI Guess: ") + guess + " (" + rPct + "% 🚀 / " + dPct + "% 🦖)";
      }
    }
    if (trainBars) {
      trainBars.innerHTML =
        '<div class="mastery-row"><span>🚀 ' + (fr ? 'Fusée' : 'Rocket') + '</span><div class="mastery-bar"><div class="mastery-fill" style="width:' + rPct + '%"></div></div><span>' + rPct + '%</span></div>' +
        '<div class="mastery-row"><span>🦖 ' + (fr ? 'Dinosaure' : 'Dinosaur') + '</span><div class="mastery-bar"><div class="mastery-fill" style="width:' + dPct + '%;background:linear-gradient(90deg,#f59e0b,#ef4444)"></div></div><span>' + dPct + '%</span></div>';
    }
  }

  function trainExample(labelSign) {
    var active = FEATURES.filter(function (f) { return selected[f.id]; });
    if (!active.length) {
      if (statusEl) statusEl.textContent = isFr() ? "Choisis au moins une caractéristique d'abord !" : "Pick at least one feature first!";
      return;
    }
    active.forEach(function (f) {
      weights[f.id] = Math.max(-5, Math.min(5, weights[f.id] + labelSign * 1.4));
    });
    trainedCount++;
    predict();
    if (trainedCount >= 3 && window.HodderNet) {
      window.HodderNet.markStar("ai-how-it-works");
      if (trainedCount === 3) window.HodderNet.celebrate();
    }
    if (statusEl) {
      statusEl.textContent = isFr()
        ? ("🧠 Poids mis à jour ! Exemples appris : " + trainedCount + (trainedCount >= 3 ? " ⭐ Étoile gagnée !" : " (entraîne 3 exemples pour une ⭐ !)"))
        : ("🧠 Neural weights updated! Examples learned: " + trainedCount + (trainedCount >= 3 ? " ⭐ Star earned!" : " (train 3 examples for a ⭐!)"));
    }
  }

  var btnRocket = document.getElementById("ai-train-rocket");
  var btnDino = document.getElementById("ai-train-dino");
  var btnReset = document.getElementById("ai-train-reset");
  if (btnRocket) btnRocket.addEventListener("click", function () { trainExample(1); });
  if (btnDino) btnDino.addEventListener("click", function () { trainExample(-1); });
  if (btnReset) {
    btnReset.addEventListener("click", function () {
      FEATURES.forEach(function (f) { weights[f.id] = 0; });
      selected = {};
      trainedCount = 0;
      renderFeatures();
      predict();
      if (statusEl) statusEl.textContent = isFr() ? "🧹 Mémoire de l'IA effacée !" : "🧹 AI weights reset to zero!";
    });
  }

  // ===== TAB 2: Next-Token Predictor (How Large Language Models Work!) =====
  var LLM_DATA = {
    space: {
      startEn: "The astronaut stepped onto the",
      startFr: "L'astronaute a posé le pied sur la",
      tokensEn: [["Moon", 58], ["dusty", 24], ["crater", 12], ["trampoline", 6]],
      tokensFr: [["Lune", 58], ["surface", 24], ["planète", 12], ["trampoline", 6]]
    },
    minecraft: {
      startEn: "In Minecraft, you mine diamonds with an",
      startFr: "Dans Minecraft, on mine des diamants avec une",
      tokensEn: [["iron pickaxe", 64], ["enchanted tool", 21], ["emerald", 10], ["banana", 5]],
      tokensFr: [["pioche en fer", 64], ["pioche enchantée", 21], ["émeraude", 10], ["banane", 5]]
    },
    science: {
      startEn: "Triangles make bridges strong because they",
      startFr: "Les triangles rendent les ponts solides parce qu'ils",
      tokensEn: [["cannot bend", 60], ["share weight", 26], ["lock angles", 11], ["taste crunchy", 3]],
      tokensFr: [["ne plient pas", 60], ["partagent le poids", 26], ["verrouillent les angles", 11], ["sont croquants", 3]]
    }
  };

  function renderLlm() {
    if (!llmPromptSel || !llmSentence || !llmChoices) return;
    var key = llmPromptSel.value || "space";
    var data = LLM_DATA[key] || LLM_DATA.space;
    var temp = llmTempIn ? Number(llmTempIn.value) : 1; // 1=Predictable, 2=Balanced, 3=Wild
    var fr = isFr();
    if (llmTempOut) {
      llmTempOut.textContent = temp === 1 ? (fr ? "Précis (0.2)" : "Predictable (0.2)")
        : (temp === 2 ? (fr ? "Équilibré (0.7)" : "Balanced (0.7)") : (fr ? "Créatif / Fou (1.5)" : "Wild / Creative (1.5)"));
    }
    var base = fr ? data.startFr : data.startEn;
    var raw = fr ? data.tokensFr : data.tokensEn;
    // Apply temperature flattening
    var exp = temp === 1 ? 1.5 : (temp === 2 ? 1.0 : 0.42);
    var adj = raw.map(function (t) { return [t[0], Math.pow(t[1], exp)]; });
    var sum = adj.reduce(function (a, b) { return a + b[1]; }, 0);

    llmSentence.innerHTML = '<strong>"' + base + ' <span style="color:var(--pink-dark)">___</span>"</strong>';
    llmChoices.innerHTML = "";
    adj.forEach(function (pair) {
      var pct = Math.round((pair[1] / sum) * 100);
      var b = document.createElement("button");
      b.type = "button";
      b.className = "game-pill";
      b.textContent = '"' + pair[0] + '" (' + pct + '%)';
      b.addEventListener("click", function () {
        llmSentence.innerHTML = '<strong>"' + base + ' <span style="color:var(--green-dark)">' + pair[0] + '</span>!"</strong>';
        if (statusEl) {
          statusEl.textContent = fr
            ? ("💬 L'IA a choisi le jeton « " + pair[0] + " » (" + pct + "% de probabilité) — c'est comme ça que les modèles de langage écrivent mot par mot !")
            : ('💬 AI picked token "' + pair[0] + '" (' + pct + '% probability) — that\'s how LLMs write one word at a time!');
        }
      });
      llmChoices.appendChild(b);
    });
  }

  if (llmPromptSel) llmPromptSel.addEventListener("change", renderLlm);
  if (llmTempIn) llmTempIn.addEventListener("input", renderLlm);
  document.addEventListener("hoddernet:langchange", function () { renderFeatures(); predict(); renderLlm(); });

  renderFeatures();
  predict();
  renderLlm();
})();
