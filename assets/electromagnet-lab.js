/* HodderNet Electromagnet & Faraday Physics Lab v3.0 (100% Offline, Bilingual EN / FR-CA)
   Features:
   - Draggable 360° Compass following true 2D dipole field vectors
   - Sprinkle Iron Filings mode (110 filings snapping to live dipole arcs)
   - Animated electron flow + coil Joule heat glow
   - Mixed-material lift-and-drop physics bench (paperclips, steel nuts, aluminum can, copper penny, wood)
   - Tab 2: Faraday's Electromagnetic Induction Generator (drag a bar magnet through a coil to light a bulb!)
*/
(function () {
  var canvas = document.getElementById("em-canvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");

  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };
  var isMuted = function () {
    try { return localStorage.getItem("hoddernet-sfx") === "off"; } catch (e) { return false; }
  };

  var TXT = {
    en: {
      tabBench: "🧲 Electromagnet Bench",
      tabFaraday: "💡 Faraday Generator",
      lVolt: "🔋 Battery Voltage:",
      lCoils: "🌀 Copper Coil Turns:",
      pwrOn: "⚡ Power: ON",
      pwrOff: "⏻ Power: OFF (Drop!)",
      coreIron: "🔩 Core: Iron Nail (Strong!)",
      coreWood: "🪵 Core: Wood (Weak)",
      filOn: "✨ Iron Filings: ON",
      filOff: "✨ Iron Filings: OFF",
      flipBtn: "🔄 Flip Polarity (+ / −)",
      hudBench: "Field: {g} mT · Lifted: {c}/8 magnetic · Coil Temp: {temp}°C · Poles: {p}",
      hudFaraday: "Induced Voltage: {v} V · Bulb Brightness: {b}% · Drag the magnet fast through the coil!",
      tipBench: "🧲 Drag the Compass around the nail, sprinkle Iron Filings, toggle Power to lift & drop magnetic metals (notice why Aluminum & Copper stay down!), and try Tab 2!",
      tipFaraday: "💡 Michael Faraday's Law: Drag the Bar Magnet back & forth through the copper coil! Moving faster generates MORE electricity — stopping drops power to 0 V!",
      nonMag: "😮 {name} is NOT ferromagnetic — even though aluminum & copper are metals, magnets only pull iron, steel, nickel & cobalt!",
      starWon: " 🏆 MASTER ELECTROMAGNET ENGINEER! ⭐ Star earned!",
      mLift: "📎 Lift 6+ Items",
      mComp: "🧭 Drag/Flip Compass",
      mFil: "✨ Filings or Core",
      mFar: "💡 Light Faraday Bulb",
      dragComp: "Drag me!",
      dragMag: "⬅️ Drag magnet through coil! ➡️"
    },
    fr: {
      tabBench: "🧲 Banc électroaimant",
      tabFaraday: "💡 Générateur de Faraday",
      lVolt: "🔋 Tension pile :",
      lCoils: "🌀 Tours de bobine :",
      pwrOn: "⚡ Courant : OUI",
      pwrOff: "⏻ Courant : COUPÉ (Lâcher !)",
      coreIron: "🔩 Noyau : Clou en fer (Fort !)",
      coreWood: "🪵 Noyau : Bois (Faible)",
      filOn: "✨ Limaille de fer : OUI",
      filOff: "✨ Limaille de fer : NON",
      flipBtn: "🔄 Inverser la polarité (+ / −)",
      hudBench: "Champ : {g} mT · Soulevés : {c}/8 · Temp. bobine : {temp} °C · Pôles : {p}",
      hudFaraday: "Tension induite : {v} V · Ampoule : {b} % · Glisse l'aimant vite dans la bobine !",
      tipBench: "🧲 Glisse la boussole autour du clou, saupoudre de la limaille de fer, coupe le courant pour faire tomber les objets et découvre pourquoi l'aluminium et le cuivre ne collent pas !",
      tipFaraday: "💡 Loi de Faraday : Glisse l'aimant de gauche à droite dans la bobine ! Plus tu bouges vite, plus l'ampoule brille — si tu t'arrêtes, le courant tombe à 0 V !",
      nonMag: "😮 {name} n'est PAS ferromagnétique — même si l'aluminium et le cuivre sont des métaux, l'aimant n'attire que le fer, l'acier, le nickel et le cobalt !",
      starWon: " 🏆 MAÎTRE DE L'ÉLECTROMAGNÉTISME ! ⭐ Étoile gagnée !",
      mLift: "📎 Soulever 6+ objets",
      mComp: "🧭 Boussole",
      mFil: "✨ Limaille ou noyau",
      mFar: "💡 Allumer l'ampoule",
      dragComp: "Glisse-moi !",
      dragMag: "⬅️ Glisse l'aimant dans la bobine ! ➡️"
    }
  };
  var T = function () { return TXT[isFr() ? "fr" : "en"]; };

  var tabsEl = document.getElementById("em-tabs");
  var mBar = document.getElementById("em-missions");
  var hudEl = document.getElementById("em-hud");
  var infoEl = document.getElementById("em-info");
  var benchCtrls = document.getElementById("em-bench-ctrls");
  var slVolt = document.getElementById("em-volt");
  var slCoils = document.getElementById("em-coils");
  var lVolt = document.getElementById("em-volt-l");
  var lCoils = document.getElementById("em-coils-l");
  var vVolt = document.getElementById("em-volt-v");
  var vCoils = document.getElementById("em-coils-v");
  var btnPwr = document.getElementById("em-power");
  var btnCore = document.getElementById("em-core");
  var btnFil = document.getElementById("em-filings");
  var btnFlip = document.getElementById("em-flip");

  /* Web Audio subtle clink & generator ping */
  var ac = null;
  function playClink(freq) {
    if (isMuted()) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === "suspended") ac.resume();
      var o = ac.createOscillator(), g = ac.createGain();
      o.type = "triangle";
      o.frequency.setValueAtTime(freq || 1180, ac.currentTime);
      o.frequency.exponentialRampToValueAtTime((freq || 1180) * 0.6, ac.currentTime + 0.08);
      g.gain.setValueAtTime(0.06, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.09);
      o.connect(g); g.connect(ac.destination);
      o.start(); o.stop(ac.currentTime + 0.095);
    } catch (e) {}
  }

  /* 110 Iron Filings */
  var FILINGS = [];
  for (var fi = 0; fi < 110; fi++) {
    FILINGS.push({
      x: 115 + (fi % 11) * 44 + ((fi * 17) % 15 - 7),
      y: 34 + Math.floor(fi / 11) * 23 + ((fi * 13) % 9 - 4),
      ang: (fi * 1.7) % Math.PI
    });
  }

  /* Mixed-Material Workbench Objects */
  var OBJECTS = [
    { id: "c1", kind: "clip", mag: true, thr: 0.10, bx: 185, x: 185, y: 294, vy: 0, tx: 225, ty: 158, stuck: false, en: "Paperclip", fr: "Trombone" },
    { id: "c2", kind: "clip", mag: true, thr: 0.16, bx: 218, x: 218, y: 296, vy: 0, tx: 248, ty: 162, stuck: false, en: "Paperclip", fr: "Trombone" },
    { id: "c3", kind: "clip", mag: true, thr: 0.24, bx: 252, x: 252, y: 292, vy: 0, tx: 272, ty: 160, stuck: false, en: "Paperclip", fr: "Trombone" },
    { id: "c4", kind: "clip", mag: true, thr: 0.34, bx: 288, x: 288, y: 295, vy: 0, tx: 298, ty: 162, stuck: false, en: "Paperclip", fr: "Trombone" },
    { id: "c5", kind: "clip", mag: true, thr: 0.44, bx: 324, x: 324, y: 293, vy: 0, tx: 325, ty: 158, stuck: false, en: "Paperclip", fr: "Trombone" },
    { id: "c6", kind: "clip", mag: true, thr: 0.54, bx: 358, x: 358, y: 295, vy: 0, tx: 348, ty: 156, stuck: false, en: "Paperclip", fr: "Trombone" },
    { id: "n1", kind: "nut", mag: true, thr: 0.62, bx: 400, x: 400, y: 292, vy: 0, tx: 262, ty: 174, stuck: false, en: "Steel Nut", fr: "Écrou en acier" },
    { id: "n2", kind: "nut", mag: true, thr: 0.72, bx: 438, x: 438, y: 292, vy: 0, tx: 312, ty: 174, stuck: false, en: "Steel Nut", fr: "Écrou en acier" },
    { id: "al", kind: "can", mag: false, thr: 9, bx: 492, x: 492, y: 286, vy: 0, tx: 492, ty: 286, stuck: false, en: "Aluminum Can", fr: "Canette d'aluminium" },
    { id: "cu", kind: "coin", mag: false, thr: 9, bx: 542, x: 542, y: 294, vy: 0, tx: 542, ty: 294, stuck: false, en: "Copper Penny", fr: "Pièce en cuivre" },
    { id: "wd", kind: "wood", mag: false, thr: 9, bx: 586, x: 586, y: 290, vy: 0, tx: 586, ty: 290, stuck: false, en: "Wood Block", fr: "Bloc de bois" }
  ];

  var state = {
    mode: "bench", // "bench" | "faraday"
    volt: 6,
    coils: 25,
    power: true,
    iron: true,
    filings: false,
    pol: 1,
    temp: 22,
    compX: 540,
    compY: 112,
    compAng: 0,
    draggingComp: false,
    // Faraday Generator state
    magX: 165,
    magY: 212,
    prevMagX: 165,
    draggingMag: false,
    emf: 0,
    bulbGlow: 0,
    customNote: "",
    done: { lift: false, comp: false, fil: false, far: false },
    starred: false,
    t: 0
  };

  function getStrength() {
    if (!state.power || state.volt <= 0) return 0;
    var coreMult = state.iron ? 1.0 : 0.18;
    return (state.volt / 12) * (state.coils / 60) * coreMult;
  }

  /* 2D Magnetic Dipole Field at (x, y) from poles at (190, 128) and (370, 128) */
  function fieldAngleAt(x, y) {
    var nx = state.pol > 0 ? 190 : 370, ny = 128;
    var sx = state.pol > 0 ? 370 : 190, sy = 128;
    var dx1 = x - nx, dy1 = y - ny, r1 = Math.pow(dx1 * dx1 + dy1 * dy1 + 400, 1.5);
    var dx2 = x - sx, dy2 = y - sy, r2 = Math.pow(dx2 * dx2 + dy2 * dy2 + 400, 1.5);
    var bx = dx1 / r1 - dx2 / r2;
    var by = dy1 / r1 - dy2 / r2;
    return Math.atan2(by, bx);
  }

  function liftedCount() {
    var c = 0;
    OBJECTS.forEach(function (o) { if (o.stuck) c++; });
    return c;
  }

  function checkGoals() {
    if (liftedCount() >= 6) state.done.lift = true;
    var all = state.done.lift && state.done.comp && state.done.fil && state.done.far;
    if (all && !state.starred) {
      state.starred = true;
      if (window.HodderNet && window.HodderNet.markStar) {
        window.HodderNet.markStar("electricity-magnets");
      }
    }
    return all;
  }

  function updateUI() {
    var tr = T();
    var all = checkGoals();
    if (tabsEl) {
      tabsEl.innerHTML =
        '<button class="game-pill' + (state.mode === "bench" ? " active" : "") + '" type="button" data-tab="bench">' + tr.tabBench + "</button>" +
        '<button class="game-pill' + (state.mode === "faraday" ? " active" : "") + '" type="button" data-tab="faraday">' + tr.tabFaraday + "</button>";
      tabsEl.querySelectorAll("[data-tab]").forEach(function (b) {
        b.addEventListener("click", function () {
          state.mode = b.getAttribute("data-tab");
          state.customNote = "";
          updateUI();
        });
      });
    }
    if (benchCtrls) benchCtrls.style.display = state.mode === "bench" ? "" : "none";
    if (lVolt) lVolt.textContent = tr.lVolt;
    if (lCoils) lCoils.textContent = tr.lCoils;
    if (vVolt) vVolt.textContent = state.volt + " V";
    if (vCoils) vCoils.textContent = state.coils;
    if (btnPwr) { btnPwr.textContent = state.power ? tr.pwrOn : tr.pwrOff; btnPwr.classList.toggle("active", state.power); }
    if (btnCore) { btnCore.textContent = state.iron ? tr.coreIron : tr.coreWood; btnCore.classList.toggle("active", state.iron); }
    if (btnFil) { btnFil.textContent = state.filings ? tr.filOn : tr.filOff; btnFil.classList.toggle("active", state.filings); }
    if (btnFlip) btnFlip.textContent = tr.flipBtn;

    if (mBar) {
      mBar.innerHTML = "";
      [
        [state.done.lift, tr.mLift],
        [state.done.comp, tr.mComp],
        [state.done.fil, tr.mFil],
        [state.done.far, tr.mFar]
      ].forEach(function (it) {
        var sp = document.createElement("span");
        sp.className = "game-pill" + (it[0] ? " active" : "");
        sp.textContent = (it[0] ? "✅ " : "⬜ ") + it[1];
        mBar.appendChild(sp);
      });
    }

    if (infoEl) {
      var base = state.customNote || (state.mode === "bench" ? tr.tipBench : tr.tipFaraday);
      infoEl.textContent = base + (all ? tr.starWon : "");
    }
  }

  /* Controls */
  if (slVolt) slVolt.addEventListener("input", function () { state.volt = Number(slVolt.value); state.customNote = ""; updateUI(); });
  if (slCoils) slCoils.addEventListener("input", function () { state.coils = Number(slCoils.value); state.customNote = ""; updateUI(); });
  if (btnPwr) btnPwr.addEventListener("click", function () { state.power = !state.power; playClink(state.power ? 620 : 280); updateUI(); });
  if (btnCore) btnCore.addEventListener("click", function () { state.iron = !state.iron; state.done.fil = true; updateUI(); });
  if (btnFil) btnFil.addEventListener("click", function () { state.filings = !state.filings; state.done.fil = true; updateUI(); });
  if (btnFlip) btnFlip.addEventListener("click", function () { state.pol *= -1; if (getStrength() > 0) state.done.comp = true; updateUI(); });

  /* Pointer interactions (Drag Compass / Tap Non-Magnetic Object / Drag Faraday Magnet) */
  function canvasPt(e) {
    var r = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - r.left) * (canvas.width / r.width),
      y: (e.clientY - r.top) * (canvas.height / r.height)
    };
  }
  canvas.addEventListener("pointerdown", function (e) {
    var p = canvasPt(e);
    if (state.mode === "bench") {
      if (Math.hypot(p.x - state.compX, p.y - state.compY) <= 44) {
        state.draggingComp = true;
        canvas.setPointerCapture && canvas.setPointerCapture(e.pointerId);
        return;
      }
      // Check tap on non-magnetic objects for fun science explanation
      OBJECTS.forEach(function (o) {
        if (!o.mag && Math.hypot(p.x - o.x, p.y - o.y) <= 28) {
          state.customNote = T().nonMag.replace("{name}", isFr() ? o.fr : o.en);
          playClink(340);
          updateUI();
        }
      });
    } else {
      if (Math.abs(p.x - state.magX) <= 68 && Math.abs(p.y - state.magY) <= 36) {
        state.draggingMag = true;
        canvas.setPointerCapture && canvas.setPointerCapture(e.pointerId);
      }
    }
  });
  canvas.addEventListener("pointermove", function (e) {
    var p = canvasPt(e);
    if (state.draggingComp) {
      state.compX = Math.max(46, Math.min(canvas.width - 46, p.x));
      state.compY = Math.max(46, Math.min(245, p.y));
      if (!state.done.comp) { state.done.comp = true; updateUI(); }
    } else if (state.draggingMag) {
      state.magX = Math.max(80, Math.min(canvas.width - 80, p.x));
    }
  });
  window.addEventListener("pointerup", function () {
    state.draggingComp = false;
    state.draggingMag = false;
  });

  document.addEventListener("hoddernet:langchange", updateUI);
  window.addEventListener("hoddernet:langchange", updateUI);

  function drawBench() {
    var W = canvas.width, H = canvas.height;
    var str = getStrength();
    var mx = 280, my = 128;

    /* Thermal Joule Heating */
    var targetTemp = 22 + (state.power ? (state.volt / 12) * (state.coils / 60) * 68 : 0);
    state.temp += (targetTemp - state.temp) * 0.04;

    /* Workbench surface */
    ctx.fillStyle = "#451a03";
    ctx.fillRect(0, 272, W, H - 272);
    ctx.fillStyle = "#78350f";
    ctx.fillRect(0, 270, W, 6);

    /* Iron Filings Layer */
    if (state.filings) {
      FILINGS.forEach(function (f) {
        var targetA = str > 0.03 ? fieldAngleAt(f.x, f.y) : f.ang;
        var diff = targetA - f.ang;
        while (diff > Math.PI / 2) diff -= Math.PI;
        while (diff < -Math.PI / 2) diff += Math.PI;
        f.ang += diff * (str > 0.03 ? 0.16 : 0.0);
        ctx.strokeStyle = str > 0.03 ? "rgba(226,232,240,0.75)" : "rgba(148,163,184,0.45)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(f.x - Math.cos(f.ang) * 7, f.y - Math.sin(f.ang) * 7);
        ctx.lineTo(f.x + Math.cos(f.ang) * 7, f.y + Math.sin(f.ang) * 7);
        ctx.stroke();
      });
    }

    /* Field Lines */
    if (str > 0.02) {
      var rings = Math.max(1, Math.round(str * 5));
      for (var r = 1; r <= rings; r++) {
        ctx.strokeStyle = "rgba(56, 189, 248, " + (0.16 + str * 0.42) + ")";
        ctx.lineWidth = 2;
        ctx.setLineDash([7, 5]);
        ctx.lineDashOffset = -state.t * 22 * state.pol;
        ctx.beginPath();
        ctx.ellipse(mx, my, 98 + r * 22, 30 + r * 18, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.setLineDash([]);
    }

    /* Wires + Animated Electrons */
    var wireActive = state.power && state.volt > 0;
    ctx.strokeStyle = wireActive ? "#f59e0b" : "#475569";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(74, 92); ctx.lineTo(74, 48); ctx.lineTo(200, 48); ctx.lineTo(200, my - 16);
    ctx.moveTo(74, 168); ctx.lineTo(74, 212); ctx.lineTo(360, 212); ctx.lineTo(360, my + 16);
    ctx.stroke();

    if (wireActive) {
      var eSpeed = (state.volt / 12) * 3.2 * state.pol;
      ctx.fillStyle = "#38bdf8";
      for (var ei = 0; ei < 8; ei++) {
        var frac = ((ei / 8) + (state.t * 0.08 * eSpeed) % 1 + 1) % 1;
        var ex = 74 + frac * 126;
        ctx.beginPath(); ctx.arc(ex, 48, 4, 0, Math.PI * 2); ctx.fill();
        var ex2 = 360 - frac * 286;
        ctx.beginPath(); ctx.arc(ex2, 212, 4, 0, Math.PI * 2); ctx.fill();
      }
    }

    /* Battery */
    ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect ? ctx.roundRect(40, 92, 68, 76, 10) : ctx.rect(40, 92, 68, 76); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#facc15"; ctx.font = "bold 15px system-ui"; ctx.textAlign = "center";
    ctx.fillText(state.power ? (state.volt + " V") : "OFF", 74, 136);
    ctx.fillStyle = state.pol > 0 ? "#ef4444" : "#38bdf8";
    ctx.fillText(state.pol > 0 ? "+" : "−", 74, 112);
    ctx.fillStyle = state.pol > 0 ? "#38bdf8" : "#ef4444";
    ctx.fillText(state.pol > 0 ? "−" : "+", 74, 158);

    /* Core (Iron Nail or Wood) */
    ctx.fillStyle = state.iron ? "#94a3b8" : "#b45309";
    ctx.fillRect(174, my - 15, 212, 30);
    ctx.fillStyle = state.iron ? "#cbd5e1" : "#92400e";
    ctx.fillRect(166, my - 23, 10, 46);
    if (str > 0.04) {
      ctx.font = "bold 14px system-ui";
      ctx.fillStyle = state.pol > 0 ? "#ef4444" : "#38bdf8";
      ctx.fillText(state.pol > 0 ? "N" : "S", 188, my + 5);
      ctx.fillStyle = state.pol > 0 ? "#38bdf8" : "#ef4444";
      ctx.fillText(state.pol > 0 ? "S" : "N", 372, my + 5);
    }

    /* Copper Coils (glow warmer as temp rises!) */
    var heatFrac = Math.max(0, Math.min(1, (state.temp - 25) / 65));
    var coilColor = heatFrac > 0.45 ? "#fb923c" : "#ea580c";
    var turns = Math.min(24, Math.max(5, Math.round(state.coils / 2.5)));
    ctx.strokeStyle = coilColor;
    ctx.lineWidth = 4;
    if (heatFrac > 0.35) { ctx.shadowColor = "#f97316"; ctx.shadowBlur = heatFrac * 16; }
    for (var ti = 0; ti < turns; ti++) {
      var cx = 200 + (ti / (turns - 1)) * 160;
      ctx.beginPath(); ctx.moveTo(cx, my - 20); ctx.lineTo(cx, my + 20); ctx.stroke();
    }
    ctx.shadowBlur = 0;

    /* Physics Objects (Lift / Stick / Drop & Bounce) */
    var prevLift = liftedCount();
    OBJECTS.forEach(function (o) {
      if (o.mag && str >= o.thr) {
        if (!o.stuck) { o.stuck = true; playClink(900 + Math.random() * 450); }
        o.x += (o.tx - o.x) * 0.22;
        o.y += (o.ty - o.y) * 0.22;
        o.vy = 0;
      } else {
        o.stuck = false;
        o.x += (o.bx - o.x) * 0.08;
        o.vy += 0.65;
        o.y += o.vy;
        var floorY = o.kind === "can" ? 284 : 294;
        if (o.y >= floorY) { o.y = floorY; o.vy = -o.vy * 0.28; if (Math.abs(o.vy) < 0.8) o.vy = 0; }
      }
      ctx.save();
      ctx.translate(o.x, o.y);
      if (o.kind === "clip") {
        ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.roundRect ? ctx.roundRect(-8, -5, 16, 10, 5) : ctx.rect(-8, -5, 16, 10); ctx.stroke();
      } else if (o.kind === "nut") {
        ctx.fillStyle = "#94a3b8"; ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.arc(0, 0, 4, 0, Math.PI * 2); ctx.fill();
      } else if (o.kind === "can") {
        ctx.fillStyle = "#ef4444"; ctx.fillRect(-11, -16, 22, 28);
        ctx.fillStyle = "#e2e8f0"; ctx.fillRect(-11, -18, 22, 4);
        ctx.fillStyle = "#fff"; ctx.font = "bold 9px system-ui"; ctx.textAlign = "center"; ctx.fillText("Al", 0, 2);
      } else if (o.kind === "coin") {
        ctx.fillStyle = "#d97706"; ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#fef3c7"; ctx.font = "bold 9px system-ui"; ctx.textAlign = "center"; ctx.fillText("Cu", 0, 3);
      } else {
        ctx.fillStyle = "#a16207"; ctx.fillRect(-12, -10, 24, 20);
      }
      ctx.restore();
    });
    if (liftedCount() !== prevLift) updateUI();

    /* Draggable Compass */
    var targetAng = str > 0.03 ? fieldAngleAt(state.compX, state.compY) : -Math.PI / 2;
    var diffA = targetAng - state.compAng;
    while (diffA > Math.PI) diffA -= Math.PI * 2;
    while (diffA < -Math.PI) diffA += Math.PI * 2;
    state.compAng += diffA * 0.18;

    ctx.save();
    ctx.translate(state.compX, state.compY);
    ctx.fillStyle = "#1e293b";
    ctx.strokeStyle = state.draggingComp ? "#facc15" : "#38bdf8";
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(0, 0, 34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.rotate(state.compAng);
    ctx.fillStyle = "#ef4444";
    ctx.beginPath(); ctx.moveTo(24, 0); ctx.lineTo(-4, -7); ctx.lineTo(-4, 7); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath(); ctx.moveTo(-24, 0); ctx.lineTo(4, -6); ctx.lineTo(4, 6); ctx.closePath(); ctx.fill();
    ctx.restore();
    ctx.fillStyle = "#bae6fd"; ctx.font = "bold 11px system-ui"; ctx.textAlign = "center";
    ctx.fillText("🧭 " + T().dragComp, state.compX, state.compY + 48);

    /* Live HUD */
    if (hudEl) {
      var mT = (str * 90).toFixed(1);
      var poles = str <= 0 ? "OFF" : (state.pol > 0 ? "N ◀───▶ S" : "S ◀───▶ N");
      hudEl.textContent = T().hudBench
        .replace("{g}", mT)
        .replace("{c}", liftedCount())
        .replace("{temp}", Math.round(state.temp))
        .replace("{p}", poles);
    }
  }

  function drawFaraday() {
    var W = canvas.width, H = canvas.height;
    /* Faraday's Law: EMF proportional to velocity of magnet near the coil (x=320) */
    var vx = state.magX - state.prevMagX;
    state.prevMagX = state.magX;
    var distCoil = Math.abs(state.magX - 320);
    var prox = Math.exp(-(distCoil * distCoil) / 14000);
    var instEmf = vx * prox * 0.95;
    state.emf += (instEmf - state.emf) * 0.25;
    var absV = Math.min(12, Math.abs(state.emf));
    state.bulbGlow += (Math.min(1, absV / 6) - state.bulbGlow) * 0.16;

    if (state.bulbGlow > 0.55 && !state.done.far) {
      state.done.far = true;
      playClink(880);
      updateUI();
    }

    /* Wires to Lightbulb & Galvanometer */
    ctx.strokeStyle = state.bulbGlow > 0.1 ? "#facc15" : "#475569";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(255, 168); ctx.lineTo(255, 86); ctx.lineTo(295, 86);
    ctx.moveTo(385, 168); ctx.lineTo(385, 86); ctx.lineTo(345, 86);
    ctx.stroke();

    /* Lightbulb */
    if (state.bulbGlow > 0.04) {
      var rg = ctx.createRadialGradient(320, 74, 8, 320, 74, 65);
      rg.addColorStop(0, "rgba(253,224,71," + (state.bulbGlow * 0.9) + ")");
      rg.addColorStop(1, "rgba(253,224,71,0)");
      ctx.fillStyle = rg;
      ctx.beginPath(); ctx.arc(320, 74, 65, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = state.bulbGlow > 0.15 ? "#fef08a" : "#334155";
    ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(320, 72, 24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#94a3b8"; ctx.fillRect(308, 94, 24, 14);

    /* Galvanometer dial on right */
    ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(520, 82, 42, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    var gAng = -Math.PI / 2 + Math.max(-1.1, Math.min(1.1, state.emf * 0.18));
    ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(520, 82); ctx.lineTo(520 + Math.cos(gAng) * 32, 82 + Math.sin(gAng) * 32); ctx.stroke();
    ctx.fillStyle = "#cbd5e1"; ctx.font = "bold 11px system-ui"; ctx.textAlign = "center";
    ctx.fillText("V", 520, 112);

    /* Copper Coil Tunnel (back half) */
    ctx.strokeStyle = "#9a3412"; ctx.lineWidth = 7;
    for (var k = 0; k < 10; k++) {
      var cx = 258 + k * 14;
      ctx.beginPath(); ctx.moveTo(cx, 166); ctx.lineTo(cx, 258); ctx.stroke();
    }

    /* Draggable Bar Magnet */
    ctx.fillStyle = "#ef4444"; ctx.fillRect(state.magX - 58, state.magY - 22, 58, 44);
    ctx.fillStyle = "#2563eb"; ctx.fillRect(state.magX, state.magY - 22, 58, 44);
    ctx.strokeStyle = state.draggingMag ? "#facc15" : "#e2e8f0"; ctx.lineWidth = 3;
    ctx.strokeRect(state.magX - 58, state.magY - 22, 116, 44);
    ctx.fillStyle = "#fff"; ctx.font = "bold 20px system-ui"; ctx.textAlign = "center";
    ctx.fillText("N", state.magX - 29, state.magY + 7);
    ctx.fillText("S", state.magX + 29, state.magY + 7);

    /* Copper Coil Tunnel (front loops over magnet) */
    ctx.strokeStyle = "#f97316"; ctx.lineWidth = 5;
    for (var k2 = 0; k2 < 10; k2++) {
      var cx2 = 258 + k2 * 14;
      ctx.beginPath(); ctx.moveTo(cx2 - 3, 166); ctx.lineTo(cx2 + 3, 258); ctx.stroke();
    }

    ctx.fillStyle = "#fde047"; ctx.font = "bold 13px system-ui"; ctx.textAlign = "center";
    ctx.fillText(T().dragMag, W / 2, 305);

    if (hudEl) {
      hudEl.textContent = T().hudFaraday
        .replace("{v}", absV.toFixed(1))
        .replace("{b}", Math.round(state.bulbGlow * 100));
    }
  }

  function loop() {
    state.t += 0.04;
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    if (state.mode === "bench") drawBench();
    else drawFaraday();
    requestAnimationFrame(loop);
  }

  updateUI();
  loop();
})();
