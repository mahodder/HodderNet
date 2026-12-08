/* HodderNet Black Holes & Quantum Physics Lab (3 Interactive Experiments)
   100% Offline, Bilingual EN / FR-CA, Zero External Dependencies */
(function () {
  var bhCanvas = document.getElementById("bh-canvas");
  var dsCanvas = document.getElementById("ds-canvas");
  if (!bhCanvas || !dsCanvas) return;
  var bctx = bhCanvas.getContext("2d");
  var dctx = dsCanvas.getContext("2d");

  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };

  var TXT = {
    en: {
      tabs: ["🕳️ Black Hole & Time", "〰️ Double-Slit Quantum", "🐱 Superposition & Entanglement"],
      bhAim: "🔦 Photon Aim:",
      bhDist: "🧑‍🚀 Astronaut Distance:",
      bhFire: "🔦 Fire Photon",
      bhBurst: "✨ Fire 5 Photons",
      bhHud: "Time Rate: 1 Astronaut sec = {e} Earth sec | Tidal Stretch: {spag}",
      bhTip: "🕳️ Fire photons past the Black Hole to bend light (Gravitational Lensing!), or slide the Astronaut close to the Event Horizon to slow down TIME!",
      spagLow: "😌 Safe",
      spagMed: "😬 Pulling!",
      spagHigh: "🍝 SPAGHETTIFICATION!",
      dsFire1: "⚡ Fire 1 Electron",
      dsFire30: "🚀 Fire 30 Electrons",
      dsClear: "🧹 Clear Screen",
      dsDetOff: "👁️ Slit Detector: OFF (Wave Mode)",
      dsDetOn: "👁️ Slit Detector: ON (Observing!)",
      dsTipOff: "〰️ DETECTOR OFF: Unobserved electrons interfere with THEMSELVES like waves — building bright & dark stripes!",
      dsTipOn: "👁️ DETECTOR ON: Watching which slit each electron picks collapses the wave into 2 plain particle bands!",
      qSuper: "🌀 Put in Superposition",
      qMeasure: "👁️ Open Box (Measure!)",
      qEntangle: "🔗 Entangle Earth ↔ Mars Pair",
      qSuperState: "🌀 SUPERPOSITION! 50% 😺 Awake + 50% 😴 Asleep AT THE SAME TIME!",
      qAwake: "😺 WAVE COLLAPSED: Cat is AWAKE! (Total: {a} Awake / {s} Asleep)",
      qAsleep: "😴 WAVE COLLAPSED: Cat is ASLEEP! (Total: {a} Awake / {s} Asleep)",
      qEntWait: "🔗 Particles A (Earth) & B (Mars) are ENTANGLED in superposition — click Measure Earth to collapse BOTH!",
      qEntDone: "⚡ INSTANT CORRELATION! Earth collapsed to {ea} → Mars (225 million km away) snapped to {mb}!",
      starWon: " 🏆 QUANTUM PHYSICIST! ⭐ Star earned!"
    },
    fr: {
      tabs: ["🕳️ Trou noir et Temps", "〰️ Fentes de Young", "🐱 Superposition et Intrication"],
      bhAim: "🔦 Visée du photon :",
      bhDist: "🧑‍🚀 Distance astronaute :",
      bhFire: "🔦 Tirer 1 photon",
      bhBurst: "✨ Rafale 5 photons",
      bhHud: "Temps : 1 s astronaute = {e} s sur Terre | Marée : {spag}",
      bhTip: "🕳️ Tire des photons près du trou noir pour courber la lumière (lentille gravitationnelle !), ou approche l'astronaute de l'horizon pour ralentir le TEMPS !",
      spagLow: "😌 Calme",
      spagMed: "😬 Étirement !",
      spagHigh: "🍝 SPAGHETTIFICATION !",
      dsFire1: "⚡ Tirer 1 électron",
      dsFire30: "🚀 Tirer 30 électrons",
      dsClear: "🧹 Effacer l'écran",
      dsDetOff: "👁️ Détecteur : ÉTEINT (Onde)",
      dsDetOn: "👁️ Détecteur : ALLUMÉ (Observé !)",
      dsTipOff: "〰️ DÉTECTEUR ÉTEINT : Sans observation, chaque électron interfère comme une onde et crée des rayures !",
      dsTipOn: "👁️ DÉTECTEUR ALLUMÉ : Observer par quelle fente passe l'électron détruit l'onde et donne 2 bandes simples !",
      qSuper: "🌀 Mettre en superposition",
      qMeasure: "👁️ Ouvrir la boîte (Mesurer !)",
      qEntangle: "🔗 Intriquer Terre ↔ Mars",
      qSuperState: "🌀 SUPERPOSITION ! 50 % 😺 Éveillé + 50 % 😴 Endormi EN MÊME TEMPS !",
      qAwake: "😺 ONDE EFFONDRÉE : Le chat est ÉVEILLÉ ! ({a} Éveillé / {s} Endormi)",
      qAsleep: "😴 ONDE EFFONDRÉE : Le chat est ENDORMI ! ({a} Éveillé / {s} Endormi)",
      qEntWait: "🔗 Les particules A (Terre) et B (Mars) sont INTRIQUÉES — clique Mesurer pour effondrer LES DEUX !",
      qEntDone: "⚡ CORRÉLATION INSTANTANÉE ! Terre = {ea} → Mars (à 225 millions de km) = {mb} !",
      starWon: " 🏆 PHYSICIEN QUANTIQUE ! ⭐ Étoile gagnée !"
    }
  };
  var T = function () { return TXT[isFr() ? "fr" : "en"]; };

  var tabBar = document.getElementById("bhq-tabs");
  var panes = [
    document.getElementById("bhq-pane-0"),
    document.getElementById("bhq-pane-1"),
    document.getElementById("bhq-pane-2")
  ];

  /* Tab 1 refs */
  var slAim = document.getElementById("bh-aim");
  var slDist = document.getElementById("bh-dist");
  var lAim = document.getElementById("bh-aim-l");
  var lDist = document.getElementById("bh-dist-l");
  var vAim = document.getElementById("bh-aim-v");
  var vDist = document.getElementById("bh-dist-v");
  var btnFire = document.getElementById("bh-fire");
  var btnBurst = document.getElementById("bh-burst");
  var bhHud = document.getElementById("bh-hud");
  var bhInfo = document.getElementById("bh-info");

  /* Tab 2 refs */
  var btnDs1 = document.getElementById("ds-fire1");
  var btnDs30 = document.getElementById("ds-fire30");
  var btnDsDet = document.getElementById("ds-det");
  var btnDsClr = document.getElementById("ds-clear");
  var dsInfo = document.getElementById("ds-info");

  /* Tab 3 refs */
  var qBoxEl = document.getElementById("q-box-vis");
  var btnQSuper = document.getElementById("q-super");
  var btnQMeas = document.getElementById("q-meas");
  var btnQEnt = document.getElementById("q-ent");
  var qInfo = document.getElementById("q-info");
  var qEntVis = document.getElementById("q-ent-vis");

  var state = {
    tab: 0,
    visited: { 0: true },
    starred: false,
    /* Black Hole */
    aimY: 72,       // offset above BH center
    distRs: 3.0,    // astronaut distance in multiples of Schwarzschild radius (1.04..6.0)
    photons: [],
    earthSec: 0,
    astroSec: 0,
    t: 0,
    /* Double Slit */
    detectorOn: false,
    dsHits: [],     // y positions on right screen
    dsFlying: [],
    /* Superposition & Entanglement */
    catState: "super", // super | awake | asleep
    awakeCnt: 0,
    asleepCnt: 0,
    entState: "idle",  // idle | ready | measured
    entA: "", entB: ""
  };

  function markTab(i) {
    state.visited[i] = true;
    if (!state.starred && Object.keys(state.visited).length >= 3) {
      state.starred = true;
      if (window.HodderNet && window.HodderNet.markStar) {
        window.HodderNet.markStar("black-holes-quantum");
        if (window.HodderNet.celebrate) window.HodderNet.celebrate();
      }
    }
  }

  function firePhoton(offsetY) {
    var cy = bhCanvas.height / 2;
    state.photons.push({
      x: 18,
      y: cy - offsetY,
      vx: 4.8,
      vy: 0,
      trail: [],
      alive: true
    });
  }

  /* Double-slit probability sampler */
  function sampleSlitY() {
    var H = dsCanvas.height, mid = H / 2;
    for (var tries = 0; tries < 80; tries++) {
      var u = (Math.random() - 0.5) * 2; // -1..+1
      var y = mid + u * (H * 0.44);
      var prob;
      if (!state.detectorOn) {
        /* Wave interference: cos^2 fringes * Gaussian envelope */
        var env = Math.exp(-u * u * 2.6);
        var fringe = Math.pow(Math.cos(u * Math.PI * 4.5), 2);
        prob = env * (0.08 + 0.92 * fringe);
      } else {
        /* Observed particle: 2 plain Gaussian bands behind the 2 slits */
        var b1 = Math.exp(-Math.pow((u - 0.28) / 0.16, 2));
        var b2 = Math.exp(-Math.pow((u + 0.28) / 0.16, 2));
        prob = Math.max(b1, b2);
      }
      if (Math.random() < prob) return y;
    }
    return mid;
  }

  function fireElectrons(count) {
    for (var i = 0; i < count; i++) {
      var ty = sampleSlitY();
      state.dsFlying.push({
        x: 42 - i * 4,
        y: dsCanvas.height / 2,
        ty: ty,
        slitY: Math.random() < 0.5 ? dsCanvas.height / 2 - 28 : dsCanvas.height / 2 + 28
      });
    }
  }

  function updateUI() {
    var tr = T();
    var starTag = state.starred ? tr.starWon : "";

    if (tabBar) {
      tabBar.innerHTML = "";
      tr.tabs.forEach(function (lbl, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "game-pill" + (state.tab === i ? " active" : "");
        b.textContent = lbl;
        b.addEventListener("click", function () { state.tab = i; markTab(i); updateUI(); });
        tabBar.appendChild(b);
      });
    }
    panes.forEach(function (p, i) { if (p) p.style.display = state.tab === i ? "" : "none"; });

    /* Tab 1 */
    if (lAim) lAim.textContent = tr.bhAim;
    if (lDist) lDist.textContent = tr.bhDist;
    if (vAim) vAim.textContent = state.aimY + " px";
    if (vDist) vDist.textContent = state.distRs.toFixed(2) + "× Rs";
    if (btnFire) btnFire.textContent = tr.bhFire;
    if (btnBurst) btnBurst.textContent = tr.bhBurst;

    var dilation = 1 / Math.sqrt(Math.max(0.02, 1 - 1 / state.distRs));
    var spag = state.distRs < 1.35 ? tr.spagHigh : state.distRs < 2.2 ? tr.spagMed : tr.spagLow;
    if (bhHud) bhHud.textContent = tr.bhHud.replace("{e}", dilation.toFixed(1)).replace("{spag}", spag);
    if (bhInfo) bhInfo.textContent = tr.bhTip + starTag;

    /* Tab 2 */
    if (btnDs1) btnDs1.textContent = tr.dsFire1;
    if (btnDs30) btnDs30.textContent = tr.dsFire30;
    if (btnDsClr) btnDsClr.textContent = tr.dsClear;
    if (btnDsDet) {
      btnDsDet.textContent = state.detectorOn ? tr.dsDetOn : tr.dsDetOff;
      btnDsDet.classList.toggle("active", state.detectorOn);
    }
    if (dsInfo) dsInfo.textContent = (state.detectorOn ? tr.dsTipOn : tr.dsTipOff) + starTag;

    /* Tab 3 */
    if (btnQSuper) btnQSuper.textContent = tr.qSuper;
    if (btnQMeas) btnQMeas.textContent = tr.qMeasure;
    if (btnQEnt) btnQEnt.textContent = tr.qEntangle;
    if (qBoxEl) {
      if (state.catState === "super") {
        qBoxEl.textContent = "📦 🌀 😺 / 😴 ?";
        qBoxEl.style.background = "linear-gradient(135deg, #312e81, #581c87)";
      } else if (state.catState === "awake") {
        qBoxEl.textContent = "😺 " + (isFr() ? "ÉVEILLÉ !" : "AWAKE!");
        qBoxEl.style.background = "#166534";
      } else {
        qBoxEl.textContent = "😴 " + (isFr() ? "ENDORMI !" : "ASLEEP!");
        qBoxEl.style.background = "#1e3a8a";
      }
    }
    if (qInfo) {
      var msg = state.catState === "super"
        ? tr.qSuperState
        : (state.catState === "awake" ? tr.qAwake : tr.qAsleep).replace("{a}", state.awakeCnt).replace("{s}", state.asleepCnt);
      qInfo.textContent = msg + starTag;
    }
    if (qEntVis) {
      if (state.entState === "idle") qEntVis.textContent = "";
      else if (state.entState === "ready") qEntVis.textContent = tr.qEntWait;
      else qEntVis.textContent = tr.qEntDone.replace("{ea}", state.entA).replace("{mb}", state.entB);
    }
  }

  /* Bind events */
  if (slAim) slAim.addEventListener("input", function () { state.aimY = Number(slAim.value); updateUI(); });
  if (slDist) slDist.addEventListener("input", function () { state.distRs = Number(slDist.value); updateUI(); });
  if (btnFire) btnFire.addEventListener("click", function () { firePhoton(state.aimY); });
  if (btnBurst) btnBurst.addEventListener("click", function () {
    [-95, -62, -32, 48, 84].forEach(function (dy) { firePhoton(dy); });
  });

  if (btnDs1) btnDs1.addEventListener("click", function () { fireElectrons(1); });
  if (btnDs30) btnDs30.addEventListener("click", function () { fireElectrons(30); });
  if (btnDsClr) btnDsClr.addEventListener("click", function () { state.dsHits = []; state.dsFlying = []; });
  if (btnDsDet) btnDsDet.addEventListener("click", function () {
    state.detectorOn = !state.detectorOn;
    state.dsHits = [];
    state.dsFlying = [];
    updateUI();
  });

  if (btnQSuper) btnQSuper.addEventListener("click", function () { state.catState = "super"; updateUI(); });
  if (btnQMeas) btnQMeas.addEventListener("click", function () {
    if (state.entState === "ready") {
      var up = Math.random() < 0.5;
      state.entA = up ? "⬆️ UP" : "⬇️ DOWN";
      state.entB = up ? "⬇️ DOWN" : "⬆️ UP";
      state.entState = "measured";
    }
    if (Math.random() < 0.5) { state.catState = "awake"; state.awakeCnt += 1; }
    else { state.catState = "asleep"; state.asleepCnt += 1; }
    updateUI();
  });
  if (btnQEnt) btnQEnt.addEventListener("click", function () { state.entState = "ready"; updateUI(); });
  window.addEventListener("hoddernet:langchange", updateUI);

  function drawBlackHole() {
    var W = bhCanvas.width, H = bhCanvas.height;
    var cx = 310, cy = H / 2, rs = 34;

    bctx.fillStyle = "#050814";
    bctx.fillRect(0, 0, W, H);

    /* Background stars */
    bctx.fillStyle = "rgba(255,255,255,0.55)";
    for (var s = 0; s < 48; s++) {
      bctx.beginPath(); bctx.arc((s * 83) % W, (s * 47) % H, (s % 3 === 0 ? 1.5 : 0.9), 0, Math.PI * 2); bctx.fill();
    }

    /* Swirling Accretion Disk */
    var disk = bctx.createRadialGradient(cx, cy, rs, cx, cy, rs + 48);
    disk.addColorStop(0, "rgba(254, 240, 138, 0.92)");
    disk.addColorStop(0.4, "rgba(249, 115, 22, 0.55)");
    disk.addColorStop(1, "rgba(139, 92, 246, 0)");
    bctx.fillStyle = disk;
    bctx.beginPath(); bctx.arc(cx, cy, rs + 48, 0, Math.PI * 2); bctx.fill();

    /* Photon sphere dashed guide */
    bctx.strokeStyle = "rgba(250, 204, 21, 0.35)";
    bctx.setLineDash([4, 4]);
    bctx.beginPath(); bctx.arc(cx, cy, rs * 1.5, 0, Math.PI * 2); bctx.stroke();
    bctx.setLineDash([]);

    /* Event Horizon */
    bctx.fillStyle = "#000000";
    bctx.strokeStyle = "#f97316";
    bctx.lineWidth = 2;
    bctx.beginPath(); bctx.arc(cx, cy, rs, 0, Math.PI * 2); bctx.fill(); bctx.stroke();

    /* Aim laser emitter on left */
    var aimPosY = cy - state.aimY;
    bctx.fillStyle = "#38bdf8";
    bctx.fillRect(6, aimPosY - 5, 16, 10);

    /* Update & draw photons bending around gravity well */
    for (var i = state.photons.length - 1; i >= 0; i--) {
      var ph = state.photons[i];
      if (ph.alive) {
        var dx = cx - ph.x, dy = cy - ph.y;
        var r2 = dx * dx + dy * dy, r = Math.sqrt(r2);
        if (r <= rs + 2) {
          ph.alive = false; // Swallowed by Event Horizon!
        } else {
          var grav = 2400 / Math.max(900, r2);
          ph.vx += (dx / r) * grav;
          ph.vy += (dy / r) * grav;
          var sp = Math.sqrt(ph.vx * ph.vx + ph.vy * ph.vy) || 1;
          ph.vx = (ph.vx / sp) * 4.8;
          ph.vy = (ph.vy / sp) * 4.8;
          ph.x += ph.vx; ph.y += ph.vy;
          ph.trail.push([ph.x, ph.y]);
          if (ph.trail.length > 90) ph.trail.shift();
          if (ph.x < -20 || ph.x > W + 20 || ph.y < -20 || ph.y > H + 20) ph.alive = false;
        }
      }
      if (ph.trail.length > 1) {
        bctx.strokeStyle = "#fef08a";
        bctx.lineWidth = 2.4;
        bctx.beginPath();
        bctx.moveTo(ph.trail[0][0], ph.trail[0][1]);
        for (var k = 1; k < ph.trail.length; k++) bctx.lineTo(ph.trail[k][0], ph.trail[k][1]);
        bctx.stroke();
      }
      if (!ph.alive && ph.trail.length > 0) {
        ph.trail.shift();
        if (!ph.trail.length) state.photons.splice(i, 1);
      }
    }

    /* Astronaut + Dual Clocks (Real Time Dilation!) */
    var astroX = cx + state.distRs * rs;
    var factor = Math.sqrt(Math.max(0.02, 1 - 1 / state.distRs));
    state.earthSec += 0.05;
    state.astroSec += 0.05 * factor;

    /* Astronaut icon (stretches slightly if spaghettifying!) */
    bctx.save();
    bctx.translate(Math.min(W - 36, astroX), cy);
    var stretch = state.distRs < 1.6 ? (1 + (1.6 - state.distRs) * 1.4) : 1;
    bctx.scale(stretch, 1 / Math.sqrt(stretch));
    bctx.font = "26px system-ui";
    bctx.textAlign = "center";
    bctx.textBaseline = "middle";
    bctx.fillText("🧑‍🚀", 0, 0);
    bctx.restore();

    /* Two live ticking clock dials in corners */
    function drawClock(x, y, sec, title, col) {
      bctx.fillStyle = "rgba(15,23,42,0.85)";
      bctx.strokeStyle = col;
      bctx.lineWidth = 2.5;
      bctx.beginPath(); bctx.arc(x, y, 22, 0, Math.PI * 2); bctx.fill(); bctx.stroke();
      var ang = (sec * 1.4) - Math.PI / 2;
      bctx.strokeStyle = "#ffffff";
      bctx.beginPath(); bctx.moveTo(x, y); bctx.lineTo(x + Math.cos(ang) * 16, y + Math.sin(ang) * 16); bctx.stroke();
      bctx.fillStyle = col;
      bctx.font = "bold 11px system-ui";
      bctx.textAlign = "center";
      bctx.fillText(title, x, y + 34);
    }
    drawClock(W - 44, 38, state.earthSec, isFr() ? "🌍 Terre" : "🌍 Earth", "#38bdf8");
    drawClock(W - 112, 38, state.astroSec, "🧑‍🚀 Astro", "#facc15");
  }

  function drawDoubleSlit() {
    var W = dsCanvas.width, H = dsCanvas.height, mid = H / 2;
    dctx.fillStyle = "#060b18";
    dctx.fillRect(0, 0, W, H);

    /* Electron Gun on left */
    dctx.fillStyle = "#334155";
    dctx.fillRect(10, mid - 14, 34, 28);
    dctx.fillStyle = "#38bdf8";
    dctx.font = "bold 12px system-ui";
    dctx.fillText("e⁻", 20, mid + 4);

    /* Double-Slit Barrier */
    var bx = 240;
    dctx.fillStyle = "#64748b";
    dctx.fillRect(bx, 10, 12, mid - 46);
    dctx.fillRect(bx, mid - 14, 12, 28);
    dctx.fillRect(bx, mid + 36, 12, H - (mid + 46));

    /* Glowing Detector Eye when ON */
    if (state.detectorOn) {
      dctx.font = "22px system-ui";
      dctx.fillText("👁️", bx + 18, mid - 22);
    }

    /* Detector Screen on right */
    var sx = W - 70;
    dctx.strokeStyle = "#475569";
    dctx.lineWidth = 4;
    dctx.beginPath(); dctx.moveTo(sx, 12); dctx.lineTo(sx, H - 12); dctx.stroke();

    /* Update flying electrons */
    for (var i = state.dsFlying.length - 1; i >= 0; i--) {
      var el = state.dsFlying[i];
      el.x += 9;
      if (el.x > bx) {
        var frac = (el.x - bx) / (sx - bx);
        el.y = el.slitY + (el.ty - el.slitY) * frac;
      }
      dctx.fillStyle = state.detectorOn ? "#facc15" : "#38bdf8";
      dctx.beginPath(); dctx.arc(el.x, el.y, 3.5, 0, Math.PI * 2); dctx.fill();
      if (el.x >= sx) {
        state.dsHits.push(el.ty);
        if (state.dsHits.length > 450) state.dsHits.shift();
        state.dsFlying.splice(i, 1);
      }
    }

    /* Draw accumulated hits + live histogram bars on right! */
    var bins = new Array(24).fill(0);
    state.dsHits.forEach(function (hy) {
      var b = Math.max(0, Math.min(23, Math.floor((hy / H) * 24)));
      bins[b] += 1;
      dctx.fillStyle = state.detectorOn ? "rgba(250,204,21,0.7)" : "rgba(56,189,248,0.7)";
      dctx.beginPath(); dctx.arc(sx - 3, hy, 2.2, 0, Math.PI * 2); dctx.fill();
    });
    var maxB = Math.max(1, Math.max.apply(null, bins));
    bins.forEach(function (cnt, idx) {
      var barW = (cnt / maxB) * 56;
      dctx.fillStyle = state.detectorOn ? "#facc15" : "#38bdf8";
      dctx.fillRect(sx + 4, idx * (H / 24) + 1, barW, (H / 24) - 2);
    });
  }

  function loop() {
    state.t += 0.04;
    if (state.tab === 0) drawBlackHole();
    else if (state.tab === 1) drawDoubleSlit();
    requestAnimationFrame(loop);
  }

  updateUI();
  requestAnimationFrame(loop);
})();
