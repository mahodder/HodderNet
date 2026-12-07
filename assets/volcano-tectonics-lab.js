/* HodderNet Volcanoes & Plate Tectonics Lab v2.0 (100% Offline, Bilingual EN / FR-CA) */
(function () {
  var canvas = document.getElementById("volc-canvas");
  var seisCanvas = document.getElementById("volc-seis");
  if (!canvas || !seisCanvas) return;
  var ctx = canvas.getContext("2d");
  var sctx = seisCanvas.getContext("2d");

  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };

  var TXT = {
    en: {
      bConv: "⛰️ Convergent (Collide)",
      bDiv: "🌊 Divergent (Pull Apart)",
      bTrans: "⚡ Transform (Slide Past)",
      goBtn: "🌍 Move Tectonic Plates!",
      magLbl: "Seismograph · Magnitude:",
      starWon: " 🏆 ALL 3 BOUNDARIES TESTED! ⭐ Star earned!",
      info: {
        conv: "⛰️ CONVERGENT BOUNDARY: Oceanic plate dives beneath continental crust, melting rock into rising magma — building explosive stratovolcanoes like Mount St. Helens & Mount Fuji!",
        div: "🌊 DIVERGENT BOUNDARY: Two plates pull apart! Hot mantle magma rises into the rift and cools into brand-new oceanic crust — like Iceland & the Mid-Atlantic Ridge!",
        trans: "⚡ TRANSFORM BOUNDARY: Two plates grind sideways and lock up until stress snaps — unleashing powerful earthquake shockwaves like California's San Andreas Fault!"
      },
      prompt: "Pick a plate boundary and hit 🌍 Move Tectonic Plates! Test all 3 types for a ⭐ Star!"
    },
    fr: {
      bConv: "⛰️ Convergente (Collision)",
      bDiv: "🌊 Divergente (Écartement)",
      bTrans: "⚡ Transformante (Glissement)",
      goBtn: "🌍 Bouger les plaques !",
      magLbl: "Sismographe · Magnitude :",
      starWon: " 🏆 LES 3 TYPES TESTÉS ! ⭐ Étoile gagnée !",
      info: {
        conv: "⛰️ LIMITE CONVERGENTE : La plaque océanique plonge sous le continent, la roche fond en magma qui remonte et crée des volcans explosifs comme le mont Fuji !",
        div: "🌊 LIMITE DIVERGENTE : Deux plaques s'écartent ! Le magma brûlant du manteau remonte dans la faille et forme une nouvelle croûte océanique — comme en Islande !",
        trans: "⚡ LIMITE TRANSFORMANTE : Deux plaques glissent côte à côte puis se débloquent d'un coup, libérant des ondes sismiques comme la faille de San Andreas !"
      },
      prompt: "Choisis une limite de plaques et clique sur 🌍 Bouger les plaques ! Teste les 3 types pour une ⭐ étoile !"
    }
  };
  var T = function () { return TXT[isFr() ? "fr" : "en"]; };

  var btnConv = document.getElementById("volc-b-conv");
  var btnDiv = document.getElementById("volc-b-div");
  var btnTrans = document.getElementById("volc-b-trans");
  var btnGo = document.getElementById("volc-go");
  var infoEl = document.getElementById("volc-info");
  var magEl = document.getElementById("volc-mag");

  var state = {
    mode: "conv", // conv | div | trans
    tested: {},
    active: false,
    prog: 0,      // 0..1
    shake: 0,
    mag: 0.4,
    particles: [],
    waves: [],
    seis: []
  };
  for (var i = 0; i < 160; i++) state.seis.push(0);

  function updateUI() {
    var tr = T();
    if (btnConv) { btnConv.textContent = tr.bConv; btnConv.classList.toggle("active", state.mode === "conv"); }
    if (btnDiv) { btnDiv.textContent = tr.bDiv; btnDiv.classList.toggle("active", state.mode === "div"); }
    if (btnTrans) { btnTrans.textContent = tr.bTrans; btnTrans.classList.toggle("active", state.mode === "trans"); }
    if (btnGo) btnGo.textContent = tr.goBtn;
    if (magEl) magEl.textContent = tr.magLbl + " M " + state.mag.toFixed(1);
    if (infoEl) {
      var cnt = Object.keys(state.tested).length;
      var extra = cnt >= 3 ? tr.starWon : (" (" + cnt + "/3)");
      infoEl.textContent = state.tested[state.mode] ? (tr.info[state.mode] + extra) : tr.prompt;
    }
  }

  function triggerEvent() {
    state.active = true;
    state.prog = 0;
    state.particles = [];
    state.waves = [];
    state.tested[state.mode] = true;
    if (Object.keys(state.tested).length >= 3 && window.HodderNet && window.HodderNet.markStar) {
      window.HodderNet.markStar("volcanoes");
      if (Object.keys(state.tested).length === 3 && window.HodderNet.celebrate) window.HodderNet.celebrate();
    }
    updateUI();
  }

  function setMode(m) {
    state.mode = m;
    state.active = false;
    state.prog = 0;
    state.shake = 0;
    state.mag = 0.4;
    state.particles = [];
    state.waves = [];
    updateUI();
  }

  if (btnConv) btnConv.addEventListener("click", function () { setMode("conv"); });
  if (btnDiv) btnDiv.addEventListener("click", function () { setMode("div"); });
  if (btnTrans) btnTrans.addEventListener("click", function () { setMode("trans"); });
  if (btnGo) btnGo.addEventListener("click", triggerEvent);
  window.addEventListener("hoddernet:langchange", updateUI);

  function drawScene() {
    var W = canvas.width, H = canvas.height;
    if (state.active) {
      state.prog = Math.min(1, state.prog + 0.009);
      if (state.mode === "conv") {
        state.mag = 2.0 + Math.sin(state.prog * Math.PI) * 4.8;
        state.shake = state.prog > 0.35 && state.prog < 0.9 ? 4 : 1;
        if (state.prog > 0.35 && state.prog < 0.92) {
          for (var k = 0; k < 3; k++) {
            state.particles.push({
              x: 410 + (Math.random() - 0.5) * 14,
              y: 88,
              vx: (Math.random() - 0.5) * 5.2,
              vy: -3.5 - Math.random() * 4.5,
              life: 1,
              lava: Math.random() < 0.65
            });
          }
        }
      } else if (state.mode === "div") {
        state.mag = 1.5 + Math.sin(state.prog * Math.PI) * 3.1;
        state.shake = state.prog < 0.85 ? 1.5 : 0;
        if (state.prog > 0.15 && state.prog < 0.9) {
          state.particles.push({
            x: W / 2 + (Math.random() - 0.5) * 24,
            y: 175,
            vx: (Math.random() - 0.5) * 1.2,
            vy: -1.8 - Math.random() * 1.5,
            life: 1,
            lava: false
          });
        }
      } else if (state.mode === "trans") {
        if (state.prog > 0.25 && state.prog < 0.78) {
          state.mag = 4.2 + Math.sin(state.prog * Math.PI * 2) * 3.4;
          state.shake = 7;
          if (Math.random() < 0.16) state.waves.push({ r: 8, alpha: 0.95 });
        } else {
          state.mag = 1.1;
          state.shake = 0.5;
        }
      }
      if (state.prog >= 1) {
        state.active = false;
        state.shake = 0;
        state.mag = 0.4;
      }
      if (magEl) magEl.textContent = T().magLbl + " M " + state.mag.toFixed(1);
    }

    var sx = state.shake ? (Math.random() - 0.5) * state.shake * 2 : 0;
    var sy = state.shake ? (Math.random() - 0.5) * state.shake * 1.5 : 0;

    ctx.save();
    ctx.translate(sx, sy);

    /* Sky */
    ctx.fillStyle = "#bae6fd";
    ctx.fillRect(-10, -10, W + 20, 145);

    /* Mantle (glowing hot orange-red below) */
    var mGrad = ctx.createLinearGradient(0, 180, 0, H);
    mGrad.addColorStop(0, "#ea580c");
    mGrad.addColorStop(1, "#991b1b");
    ctx.fillStyle = mGrad;
    ctx.fillRect(-10, 175, W + 20, H - 165);

    if (state.mode === "conv") {
      /* Ocean on left */
      ctx.fillStyle = "#0284c7";
      ctx.fillRect(0, 115, 290, 42);
      /* Subducting Oceanic Plate */
      var push = state.prog * 44;
      ctx.fillStyle = "#475569";
      ctx.beginPath();
      ctx.moveTo(0, 148);
      ctx.lineTo(270 + push * 0.4, 148);
      ctx.lineTo(395 + push * 0.5, 250);
      ctx.lineTo(355 + push * 0.5, 260);
      ctx.lineTo(250 + push * 0.4, 178);
      ctx.lineTo(0, 178);
      ctx.closePath();
      ctx.fill();

      /* Continental Plate + Volcano Cone */
      ctx.fillStyle = "#78716c";
      ctx.beginPath();
      ctx.moveTo(275, 132);
      ctx.lineTo(355, 132);
      ctx.lineTo(400, 82);
      ctx.lineTo(422, 82);
      ctx.lineTo(475, 132);
      ctx.lineTo(W, 132);
      ctx.lineTo(W, 195);
      ctx.lineTo(275, 195);
      ctx.closePath();
      ctx.fill();

      /* Rising Magma Conduit */
      var magmaH = 195 - state.prog * 112;
      ctx.strokeStyle = "#f97316";
      ctx.lineWidth = 12;
      ctx.beginPath();
      ctx.moveTo(411, 215);
      ctx.lineTo(411, Math.max(84, magmaH));
      ctx.stroke();

      /* Motion arrows */
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 18px system-ui";
      ctx.fillText("➡️", 130, 168);
      ctx.fillText("⬅️", 530, 168);
    } else if (state.mode === "div") {
      /* Ocean spanning top */
      ctx.fillStyle = "#0284c7";
      ctx.fillRect(0, 96, W, 62);
      var gap = 10 + state.prog * 56;
      /* Left plate pulling left */
      ctx.fillStyle = "#475569";
      ctx.fillRect(0, 152, W / 2 - gap, 44);
      /* Right plate pulling right */
      ctx.fillRect(W / 2 + gap, 152, W / 2 - gap, 44);
      /* New glowing magma ridge */
      ctx.fillStyle = "#f97316";
      ctx.beginPath();
      ctx.moveTo(W / 2 - gap, 196);
      ctx.lineTo(W / 2, 146 - state.prog * 12);
      ctx.lineTo(W / 2 + gap, 196);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 18px system-ui";
      ctx.fillText("⬅️", 120, 178);
      ctx.fillText("➡️", W - 140, 178);
    } else {
      /* Transform Strike-Slip Fault */
      var slip = state.prog * 34;
      ctx.fillStyle = "#65a30d";
      ctx.fillRect(0, 124, W / 2 - 4, 14);
      ctx.fillRect(W / 2 + 4, 124, W / 2 - 4, 14);
      ctx.fillStyle = "#78716c";
      ctx.fillRect(0, 138, W / 2 - 4, 58);
      ctx.fillStyle = "#57534e";
      ctx.fillRect(W / 2 + 4, 138, W / 2 - 4, 58);
      /* Fault line */
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(W / 2, 122); ctx.lineTo(W / 2, 200); ctx.stroke();
      /* Houses on surface */
      ctx.font = "28px system-ui";
      ctx.fillText("🏠", 210 - slip * 0.4, 118);
      ctx.fillText("🏢", 400 + slip * 0.4, 118);
      /* Shockwaves */
      state.waves.forEach(function (w) {
        w.r += 4.2;
        w.alpha *= 0.94;
        ctx.strokeStyle = "rgba(250, 204, 21, " + w.alpha + ")";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(W / 2, 165, w.r, 0, Math.PI * 2);
        ctx.stroke();
      });
      state.waves = state.waves.filter(function (w) { return w.alpha > 0.05; });
    }

    /* Update & draw lava / ash / bubble particles */
    for (var p = state.particles.length - 1; p >= 0; p--) {
      var pt = state.particles[p];
      pt.x += pt.vx;
      pt.y += pt.vy;
      if (state.mode === "conv") pt.vy += 0.16;
      pt.life -= 0.018;
      if (pt.life <= 0) { state.particles.splice(p, 1); continue; }
      ctx.fillStyle = pt.lava
        ? ("rgba(249, 115, 22, " + pt.life + ")")
        : state.mode === "div"
          ? ("rgba(224, 242, 254, " + pt.life + ")")
          : ("rgba(71, 85, 105, " + pt.life + ")");
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.lava ? 5 : 6, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();

    /* Seismograph scrolling chart */
    var amp = state.active ? (state.mag * 3.8) : 1.2;
    state.seis.push((Math.random() - 0.5) * 2 * amp);
    if (state.seis.length > 160) state.seis.shift();

    var SW = seisCanvas.width, SH = seisCanvas.height;
    sctx.fillStyle = "#0f172a";
    sctx.fillRect(0, 0, SW, SH);
    sctx.strokeStyle = "rgba(34, 197, 94, 0.2)";
    sctx.lineWidth = 1;
    sctx.beginPath(); sctx.moveTo(0, SH / 2); sctx.lineTo(SW, SH / 2); sctx.stroke();

    sctx.strokeStyle = "#4ade80";
    sctx.lineWidth = 2;
    sctx.beginPath();
    for (var s = 0; s < state.seis.length; s++) {
      var sx2 = (s / 159) * SW;
      var sy2 = SH / 2 + Math.max(-SH / 2 + 4, Math.min(SH / 2 - 4, state.seis[s]));
      if (s === 0) sctx.moveTo(sx2, sy2);
      else sctx.lineTo(sx2, sy2);
    }
    sctx.stroke();

    requestAnimationFrame(drawScene);
  }

  updateUI();
  requestAnimationFrame(drawScene);
})();
