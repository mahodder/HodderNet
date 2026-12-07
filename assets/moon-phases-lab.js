/* HodderNet Moon Phases & Solar/Lunar Eclipse Simulator (100% Offline, Bilingual EN / FR-CA) */
(function () {
  var canvas = document.getElementById("moon-canvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");

  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };

  var PHASES = [
    { id: "new", min: 0, max: 1.8, en: "🌑 New Moon", fr: "🌑 Nouvelle Lune" },
    { id: "waxc", min: 1.8, max: 5.5, en: "🌒 Waxing Crescent", fr: "🌒 Premier croissant" },
    { id: "fq", min: 5.5, max: 9.2, en: "🌓 First Quarter", fr: "🌓 Premier quartier" },
    { id: "waxg", min: 9.2, max: 13.0, en: "🌔 Waxing Gibbous", fr: "🌔 Lune gibbeuse croissante" },
    { id: "full", min: 13.0, max: 16.5, en: "🌕 Full Moon", fr: "🌕 Pleine Lune" },
    { id: "wang", min: 16.5, max: 20.3, en: "🌖 Waning Gibbous", fr: "🌖 Lune gibbeuse décroissante" },
    { id: "lq", min: 20.3, max: 24.0, en: "🌗 Last Quarter", fr: "🌗 Dernier quartier" },
    { id: "wanc", min: 24.0, max: 28.0, en: "🌘 Waning Crescent", fr: "🌘 Dernier croissant" },
    { id: "new", min: 28.0, max: 30.0, en: "🌑 New Moon", fr: "🌑 Nouvelle Lune" }
  ];

  var TXT = {
    en: {
      dayLbl: "🌙 Lunar Cycle Day:",
      play: "▶️ Animate Orbit",
      pause: "⏸️ Pause Orbit",
      eclOn: "🌘 Eclipse Plane: ALIGNED!",
      eclOff: "📐 Orbit Tilt: 5° (Normal)",
      checkBtn: "✅ Check Challenge!",
      spaceLbl: "SPACE VIEW (Sun on Left ☀️)",
      earthLbl: "VIEW FROM EARTH 🌍",
      solarEcl: "🌘 TOTAL SOLAR ECLIPSE! Moon blocks the Sun — glowing corona visible!",
      lunarEcl: "🩸 TOTAL LUNAR ECLIPSE (Blood Moon)! Earth's shadow turns the Moon coppery red!",
      chPrompt: "🎯 Mission ({n}/3): {goal}",
      chWin: "🏆 LUNAR ASTRONOMER! All 3 missions complete! ⭐ Star earned!",
      chWrong: "Not quite yet! Adjust the Lunar Day slider (or Eclipse Plane toggle) and check again!",
      goals: [
        { id: "full", text: "Move the Moon to a FULL MOON (around Day 14.8)!", check: function (s, p) { return p.id === "full"; } },
        { id: "fq", text: "Move the Moon to FIRST QUARTER (half-lit, around Day 7.4)!", check: function (s, p) { return p.id === "fq"; } },
        { id: "eclipse", text: "Trigger a SOLAR or LUNAR ECLIPSE! (Turn ON Eclipse Plane + Day 0 or Day 14.8!)", check: function (s, p) { return s.aligned && (p.id === "new" || p.id === "full"); } }
      ]
    },
    fr: {
      dayLbl: "🌙 Jour du cycle lunaire :",
      play: "▶️ Animer l'orbite",
      pause: "⏸️ Pause",
      eclOn: "🌘 Plan d'éclipse : ALIGNÉ !",
      eclOff: "📐 Inclinaison : 5° (Normal)",
      checkBtn: "✅ Vérifier la mission !",
      spaceLbl: "VUE DE L'ESPACE (Soleil à gauche ☀️)",
      earthLbl: "VUE DEPUIS LA TERRE 🌍",
      solarEcl: "🌘 ÉCLIPSE SOLAIRE TOTALE ! La Lune cache le Soleil — la couronne brille !",
      lunarEcl: "🩸 ÉCLIPSE LUNAIRE TOTALE (Lune de sang) ! L'ombre de la Terre rougit la Lune !",
      chPrompt: "🎯 Mission ({n}/3) : {goal}",
      chWin: "🏆 ASTRONOME LUNAIRE ! Les 3 missions réussies ! ⭐ Étoile gagnée !",
      chWrong: "Pas encore ! Ajuste le curseur de jour lunaire (ou le plan d'éclipse) et réessaie !",
      goals: [
        { id: "full", text: "Place la Lune en PLEINE LUNE (vers le Jour 14,8) !", check: function (s, p) { return p.id === "full"; } },
        { id: "fq", text: "Place la Lune au PREMIER QUARTIER (à moitié éclairée, vers le Jour 7,4) !", check: function (s, p) { return p.id === "fq"; } },
        { id: "eclipse", text: "Déclenche une ÉCLIPSE SOLAIRE ou LUNAIRE ! (Active Plan aligné + Jour 0 ou 14,8 !)", check: function (s, p) { return s.aligned && (p.id === "new" || p.id === "full"); } }
      ]
    }
  };
  var T = function () { return TXT[isFr() ? "fr" : "en"]; };

  var slDay = document.getElementById("moon-day");
  var lDay = document.getElementById("moon-day-l");
  var vDay = document.getElementById("moon-day-v");
  var btnPlay = document.getElementById("moon-play");
  var btnEcl = document.getElementById("moon-ecl");
  var btnCheck = document.getElementById("moon-check");
  var hudEl = document.getElementById("moon-hud");
  var infoEl = document.getElementById("moon-info");

  var state = {
    day: 4.0,
    playing: false,
    aligned: false,
    chIdx: 0,
    chScore: 0,
    fb: ""
  };

  function getPhase(d) {
    for (var i = 0; i < PHASES.length; i++) {
      if (d >= PHASES[i].min && d <= PHASES[i].max) return PHASES[i];
    }
    return PHASES[0];
  }

  function getEclipseType() {
    if (!state.aligned) return null;
    if (state.day <= 1.2 || state.day >= 28.3) return "solar";
    if (state.day >= 13.6 && state.day <= 16.0) return "lunar";
    return null;
  }

  function updateUI() {
    var lang = isFr() ? "fr" : "en";
    var tr = T();
    var p = getPhase(state.day);
    var ecl = getEclipseType();

    if (slDay) slDay.value = state.day.toFixed(1);
    if (lDay) lDay.textContent = tr.dayLbl;
    if (vDay) vDay.textContent = state.day.toFixed(1) + " / 29.5";
    if (btnPlay) { btnPlay.textContent = state.playing ? tr.pause : tr.play; btnPlay.classList.toggle("active", state.playing); }
    if (btnEcl) { btnEcl.textContent = state.aligned ? tr.eclOn : tr.eclOff; btnEcl.classList.toggle("active", state.aligned); }
    if (btnCheck) btnCheck.textContent = tr.checkBtn;

    if (hudEl) {
      if (ecl === "solar") hudEl.textContent = tr.solarEcl;
      else if (ecl === "lunar") hudEl.textContent = tr.lunarEcl;
      else hudEl.textContent = p[lang] + " · Day " + state.day.toFixed(1);
    }
    if (infoEl) {
      if (state.chScore >= 3) {
        infoEl.textContent = tr.chWin;
      } else {
        var g = tr.goals[state.chIdx];
        infoEl.textContent = (state.fb ? state.fb + " — " : "") + tr.chPrompt.replace("{n}", state.chScore).replace("{goal}", g.text);
      }
    }
  }

  if (slDay) slDay.addEventListener("input", function () { state.day = Number(slDay.value); state.fb = ""; updateUI(); });
  if (btnPlay) btnPlay.addEventListener("click", function () { state.playing = !state.playing; updateUI(); });
  if (btnEcl) btnEcl.addEventListener("click", function () { state.aligned = !state.aligned; state.fb = ""; updateUI(); });
  if (btnCheck) {
    btnCheck.addEventListener("click", function () {
      if (state.chScore >= 3) return;
      var tr = T();
      var g = tr.goals[state.chIdx];
      if (g.check(state, getPhase(state.day))) {
        state.chScore += 1;
        state.chIdx = Math.min(2, state.chIdx + 1);
        state.fb = "✅";
        if (state.chScore >= 3 && window.HodderNet && window.HodderNet.markStar) {
          window.HodderNet.markStar("moon-phases-lab");
          if (window.HodderNet.celebrate) window.HodderNet.celebrate();
        }
      } else {
        state.fb = tr.chWrong;
      }
      updateUI();
    });
  }
  window.addEventListener("hoddernet:langchange", updateUI);

  function draw() {
    if (state.playing) {
      state.day = (state.day + 0.06) % 29.5;
      updateUI();
    }
    var W = canvas.width, H = canvas.height;
    var tr = T();
    var ecl = getEclipseType();

    ctx.fillStyle = "#060b18";
    ctx.fillRect(0, 0, W, H);

    /* Divider between Space View and Earth View */
    ctx.strokeStyle = "rgba(148,163,184,0.3)";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(370, 12); ctx.lineTo(370, H - 12); ctx.stroke();

    ctx.fillStyle = "#94a3b8";
    ctx.font = "bold 11px system-ui";
    ctx.textAlign = "center";
    ctx.fillText(tr.spaceLbl, 185, 22);
    ctx.fillText(tr.earthLbl, 515, 22);

    /* Left: Sun rays from left */
    ctx.strokeStyle = "rgba(253, 224, 71, 0.25)";
    ctx.lineWidth = 2;
    for (var sy = 60; sy <= H - 40; sy += 42) {
      ctx.beginPath(); ctx.moveTo(10, sy); ctx.lineTo(52, sy); ctx.stroke();
    }

    var ex = 205, ey = 165, orbR = 96;
    /* Earth's shadow cone stretching right */
    ctx.fillStyle = state.aligned ? "rgba(15, 23, 42, 0.85)" : "rgba(30, 41, 59, 0.35)";
    ctx.beginPath();
    ctx.moveTo(ex, ey - 24);
    ctx.lineTo(360, ey - 10);
    ctx.lineTo(360, ey + 10);
    ctx.lineTo(ex, ey + 24);
    ctx.closePath();
    ctx.fill();

    /* Moon orbit ring */
    ctx.strokeStyle = "rgba(148,163,184,0.28)";
    ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.arc(ex, ey, orbR, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);

    /* Earth */
    ctx.fillStyle = "#2563eb";
    ctx.beginPath(); ctx.arc(ex, ey, 24, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#22c55e";
    ctx.beginPath(); ctx.arc(ex - 6, ey - 5, 8, 0, Math.PI * 2); ctx.fill();
    /* Dark night side of Earth on right half */
    ctx.fillStyle = "rgba(0,0,0,0.45)";
    ctx.beginPath(); ctx.arc(ex, ey, 24, -Math.PI / 2, Math.PI / 2); ctx.fill();

    /* Moon position: Day 0 = between Sun & Earth (left, angle PI) */
    var ang = Math.PI - (state.day / 29.5) * Math.PI * 2;
    var mx = ex + Math.cos(ang) * orbR;
    var my = ey + Math.sin(ang) * orbR;
    ctx.fillStyle = ecl === "lunar" ? "#dc2626" : "#e2e8f0";
    ctx.beginPath(); ctx.arc(mx, my, 12, 0, Math.PI * 2); ctx.fill();
    /* Dark half of Moon facing away from Sun (right half) */
    ctx.fillStyle = "rgba(15,23,42,0.8)";
    ctx.beginPath(); ctx.arc(mx, my, 12, -Math.PI / 2, Math.PI / 2); ctx.fill();

    /* Right: View From Earth */
    var vx = 515, vy = 165, vr = 74;
    if (ecl === "solar") {
      /* Glowing Solar Corona around dark Moon! */
      var cor = ctx.createRadialGradient(vx, vy, vr - 4, vx, vy, vr + 38);
      cor.addColorStop(0, "rgba(254, 240, 138, 0.95)");
      cor.addColorStop(0.45, "rgba(251, 146, 60, 0.45)");
      cor.addColorStop(1, "rgba(251, 146, 60, 0)");
      ctx.fillStyle = cor;
      ctx.beginPath(); ctx.arc(vx, vy, vr + 38, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#090d1f";
      ctx.beginPath(); ctx.arc(vx, vy, vr, 0, Math.PI * 2); ctx.fill();
    } else {
      /* Base dark disc */
      ctx.fillStyle = "#1e293b";
      ctx.beginPath(); ctx.arc(vx, vy, vr, 0, Math.PI * 2); ctx.fill();

      /* Lit phase using cosine terminator */
      var phaseFrac = state.day / 29.5; // 0=new, 0.5=full
      var litCol = ecl === "lunar" ? "#b91c1c" : "#f8fafc";
      var cosP = Math.cos(phaseFrac * Math.PI * 2); // 1 at new, -1 at full
      var waxing = phaseFrac < 0.5;

      ctx.save();
      ctx.beginPath(); ctx.arc(vx, vy, vr, 0, Math.PI * 2); ctx.clip();
      /* Half circle on the lit side */
      ctx.fillStyle = litCol;
      ctx.beginPath();
      if (waxing) ctx.arc(vx, vy, vr, -Math.PI / 2, Math.PI / 2);
      else ctx.arc(vx, vy, vr, Math.PI / 2, Math.PI * 1.5);
      ctx.fill();

      /* Ellipse overlay for crescent vs gibbous */
      var rx = Math.abs(cosP) * vr;
      ctx.fillStyle = cosP > 0 ? "#1e293b" : litCol;
      ctx.beginPath();
      ctx.ellipse(vx, vy, rx, vr, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    requestAnimationFrame(draw);
  }

  updateUI();
  requestAnimationFrame(draw);
})();
