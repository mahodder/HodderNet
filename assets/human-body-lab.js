/* HodderNet Interactive Human Body Systems Lab (100% Offline, Bilingual EN / FR-CA) */
(function () {
  var canvas = document.getElementById("hb-canvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");

  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };

  var SYSTEMS = [
    {
      id: "heart",
      en: { btn: "🫀 Heart & Blood", title: "Circulatory System", fact: "🫀 HEART & BLOOD: Your fist-sized heart beats ~100,000 times a day! Red arteries carry oxygen-rich blood OUT to muscles; blue veins carry blood BACK to the lungs!" },
      fr: { btn: "🫀 Cœur et sang", title: "Système circulatoire", fact: "🫀 CŒUR ET SANG : Ton cœur (gros comme ton poing) bat ~100 000 fois par jour ! Les artères rouges apportent l'oxygène aux muscles ; les veines bleues ramènent le sang aux poumons !" }
    },
    {
      id: "lungs",
      en: { btn: "🫁 Lungs & Breath", title: "Respiratory System", fact: "🫁 LUNGS & BREATHING: Your diaphragm pulls down like a vacuum to draw oxygen (O₂) into 300 million tiny air sacs (alveoli), and pushes carbon dioxide (CO₂) out!" },
      fr: { btn: "🫁 Poumons", title: "Système respiratoire", fact: "🫁 POUMONS : Ton diaphragme descend pour aspirer l'oxygène (O₂) dans 300 millions de minuscules alvéoles, puis expulse le dioxyde de carbone (CO₂) !" }
    },
    {
      id: "brain",
      en: { btn: "🧠 Brain Lobes", title: "Nervous System", fact: "🧠 BRAIN COMMAND CENTER: 86 billion neurons fire electric signals up to 400 km/h! Frontal lobe plans & solves math, Occipital sees, Temporal hears, Cerebellum balances!" },
      fr: { btn: "🧠 Cerveau", title: "Système nerveux", fact: "🧠 CERVEAU : 86 milliards de neurones envoient des signaux électriques jusqu'à 400 km/h ! Le lobe frontal planifie, l'occipital voit, le temporal entend, le cervelet équilibre !" }
    },
    {
      id: "digest",
      en: { btn: "🍎 Digestion", title: "Digestive System", fact: "🍎 DIGESTIVE TRACK: Food travels down the esophagus into the acidic stomach, then through ~6 metres of coiled small intestine where nutrients enter your blood!" },
      fr: { btn: "🍎 Digestion", title: "Système digestif", fact: "🍎 DIGESTION : Les aliments descendent dans l'estomac acide, puis traversent ~6 mètres d'intestin grêle où les nutriments passent dans ton sang !" }
    }
  ];

  var ACTIVITIES = [
    { id: "rest", bpm: 68, br: 14, spd: 1.0, en: "😴 Resting", fr: "😴 Repos" },
    { id: "walk", bpm: 105, br: 24, spd: 1.65, en: "🚶 Walking", fr: "🚶 Marche" },
    { id: "run", bpm: 165, br: 42, spd: 2.6, en: "🏃 Sprinting!", fr: "🏃 Course !" }
  ];

  var CASES = [
    {
      ans: "heart",
      en: "🩺 Case 1: Maya just sprinted 100 m and feels a strong thump-thump in her chest pumping oxygen to her legs. Which system is working overtime?",
      fr: "🩺 Cas 1 : Maya vient de sprinter 100 m et sent son pouls battre fort pour envoyer l'oxygène à ses jambes. Quel système travaille à fond ?"
    },
    {
      ans: "lungs",
      en: "🩺 Case 2: Leo is blowing up a giant balloon and taking deep breaths to pull fresh O₂ into his alveoli. Which system does that?",
      fr: "🩺 Cas 2 : Léo gonfle un gros ballon et prend de grandes respirations pour remplir ses alvéoles d'O₂. Quel système fait cela ?"
    },
    {
      ans: "brain",
      en: "🩺 Case 3: Sam is riding a skateboard without falling while solving a puzzle in her head! Which command center coordinates balance & thinking?",
      fr: "🩺 Cas 3 : Sam fait de la planche à roulettes sans tomber tout en résolvant une énigme ! Quel centre de commande gère l'équilibre et la pensée ?"
    },
    {
      ans: "digest",
      en: "🩺 Case 4: After eating an apple and sandwich, which system breaks food down with stomach acid and absorbs fuel for your cells?",
      fr: "🩺 Cas 4 : Après avoir mangé une pomme et un sandwich, quel système décompose les aliments et absorbe le carburant pour tes cellules ?"
    }
  ];

  var TXT = {
    en: {
      hud: "Heart Rate: {bpm} BPM | Breathing: {br} /min | Systems Explored: {n}/4",
      docBtn: "🩺 Junior Doctor Quiz",
      docExit: "🔬 Back to Explorer",
      docRight: "✅ Correct diagnosis! ",
      docWrong: "❌ Not quite — tap the system tab above that solves this case!",
      docWin: "🏆 JUNIOR DOCTOR CERTIFIED! 3+ cases solved! ⭐ Star earned!",
      starWon: " 🏆 ALL 4 SYSTEMS EXPLORED! ⭐ Star earned!"
    },
    fr: {
      hud: "Pouls : {bpm} BPM | Respiration : {br} /min | Systèmes explorés : {n}/4",
      docBtn: "🩺 Quiz Jeune Docteur",
      docExit: "🔬 Retour à l'explorateur",
      docRight: "✅ Bon diagnostic ! ",
      docWrong: "❌ Pas tout à fait — clique sur le bon système ci-dessus !",
      docWin: "🏆 JEUNE DOCTEUR CERTIFIÉ ! 3+ cas résolus ! ⭐ Étoile gagnée !",
      starWon: " 🏆 LES 4 SYSTÈMES EXPLORÉS ! ⭐ Étoile gagnée !"
    }
  };
  var T = function () { return TXT[isFr() ? "fr" : "en"]; };

  var sysBar = document.getElementById("hb-systems");
  var actBar = document.getElementById("hb-activity");
  var docBtn = document.getElementById("hb-doc-btn");
  var hudEl = document.getElementById("hb-hud");
  var infoEl = document.getElementById("hb-info");

  var state = {
    sysIdx: 0,
    actIdx: 0,
    seen: { heart: true },
    docMode: false,
    caseIdx: 0,
    docScore: 0,
    docFb: "",
    t: 0
  };

  function selectSystem(idx) {
    var sys = SYSTEMS[idx];
    state.sysIdx = idx;
    state.seen[sys.id] = true;
    var cnt = Object.keys(state.seen).length;
    if (cnt >= 4 && window.HodderNet && window.HodderNet.markStar) {
      window.HodderNet.markStar("human-body");
      if (cnt === 4 && window.HodderNet.celebrate) window.HodderNet.celebrate();
    }

    if (state.docMode && state.docScore < 3) {
      var cur = CASES[state.caseIdx];
      if (sys.id === cur.ans) {
        state.docScore += 1;
        state.docFb = T().docRight;
        if (state.docScore >= 3 && window.HodderNet && window.HodderNet.markStar) {
          window.HodderNet.markStar("human-body");
          if (window.HodderNet.celebrate) window.HodderNet.celebrate();
        } else {
          state.caseIdx = (state.caseIdx + 1) % CASES.length;
        }
      } else {
        state.docFb = T().docWrong;
      }
    }
    updateUI();
  }

  function updateUI() {
    var lang = isFr() ? "fr" : "en";
    var tr = T();
    var act = ACTIVITIES[state.actIdx];
    var cnt = Object.keys(state.seen).length;

    if (sysBar) {
      sysBar.innerHTML = "";
      SYSTEMS.forEach(function (s, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "game-pill" + (i === state.sysIdx ? " active" : "");
        b.textContent = s[lang].btn;
        b.addEventListener("click", function () { selectSystem(i); });
        sysBar.appendChild(b);
      });
    }
    if (actBar) {
      actBar.innerHTML = "";
      ACTIVITIES.forEach(function (a, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "game-pill" + (i === state.actIdx ? " active" : "");
        b.textContent = a[lang];
        b.addEventListener("click", function () { state.actIdx = i; updateUI(); });
        actBar.appendChild(b);
      });
    }
    if (docBtn) {
      docBtn.textContent = state.docMode ? tr.docExit : tr.docBtn;
      docBtn.classList.toggle("active", state.docMode);
    }
    if (hudEl) {
      hudEl.textContent = tr.hud
        .replace("{bpm}", act.bpm)
        .replace("{br}", act.br)
        .replace("{n}", cnt);
    }
    if (infoEl) {
      if (state.docMode) {
        if (state.docScore >= 3) infoEl.textContent = tr.docWin;
        else infoEl.textContent = (state.docFb ? state.docFb + " " : "") + CASES[state.caseIdx][lang];
      } else {
        infoEl.textContent = SYSTEMS[state.sysIdx][lang].fact + (cnt >= 4 ? tr.starWon : "");
      }
    }
  }

  if (docBtn) {
    docBtn.addEventListener("click", function () {
      state.docMode = !state.docMode;
      state.docScore = 0;
      state.caseIdx = 0;
      state.docFb = "";
      updateUI();
    });
  }
  window.addEventListener("hoddernet:langchange", updateUI);

  function draw() {
    var act = ACTIVITIES[state.actIdx];
    state.t += 0.025 * act.spd;
    var W = canvas.width, H = canvas.height;
    var sys = SYSTEMS[state.sysIdx].id;

    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, W, H);

    /* Subtle medical grid */
    ctx.strokeStyle = "rgba(148,163,184,0.08)";
    ctx.lineWidth = 1;
    for (var gx = 32; gx < W; gx += 32) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke(); }
    for (var gy = 32; gy < H; gy += 32) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke(); }

    var cx = W / 2, cy = H / 2;

    if (sys === "heart") {
      /* Circulatory loop (red artery left/top, blue vein right/bottom) */
      ctx.strokeStyle = "#ef4444";
      ctx.lineWidth = 8;
      ctx.beginPath(); ctx.ellipse(cx, cy, 210, 110, 0, Math.PI, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = "#3b82f6";
      ctx.beginPath(); ctx.ellipse(cx, cy, 210, 110, 0, 0, Math.PI); ctx.stroke();

      /* Moving blood cells */
      for (var i = 0; i < 14; i++) {
        var ang = (state.t * 0.9 + (i / 14) * Math.PI * 2) % (Math.PI * 2);
        var bx = cx + Math.cos(ang) * 210;
        var by = cy + Math.sin(ang) * 110;
        ctx.fillStyle = ang > Math.PI ? "#fca5a5" : "#93c5fd";
        ctx.beginPath(); ctx.arc(bx, by, 6, 0, Math.PI * 2); ctx.fill();
      }

      /* Beating Heart */
      var beat = 1 + Math.pow(Math.max(0, Math.sin(state.t * 3.8)), 4) * 0.22;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(beat, beat);
      ctx.fillStyle = "#dc2626";
      ctx.beginPath();
      ctx.moveTo(0, 28);
      ctx.bezierCurveTo(-55, -10, -45, -55, 0, -24);
      ctx.bezierCurveTo(45, -55, 55, -10, 0, 28);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 14px system-ui";
      ctx.textAlign = "center";
      ctx.fillText(act.bpm + " BPM", cx, cy + 56);
      ctx.fillStyle = "#fca5a5";
      ctx.fillText(isFr() ? "Artères (O₂ → Muscles)" : "Arteries (O₂ → Muscles)", cx, 36);
      ctx.fillStyle = "#93c5fd";
      ctx.fillText(isFr() ? "Veines (CO₂ → Poumons)" : "Veins (CO₂ → Lungs)", cx, H - 22);
    } else if (sys === "lungs") {
      var breath = Math.sin(state.t * 1.6); // -1..+1
      var scale = 0.88 + (breath + 1) * 0.14;
      /* Trachea */
      ctx.fillStyle = "#cbd5e1";
      ctx.fillRect(cx - 10, 34, 20, 74);
      /* Left & Right Lungs */
      ctx.save();
      ctx.translate(cx, cy + 8);
      ctx.scale(scale, scale);
      ctx.fillStyle = "#fb7185";
      ctx.beginPath(); ctx.ellipse(-62, 0, 48, 82, 0.12, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(62, 0, 48, 82, -0.12, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      /* Diaphragm curve */
      var diaY = 278 + breath * 14;
      ctx.strokeStyle = "#f59e0b";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(cx - 130, 288);
      ctx.quadraticCurveTo(cx, diaY - 22, cx + 130, 288);
      ctx.stroke();

      /* O2 / CO2 floating air dots */
      ctx.fillStyle = breath > 0 ? "#38bdf8" : "#cbd5e1";
      ctx.font = "bold 14px system-ui";
      ctx.textAlign = "center";
      ctx.fillText(breath > 0 ? (isFr() ? "⬇️ INSPIRATION (O₂)" : "⬇️ INHALE (O₂)") : (isFr() ? "⬆️ EXPIRATION (CO₂)" : "⬆️ EXHALE (CO₂)"), cx, 24);
    } else if (sys === "brain") {
      /* 4 Color-coded Brain Lobes */
      var lobes = [
        { x: cx - 72, y: cy - 22, rx: 68, ry: 54, col: "#38bdf8", en: "Frontal\n(Planning)", fr: "Frontal\n(Planifier)" },
        { x: cx + 22, y: cy - 42, rx: 62, ry: 44, col: "#a78bfa", en: "Parietal\n(Touch)", fr: "Pariétal\n(Toucher)" },
        { x: cx + 82, y: cy + 8, rx: 50, ry: 42, col: "#4ade80", en: "Occipital\n(Vision)", fr: "Occipital\n(Vision)" },
        { x: cx + 2, y: cy + 32, rx: 58, ry: 34, col: "#fbbf24", en: "Temporal\n(Memory)", fr: "Temporal\n(Mémoire)" },
        { x: cx + 68, y: cy + 72, rx: 42, ry: 26, col: "#fb7185", en: "Cerebellum", fr: "Cervelet" }
      ];
      lobes.forEach(function (lb) {
        ctx.fillStyle = lb.col;
        ctx.beginPath(); ctx.ellipse(lb.x, lb.y, lb.rx, lb.ry, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#0f172a";
        ctx.font = "bold 12px system-ui";
        ctx.textAlign = "center";
        var lines = lb[isFr() ? "fr" : "en"].split("\n");
        lines.forEach(function (ln, li) { ctx.fillText(ln, lb.x, lb.y + (li - (lines.length - 1) / 2) * 14); });
      });
      /* Firing neuron sparks */
      for (var n = 0; n < 6; n++) {
        var a = lobes[n % lobes.length], b = lobes[(n + 2) % lobes.length];
        var p = (state.t * 1.2 + n * 0.3) % 1;
        var nx = a.x + (b.x - a.x) * p, ny = a.y + (b.y - a.y) * p;
        ctx.fillStyle = "#fef08a";
        ctx.beginPath(); ctx.arc(nx, ny, 4.5, 0, Math.PI * 2); ctx.fill();
      }
    } else {
      /* Digestive Track */
      var pathPts = [
        [110, 80], [210, 80], [270, 150], [340, 175], [310, 235], [430, 235], [430, 275], [540, 275]
      ];
      ctx.strokeStyle = "#f97316";
      ctx.lineWidth = 22;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(pathPts[0][0], pathPts[0][1]);
      for (var d = 1; d < pathPts.length; d++) ctx.lineTo(pathPts[d][0], pathPts[d][1]);
      ctx.stroke();

      /* Stomach pouch */
      ctx.fillStyle = "#fb923c";
      ctx.beginPath(); ctx.ellipse(305, 165, 44, 30, 0.3, 0, Math.PI * 2); ctx.fill();

      /* Animated food bolus traveling along track */
      var prog = (state.t * 0.25) % 1;
      var seg = Math.min(pathPts.length - 2, Math.floor(prog * (pathPts.length - 1)));
      var local = prog * (pathPts.length - 1) - seg;
      var fx = pathPts[seg][0] + (pathPts[seg + 1][0] - pathPts[seg][0]) * local;
      var fy = pathPts[seg][1] + (pathPts[seg + 1][1] - pathPts[seg][1]) * local;
      ctx.fillStyle = "#bef264";
      ctx.beginPath(); ctx.arc(fx, fy, 11, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 12px system-ui";
      ctx.textAlign = "center";
      ctx.fillText(isFr() ? "🍎 Bouche" : "🍎 Mouth", 110, 52);
      ctx.fillText(isFr() ? "🧪 Estomac" : "🧪 Stomach", 305, 125);
      ctx.fillText(isFr() ? "🌀 Intestin grêle" : "🌀 Small Intestine", 390, 212);
      ctx.fillText(isFr() ? "⚡ Énergie !" : "⚡ Energy!", 545, 250);
    }

    requestAnimationFrame(draw);
  }

  updateUI();
  requestAnimationFrame(draw);
})();
