/* HodderNet Electromagnet & Compass Physics Lab v2.0 (100% Offline, Bilingual EN / FR-CA) */
(function () {
  var canvas = document.getElementById("em-canvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");

  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };

  var TXT = {
    en: {
      lVolt: "🔋 Battery Voltage:",
      lCoils: "🌀 Copper Coil Turns:",
      coreIron: "🔩 Core: Iron Nail (Strong!)",
      coreWood: "🪵 Core: Wood (Weak)",
      flipBtn: "🔄 Flip Battery Polarity (+ / −)",
      hud: "Magnetic Field: {g} mT | Paperclips Lifted: {c}/20 | Poles: {p}",
      tip: "🧲 Crank Voltage & Coils with an Iron Core to lift 12+ paperclips, flip polarity to spin the compass, and compare Wood vs. Iron for a ⭐ Star!",
      starWon: " 🏆 ELECTROMAGNET ENGINEER! ⭐ Star earned!",
      mLift: "📎 Lift 12+ Clips",
      mFlip: "🧭 Flip Compass",
      mCore: "🔩 Test Iron vs Wood"
    },
    fr: {
      lVolt: "🔋 Tension pile :",
      lCoils: "🌀 Tours de bobine :",
      coreIron: "🔩 Noyau : Clou en fer (Fort !)",
      coreWood: "🪵 Noyau : Bois (Faible)",
      flipBtn: "🔄 Inverser la polarité (+ / −)",
      hud: "Champ magnétique : {g} mT | Trombones soulevés : {c}/20 | Pôles : {p}",
      tip: "🧲 Augmente Tension et Tours avec le clou en fer pour soulever 12+ trombones, inverse la polarité pour tourner la boussole et compare Bois/Fer pour une ⭐ étoile !",
      starWon: " 🏆 INGÉNIEUR ÉLECTROAIMANT ! ⭐ Étoile gagnée !",
      mLift: "📎 12+ trombones",
      mFlip: "🧭 Inverser boussole",
      mCore: "🔩 Comparer Fer/Bois"
    }
  };
  var T = function () { return TXT[isFr() ? "fr" : "en"]; };

  var slVolt = document.getElementById("em-volt");
  var slCoils = document.getElementById("em-coils");
  var lVolt = document.getElementById("em-volt-l");
  var lCoils = document.getElementById("em-coils-l");
  var vVolt = document.getElementById("em-volt-v");
  var vCoils = document.getElementById("em-coils-v");
  var btnCore = document.getElementById("em-core");
  var btnFlip = document.getElementById("em-flip");
  var mBar = document.getElementById("em-missions");
  var hudEl = document.getElementById("em-hud");
  var infoEl = document.getElementById("em-info");

  var state = {
    volt: 3,
    coils: 15,
    iron: true,
    pol: 1, // +1 (N left, S right) or -1 (S left, N right)
    compassAng: 0,
    done: { lift: false, flip: false, core: false },
    t: 0
  };

  function getStrength() {
    var coreMult = state.iron ? 1.0 : 0.16;
    return (state.volt / 12) * (state.coils / 60) * coreMult; // 0..1
  }

  function getClips() {
    return Math.min(20, Math.round(getStrength() * 22));
  }

  function checkGoals() {
    if (getClips() >= 12) state.done.lift = true;
    var all = state.done.lift && state.done.flip && state.done.core;
    if (all && window.HodderNet && window.HodderNet.markStar) {
      window.HodderNet.markStar("electricity-magnets");
    }
    return all;
  }

  function updateUI() {
    var tr = T();
    var all = checkGoals();
    var clips = getClips();
    var mT = (getStrength() * 85).toFixed(1);
    var poles = state.volt === 0 ? "OFF" : (state.pol > 0 ? "N ◀───▶ S" : "S ◀───▶ N");

    if (lVolt) lVolt.textContent = tr.lVolt;
    if (lCoils) lCoils.textContent = tr.lCoils;
    if (vVolt) vVolt.textContent = state.volt + " V";
    if (vCoils) vCoils.textContent = state.coils;
    if (btnCore) {
      btnCore.textContent = state.iron ? tr.coreIron : tr.coreWood;
      btnCore.classList.toggle("active", state.iron);
    }
    if (btnFlip) btnFlip.textContent = tr.flipBtn;

    if (mBar) {
      mBar.innerHTML = "";
      [
        [state.done.lift, tr.mLift],
        [state.done.flip, tr.mFlip],
        [state.done.core, tr.mCore]
      ].forEach(function (item) {
        var sp = document.createElement("span");
        sp.className = "game-pill" + (item[0] ? " active" : "");
        sp.textContent = (item[0] ? "✅ " : "⬜ ") + item[1];
        mBar.appendChild(sp);
      });
    }

    if (hudEl) {
      hudEl.textContent = tr.hud
        .replace("{g}", mT)
        .replace("{c}", clips)
        .replace("{p}", poles);
    }
    if (infoEl) infoEl.textContent = tr.tip + (all ? tr.starWon : "");
  }

  if (slVolt) slVolt.addEventListener("input", function () { state.volt = Number(slVolt.value); updateUI(); });
  if (slCoils) slCoils.addEventListener("input", function () { state.coils = Number(slCoils.value); updateUI(); });
  if (btnCore) btnCore.addEventListener("click", function () {
    state.iron = !state.iron;
    state.done.core = true;
    updateUI();
  });
  if (btnFlip) btnFlip.addEventListener("click", function () {
    state.pol *= -1;
    if (state.volt > 0) state.done.flip = true;
    updateUI();
  });
  window.addEventListener("hoddernet:langchange", updateUI);

  function draw() {
    state.t += 0.04;
    var W = canvas.width, H = canvas.height;
    var str = getStrength();
    var clips = getClips();

    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, W, H);

    var mx = 270, my = 128;

    /* Magnetic Field Lines (ellipses around coil) */
    if (str > 0.02) {
      var rings = Math.max(1, Math.round(str * 6));
      for (var r = 1; r <= rings; r++) {
        ctx.strokeStyle = "rgba(56, 189, 248, " + (0.18 + str * 0.48) + ")";
        ctx.lineWidth = 2;
        ctx.setLineDash([7, 5]);
        ctx.lineDashOffset = -state.t * 18 * state.pol;
        ctx.beginPath();
        ctx.ellipse(mx, my, 95 + r * 20, 32 + r * 18, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.setLineDash([]);
    }

    /* Wires to Battery on left */
    ctx.strokeStyle = state.volt > 0 ? "#f59e0b" : "#475569";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(78, 95); ctx.lineTo(78, 52); ctx.lineTo(190, 52); ctx.lineTo(190, my - 16);
    ctx.moveTo(78, 170); ctx.lineTo(78, 210); ctx.lineTo(350, 210); ctx.lineTo(350, my + 16);
    ctx.stroke();

    /* Battery Pack */
    ctx.fillStyle = "#1e293b";
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(44, 95, 68, 76, 10); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#facc15";
    ctx.font = "bold 15px system-ui";
    ctx.textAlign = "center";
    ctx.fillText(state.volt + " V", 78, 138);
    ctx.fillStyle = state.pol > 0 ? "#ef4444" : "#38bdf8";
    ctx.fillText(state.pol > 0 ? "+" : "−", 78, 114);
    ctx.fillStyle = state.pol > 0 ? "#38bdf8" : "#ef4444";
    ctx.fillText(state.pol > 0 ? "−" : "+", 78, 160);

    /* Core (Iron Nail vs Wood Dowel) */
    ctx.fillStyle = state.iron ? "#94a3b8" : "#a16207";
    ctx.beginPath(); ctx.roundRect(mx - 108, my - 15, 216, 30, 8); ctx.fill();

    /* Copper Coil Wraps */
    var wraps = Math.max(4, Math.round(state.coils / 3));
    ctx.strokeStyle = "#ea580c";
    ctx.lineWidth = 4.5;
    for (var c = 0; c < wraps; c++) {
      var cx = (mx - 82) + (c / Math.max(1, wraps - 1)) * 164;
      ctx.beginPath();
      ctx.moveTo(cx, my - 21);
      ctx.lineTo(cx + 4, my + 21);
      ctx.stroke();
    }

    /* North / South Pole Labels */
    if (state.volt > 0) {
      ctx.font = "bold 16px system-ui";
      ctx.fillStyle = state.pol > 0 ? "#ef4444" : "#38bdf8";
      ctx.fillText(state.pol > 0 ? "N" : "S", mx - 122, my + 6);
      ctx.fillStyle = state.pol > 0 ? "#38bdf8" : "#ef4444";
      ctx.fillText(state.pol > 0 ? "S" : "N", mx + 122, my + 6);
    }

    /* Live Compass on right */
    var compX = 535, compY = 128;
    var targetAng = state.volt === 0 ? -Math.PI / 2 : (state.pol > 0 ? 0 : Math.PI);
    var diff = targetAng - state.compassAng;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    state.compassAng += diff * 0.14;

    ctx.fillStyle = "#1e293b";
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(compX, compY, 44, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.save();
    ctx.translate(compX, compY);
    ctx.rotate(state.compassAng);
    /* Red North needle */
    ctx.fillStyle = "#ef4444";
    ctx.beginPath(); ctx.moveTo(32, 0); ctx.lineTo(0, -7); ctx.lineTo(0, 7); ctx.closePath(); ctx.fill();
    /* White South needle */
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath(); ctx.moveTo(-32, 0); ctx.lineTo(0, -7); ctx.lineTo(0, 7); ctx.closePath(); ctx.fill();
    ctx.restore();
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "bold 11px system-ui";
    ctx.fillText(isFr() ? "🧭 Boussole" : "🧭 Compass", compX, compY + 60);

    /* 20 Paperclips below the magnet (lifted ones cling up!) */
    ctx.font = "16px system-ui";
    for (var k = 0; k < 20; k++) {
      var lifted = k < clips;
      var px = mx - 90 + (k % 10) * 20;
      var py = lifted ? (my + 36 + Math.floor(k / 10) * 18) : (H - 34 + Math.floor(k / 10) * 14);
      ctx.fillText("📎", px, py);
    }

    requestAnimationFrame(draw);
  }

  updateUI();
  requestAnimationFrame(draw);
})();
