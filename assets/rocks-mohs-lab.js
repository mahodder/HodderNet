/* HodderNet Mohs Hardness Scratch & Rock Cycle Lab (100% Offline, Bilingual EN / FR-CA) */
(function () {
  var canvas = document.getElementById("rk-canvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");

  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };

  var MINERALS = [
    { id: "talc", mohs: 1, col: "#e2e8f0", en: "Talc (1 — Softest!)", fr: "Talc (1 — Le plus mou !)" },
    { id: "calcite", mohs: 3, col: "#fde68a", en: "Calcite (3 — Chalky)", fr: "Calcite (3 — Crayeux)" },
    { id: "quartz", mohs: 7, col: "#f472b6", en: "Quartz (7 — Tough Crystal)", fr: "Quartz (7 — Cristal dur)" },
    { id: "diamond", mohs: 10, col: "#38bdf8", en: "Diamond (10 — Hardest!)", fr: "Diamant (10 — Le plus dur !)" }
  ];

  var TOOLS = [
    { id: "nail", mohs: 2.5, en: "💅 Fingernail (2.5)", fr: "💅 Ongle (2,5)" },
    { id: "penny", mohs: 3.5, en: "🪙 Copper Coin (3.5)", fr: "🪙 Pièce cuivre (3,5)" },
    { id: "steel", mohs: 6.5, en: "🔩 Steel File (6.5)", fr: "🔩 Lime acier (6,5)" },
    { id: "diam", mohs: 10, en: "💎 Diamond Tip (10)", fr: "💎 Pointe diamant (10)" }
  ];

  var minBar = document.getElementById("rk-mins");
  var toolBar = document.getElementById("rk-tools");
  var infoEl = document.getElementById("rk-info");

  var state = { mIdx: 0, tIdx: 0, scratched: false, anim: 0, tested: {}, starred: false, msg: "" };

  function doScratch(tIdx) {
    state.tIdx = tIdx;
    state.anim = 1;
    var m = MINERALS[state.mIdx], t = TOOLS[tIdx];
    state.scratched = t.mohs >= m.mohs;
    state.tested[m.id + ":" + t.id] = true;
    var fr = isFr();
    if (Object.keys(state.tested).length >= 5 && !state.starred) {
      state.starred = true;
      if (window.HodderNet && window.HodderNet.markStar) {
        window.HodderNet.markStar("rocks-minerals");
        if (window.HodderNet.celebrate) window.HodderNet.celebrate();
      }
    }
    var extra = state.starred
      ? (fr ? " 🏆 GÉOLOGUE EXPERT ! ⭐ Étoile gagnée !" : " 🏆 MASTER GEOLOGIST! ⭐ Star earned!")
      : (" (" + Object.keys(state.tested).length + "/5 ⭐)");
    state.msg = state.scratched
      ? (fr ? "⚡ RAYÉ ! " + t.fr + " est plus dur que " + m.fr + " !" : "⚡ SCRATCHED! " + t.en + " is harder than " + m.en + "!")
      : (fr ? "🛡️ AUCUNE RAYURE ! " + m.fr + " résiste à " + t.fr + " !" : "🛡️ NO SCRATCH! " + m.en + " is harder than " + t.en + "!");
    state.msg += extra;
    updateUI();
  }

  function updateUI() {
    var fr = isFr();
    var lang = fr ? "fr" : "en";
    if (minBar) {
      minBar.innerHTML = "";
      MINERALS.forEach(function (m, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "game-pill" + (i === state.mIdx ? " active" : "");
        b.textContent = m[lang];
        b.addEventListener("click", function () { state.mIdx = i; state.scratched = false; state.msg = ""; updateUI(); });
        minBar.appendChild(b);
      });
    }
    if (toolBar) {
      toolBar.innerHTML = "";
      TOOLS.forEach(function (t, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "surprise-btn";
        b.textContent = t[lang];
        b.addEventListener("click", function () { doScratch(i); });
        toolBar.appendChild(b);
      });
    }
    if (infoEl) {
      infoEl.textContent = state.msg || (fr
        ? "💎 Choisis un minéral puis un outil de test Mohs pour voir lequel raye l'autre (5 tests pour une ⭐ étoile !)"
        : "💎 Pick a mineral above, then tap a Mohs Scratch Tool to see if it leaves a mark (5 tests for a ⭐ Star!)");
    }
  }

  window.addEventListener("hoddernet:langchange", updateUI);

  function draw() {
    if (state.anim > 0) state.anim = Math.max(0, state.anim - 0.03);
    var W = canvas.width, H = canvas.height;
    var m = MINERALS[state.mIdx];
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, W, H);

    /* Mineral gem polygon */
    var cx = W / 2, cy = H / 2;
    ctx.fillStyle = m.col;
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 68);
    ctx.lineTo(cx + 76, cy - 18);
    ctx.lineTo(cx + 52, cy + 62);
    ctx.lineTo(cx - 52, cy + 62);
    ctx.lineTo(cx - 76, cy - 18);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    if (state.scratched) {
      ctx.strokeStyle = "#dc2626";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(cx - 34, cy - 16);
      ctx.lineTo(cx + 36, cy + 24);
      ctx.stroke();
    }

    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 18px system-ui";
    ctx.textAlign = "center";
    ctx.fillText("Mohs " + m.mohs, cx, cy + 6);

    requestAnimationFrame(draw);
  }

  updateUI();
  requestAnimationFrame(draw);
})();
