/* HodderNet States of Matter Particle Physics Chamber v2.0 (100% Offline, Bilingual EN / FR-CA) */
(function () {
  var canvas = document.getElementById("som-canvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");

  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };

  var SUBS = {
    water: { melt: 0, boil: 100, min: -60, max: 180, def: -20, col: "#38bdf8", en: "💧 Water (H₂O)", fr: "💧 Eau (H₂O)" },
    neon: { melt: -249, boil: -246, min: -270, max: -200, def: -260, col: "#f472b6", en: "✨ Neon (Ne)", fr: "✨ Néon (Ne)" },
    iron: { melt: 1538, boil: 2862, min: 20, max: 3200, def: 400, col: "#fb923c", en: "⚙️ Iron (Fe)", fr: "⚙️ Fer (Fe)" }
  };

  var TXT = {
    en: {
      tempLbl: "🌡️ Temperature:",
      volLbl: "🗜️ Chamber Volume (Piston):",
      coolBtn: "❄️ Cool",
      heatBtn: "🔥 Heat",
      solid: "🧊 SOLID (Crystal Lattice — vibrating in place!)",
      liquid: "💧 LIQUID (Flowing freely near the bottom!)",
      gas: "💨 GAS (Zipping fast & bouncing off the piston!)",
      hud: "Temp: {c}°C ({k} K) | Pressure: {p} atm | Phases Discovered: {n}/3",
      starWon: " 🏆 ALL 3 STATES DISCOVERED! ⭐ Star earned!"
    },
    fr: {
      tempLbl: "🌡️ Température :",
      volLbl: "🗜️ Volume du piston :",
      coolBtn: "❄️ Refroidir",
      heatBtn: "🔥 Chauffer",
      solid: "🧊 SOLIDE (Réseau cristallin — vibre sur place !)",
      liquid: "💧 LIQUIDE (Coule librement au fond !)",
      gas: "💨 GAZ (Fonce vite et rebondit sur le piston !)",
      hud: "Temp : {c} °C ({k} K) | Pression : {p} atm | États découverts : {n}/3",
      starWon: " 🏆 LES 3 ÉTATS DÉCOUVERTS ! ⭐ Étoile gagnée !"
    }
  };
  var T = function () { return TXT[isFr() ? "fr" : "en"]; };

  var subBar = document.getElementById("som-subs");
  var slTemp = document.getElementById("som-temp");
  var slVol = document.getElementById("som-vol");
  var lblTemp = document.getElementById("som-temp-l");
  var lblVol = document.getElementById("som-vol-l");
  var valTemp = document.getElementById("som-temp-v");
  var valVol = document.getElementById("som-vol-v");
  var btnCool = document.getElementById("som-cool");
  var btnHeat = document.getElementById("som-heat");
  var hudEl = document.getElementById("som-hud");
  var phaseEl = document.getElementById("som-phase");

  var state = {
    sub: "water",
    temp: -20,
    vol: 100, // 45..100 (% height)
    seen: {}
  };

  /* 36 particles with home lattice positions */
  var particles = [];
  var COLS = 9, ROWS = 4;
  for (var r = 0; r < ROWS; r++) {
    for (var c = 0; c < COLS; c++) {
      var hx = 175 + c * 34;
      var hy = 270 - r * 28;
      particles.push({
        hx: hx, hy: hy,
        x: hx, y: hy,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2
      });
    }
  }

  function getPhase() {
    var s = SUBS[state.sub];
    if (state.temp < s.melt) return "solid";
    if (state.temp < s.boil) return "liquid";
    return "gas";
  }

  function setSub(key) {
    state.sub = key;
    var s = SUBS[key];
    state.temp = s.def;
    if (slTemp) {
      slTemp.min = s.min;
      slTemp.max = s.max;
      slTemp.value = s.def;
    }
    updateUI();
  }

  function updateUI() {
    var lang = isFr() ? "fr" : "en";
    var tr = T();
    var ph = getPhase();
    state.seen[ph] = true;
    var cnt = Object.keys(state.seen).length;
    if (cnt >= 3 && window.HodderNet && window.HodderNet.markStar) {
      window.HodderNet.markStar("states-of-matter");
    }

    if (subBar) {
      subBar.innerHTML = "";
      ["water", "neon", "iron"].forEach(function (k) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "game-pill" + (k === state.sub ? " active" : "");
        b.textContent = SUBS[k][lang];
        b.addEventListener("click", function () { setSub(k); });
        subBar.appendChild(b);
      });
    }

    var kelvin = Math.max(1, Math.round(state.temp + 273.15));
    /* Ideal-gas inspired pressure indicator */
    var baseP = ph === "solid" ? 1.0 : ph === "liquid" ? 1.2 : (kelvin / 300) * (100 / state.vol) * 1.4;
    var pStr = baseP.toFixed(1);

    if (lblTemp) lblTemp.textContent = tr.tempLbl;
    if (lblVol) lblVol.textContent = tr.volLbl;
    if (valTemp) valTemp.textContent = state.temp + " °C";
    if (valVol) valVol.textContent = state.vol + "%";
    if (btnCool) btnCool.textContent = tr.coolBtn;
    if (btnHeat) btnHeat.textContent = tr.heatBtn;

    if (hudEl) {
      hudEl.textContent = tr.hud
        .replace("{c}", state.temp)
        .replace("{k}", kelvin)
        .replace("{p}", pStr)
        .replace("{n}", cnt) + (cnt >= 3 ? tr.starWon : "");
    }
    if (phaseEl) {
      phaseEl.textContent = tr[ph];
      phaseEl.style.color = ph === "solid" ? "#2563eb" : ph === "liquid" ? "#0d9488" : "#ea580c";
    }
  }

  if (slTemp) slTemp.addEventListener("input", function () { state.temp = Number(slTemp.value); updateUI(); });
  if (slVol) slVol.addEventListener("input", function () { state.vol = Number(slVol.value); updateUI(); });
  if (btnCool) btnCool.addEventListener("click", function () {
    var s = SUBS[state.sub];
    var step = Math.max(5, Math.round((s.max - s.min) * 0.12));
    state.temp = Math.max(s.min, state.temp - step);
    if (slTemp) slTemp.value = state.temp;
    updateUI();
  });
  if (btnHeat) btnHeat.addEventListener("click", function () {
    var s = SUBS[state.sub];
    var step = Math.max(5, Math.round((s.max - s.min) * 0.12));
    state.temp = Math.min(s.max, state.temp + step);
    if (slTemp) slTemp.value = state.temp;
    updateUI();
  });
  window.addEventListener("hoddernet:langchange", updateUI);

  function draw() {
    var W = canvas.width, H = canvas.height;
    var s = SUBS[state.sub];
    var ph = getPhase();

    /* Chamber bounds */
    var left = 70, right = W - 70, bottom = H - 22;
    var maxH = H - 56;
    var top = bottom - (maxH * (state.vol / 100));

    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, W, H);

    /* Chamber walls */
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(left, top, right - left, bottom - top);
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 4;
    ctx.strokeRect(left, 28, right - left, bottom - 28);

    /* Piston plunger */
    ctx.fillStyle = "#64748b";
    ctx.fillRect(left + 2, top - 16, right - left - 4, 16);
    ctx.fillStyle = "#94a3b8";
    ctx.fillRect(W / 2 - 14, 0, 28, Math.max(0, top - 16));

    /* Heat glow bar under chamber */
    var normT = (state.temp - s.min) / Math.max(1, s.max - s.min);
    ctx.fillStyle = normT > 0.55 ? ("rgba(249,115,22," + (normT * 0.85) + ")") : ("rgba(56,189,248," + ((1 - normT) * 0.7) + ")");
    ctx.fillRect(left, bottom + 4, right - left, 10);

    /* Update & draw particles */
    var speedScale = 0.6 + normT * 5.2;
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      if (ph === "solid") {
        var vib = 1.2 + normT * 2.8;
        p.x += (p.hx - p.x) * 0.22 + (Math.random() - 0.5) * vib;
        p.y += (Math.max(top + 14, p.hy) - p.y) * 0.22 + (Math.random() - 0.5) * vib;
      } else if (ph === "liquid") {
        p.vx += (Math.random() - 0.5) * 0.7;
        p.vy += 0.22 + (Math.random() - 0.5) * 0.5;
        p.vx *= 0.94; p.vy *= 0.94;
        p.x += p.vx * (1 + normT * 1.4);
        p.y += p.vy * (1 + normT * 1.4);
        var liqTop = Math.max(top + 14, bottom - 110);
        if (p.y < liqTop) { p.y = liqTop; p.vy = Math.abs(p.vy) * 0.5; }
      } else {
        /* Gas: energetic straight-line motion */
        var curS = Math.sqrt(p.vx * p.vx + p.vy * p.vy) || 1;
        p.vx = (p.vx / curS) * speedScale;
        p.vy = (p.vy / curS) * speedScale;
        p.x += p.vx;
        p.y += p.vy;
      }

      /* Wall collisions */
      if (p.x < left + 12) { p.x = left + 12; p.vx = Math.abs(p.vx); }
      if (p.x > right - 12) { p.x = right - 12; p.vx = -Math.abs(p.vx); }
      if (p.y < top + 12) { p.y = top + 12; p.vy = Math.abs(p.vy); }
      if (p.y > bottom - 12) { p.y = bottom - 12; p.vy = -Math.abs(p.vy); }

      /* Draw particle */
      ctx.fillStyle = s.col;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.45)";
      ctx.beginPath();
      ctx.arc(p.x - 2.5, p.y - 2.5, 2.6, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(draw);
  }

  setSub("water");
  requestAnimationFrame(draw);
})();
