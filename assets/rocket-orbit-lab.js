/* HodderNet Rocket Orbit Simulator v2.0 (100% Offline, Bilingual EN / FR-CA) */
(function () {
  var canvas = document.getElementById("orb-canvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");

  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };

  var TXT = {
    en: {
      launch: "🔥 Launch Rocket!",
      reset: "🔄 Reset Pad",
      boost: "⚡ +Prograde Boost",
      retro: "🛑 -Retro Brake",
      angLbl: "📐 Angle:",
      spdLbl: "🔥 Launch Speed:",
      hud: "Alt: {alt} km | Speed: {spd} km/s | Fuel: {fuel}% | Orbit: {orb}%",
      ready: "🚀 Aim your rocket! Adjust Speed & Angle (or fire Stage-2 Boost in flight) to complete the mission!",
      flying: "🚀 Liftoff! Use +Boost or -Retro in flight to shape your orbit!",
      crash: "💥 Splashdown on Earth! Try MORE speed (around 3.3–3.7) or aim closer to 0°!",
      escape: "🌌 ESCAPE VELOCITY! You broke free of Earth's gravity!",
      escapeNotGoal: "🌌 Escaped into deep space! Try slightly LESS speed to stay in orbit.",
      winOrbit: "🏆 MISSION COMPLETE: Stable Orbit achieved!",
      winHigh: "🏆 MISSION COMPLETE: High Orbit achieved!",
      winMoon: "🏆 APOLLO LUNAR FLYBY! You reached the Moon's orbit!",
      winEscape: "🏆 MISSION COMPLETE: Interplanetary Escape Velocity!",
      starWon: " ⭐ Star earned!",
      missions: [
        { id: "leo", label: "1. 🛰️ Earth Orbit", desc: "Complete 1 full orbit around Earth without crashing or escaping! (Hint: try Speed ~3.4, Angle 0°)" },
        { id: "high", label: "2. 📡 High Orbit", desc: "Complete 1 full orbit while reaching a High Altitude (Apogee ≥ 1,400 km)!" },
        { id: "moon", label: "3. 🌕 Lunar Flyby", desc: "Fly through the glowing Moon zone! (Hint: high speed ~4.3–4.6 or use +Boost near apogee!)" },
        { id: "escape", label: "4. 🚀 Escape Velocity", desc: "Break completely free of Earth's gravity well into deep space!" }
      ]
    },
    fr: {
      launch: "🔥 Lancer la fusée !",
      reset: "🔄 Réinitialiser",
      boost: "⚡ +Poussée prograde",
      retro: "🛑 -Frein rétro",
      angLbl: "📐 Angle :",
      spdLbl: "🔥 Vitesse :",
      hud: "Alt : {alt} km | Vitesse : {spd} km/s | Carburant : {fuel}% | Orbite : {orb}%",
      ready: "🚀 Vise ton orbite ! Ajuste la vitesse et l'angle (ou utilise +Poussée en vol) pour réussir la mission !",
      flying: "🚀 Décollage ! Utilise +Poussée ou -Frein en vol pour ajuster ton orbite !",
      crash: "💥 Amerrissage sur Terre ! Essaie PLUS de vitesse (environ 3,3–3,7) ou un angle proche de 0° !",
      escape: "🌌 VITESSE DE LIBÉRATION ! Tu as échappé à la gravité terrestre !",
      escapeNotGoal: "🌌 Échappé dans l'espace profond ! Essaie un peu MOINS de vitesse pour rester en orbite.",
      winOrbit: "🏆 MISSION RÉUSSIE : Orbite stable atteinte !",
      winHigh: "🏆 MISSION RÉUSSIE : Haute orbite atteinte !",
      winMoon: "🏆 SURVOL LUNAIRE APOLLO ! Tu as atteint la zone de la Lune !",
      winEscape: "🏆 MISSION RÉUSSIE : Vitesse de libération interplanétaire !",
      starWon: " ⭐ Étoile gagnée !",
      missions: [
        { id: "leo", label: "1. 🛰️ Orbite terrestre", desc: "Fais 1 tour complet autour de la Terre sans t'écraser ni t'échapper ! (Astuce : vitesse ~3,4, angle 0°)" },
        { id: "high", label: "2. 📡 Haute orbite", desc: "Fais 1 tour complet en atteignant une haute altitude (apogée ≥ 1 400 km) !" },
        { id: "moon", label: "3. 🌕 Survol lunaire", desc: "Traverse la zone lumineuse de la Lune ! (Astuce : vitesse ~4,3–4,6 ou +Poussée !)" },
        { id: "escape", label: "4. 🚀 Libération", desc: "Échappe complètement à la gravité de la Terre vers l'espace profond !" }
      ]
    }
  };
  var T = function () { return TXT[isFr() ? "fr" : "en"]; };

  var angIn = document.getElementById("orb-ang");
  var spdIn = document.getElementById("orb-spd");
  var angV = document.getElementById("orb-ang-v");
  var spdV = document.getElementById("orb-spd-v");
  var angLbl = document.getElementById("orb-ang-lbl");
  var spdLbl = document.getElementById("orb-spd-lbl");
  var btnLaunch = document.getElementById("orb-launch");
  var btnReset = document.getElementById("orb-reset");
  var btnBoost = document.getElementById("orb-boost");
  var btnRetro = document.getElementById("orb-retro");
  var missionBar = document.getElementById("orb-missions");
  var missionDesc = document.getElementById("orb-desc");
  var hudEl = document.getElementById("orb-hud");
  var stEl = document.getElementById("orb-status");

  var CX = 280, CY = 190, ER = 34, GM = 1050;
  var MOON_R = 158, MOON_SIZE = 13, MOON_GM = 75;
  var stars = [];
  for (var s = 0; s < 75; s++) {
    stars.push({ x: (s * 97) % 640, y: (s * 61) % 380, r: (s % 3 === 0 ? 1.6 : 0.9) });
  }

  var state = {
    missionIdx: 0,
    completed: {},
    flying: false,
    rx: CX, ry: CY - 88,
    vx: 0, vy: 0,
    fuel: 100,
    trail: [],
    totalAngle: 0,
    lastAng: 0,
    maxR: 88,
    moonAng: -0.35,
    moonHit: false,
    msg: "",
    msgOk: false
  };

  function getMoonPos() {
    return {
      x: CX + Math.cos(state.moonAng) * MOON_R,
      y: CY + Math.sin(state.moonAng) * MOON_R
    };
  }

  function resetPad() {
    state.flying = false;
    state.rx = CX;
    state.ry = CY - 88;
    state.vx = 0;
    state.vy = 0;
    state.fuel = 100;
    state.trail = [];
    state.totalAngle = 0;
    state.maxR = 88;
    state.moonAng = -0.35;
    state.moonHit = false;
    state.msg = T().ready;
    state.msgOk = false;
    updateUI();
  }

  function completeMission(winText) {
    var m = T().missions[state.missionIdx];
    state.completed[m.id] = true;
    var count = Object.keys(state.completed).length;
    var extra = "";
    if (count >= 2 && window.HodderNet && window.HodderNet.markStar) {
      window.HodderNet.markStar("rocket-launch-sim");
      if (window.HodderNet.celebrate) window.HodderNet.celebrate();
      extra = T().starWon;
    }
    state.msg = winText + " (" + count + "/4)" + extra;
    state.msgOk = true;
    updateUI();
  }

  function applyBurn(dir) {
    if (!state.flying || state.fuel < 15) return;
    var sp = Math.sqrt(state.vx * state.vx + state.vy * state.vy);
    if (sp < 0.01) return;
    var dv = 0.42 * dir;
    state.vx += (state.vx / sp) * dv;
    state.vy += (state.vy / sp) * dv;
    state.fuel = Math.max(0, state.fuel - 20);
    updateUI();
  }

  function updateUI() {
    var t = T();
    if (angLbl) angLbl.textContent = t.angLbl;
    if (spdLbl) spdLbl.textContent = t.spdLbl;
    if (angV) angV.textContent = angIn.value + "°";
    if (spdV) spdV.textContent = Number(spdIn.value).toFixed(1);
    if (btnLaunch) btnLaunch.textContent = t.launch;
    if (btnReset) btnReset.textContent = t.reset;
    if (btnBoost) btnBoost.textContent = t.boost;
    if (btnRetro) btnRetro.textContent = t.retro;

    if (missionBar) {
      missionBar.innerHTML = "";
      t.missions.forEach(function (m, idx) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "game-pill" + (idx === state.missionIdx ? " active" : "");
        b.textContent = (state.completed[m.id] ? "✅ " : "") + m.label;
        b.addEventListener("click", function () {
          state.missionIdx = idx;
          resetPad();
        });
        missionBar.appendChild(b);
      });
    }
    if (missionDesc) missionDesc.textContent = t.missions[state.missionIdx].desc;

    var dx = state.rx - CX, dy = state.ry - CY;
    var r = Math.sqrt(dx * dx + dy * dy);
    var altKm = Math.max(0, Math.round((r - ER) * 14));
    var sp = Math.sqrt(state.vx * state.vx + state.vy * state.vy);
    var spdKms = (sp * 2.25).toFixed(1);
    var orbPct = Math.min(100, Math.round((state.totalAngle / (Math.PI * 2)) * 100));
    if (hudEl) {
      hudEl.textContent = t.hud
        .replace("{alt}", altKm)
        .replace("{spd}", spdKms)
        .replace("{fuel}", state.fuel)
        .replace("{orb}", orbPct);
    }
    if (stEl) {
      stEl.textContent = state.msg;
      stEl.style.color = state.msgOk ? "#16a34a" : "";
    }
  }

  function stepPhysics() {
    if (!state.flying) return;
    state.moonAng += 0.0045;
    var moon = getMoonPos();

    /* Sub-step for smooth accurate gravity */
    for (var k = 0; k < 2; k++) {
      var dx = CX - state.rx, dy = CY - state.ry;
      var r2 = dx * dx + dy * dy, r = Math.sqrt(r2);
      var mdx = moon.x - state.rx, mdy = moon.y - state.ry;
      var mr2 = mdx * mdx + mdy * mdy, mr = Math.sqrt(mr2);

      if (r <= ER + 3) {
        state.flying = false;
        state.msg = T().crash;
        state.msgOk = false;
        updateUI();
        return;
      }
      if (mr <= MOON_SIZE + 26) {
        state.moonHit = true;
        if (T().missions[state.missionIdx].id === "moon") {
          completeMission(T().winMoon);
        }
      }
      if (r > 330) {
        state.flying = false;
        if (T().missions[state.missionIdx].id === "escape") {
          completeMission(T().winEscape);
        } else {
          state.msg = T().escapeNotGoal;
          state.msgOk = false;
          updateUI();
        }
        return;
      }

      var a = GM / r2;
      var ma = MOON_GM / Math.max(400, mr2);
      state.vx += ((dx / r) * a + (mdx / Math.max(1, mr)) * ma) * 0.5;
      state.vy += ((dy / r) * a + (mdy / Math.max(1, mr)) * ma) * 0.5;
      state.rx += state.vx * 0.5;
      state.ry += state.vy * 0.5;
      if (r > state.maxR) state.maxR = r;
    }

    state.trail.push([state.rx, state.ry]);
    if (state.trail.length > 320) state.trail.shift();

    var curAng = Math.atan2(state.ry - CY, state.rx - CX);
    var dAng = curAng - state.lastAng;
    if (dAng > Math.PI) dAng -= Math.PI * 2;
    if (dAng < -Math.PI) dAng += Math.PI * 2;
    state.totalAngle += Math.abs(dAng);
    state.lastAng = curAng;

    var curMission = T().missions[state.missionIdx].id;
    if (state.totalAngle >= Math.PI * 2) {
      if (curMission === "leo" && !state.completed.leo) {
        completeMission(T().winOrbit);
      } else if (curMission === "high" && !state.completed.high && (state.maxR - ER) * 14 >= 1400) {
        completeMission(T().winHigh);
      }
    }
    updateUI();
  }

  function drawPreview() {
    if (state.flying) return;
    var rad = (Number(angIn.value) * Math.PI) / 180;
    var sp = Number(spdIn.value);
    var px = CX, py = CY - 88;
    var pvx = Math.cos(rad) * sp, pvy = Math.sin(rad) * sp;
    ctx.strokeStyle = "rgba(250, 204, 21, 0.45)";
    ctx.setLineDash([5, 5]);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(px, py);
    for (var i = 0; i < 65; i++) {
      var dx = CX - px, dy = CY - py, r2 = dx * dx + dy * dy, r = Math.sqrt(r2);
      if (r <= ER + 3 || r > 330) break;
      var a = GM / r2;
      pvx += (dx / r) * a;
      pvy += (dy / r) * a;
      px += pvx;
      py += pvy;
      ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.setLineDash([]);
  }

  function draw() {
    var W = canvas.width, H = canvas.height;
    ctx.fillStyle = "#060b18";
    ctx.fillRect(0, 0, W, H);

    /* Stars */
    ctx.fillStyle = "rgba(255,255,255,0.7)";
    for (var i = 0; i < stars.length; i++) {
      ctx.beginPath();
      ctx.arc(stars[i].x, stars[i].y, stars[i].r, 0, Math.PI * 2);
      ctx.fill();
    }

    /* Moon orbit ring & Moon */
    ctx.strokeStyle = "rgba(148,163,184,0.16)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(CX, CY, MOON_R, 0, Math.PI * 2);
    ctx.stroke();

    var moon = getMoonPos();
    /* Moon flyby capture zone */
    ctx.strokeStyle = T().missions[state.missionIdx].id === "moon" ? "rgba(56,189,248,0.65)" : "rgba(148,163,184,0.2)";
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.arc(moon.x, moon.y, MOON_SIZE + 24, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "#cbd5e1";
    ctx.beginPath();
    ctx.arc(moon.x, moon.y, MOON_SIZE, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#94a3b8";
    ctx.beginPath(); ctx.arc(moon.x - 4, moon.y - 3, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(moon.x + 4, moon.y + 4, 2.5, 0, Math.PI * 2); ctx.fill();

    /* Earth atmosphere glow + planet */
    var glow = ctx.createRadialGradient(CX, CY, ER, CX, CY, ER + 14);
    glow.addColorStop(0, "rgba(56,189,248,0.45)");
    glow.addColorStop(1, "rgba(56,189,248,0)");
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(CX, CY, ER + 14, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = "#2563eb";
    ctx.beginPath(); ctx.arc(CX, CY, ER, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#22c55e";
    ctx.beginPath(); ctx.arc(CX - 9, CY - 8, 11, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(CX + 12, CY + 9, 9, 0, Math.PI * 2); ctx.fill();

    /* Predicted arc before launch */
    drawPreview();

    /* Flight trail */
    if (state.trail.length > 1) {
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(state.trail[0][0], state.trail[0][1]);
      for (var t = 1; t < state.trail.length; t++) ctx.lineTo(state.trail[t][0], state.trail[t][1]);
      ctx.stroke();
    }

    /* Rocket icon */
    ctx.save();
    ctx.translate(state.rx, state.ry);
    var rot = state.flying ? Math.atan2(state.vy, state.vx) : (Number(angIn.value) * Math.PI) / 180;
    ctx.rotate(rot);
    ctx.fillStyle = "#facc15";
    ctx.beginPath();
    ctx.moveTo(9, 0);
    ctx.lineTo(-6, -5);
    ctx.lineTo(-4, 0);
    ctx.lineTo(-6, 5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function loop() {
    stepPhysics();
    draw();
    requestAnimationFrame(loop);
  }

  if (angIn) angIn.addEventListener("input", updateUI);
  if (spdIn) spdIn.addEventListener("input", updateUI);
  if (btnReset) btnReset.addEventListener("click", resetPad);
  if (btnBoost) btnBoost.addEventListener("click", function () { applyBurn(1); });
  if (btnRetro) btnRetro.addEventListener("click", function () { applyBurn(-1); });
  if (btnLaunch) {
    btnLaunch.addEventListener("click", function () {
      resetPad();
      var rad = (Number(angIn.value) * Math.PI) / 180;
      var sp = Number(spdIn.value);
      state.vx = Math.cos(rad) * sp;
      state.vy = Math.sin(rad) * sp;
      state.lastAng = Math.atan2(state.ry - CY, state.rx - CX);
      state.flying = true;
      state.msg = T().flying;
      updateUI();
    });
  }
  window.addEventListener("hoddernet:langchange", updateUI);

  resetPad();
  requestAnimationFrame(loop);
})();
