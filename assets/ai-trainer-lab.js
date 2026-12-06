/* HodderNet Interactive AI Lab v2.0 — Live Neural Net Canvas, Multi-Step LLM + Tokenizer, 7x7 Vision AI & Hallucination Spotter (100% Offline, EN + fr-CA) */
(function () {
  var tabs = {
    train:  document.getElementById("ai-tab-train"),
    llm:    document.getElementById("ai-tab-llm"),
    vision: document.getElementById("ai-tab-vision"),
    hallu:  document.getElementById("ai-tab-hallu")
  };
  var statusEl = document.getElementById("ai-status");
  if (!tabs.train || !tabs.llm) return;

  function isFr() { return window.HODDERNET_LANG === "fr"; }
  function awardStar() {
    if (window.HodderNet && window.HodderNet.markStar) {
      window.HodderNet.markStar("ai-how-it-works");
    }
  }

  // Tab switching
  document.querySelectorAll("[data-ai-tab]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var which = btn.dataset.aiTab;
      document.querySelectorAll("[data-ai-tab]").forEach(function (x) { x.classList.toggle("active", x === btn); });
      Object.keys(tabs).forEach(function (k) { if (tabs[k]) tabs[k].hidden = (k !== which); });
      if (which === "train") drawNet();
      if (which === "vision") drawVision();
    });
  });

  // =========================================================================
  // TAB 1: Live Animated Neural Network Canvas (Rocket vs. Dinosaur)
  // =========================================================================
  var netCv = document.getElementById("ai-net-canvas");
  var netCtx = netCv ? netCv.getContext("2d") : null;
  var featWrap = document.getElementById("ai-feat-btns");
  var trainOut = document.getElementById("ai-train-out");

  var FEATURES = [
    { id: "thrusters", en: "🔥 Thrusters", fr: "🔥 Propulseurs" },
    { id: "metal",     en: "⚙️ Metal",     fr: "⚙️ Métal" },
    { id: "scales",    en: "🦎 Scales",    fr: "🦎 Écailles" },
    { id: "teeth",     en: "🦷 Teeth",     fr: "🦷 Dents" },
    { id: "fins",      en: "✈️ Fins/Tail", fr: "✈️ Ailerons" }
  ];
  var MYSTERIES = [
    { nameEn: "🚀 Saturn V",       nameFr: "🚀 Saturn V",         feats: ["thrusters", "metal", "fins"] },
    { nameEn: "🦖 T-Rex",          nameFr: "🦖 T-Rex",            feats: ["scales", "teeth"] },
    { nameEn: "🐉 Metal Dragon!",  nameFr: "🐉 Dragon de métal !",feats: ["thrusters", "metal", "scales", "teeth"] },
    { nameEn: "🦕 Stegosaurus",    nameFr: "🦕 Stégosaure",       feats: ["scales", "fins"] }
  ];
  var weights = { thrusters: 0, metal: 0, scales: 0, teeth: 0, fins: 0 };
  var selected = {};
  var trainedCount = 0;
  var mystIdx = 0;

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
        drawNet();
      });
      featWrap.appendChild(b);
    });
  }

  function drawNet() {
    var score = 0;
    FEATURES.forEach(function (f) { if (selected[f.id]) score += weights[f.id]; });
    var probR = 1 / (1 + Math.exp(-score * 0.9));
    var rPct = Math.round(probR * 100);
    var dPct = 100 - rPct;
    var fr = isFr();

    if (trainOut) {
      var any = FEATURES.some(function (f) { return selected[f.id]; });
      if (!any) {
        trainOut.textContent = fr
          ? "Touche des caractéristiques ci-dessus puis entraîne l'IA — regarde les synapses bleues et rouges s'épaissir !"
          : "Tap features above and train the AI — watch the blue & red neural synapses thicken live!";
      } else if (trainedCount === 0) {
        trainOut.textContent = fr
          ? "🤖 Poids à 0 (50% / 50%) — clique sur 🚀 ou 🦖 pour entraîner le réseau !"
          : "🤖 Weights are 0 (50% / 50%) — click 🚀 or 🦖 below to train the network!";
      } else {
        var guess = rPct >= 55 ? (fr ? "🚀 FUSÉE" : "🚀 ROCKET") : (dPct >= 55 ? (fr ? "🦖 DINOSAURE" : "🦖 DINOSAUR") : (fr ? "🤔 INDÉCIS" : "🤔 UNSURE"));
        trainOut.textContent = (fr ? "🤖 Prédiction : " : "🤖 AI Guess: ") + guess + " (" + rPct + "% 🚀 / " + dPct + "% 🦖)";
      }
    }

    if (!netCtx) return;
    var w = netCv.width, h = netCv.height;
    netCtx.clearRect(0, 0, w, h);
    netCtx.fillStyle = "#0f172a";
    netCtx.fillRect(0, 0, w, h);

    var inX = 115, outX = w - 110;
    var rY = 64, dY = 148;

    // Draw synapses (Input -> Rocket & Input -> Dino)
    FEATURES.forEach(function (f, i) {
      var iy = 24 + i * 40;
      var wt = weights[f.id];
      var active = !!selected[f.id];

      // Connection to Rocket (positive weight = thick cyan)
      netCtx.beginPath();
      netCtx.moveTo(inX, iy);
      netCtx.lineTo(outX, rY);
      netCtx.strokeStyle = wt > 0.1 ? "#38bdf8" : (wt < -0.1 ? "rgba(248,113,113,0.35)" : "rgba(148,163,184,0.25)");
      netCtx.lineWidth = Math.max(1.2, Math.abs(wt) * 1.4 + (active ? 1.5 : 0));
      netCtx.stroke();

      // Connection to Dino (negative weight = thick orange)
      netCtx.beginPath();
      netCtx.moveTo(inX, iy);
      netCtx.lineTo(outX, dY);
      netCtx.strokeStyle = wt < -0.1 ? "#fb923c" : (wt > 0.1 ? "rgba(56,189,248,0.22)" : "rgba(148,163,184,0.25)");
      netCtx.lineWidth = Math.max(1.2, Math.abs(wt) * 1.4 + (active ? 1.5 : 0));
      netCtx.stroke();

      // Input Neuron
      netCtx.beginPath();
      netCtx.arc(inX, iy, 12, 0, Math.PI * 2);
      netCtx.fillStyle = active ? "#facc15" : "#334155";
      netCtx.fill();
      netCtx.strokeStyle = active ? "#fef08a" : "#64748b";
      netCtx.lineWidth = 2;
      netCtx.stroke();

      // Feature label & live weight
      netCtx.fillStyle = "#f1f5f9";
      netCtx.font = "bold 11px sans-serif";
      netCtx.textAlign = "right";
      netCtx.textBaseline = "middle";
      netCtx.fillText(fr ? f.fr : f.en, inX - 18, iy);

      netCtx.fillStyle = wt > 0 ? "#7dd3fc" : (wt < 0 ? "#fdba74" : "#94a3b8");
      netCtx.textAlign = "left";
      netCtx.fillText((wt >= 0 ? "+" : "") + wt.toFixed(1), inX + 18, iy);
    });

    // Output Neurons
    [[rY, "🚀", rPct, "#38bdf8"], [dY, "🦖", dPct, "#fb923c"]].forEach(function (o) {
      netCtx.beginPath();
      netCtx.arc(outX, o[0], 26, 0, Math.PI * 2);
      netCtx.fillStyle = o[2] >= 55 ? o[3] : "#1e293b";
      netCtx.fill();
      netCtx.strokeStyle = o[3];
      netCtx.lineWidth = 3;
      netCtx.stroke();
      netCtx.fillStyle = o[2] >= 55 ? "#0f172a" : "#f1f5f9";
      netCtx.font = "bold 13px sans-serif";
      netCtx.textAlign = "center";
      netCtx.fillText(o[1] + " " + o[2] + "%", outX, o[0]);
    });
  }

  function trainExample(sign) {
    var active = FEATURES.filter(function (f) { return selected[f.id]; });
    if (!active.length) {
      if (statusEl) statusEl.textContent = isFr() ? "Choisis au moins une caractéristique d'abord !" : "Tap at least one feature first!";
      return;
    }
    active.forEach(function (f) {
      weights[f.id] = Math.max(-5, Math.min(5, weights[f.id] + sign * 1.4));
    });
    trainedCount++;
    drawNet();
    if (trainedCount >= 3) {
      awardStar();
      if (trainedCount === 3 && window.HodderNet) window.HodderNet.celebrate();
    }
    if (statusEl) {
      statusEl.textContent = isFr()
        ? ("🧠 Synapses mises à jour ! Exemples appris : " + trainedCount + (trainedCount >= 3 ? " ⭐ Étoile gagnée !" : ""))
        : ("🧠 Synapses updated! Examples learned: " + trainedCount + (trainedCount >= 3 ? " ⭐ Star earned!" : ""));
    }
  }

  var btnR = document.getElementById("ai-train-rocket");
  var btnD = document.getElementById("ai-train-dino");
  var btnMyst = document.getElementById("ai-train-mystery");
  var btnRes = document.getElementById("ai-train-reset");
  if (btnR) btnR.addEventListener("click", function () { trainExample(1); });
  if (btnD) btnD.addEventListener("click", function () { trainExample(-1); });
  if (btnMyst) {
    btnMyst.addEventListener("click", function () {
      var m = MYSTERIES[mystIdx % MYSTERIES.length];
      mystIdx++;
      selected = {};
      m.feats.forEach(function (fid) { selected[fid] = true; });
      renderFeatures();
      drawNet();
      if (statusEl) {
        statusEl.textContent = isFr()
          ? ("🧪 Test mystère chargé : " + m.nameFr + " — ton IA a-t-elle bien deviné ?")
          : ("🧪 Mystery Test loaded: " + m.nameEn + " — did your trained AI guess right?");
      }
    });
  }
  if (btnRes) {
    btnRes.addEventListener("click", function () {
      FEATURES.forEach(function (f) { weights[f.id] = 0; });
      selected = {};
      trainedCount = 0;
      renderFeatures();
      drawNet();
    });
  }

  // =========================================================================
  // TAB 2: Multi-Step LLM Story Chain + Live Tokenizer
  // =========================================================================
  var llmSel = document.getElementById("ai-llm-prompt");
  var llmTemp = document.getElementById("ai-llm-temp");
  var llmTempOut = document.getElementById("ai-llm-temp-out");
  var llmSent = document.getElementById("ai-llm-sentence");
  var llmChoices = document.getElementById("ai-llm-choices");
  var llmRoll = document.getElementById("ai-llm-roll");
  var llmReset = document.getElementById("ai-llm-reset");
  var tokIn = document.getElementById("ai-tok-input");
  var tokOut = document.getElementById("ai-tok-output");

  var CHAINS = {
    space: {
      startEn: "The astronaut stepped onto the",
      startFr: "L'astronaute a posé le pied sur la",
      stepsEn: [
        [["Moon", 56], ["dusty", 24], ["glowing", 14], ["cheese", 6]],
        [["and saw", 52], ["and planted", 30], ["and bounced", 13], ["and ate", 5]],
        [["a shiny", 48], ["a giant", 32], ["a purple", 14], ["a dancing", 6]],
        [["crater!", 54], ["flag!", 28], ["robot!", 12], ["penguin!", 6]]
      ],
      stepsFr: [
        [["Lune", 56], ["poussière", 24], ["surface", 14], ["pizza", 6]],
        [["et a vu", 52], ["et a planté", 30], ["et a sauté sur", 13], ["et a mangé", 5]],
        [["un grand", 48], ["un brillant", 32], ["un étrange", 14], ["un mini", 6]],
        [["cratère !", 54], ["drapeau !", 28], ["robot !", 12], ["pingouin !", 6]]
      ]
    },
    minecraft: {
      startEn: "Deep underground, Alex mined",
      startFr: "Sous la terre, Alex a miné",
      stepsEn: [
        [["sparkling", 55], ["ancient", 26], ["glowing", 13], ["squishy", 6]],
        [["diamonds", 58], ["redstone", 26], ["obsidian", 11], ["pickles", 5]],
        [["just before", 50], ["and heard", 32], ["while dodging", 12], ["and hugged", 6]],
        [["a Creeper!", 56], ["lava!", 26], ["a skeleton!", 12], ["a llama!", 6]]
      ],
      stepsFr: [
        [["de brillants", 55], ["d'anciens", 26], ["d'étranges", 13], ["de mous", 6]],
        [["diamants", 58], ["blocs de redstone", 26], ["blocs d'obsidienne", 11], ["cornichons", 5]],
        [["juste avant", 50], ["en entendant", 32], ["en évitant", 12], ["en saluant", 6]],
        [["un Creeper !", 56], ["la lave !", 26], ["un squelette !", 12], ["un lama !", 6]]
      ]
    }
  };

  var llmPicked = [];
  function getWeightedStep() {
    var key = (llmSel && llmSel.value) || "space";
    var ch = CHAINS[key] || CHAINS.space;
    var steps = isFr() ? ch.stepsFr : ch.stepsEn;
    if (llmPicked.length >= steps.length) return null;
    var temp = llmTemp ? Number(llmTemp.value) : 1;
    var exp = temp === 1 ? 1.7 : (temp === 2 ? 1.0 : 0.35);
    var adj = steps[llmPicked.length].map(function (t) { return [t[0], Math.pow(t[1], exp)]; });
    var sum = adj.reduce(function (a, b) { return a + b[1]; }, 0);
    return adj.map(function (t) { return [t[0], t[1] / sum]; });
  }

  function renderLlm() {
    if (!llmSent || !llmChoices) return;
    var key = (llmSel && llmSel.value) || "space";
    var ch = CHAINS[key] || CHAINS.space;
    var fr = isFr();
    var temp = llmTemp ? Number(llmTemp.value) : 1;
    if (llmTempOut) {
      llmTempOut.textContent = temp === 1 ? (fr ? "Précis (0.2)" : "Predictable (0.2)")
        : (temp === 2 ? (fr ? "Équilibré (0.7)" : "Balanced (0.7)") : (fr ? "Créatif / Fou (1.5)" : "Wild (1.5)"));
    }
    var base = fr ? ch.startFr : ch.startEn;
    var built = llmPicked.map(function (w) { return '<span style="color:var(--green-dark)">' + w + '</span>'; }).join(" ");
    var opts = getWeightedStep();
    llmSent.innerHTML = '<strong>"' + base + (built ? " " + built : "") + (opts ? ' <span style="color:var(--pink-dark)">___</span>' : "") + '"</strong>';
    llmChoices.innerHTML = "";
    if (!opts) {
      llmChoices.innerHTML = '<span style="font-weight:bold;color:var(--blue-dark)">' + (fr ? '✨ Phrase complète ! Clique sur 🔄 Recommencer ou change la Température !' : '✨ Story complete! Hit 🔄 Reset or change Temperature to see a different story!') + '</span>';
      return;
    }
    opts.forEach(function (pair) {
      var pct = Math.round(pair[1] * 100);
      var b = document.createElement("button");
      b.type = "button";
      b.className = "game-pill";
      b.textContent = '"' + pair[0] + '" (' + pct + '%)';
      b.addEventListener("click", function () {
        llmPicked.push(pair[0]);
        renderLlm();
      });
      llmChoices.appendChild(b);
    });
  }

  if (llmRoll) {
    llmRoll.addEventListener("click", function () {
      var opts = getWeightedStep();
      if (!opts) { llmPicked = []; opts = getWeightedStep(); }
      var r = Math.random(), acc = 0, pick = opts[0][0];
      for (var i = 0; i < opts.length; i++) {
        acc += opts[i][1];
        if (r <= acc) { pick = opts[i][0]; break; }
      }
      llmPicked.push(pick);
      renderLlm();
    });
  }
  if (llmReset) llmReset.addEventListener("click", function () { llmPicked = []; renderLlm(); });
  if (llmSel) llmSel.addEventListener("change", function () { llmPicked = []; renderLlm(); });
  if (llmTemp) llmTemp.addEventListener("input", renderLlm);

  // Live Tokenizer
  var TOK_COLS = ["#dbeafe", "#fce7f3", "#dcfce7", "#fef3c7", "#ede9fe"];
  function renderTokens() {
    if (!tokIn || !tokOut) return;
    var text = tokIn.value || "";
    // Subword-like kid-friendly tokenizer (splits long words into chunks + punctuation)
    var rawParts = text.match(/[A-Za-zÀ-ÿ0-9]+|[^\sA-Za-zÀ-ÿ0-9]/g) || [];
    var tokens = [];
    rawParts.forEach(function (p) {
      if (p.length > 7) {
        tokens.push(p.slice(0, Math.ceil(p.length * 0.55)));
        tokens.push("##" + p.slice(Math.ceil(p.length * 0.55)));
      } else {
        tokens.push(p);
      }
    });
    tokOut.innerHTML = tokens.map(function (t, i) {
      return '<span style="display:inline-block;padding:3px 8px;margin:2px;border-radius:8px;font-family:monospace;font-size:0.86rem;font-weight:bold;color:#1e293b;background:' + TOK_COLS[i % TOK_COLS.length] + '">' +
        t.replace(/</g, "&lt;") + ' <small style="opacity:0.6">#' + (i + 1) + '</small></span>';
    }).join("") + '<div style="font-size:0.8rem;color:var(--muted);margin-top:4px">' +
      (isFr() ? ("Total : " + tokens.length + " jetons (tokens)") : ("Total: " + tokens.length + " tokens")) + '</div>';
  }
  if (tokIn) tokIn.addEventListener("input", renderTokens);

  // =========================================================================
  // TAB 3: Mini Vision AI — 7x7 Pixel Shape Recognizer
  // =========================================================================
  var visCv = document.getElementById("ai-vis-canvas");
  var visOut = document.getElementById("ai-vis-out");
  var visHeatBtn = document.getElementById("ai-vis-heat");
  var visGrid = new Array(49).fill(0);
  var visWeights = { O: new Array(49).fill(0), X: new Array(49).fill(0), P: new Array(49).fill(0) };
  var visCounts = { O: 0, X: 0, P: 0 };
  var showHeat = false;
  var visDrawing = false;

  function loadStarterVision() {
    var O_PAT = [0,1,1,1,1,1,0, 1,0,0,0,0,0,1, 1,0,0,0,0,0,1, 1,0,0,0,0,0,1, 1,0,0,0,0,0,1, 1,0,0,0,0,0,1, 0,1,1,1,1,1,0];
    var X_PAT = [1,0,0,0,0,0,1, 0,1,0,0,0,1,0, 0,0,1,0,1,0,0, 0,0,0,1,0,0,0, 0,0,1,0,1,0,0, 0,1,0,0,0,1,0, 1,0,0,0,0,0,1];
    var P_PAT = [0,0,0,1,0,0,0, 0,0,0,1,0,0,0, 0,0,0,1,0,0,0, 1,1,1,1,1,1,1, 0,0,0,1,0,0,0, 0,0,0,1,0,0,0, 0,0,0,1,0,0,0];
    for (var i = 0; i < 49; i++) {
      visWeights.O[i] = O_PAT[i] ? 1.5 : -0.35;
      visWeights.X[i] = X_PAT[i] ? 1.5 : -0.35;
      visWeights.P[i] = P_PAT[i] ? 1.5 : -0.35;
    }
    visCounts = { O: 1, X: 1, P: 1 };
    drawVision();
  }

  function drawVision() {
    if (!visCv) return;
    var ctx = visCv.getContext("2d");
    var cell = visCv.width / 7;
    ctx.clearRect(0, 0, visCv.width, visCv.height);
    for (var r = 0; r < 7; r++) {
      for (var c = 0; c < 7; c++) {
        var idx = r * 7 + c;
        ctx.fillStyle = visGrid[idx] ? "#38bdf8" : "#0f172a";
        ctx.fillRect(c * cell, r * cell, cell, cell);
        if (showHeat) {
          var maxW = Math.max(visWeights.O[idx], visWeights.X[idx], visWeights.P[idx]);
          if (maxW > 0.2) {
            ctx.fillStyle = "rgba(250, 204, 21, " + Math.min(0.55, maxW * 0.25) + ")";
            ctx.fillRect(c * cell + 2, r * cell + 2, cell - 4, cell - 4);
          }
        }
        ctx.strokeStyle = "rgba(148,163,184,0.3)";
        ctx.strokeRect(c * cell, r * cell, cell, cell);
      }
    }
    // Predict shape
    var hasInk = visGrid.some(function (v) { return v > 0; });
    if (!visOut) return;
    if (!hasInk) {
      visOut.textContent = isFr()
        ? "✏️ Dessine un ⭕ Cercle, un ❌ X ou un ➕ Plus sur la grille 7×7 !"
        : "✏️ Draw an ⭕ O, ❌ X, or ➕ Plus on the 7×7 pixel grid!";
      return;
    }
    var keys = ["O", "X", "P"];
    var exps = keys.map(function (k) {
      var dot = 0;
      for (var i = 0; i < 49; i++) dot += visGrid[i] * visWeights[k][i];
      return Math.exp(dot * 0.35);
    });
    var sum = exps[0] + exps[1] + exps[2];
    var pO = Math.round((exps[0] / sum) * 100);
    var pX = Math.round((exps[1] / sum) * 100);
    var pP = 100 - pO - pX;
    var best = pO >= pX && pO >= pP ? "⭕ O" : (pX >= pP ? "❌ X" : "➕ +");
    visOut.textContent = (isFr() ? "👁️ L'IA voit : " : "👁️ Vision AI sees: ") + best + " (⭕ " + pO + "% · ❌ " + pX + "% · ➕ " + pP + "%)";
  }

  function paintVis(e) {
    if (!visCv) return;
    if (e.touches) e.preventDefault();
    var rect = visCv.getBoundingClientRect();
    var cx = e.touches ? e.touches[0].clientX : e.clientX;
    var cy = e.touches ? e.touches[0].clientY : e.clientY;
    var col = Math.floor(((cx - rect.left) * (visCv.width / rect.width)) / (visCv.width / 7));
    var row = Math.floor(((cy - rect.top) * (visCv.height / rect.height)) / (visCv.height / 7));
    if (col >= 0 && col < 7 && row >= 0 && row < 7) {
      visGrid[row * 7 + col] = 1;
      drawVision();
    }
  }
  if (visCv) {
    visCv.addEventListener("mousedown", function (e) { visDrawing = true; paintVis(e); });
    visCv.addEventListener("mousemove", function (e) { if (visDrawing) paintVis(e); });
    window.addEventListener("mouseup", function () { visDrawing = false; });
    visCv.addEventListener("touchstart", function (e) { visDrawing = true; paintVis(e); }, { passive: false });
    visCv.addEventListener("touchmove", function (e) { if (visDrawing) paintVis(e); }, { passive: false });
    window.addEventListener("touchend", function () { visDrawing = false; });
  }
  document.querySelectorAll("[data-vis-train]").forEach(function (b) {
    b.addEventListener("click", function () {
      var k = b.dataset.visTrain;
      for (var i = 0; i < 49; i++) {
        visWeights[k][i] = Math.max(-3, Math.min(4, visWeights[k][i] + (visGrid[i] ? 1.0 : -0.25)));
      }
      visCounts[k]++;
      awardStar();
      drawVision();
      if (statusEl) {
        statusEl.textContent = isFr()
          ? ("👁️ Forme apprise ! L'IA a mémorisé tes pixels !")
          : ("👁️ Shape learned! The Vision AI updated its 49 pixel weights!");
      }
    });
  });
  var visClear = document.getElementById("ai-vis-clear");
  if (visClear) visClear.addEventListener("click", function () { visGrid.fill(0); drawVision(); });
  if (visHeatBtn) {
    visHeatBtn.addEventListener("click", function () {
      showHeat = !showHeat;
      visHeatBtn.classList.toggle("active", showHeat);
      drawVision();
    });
  }

  // =========================================================================
  // TAB 4: Spot the AI Hallucination (4-Round Fact-Checker Game)
  // =========================================================================
  var halluWrap = document.getElementById("ai-hallu-box");
  var HALLU_ROUNDS = [
    {
      aEn: "Apollo 11 astronauts placed special corner-cube mirrors on the Moon that scientists still bounce lasers off today.",
      bEn: "Apollo 11 astronauts also left a working miniature LEGO pizza oven on the Moon in 1969.",
      aFr: "Les astronautes d'Apollo 11 ont posé des miroirs spéciaux sur la Lune sur lesquels des scientifiques font encore rebondir des lasers aujourd'hui.",
      bFr: "Les astronautes d'Apollo 11 ont aussi laissé un mini four à pizza en LEGO fonctionnel sur la Lune en 1969.",
      fake: 1
    },
    {
      aEn: "Bananas are naturally slightly radioactive because they contain potassium-40, though completely safe to eat!",
      bEn: "Bananas glow bright neon purple in the dark if you put them next to a Wi-Fi router for 10 minutes.",
      aFr: "Les bananes sont naturellement très légèrement radioactives parce qu'elles contiennent du potassium-40, mais tout à fait sécuritaires à manger !",
      bFr: "Les bananes brillent d'un violet néon dans le noir si tu les poses à côté d'un routeur Wi-Fi pendant 10 minutes.",
      fake: 1
    },
    {
      aEn: "Cleopatra invented the first mechanical submarine in Ancient Egypt using papyrus and bronze gears.",
      bEn: "Cleopatra lived closer in time to the invention of the iPhone than to the building of the Great Pyramid of Giza.",
      aFr: "Cléopâtre a inventé le premier sous-marin mécanique en Égypte ancienne avec du papyrus et des engrenages en bronze.",
      bFr: "Cléopâtre a vécu plus près de l'invention du iPhone que de la construction de la Grande Pyramide de Gizeh.",
      fake: 0
    },
    {
      aEn: "Octopuses have three hearts, blue copper-based blood, and nine brains (one central brain plus one in each arm).",
      bEn: "Octopuses communicate underwater by whistling Morse code through tiny brass trumpets they grow on their tentacles.",
      aFr: "Les pieuvres ont trois cœurs, du sang bleu à base de cuivre et neuf cerveaux (un central plus un dans chaque bras).",
      bFr: "Les pieuvres communiquent sous l'eau en sifflant du code Morse dans de minuscules trompettes en laiton sur leurs tentacules.",
      fake: 1
    }
  ];
  var hIdx = 0, hScore = 0;

  function renderHallu() {
    if (!halluWrap) return;
    var fr = isFr();
    if (hIdx >= HALLU_ROUNDS.length) {
      if (hScore >= 3) { awardStar(); if (window.HodderNet) window.HodderNet.celebrate(); }
      halluWrap.innerHTML =
        '<div class="fact" style="text-align:center"><strong>' +
          (fr ? ("🕵️ Score de vérificateur : " + hScore + " / " + HALLU_ROUNDS.length + " !") : ("🕵️ Human Fact-Checker Score: " + hScore + " / " + HALLU_ROUNDS.length + "!")) +
        '</strong><br>' +
          (fr ? "N'oublie jamais : une IA peut sembler 100 % sûre d'elle même quand elle invente !" : "Remember: AI can sound 100% confident even when it's completely making something up!") +
        '</div><div class="game-controls" style="margin-top:8px"><button class="mini-btn" type="button" id="ai-hallu-retry">' + (fr ? '🔄 Rejouer' : '🔄 Play Again') + '</button></div>';
      var rBtn = document.getElementById("ai-hallu-retry");
      if (rBtn) rBtn.addEventListener("click", function () { hIdx = 0; hScore = 0; renderHallu(); });
      return;
    }
    var r = HALLU_ROUNDS[hIdx];
    halluWrap.innerHTML =
      '<p style="text-align:center;font-weight:bold;margin-bottom:8px">' +
        (fr ? ("Ronde " + (hIdx + 1) + "/4 — Touche l'HALLUCINATION (la fausse affirmation inventée par l'IA) :") : ("Round " + (hIdx + 1) + "/4 — Tap the AI HALLUCINATION (the confident fake claim):")) +
      '</p>' +
      '<div class="factgrid">' +
        '<button type="button" class="fact" data-hpick="0" style="cursor:pointer;text-align:left;font-family:inherit;font-size:0.95rem">🤖 A: ' + (fr ? r.aFr : r.aEn) + '</button>' +
        '<button type="button" class="fact" data-hpick="1" style="cursor:pointer;text-align:left;font-family:inherit;font-size:0.95rem">🤖 B: ' + (fr ? r.bFr : r.bEn) + '</button>' +
      '</div>';
    halluWrap.querySelectorAll("[data-hpick]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var pick = Number(btn.dataset.hpick);
        if (pick === r.fake) {
          hScore++;
          if (statusEl) statusEl.textContent = fr ? "✅ Bien vu ! Tu as attrapé l'hallucination de l'IA !" : "✅ Sharp eye! You caught the AI hallucination!";
        } else {
          if (statusEl) statusEl.textContent = fr ? "😅 Oups, celle-là était VRAIE ! L'autre était l'hallucination inventée !" : "😅 Tricky! That one is actually TRUE — the other one was the hallucination!";
        }
        hIdx++;
        renderHallu();
      });
    });
  }

  document.addEventListener("hoddernet:langchange", function () {
    renderFeatures(); drawNet(); renderLlm(); renderTokens(); drawVision(); renderHallu();
  });

  renderFeatures();
  drawNet();
  renderLlm();
  renderTokens();
  loadStarterVision();
  renderHallu();
})();
