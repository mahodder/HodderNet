/* HodderNet Extreme Elements Test Chamber (100% Offline, Bilingual EN / FR-CA) */
(function () {
  var canvas = document.getElementById("eel-canvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");

  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };

  var ELS = [
    {
      id: "ga", sym: "Ga", col: "#cbd5e1",
      en: { name: "Ga · Gallium", hand: "🫠 MELTS IN YOUR HAND! Gallium melts at 29.8°C (below human body temp 37°C)!", water: "😌 Safe in water — just sinks as a shiny silvery puddle.", magnet: "🧲 Not magnetic — non-ferromagnetic metal!" },
      fr: { name: "Ga · Gallium", hand: "🫠 FOND DANS TA MAIN ! Le gallium fond à 29,8 °C (sous la température du corps 37 °C) !", water: "😌 Calme dans l'eau — coule en flaque argentée brillante.", magnet: "🧲 Non magnétique !" }
    },
    {
      id: "na", sym: "Na", col: "#94a3b8",
      en: { name: "Na · Sodium", hand: "⚠️ Soft metal (cut with a butter knife!), too reactive to touch bare-handed!", water: "💥 FIZZ & SPARKS! Sodium reacts violently with H₂O, releasing hydrogen gas!", magnet: "🧲 Weakly paramagnetic — doesn't stick to magnets." },
      fr: { name: "Na · Sodium", hand: "⚠️ Métal mou (se coupe au couteau !), trop réactif pour le toucher à mains nues !", water: "💥 ÉTINCELLES ET MOUSSE ! Le sodium réagit violemment avec l'eau et libère de l'hydrogène !", magnet: "🧲 Ne colle pas aux aimants." }
    },
    {
      id: "w", sym: "W", col: "#475569",
      en: { name: "W · Tungsten", hand: "🏋️ ULTRA-HEAVY & SOLID! Same density as Gold — feels shockingly heavy!", water: "😌 Sinks like a rock — zero reaction with water.", magnet: "🔥 Highest melting point of ANY metal: 3,422°C (rocket nozzles & lightbulb filaments)!" },
      fr: { name: "W · Tungstène", hand: "🏋️ ULTRA-LOURD ! Aussi dense que l'or — incroyablement pesant !", water: "😌 Coule tout droit — aucune réaction.", magnet: "🔥 Point de fusion record de TOUS les métaux : 3 422 °C !" }
    },
    {
      id: "he", sym: "He", col: "#38bdf8",
      en: { name: "He · Helium", hand: "🎈 FLOATS UP! Helium is 7× lighter than air — discovered on the SUN before Earth!", water: "🫧 Bubbles straight up to the sky — Noble Gas, never reacts!", magnet: "❄️ Only element that NEVER freezes solid at normal air pressure!" },
      fr: { name: "He · Hélium", hand: "🎈 S'ENVOLE ! 7× plus léger que l'air — découvert sur le SOLEIL avant la Terre !", water: "🫧 Remonte en bulles — gaz noble qui ne réagit jamais !", magnet: "❄️ Seul élément qui ne gèle JAMAIS solide à pression normale !" }
    },
    {
      id: "bi", sym: "Bi", col: "#c084fc",
      en: { name: "Bi · Bismuth", hand: "🌈 RAINBOW HOPPER CRYSTALS! Grows stair-step iridescent crystals when melted & cooled!", water: "😌 Safe & heavy — even used in pink tummy medicine!", magnet: "🛸 DIAMAGNETIC! Actually REPELS magnets slightly — can levitate tiny magnets!" },
      fr: { name: "Bi · Bismuth", hand: "🌈 CRISTAUX ARC-EN-CIEL ! Forme des escaliers géométriques multicolores en refroidissant !", water: "😌 Lourd et sécuritaire !", magnet: "🛸 DIAMAGNÉTIQUE ! Repousse légèrement les aimants !" }
    }
  ];

  var elBar = document.getElementById("eel-els");
  var testBar = document.getElementById("eel-tests");
  var infoEl = document.getElementById("eel-info");

  var state = { idx: 0, test: "hand", anim: 0, tried: {}, starred: false };

  function runTest(t) {
    state.test = t;
    state.anim = 1;
    state.tried[ELS[state.idx].id + ":" + t] = true;
    if (Object.keys(state.tried).length >= 5 && !state.starred) {
      state.starred = true;
      if (window.HodderNet && window.HodderNet.markStar) {
        window.HodderNet.markStar("periodic-elements");
        if (window.HodderNet.celebrate) window.HodderNet.celebrate();
      }
    }
    updateUI();
  }

  function updateUI() {
    var fr = isFr();
    var lang = fr ? "fr" : "en";
    var el = ELS[state.idx];

    if (elBar) {
      elBar.innerHTML = "";
      ELS.forEach(function (item, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "game-pill" + (i === state.idx ? " active" : "");
        b.textContent = item[lang].name;
        b.addEventListener("click", function () { state.idx = i; state.anim = 0.7; updateUI(); });
        elBar.appendChild(b);
      });
    }
    if (testBar) {
      testBar.innerHTML = "";
      [
        ["hand", fr ? "🖐️ Chaleur / Main (37 °C)" : "🖐️ Warm Hand (37°C)"],
        ["water", fr ? "💧 Plonger dans l'eau" : "💧 Drop in Water"],
        ["magnet", fr ? "🧲 Aimant / Extrême" : "🧲 Magnet / Extreme"]
      ].forEach(function (pair) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "surprise-btn";
        b.textContent = pair[1];
        b.addEventListener("click", function () { runTest(pair[0]); });
        testBar.appendChild(b);
      });
    }
    if (infoEl) {
      var extra = state.starred
        ? (fr ? " 🏆 EXPERT DES ÉLÉMENTS ! ⭐ Étoile gagnée !" : " 🏆 EXTREME ELEMENT EXPERT! ⭐ Star earned!")
        : (" (" + Object.keys(state.tried).length + "/5 ⭐)");
      infoEl.textContent = el[lang][state.test] + extra;
    }
  }

  window.addEventListener("hoddernet:langchange", updateUI);

  function draw() {
    if (state.anim > 0) state.anim = Math.max(0, state.anim - 0.02);
    var W = canvas.width, H = canvas.height;
    var el = ELS[state.idx];

    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, W, H);

    /* Water beaker if water test */
    if (state.test === "water") {
      ctx.fillStyle = "rgba(56, 189, 248, 0.35)";
      ctx.fillRect(W / 2 - 90, H - 125, 180, 105);
      ctx.strokeStyle = "#bae6fd";
      ctx.lineWidth = 3;
      ctx.strokeRect(W / 2 - 90, H - 140, 180, 120);
    }

    var cx = W / 2, cy = H / 2 + 12;
    if (el.id === "he") cy -= 42 + Math.sin(Date.now() * 0.004) * 10;

    /* Element sample visual */
    if (el.id === "ga" && state.test === "hand") {
      /* Melted puddle! */
      ctx.fillStyle = "#e2e8f0";
      ctx.beginPath(); ctx.ellipse(cx, cy + 32, 62, 16, 0, 0, Math.PI * 2); ctx.fill();
    } else if (el.id === "bi") {
      /* Rainbow hopper crystal */
      ["#ec4899", "#facc15", "#22c55e", "#38bdf8", "#a855f7"].forEach(function (c, i) {
        ctx.strokeStyle = c;
        ctx.lineWidth = 6;
        ctx.strokeRect(cx - 42 + i * 7, cy - 42 + i * 7, 84 - i * 14, 84 - i * 14);
      });
    } else {
      ctx.fillStyle = el.col;
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(cx, cy, 38, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    /* Sodium fizz sparks in water */
    if (el.id === "na" && state.test === "water") {
      for (var k = 0; k < 8; k++) {
        ctx.fillStyle = k % 2 === 0 ? "#facc15" : "#f97316";
        ctx.beginPath();
        ctx.arc(cx + (Math.random() - 0.5) * 90, cy - Math.random() * 55, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 24px system-ui";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(el.sym, cx, cy);

    requestAnimationFrame(draw);
  }

  updateUI();
  requestAnimationFrame(draw);
})();
