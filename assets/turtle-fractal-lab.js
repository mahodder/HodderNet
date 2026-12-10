/* HodderNet Turtle Graphics & Fractal Geometry Studio v2.0 (100% Offline, Bilingual EN / FR-CA)
   Features:
   - Live animated 🐢 Turtle walking & rotating along every segment (Walk / Fast / Instant speeds)
   - Live-morphing Fractals with Recursion Depth (1-6) & Branch Angle sliders (+ Dragon Curve!)
   - Real Logo Mini-Coder tab (FD, BK, RT, LT, PU, PD, nested REPEAT N [ ... ]) + 1-tap command chips
   - 4 Neon Glow Color Palettes + Save PNG + optional gentle pentatonic pitch trail
   - Fixed Challenge 1 (starts as Pentagon, never auto-completes on load!)
*/
(function () {
  var canvas = document.getElementById("tur-canvas");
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
      tabLoop: "🐢 Shapes & Spirals",
      tabFrac: "❄️ Fractals Lab",
      tabCode: "💻 Turtle Coder",
      run: "▶️ Draw!",
      clear: "🧹 Clear",
      save: "📸 Save PNG",
      glowOn: "✨ Neon: ON",
      glowOff: "✨ Neon: OFF",
      spdWalk: "🐢 Speed: Walk",
      spdFast: "🚀 Speed: Fast",
      spdInst: "⚡ Speed: Instant",
      lblRep: "🔁 Repeat:",
      lblLen: "📏 Forward:",
      lblAng: "↪️ Turn Angle:",
      lblGrow: "🌀 Spiral Grow:",
      lblDep: "🔍 Recursion Depth:",
      lblFang: "🌿 Branch Angle:",
      pKoch: "❄️ Koch Snowflake",
      pTree: "🌳 Fractal Tree",
      pSierp: "🔺 Sierpinski",
      pDragon: "🐉 Dragon Curve",
      pSpiro: "🌀 Spirograph",
      pMandel: "🌌 Mandelbrot Zoom",
      symLbl: "🐢 Turtles: ",
      mandelHud: "🌌 Mandelbrot Zoom: {z}× — Tap anywhere on the fractal to zoom 2.5× deeper! (Clear to reset)",
      saveSlot: "💾 Save ",
      loadSlot: "📂 Slot ",
      lblAdd: "🧱 Add Block:",
      lblEx: "✨ Examples:",
      lblSaves: "💾 My Saves:",
      undoBtn: "↩️ Undo",
      blankBtn: "📄 Blank",
      wrapBtn: "🔁 Wrap My Code",
      codeSummary: "🐢 Turtle Coder · {s} steps · {l} repeat loop(s)",
      cheat: "Commands: FD (forward) · BK (back) · RT / LT (turn°) · PU / PD (pen) · REPEAT N [ ... ]",
      codeTpl: "REPEAT {r} [ FORWARD {l} (+{g}) ; RIGHT {a}° ]",
      chDone: "🏆 Challenge Complete! ({n}/6)",
      starWon: " ⭐ Star earned!",
      chHint: "🎯 Challenge {i}/6: {desc}",
      challenges: [
        { id: "sq", desc: "Draw a SQUARE! (Hint: Turn 90°, Repeat ≥ 4, Grow 0)", test: function (s) { return s.tab === "loop" && s.ang === 90 && s.rep >= 4 && s.grow === 0; } },
        { id: "tri", desc: "Draw an EQUILATERAL TRIANGLE! (Hint: exterior turn = 120°, Repeat ≥ 3)", test: function (s) { return s.tab === "loop" && s.ang === 120 && s.rep >= 3 && s.grow === 0; } },
        { id: "hex", desc: "Draw a HEXAGON! (Hint: 360° ÷ 6 = 60°, Repeat ≥ 6)", test: function (s) { return s.tab === "loop" && s.ang === 60 && s.rep >= 6 && s.grow === 0; } },
        { id: "star", desc: "Draw a 5-POINT STAR! (Hint: Turn 144°, Repeat ≥ 5, Grow 0)", test: function (s) { return s.tab === "loop" && s.ang === 144 && s.rep >= 5 && s.grow === 0; } },
        { id: "spiral", desc: "Draw a GROWING SPIRAL! (Hint: Repeat ≥ 24 and Spiral Grow ≥ 3)", test: function (s) { return s.tab === "loop" && s.rep >= 24 && s.grow >= 3; } },
        { id: "frac", desc: "Morph a FRACTAL to Depth 4+ or run Turtle Code!", test: function (s) { return (s.tab === "frac" && s.depth >= 4) || s.tab === "code"; } }
      ]
    },
    fr: {
      tabLoop: "🐢 Formes et spirales",
      tabFrac: "❄️ Labo fractales",
      tabCode: "💻 Codeur Tortue",
      run: "▶️ Dessiner !",
      clear: "🧹 Effacer",
      save: "📸 Enregistrer PNG",
      glowOn: "✨ Néon : OUI",
      glowOff: "✨ Néon : NON",
      spdWalk: "🐢 Vitesse : Marche",
      spdFast: "🚀 Vitesse : Rapide",
      spdInst: "⚡ Vitesse : Instantané",
      lblRep: "🔁 Répéter :",
      lblLen: "📏 Avancer :",
      lblAng: "↪️ Angle :",
      lblGrow: "🌀 Spirale (+px) :",
      lblDep: "🔍 Profondeur :",
      lblFang: "🌿 Angle branches :",
      pKoch: "❄️ Flocon de Koch",
      pTree: "🌳 Arbre fractal",
      pSierp: "🔺 Sierpinski",
      pDragon: "🐉 Courbe du dragon",
      pSpiro: "🌀 Spirographe",
      pMandel: "🌌 Zoom Mandelbrot",
      symLbl: "🐢 Tortues : ",
      mandelHud: "🌌 Zoom Mandelbrot : {z}× — Touche la fractale pour zoomer 2,5× plus profond ! (Effacer pour réinitialiser)",
      saveSlot: "💾 Sauv. ",
      loadSlot: "📂 Empl. ",
      lblAdd: "🧱 Ajouter :",
      lblEx: "✨ Exemples :",
      lblSaves: "💾 Mes sauvegardes :",
      undoBtn: "↩️ Annuler",
      blankBtn: "📄 Vide",
      wrapBtn: "🔁 Répéter mon code",
      codeSummary: "🐢 Codeur Tortue · {s} étapes · {l} boucle(s)",
      cheat: "Commandes : FD (avancer) · BK (reculer) · RT / LT (tourner°) · PU / PD (crayon) · REPEAT N [ ... ]",
      codeTpl: "RÉPÉTER {r} [ AVANCER {l} (+{g}) ; DROITE {a}° ]",
      chDone: "🏆 Défi réussi ! ({n}/6)",
      starWon: " ⭐ Étoile gagnée !",
      chHint: "🎯 Défi {i}/6 : {desc}",
      challenges: [
        { id: "sq", desc: "Dessine un CARRÉ ! (Astuce : Angle 90°, Répéter ≥ 4, Spirale 0)", test: function (s) { return s.tab === "loop" && s.ang === 90 && s.rep >= 4 && s.grow === 0; } },
        { id: "tri", desc: "Dessine un TRIANGLE ÉQUILATÉRAL ! (Astuce : angle extérieur = 120°, Répéter ≥ 3)", test: function (s) { return s.tab === "loop" && s.ang === 120 && s.rep >= 3 && s.grow === 0; } },
        { id: "hex", desc: "Dessine un HEXAGONE ! (Astuce : 360° ÷ 6 = 60°, Répéter ≥ 6)", test: function (s) { return s.tab === "loop" && s.ang === 60 && s.rep >= 6 && s.grow === 0; } },
        { id: "star", desc: "Dessine une ÉTOILE À 5 BRANCHES ! (Astuce : Angle 144°, Répéter ≥ 5, Spirale 0)", test: function (s) { return s.tab === "loop" && s.ang === 144 && s.rep >= 5 && s.grow === 0; } },
        { id: "spiral", desc: "Dessine une SPIRALE ! (Astuce : Répéter ≥ 24 et Spirale ≥ 3)", test: function (s) { return s.tab === "loop" && s.rep >= 24 && s.grow >= 3; } },
        { id: "frac", desc: "Pousse une FRACTALE à profondeur 4+ ou lance du code Tortue !", test: function (s) { return (s.tab === "frac" && s.depth >= 4) || s.tab === "code"; } }
      ]
    }
  };
  var T = function () { return TXT[isFr() ? "fr" : "en"]; };

  var PALETTES = [
    { en: "🌈 Rainbow", fr: "🌈 Arc-en-ciel", fn: function (f) { return "hsl(" + Math.round(f * 330) + ", 92%, 62%)"; } },
    { en: "🌌 Aurora", fr: "🌌 Aurore", fn: function (f) { return "hsl(" + Math.round(145 + f * 155) + ", 88%, 62%)"; } },
    { en: "🔥 Fire", fr: "🔥 Feu", fn: function (f) { return "hsl(" + Math.round(f * 55) + ", 96%, 58%)"; } },
    { en: "💎 Cyber Cyan", fr: "💎 Cyan", fn: function () { return "#38bdf8"; } }
  ];

  var tabsEl = document.getElementById("tur-tabs");
  var chBar = document.getElementById("tur-ch-bar");
  var chStatus = document.getElementById("tur-status");
  var codeBox = document.getElementById("tur-code");
  var paneLoop = document.getElementById("tur-pane-loop");
  var paneFrac = document.getElementById("tur-pane-frac");
  var paneCode = document.getElementById("tur-pane-code");

  var slRep = document.getElementById("tur-rep");
  var slLen = document.getElementById("tur-len");
  var slAng = document.getElementById("tur-ang");
  var slGrow = document.getElementById("tur-grow");
  var slDep = document.getElementById("tur-dep");
  var slFang = document.getElementById("tur-fang");
  var vRep = document.getElementById("tur-rep-v");
  var vLen = document.getElementById("tur-len-v");
  var vAng = document.getElementById("tur-ang-v");
  var vGrow = document.getElementById("tur-grow-v");
  var vDep = document.getElementById("tur-dep-v");
  var vFang = document.getElementById("tur-fang-v");
  var lRep = document.getElementById("tur-rep-l");
  var lLen = document.getElementById("tur-len-l");
  var lAng = document.getElementById("tur-ang-l");
  var lGrow = document.getElementById("tur-grow-l");
  var lDep = document.getElementById("tur-dep-l");
  var lFang = document.getElementById("tur-fang-l");

  var btnRun = document.getElementById("tur-run");
  var btnSpeed = document.getElementById("tur-speed");
  var btnSym = document.getElementById("tur-sym");
  var btnPal = document.getElementById("tur-pal");
  var btnGlow = document.getElementById("tur-glow");
  var btnSave = document.getElementById("tur-save");
  var btnClear = document.getElementById("tur-clear");
  var btnKoch = document.getElementById("tur-p-koch");
  var btnTree = document.getElementById("tur-p-tree");
  var btnSierp = document.getElementById("tur-p-sierp");
  var btnDragon = document.getElementById("tur-p-dragon");
  var btnSpiro = document.getElementById("tur-p-spiro");
  var btnMandel = document.getElementById("tur-p-mandel");
  var chipsEl = document.getElementById("tur-chips");
  var editorEl = document.getElementById("tur-editor");
  var cheatEl = document.getElementById("tur-cheat");
  var examplesEl = document.getElementById("tur-examples");
  var slotsEl = document.getElementById("tur-slots");
  var undoStack = [];

  var state = {
    tab: "loop",       // "loop" | "frac" | "code"
    frac: "koch",      // "koch" | "tree" | "sierp" | "dragon" | "spiro" | "mandel"
    rep: 5,            // Starts as Pentagon (NOT Square!) so Challenge 1 doesn't auto-complete!
    len: 80,
    ang: 72,
    grow: 0,
    depth: 3,
    fang: 28,
    speed: 0,          // 0=Walk, 1=Fast, 2=Instant
    sym: 1,            // 1, 4, or 6 synchronized kaleidoscope turtles!
    wrapN: 4,          // Repeat count for Wrap My Code
    lastCodeSteps: 0,
    lastCodeLoops: 0,
    pal: 0,
    glow: true,
    mCx: -0.5,
    mCy: 0.0,
    mZoom: 1.0,
    chIdx: 0,
    cleared: {},
    statusMsg: "",
    statusOk: false
  };

  /* Soft pentatonic musical trail */
  var ac = null, lastNoteAt = 0;
  var SCALE = [261.6, 293.7, 329.6, 392.0, 440.0, 523.3, 587.3, 659.3, 784.0];
  function playTrailNote(frac) {
    if (isMuted() || state.speed === 2) return;
    var now = Date.now();
    if (now - lastNoteAt < 95) return;
    lastNoteAt = now;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === "suspended") ac.resume();
      var o = ac.createOscillator(), g = ac.createGain();
      o.type = "sine";
      o.frequency.value = SCALE[Math.floor(frac * (SCALE.length - 1)) % SCALE.length];
      g.gain.setValueAtTime(0.04, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.14);
      o.connect(g); g.connect(ac.destination);
      o.start(); o.stop(ac.currentTime + 0.15);
    } catch (e) {}
  }

  function clearCanvas() {
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#090d1f";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "rgba(148,163,184,0.09)";
    ctx.lineWidth = 1;
    for (var x = 32; x < canvas.width; x += 32) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
    }
    for (var y = 32; y < canvas.height; y += 32) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
    }
  }

  function drawTurtleSprite(x, y, rad) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rad);
    ctx.shadowBlur = 0;
    // Little flippers
    ctx.fillStyle = "#4ade80";
    ctx.beginPath(); ctx.arc(5, -8, 3.5, 0, Math.PI * 2); ctx.arc(5, 8, 3.5, 0, Math.PI * 2);
    ctx.arc(-6, -7, 3, 0, Math.PI * 2); ctx.arc(-6, 7, 3, 0, Math.PI * 2); ctx.fill();
    // Head
    ctx.fillStyle = "#86efac";
    ctx.beginPath(); ctx.arc(11, 0, 5, 0, Math.PI * 2); ctx.fill();
    // Shell
    ctx.fillStyle = "#16a34a"; ctx.strokeStyle = "#dcfce7"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(0, 0, 9, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  /* Animation Engine (smooth pixel-by-pixel turtle walk in Walk/Fast modes!) */
  var segs = [], animIdx = 0, segProg = 0, rafId = null;
  function stopAnim() { if (rafId) { cancelAnimationFrame(rafId); rafId = null; } }

  function renderAllUpTo(count, partialFrac) {
    clearCanvas();
    var palFn = PALETTES[state.pal].fn;
    var total = Math.max(1, segs.length);
    var cx = canvas.width / 2, cy = canvas.height / 2;
    var copies = state.sym || 1;
    ctx.lineCap = "round";

    for (var k = 0; k < copies; k++) {
      ctx.save();
      if (copies > 1) {
        ctx.translate(cx, cy);
        ctx.rotate((Math.PI * 2 * k) / copies);
        ctx.translate(-cx, -cy);
      }
      for (var i = 0; i < count && i < segs.length; i++) {
        var s = segs[i];
        if (!s.pen) continue;
        var col = palFn(((i / total) + (k / copies)) % 1);
        ctx.strokeStyle = col;
        ctx.lineWidth = s.w || 2.5;
        if (state.glow) { ctx.shadowColor = col; ctx.shadowBlur = 10; } else { ctx.shadowBlur = 0; }
        ctx.beginPath(); ctx.moveTo(s.x1, s.y1); ctx.lineTo(s.x2, s.y2); ctx.stroke();
      }
      var tx, ty, tang;
      if (partialFrac > 0 && count < segs.length) {
        var cur = segs[count];
        var px = cur.x1 + (cur.x2 - cur.x1) * partialFrac;
        var py = cur.y1 + (cur.y2 - cur.y1) * partialFrac;
        if (cur.pen) {
          var ccol = palFn(((count / total) + (k / copies)) % 1);
          ctx.strokeStyle = ccol;
          ctx.lineWidth = cur.w || 2.5;
          if (state.glow) { ctx.shadowColor = ccol; ctx.shadowBlur = 10; } else { ctx.shadowBlur = 0; }
          ctx.beginPath(); ctx.moveTo(cur.x1, cur.y1); ctx.lineTo(px, py); ctx.stroke();
        }
        tx = px; ty = py; tang = cur.ang;
      } else if (count > 0 && segs.length) {
        var last = segs[Math.min(count, segs.length) - 1];
        tx = last.x2; ty = last.y2; tang = last.ang;
      }
      ctx.shadowBlur = 0;
      if (tx !== undefined) drawTurtleSprite(tx, ty, tang);
      ctx.restore();
    }
  }

  /* Interactive Click-to-Zoom Mandelbrot Renderer */
  function renderMandelbrot() {
    stopAnim();
    segs = [];
    var W = canvas.width, H = canvas.height;
    var step = 2; // 320x180 rendered crisp at 2x2 blocks (~12ms!)
    var maxIter = Math.min(180, 48 + Math.round(Math.log(state.mZoom + 1) * 26) + state.depth * 10);
    var scale = 3.1 / (W * state.mZoom);
    var img = ctx.createImageData(W, H);
    var data = img.data;
    for (var py = 0; py < H; py += step) {
      var ci = state.mCy + (py - H / 2) * scale;
      for (var px = 0; px < W; px += step) {
        var cr = state.mCx + (px - W / 2) * scale;
        var zr = 0, zi = 0, it = 0;
        while (zr * zr + zi * zi <= 4 && it < maxIter) {
          var nzr = zr * zr - zi * zi + cr;
          zi = 2 * zr * zi + ci;
          zr = nzr;
          it++;
        }
        var r = 9, g = 13, b = 31;
        if (it < maxIter) {
          var t = it / maxIter;
          if (state.pal === 0) { // Rainbow
            r = Math.round(127 + 127 * Math.sin(t * 14));
            g = Math.round(127 + 127 * Math.sin(t * 14 + 2.1));
            b = Math.round(127 + 127 * Math.sin(t * 14 + 4.2));
          } else if (state.pal === 1) { // Aurora
            r = Math.round(40 + 180 * Math.pow(t, 1.4));
            g = Math.round(220 * Math.sin(t * Math.PI));
            b = Math.round(120 + 135 * Math.sqrt(t));
          } else if (state.pal === 2) { // Fire
            r = Math.min(255, Math.round(t * 520));
            g = Math.min(255, Math.round(Math.max(0, t - 0.25) * 340));
            b = Math.min(255, Math.round(Math.max(0, t - 0.65) * 420));
          } else { // Cyber Cyan
            r = Math.round(20 + 80 * t);
            g = Math.round(160 + 95 * Math.sqrt(t));
            b = Math.round(210 + 45 * t);
          }
        }
        for (var dy = 0; dy < step && py + dy < H; dy++) {
          for (var dx = 0; dx < step && px + dx < W; dx++) {
            var idx = ((py + dy) * W + (px + dx)) * 4;
            data[idx] = r; data[idx + 1] = g; data[idx + 2] = b; data[idx + 3] = 255;
          }
        }
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  function startDrawing(newSegs, skipChallengeCheck) {
    stopAnim();
    segs = newSegs;
    if (!skipChallengeCheck) checkChallenge();
    if (!segs.length) { clearCanvas(); return; }
    if (state.speed === 2 || segs.length > 900) {
      renderAllUpTo(segs.length, 0);
      return;
    }
    animIdx = 0; segProg = 0;
    function step() {
      if (state.speed === 0) {
        // Walk mode: smooth pixel-by-pixel turtle walk (~2.6 px/frame)
        var budget = 2.8;
        while (budget > 0 && animIdx < segs.length) {
          var s = segs[animIdx];
          var d = Math.hypot(s.x2 - s.x1, s.y2 - s.y1) || 1;
          var rem = d * (1 - segProg);
          if (budget >= rem) {
            budget -= rem;
            animIdx++;
            segProg = 0;
            playTrailNote(animIdx / segs.length);
          } else {
            segProg += budget / d;
            budget = 0;
          }
        }
        renderAllUpTo(animIdx, segProg);
      } else {
        // Fast mode: brisk turtle sprint (~14 px/frame or multiple short fractal segments)
        var budget2 = Math.max(14, segs.length * 0.45);
        while (budget2 > 0 && animIdx < segs.length) {
          var s2 = segs[animIdx];
          var d2 = Math.hypot(s2.x2 - s2.x1, s2.y2 - s2.y1) || 1;
          var rem2 = d2 * (1 - segProg);
          if (budget2 >= rem2) {
            budget2 -= rem2;
            animIdx++;
            segProg = 0;
          } else {
            segProg += budget2 / d2;
            budget2 = 0;
          }
        }
        renderAllUpTo(animIdx, segProg);
        playTrailNote(animIdx / segs.length);
      }
      if (animIdx < segs.length) rafId = requestAnimationFrame(step);
    }
    step();
  }

  /* Builders returning segment arrays */
  function buildLoopSegs() {
    var out = [], x = canvas.width / 2, y = canvas.height / 2;
    if (state.grow === 0 && state.rep <= 12) { x -= state.len * 0.45; y -= state.len * 0.35; }
    var h = 0, len = state.len;
    for (var i = 0; i < state.rep; i++) {
      var rad = h * Math.PI / 180;
      var nx = x + Math.cos(rad) * len, ny = y + Math.sin(rad) * len;
      out.push({ x1: x, y1: y, x2: nx, y2: ny, pen: true, ang: rad });
      x = nx; y = ny; h += state.ang; len = Math.max(4, len + state.grow);
    }
    return out;
  }

  function buildFractalSegs() {
    var out = [], W = canvas.width, H = canvas.height, d = state.depth;
    if (state.frac === "koch") {
      var kDepth = Math.min(4, d);
      var tx = W / 2 - 125, ty = H / 2 - 68, th = 0;
      function koch(len, dep) {
        if (dep === 0) {
          var rad = th * Math.PI / 180;
          var nx = tx + Math.cos(rad) * len, ny = ty + Math.sin(rad) * len;
          out.push({ x1: tx, y1: ty, x2: nx, y2: ny, pen: true, ang: rad, w: 2.2 });
          tx = nx; ty = ny; return;
        }
        koch(len / 3, dep - 1); th -= 60;
        koch(len / 3, dep - 1); th += 120;
        koch(len / 3, dep - 1); th -= 60;
        koch(len / 3, dep - 1);
      }
      for (var s = 0; s < 3; s++) { koch(250, kDepth); th += 120; }
    } else if (state.frac === "tree") {
      var tDepth = Math.min(7, d + 2);
      function branch(x, y, len, deg, dep) {
        if (dep === 0 || len < 4) return;
        var rad = deg * Math.PI / 180;
        var nx = x + Math.cos(rad) * len, ny = y + Math.sin(rad) * len;
        out.push({ x1: x, y1: y, x2: nx, y2: ny, pen: true, ang: rad, w: Math.max(1.2, dep * 0.85) });
        branch(nx, ny, len * 0.72, deg - state.fang, dep - 1);
        branch(nx, ny, len * 0.72, deg + state.fang, dep - 1);
      }
      branch(W / 2, H - 22, 86, -90, tDepth);
    } else if (state.frac === "sierp") {
      var sDepth = Math.min(5, d);
      function sierp(ax, ay, bx, by, cx, cy, dep) {
        if (dep === 0) {
          out.push({ x1: ax, y1: ay, x2: bx, y2: by, pen: true, ang: Math.atan2(by - ay, bx - ax), w: 1.7 });
          out.push({ x1: bx, y1: by, x2: cx, y2: cy, pen: true, ang: Math.atan2(cy - by, cx - bx), w: 1.7 });
          out.push({ x1: cx, y1: cy, x2: ax, y2: ay, pen: true, ang: Math.atan2(ay - cy, ax - cx), w: 1.7 });
          return;
        }
        var mx1 = (ax + bx) / 2, my1 = (ay + by) / 2;
        var mx2 = (bx + cx) / 2, my2 = (by + cy) / 2;
        var mx3 = (cx + ax) / 2, my3 = (cy + ay) / 2;
        sierp(ax, ay, mx1, my1, mx3, my3, dep - 1);
        sierp(mx1, my1, bx, by, mx2, my2, dep - 1);
        sierp(mx3, my3, mx2, my2, cx, cy, dep - 1);
      }
      sierp(W / 2, 26, W / 2 - 165, H - 28, W / 2 + 165, H - 28, sDepth);
    } else if (state.frac === "dragon") {
      var turns = [1];
      var iters = Math.min(9, d + 3);
      for (var it = 0; it < iters; it++) {
        var next = turns.slice();
        next.push(1);
        for (var j = turns.length - 1; j >= 0; j--) next.push(-turns[j]);
        turns = next;
      }
      var dx = W / 2 - 60, dy = H / 2 + 40, dh = 0, step = Math.max(4, 52 / Math.pow(1.38, iters - 2));
      turns.forEach(function (t) {
        var rad = dh * Math.PI / 180;
        var nx = dx + Math.cos(rad) * step, ny = dy + Math.sin(rad) * step;
        out.push({ x1: dx, y1: dy, x2: nx, y2: ny, pen: true, ang: rad, w: 2 });
        dx = nx; dy = ny; dh += t * 90;
      });
    } else {
      var petals = 12 + d * 6;
      var sx = W / 2, sy = H / 2, sh = 0;
      for (var p = 0; p < petals; p++) {
        for (var e = 0; e < 4; e++) {
          var rad2 = sh * Math.PI / 180;
          var nx2 = sx + Math.cos(rad2) * 78, ny2 = sy + Math.sin(rad2) * 78;
          out.push({ x1: sx, y1: sy, x2: nx2, y2: ny2, pen: true, ang: rad2, w: 1.8 });
          sx = nx2; sy = ny2; sh += 90;
        }
        sh += 360 / petals;
      }
    }
    return out;
  }

  /* Mini Logo Interpreter (supports FD, BK, RT, LT, PU, PD, nested REPEAT N [ ... ] + auto-closes missing ]) */
  function buildLogoSegs(src) {
    var tokens = String(src || "").toUpperCase().replace(/\[/g, " [ ").replace(/\]/g, " ] ").trim().split(/\s+/).filter(Boolean);
    // Auto-close any missing closing ']' brackets so kids' code still runs cleanly!
    var openB = 0;
    tokens.forEach(function (t) { if (t === "[") openB++; else if (t === "]") openB = Math.max(0, openB - 1); });
    while (openB > 0) { tokens.push("]"); openB--; }
    var loopCount = tokens.filter(function (t) { return t === "REPEAT" || t === "REPETER" || t === "RÉPÉTER"; }).length;
    var out = [], x = canvas.width / 2, y = canvas.height / 2, h = -90, pen = true, steps = 0;
    function exec(toks) {
      var i = 0;
      while (i < toks.length && steps < 1200) {
        var tk = toks[i++];
        if (tk === "FD" || tk === "FORWARD" || tk === "AV") {
          var v = parseFloat(toks[i++]) || 0, rad = h * Math.PI / 180;
          var nx = x + Math.cos(rad) * v, ny = y + Math.sin(rad) * v;
          out.push({ x1: x, y1: y, x2: nx, y2: ny, pen: pen, ang: rad });
          x = nx; y = ny; steps++;
        } else if (tk === "BK" || tk === "BACK") {
          var v2 = parseFloat(toks[i++]) || 0, rad2 = h * Math.PI / 180;
          var nx2 = x - Math.cos(rad2) * v2, ny2 = y - Math.sin(rad2) * v2;
          out.push({ x1: x, y1: y, x2: nx2, y2: ny2, pen: pen, ang: rad2 });
          x = nx2; y = ny2; steps++;
        } else if (tk === "RT" || tk === "RIGHT" || tk === "DR") {
          h += parseFloat(toks[i++]) || 0;
          out.push({ x1: x, y1: y, x2: x, y2: y, pen: false, ang: h * Math.PI / 180 });
        } else if (tk === "LT" || tk === "LEFT" || tk === "GA") {
          h -= parseFloat(toks[i++]) || 0;
          out.push({ x1: x, y1: y, x2: x, y2: y, pen: false, ang: h * Math.PI / 180 });
        } else if (tk === "PU" || tk === "PENUP") {
          pen = false;
        } else if (tk === "PD" || tk === "PENDOWN") {
          pen = true;
        } else if (tk === "REPEAT" || tk === "REPETER" || tk === "RÉPÉTER") {
          var cnt = Math.min(120, Math.max(0, parseInt(toks[i++], 10) || 0));
          if (toks[i] === "[") {
            i++;
            var depth = 1, body = [];
            while (i < toks.length && depth > 0) {
              if (toks[i] === "[") depth++;
              else if (toks[i] === "]") depth--;
              if (depth > 0) body.push(toks[i]);
              i++;
            }
            for (var r = 0; r < cnt && steps < 1200; r++) exec(body);
          }
        }
      }
    }
    exec(tokens);
    state.lastCodeSteps = steps;
    state.lastCodeLoops = loopCount;
    return out;
  }

  function checkChallenge() {
    var tr = T();
    var ch = tr.challenges[state.chIdx];
    if (ch && ch.test(state)) {
      state.cleared[ch.id] = true;
      var cnt = Object.keys(state.cleared).length;
      var extra = "";
      if (cnt >= 3 && window.HodderNet && window.HodderNet.markStar) {
        window.HodderNet.markStar("turtle-fractals");
        extra = tr.starWon;
      }
      state.statusOk = true;
      state.statusMsg = tr.chDone.replace("{n}", cnt) + extra;
    } else {
      state.statusOk = false;
      state.statusMsg = tr.chHint.replace("{i}", state.chIdx + 1).replace("{desc}", ch.desc);
    }
    updateUI();
  }

  function runCurrent(skipCheck) {
    if (state.tab === "loop") startDrawing(buildLoopSegs(), skipCheck);
    else if (state.tab === "frac") {
      if (state.frac === "mandel") {
        renderMandelbrot();
        if (!skipCheck) checkChallenge();
      } else {
        startDrawing(buildFractalSegs(), skipCheck);
      }
    } else {
      startDrawing(buildLogoSegs(editorEl ? editorEl.value : ""), skipCheck);
    }
  }

  var ADD_BLOCKS = [
    { en: "⬆️ FD 60", fr: "⬆️ FD 60", code: " FD 60" },
    { en: "⬇️ BK 40", fr: "⬇️ BK 40", code: " BK 40" },
    { en: "↪️ RT 90", fr: "↪️ RT 90", code: " RT 90" },
    { en: "↩️ LT 60", fr: "↩️ LT 60", code: " LT 60" }
  ];

  var EXAMPLE_PRESETS = [
    { en: "🏠 House", fr: "🏠 Maison", code: "REPEAT 4 [ FD 80 RT 90 ] FD 80 RT 30 REPEAT 3 [ FD 80 RT 120 ]" },
    { en: "🌟 Starburst", fr: "🌟 Étoile", code: "REPEAT 18 [ REPEAT 5 [ FD 65 RT 144 ] RT 20 ]" },
    { en: "🌸 Flower", fr: "🌸 Fleur", code: "REPEAT 12 [ REPEAT 6 [ FD 42 RT 60 ] RT 30 ]" },
    { en: "❄️ Snowflake", fr: "❄️ Flocon", code: "REPEAT 6 [ FD 65 RT 45 FD 25 BK 25 LT 90 FD 25 BK 25 RT 45 BK 65 RT 60 ]" },
    { en: "💎 Crystal", fr: "💎 Cristal", code: "REPEAT 8 [ REPEAT 4 [ FD 55 RT 45 FD 55 RT 135 ] RT 45 ]" },
    { en: "🌀 Vortex", fr: "🌀 Vortex", code: "REPEAT 36 [ FD 70 RT 100 FD 30 RT 70 ]" },
    { en: "🛸 UFO Ring", fr: "🛸 Anneau", code: "REPEAT 24 [ REPEAT 3 [ FD 60 RT 120 ] RT 15 ]" },
    { en: "🚀 Rocket", fr: "🚀 Fusée", code: "REPEAT 2 [ FD 80 RT 90 FD 40 RT 90 ] FD 80 RT 30 FD 40 RT 120 FD 40 RT 30 FD 80 LT 45 FD 28 RT 135 FD 20 RT 90 FD 20 LT 90 FD 40 LT 45 FD 28 LT 135 FD 20 LT 90 FD 20 RT 90 FD 10 RT 65 FD 24 LT 130 FD 24" }
  ];

  function pushUndo() {
    if (!editorEl) return;
    if (undoStack[undoStack.length - 1] !== editorEl.value) {
      undoStack.push(editorEl.value);
      if (undoStack.length > 20) undoStack.shift();
    }
  }

  function updateUI() {
    var tr = T(), fr = isFr();
    if (tabsEl) {
      tabsEl.innerHTML =
        '<button class="game-pill' + (state.tab === "loop" ? " active" : "") + '" type="button" data-t="loop">' + tr.tabLoop + "</button>" +
        '<button class="game-pill' + (state.tab === "frac" ? " active" : "") + '" type="button" data-t="frac">' + tr.tabFrac + "</button>" +
        '<button class="game-pill' + (state.tab === "code" ? " active" : "") + '" type="button" data-t="code">' + tr.tabCode + "</button>";
      tabsEl.querySelectorAll("[data-t]").forEach(function (b) {
        b.addEventListener("click", function () {
          state.tab = b.getAttribute("data-t");
          updateUI();
          runCurrent(false);
        });
      });
    }
    if (paneLoop) paneLoop.style.display = state.tab === "loop" ? "" : "none";
    if (paneFrac) paneFrac.style.display = state.tab === "frac" ? "" : "none";
    if (paneCode) paneCode.style.display = state.tab === "code" ? "" : "none";

    if (lRep) lRep.textContent = tr.lblRep;
    if (lLen) lLen.textContent = tr.lblLen;
    if (lAng) lAng.textContent = tr.lblAng;
    if (lGrow) lGrow.textContent = tr.lblGrow;
    if (lDep) lDep.textContent = tr.lblDep;
    if (lFang) lFang.textContent = tr.lblFang;
    if (vRep) vRep.textContent = state.rep;
    if (vLen) vLen.textContent = state.len + " px";
    if (vAng) vAng.textContent = state.ang + "°";
    if (vGrow) vGrow.textContent = (state.grow >= 0 ? "+" : "") + state.grow;
    if (vDep) vDep.textContent = state.depth;
    if (vFang) vFang.textContent = state.fang + "°";

    if (btnRun) btnRun.textContent = tr.run;
    if (btnClear) btnClear.textContent = tr.clear;
    if (btnSave) btnSave.textContent = tr.save;
    if (btnGlow) { btnGlow.textContent = state.glow ? tr.glowOn : tr.glowOff; btnGlow.classList.toggle("active", state.glow); }
    if (btnSpeed) btnSpeed.textContent = state.speed === 0 ? tr.spdWalk : (state.speed === 1 ? tr.spdFast : tr.spdInst);
    if (btnSym) { btnSym.textContent = tr.symLbl + state.sym + "×"; btnSym.classList.toggle("active", state.sym > 1); }
    if (btnPal) btnPal.textContent = fr ? PALETTES[state.pal].fr : PALETTES[state.pal].en;

    [[btnKoch, "koch", tr.pKoch], [btnTree, "tree", tr.pTree], [btnSierp, "sierp", tr.pSierp], [btnDragon, "dragon", tr.pDragon], [btnSpiro, "spiro", tr.pSpiro], [btnMandel, "mandel", tr.pMandel]].forEach(function (it) {
      if (it[0]) { it[0].textContent = it[2]; it[0].classList.toggle("active", state.frac === it[1]); }
    });

    if (slotsEl) {
      var saved = {};
      try { saved = JSON.parse(localStorage.getItem("hoddernet-logo-slots") || "{}"); } catch (e) {}
      slotsEl.innerHTML = '<span style="font-weight:800;font-size:0.86rem;opacity:0.85">' + tr.lblSaves + "</span>" +
        [1, 2, 3].map(function (n) {
          var has = !!saved["s" + n];
          return '<span style="display:inline-flex;align-items:center;gap:4px;padding:3px 7px;border-radius:999px;border:1.5px solid var(--border);background:var(--card)">' +
            '<strong style="font-size:0.82rem">#' + n + "</strong>" +
            '<button class="mini-btn" type="button" data-save-slot="' + n + '" title="Save Slot ' + n + '">💾</button>' +
            '<button class="mini-btn" type="button" data-load-slot="' + n + '"' + (has ? "" : " disabled style=\"opacity:0.45\"") + ' title="Load Slot ' + n + '">📂</button></span>';
        }).join("");
      slotsEl.querySelectorAll("[data-save-slot]").forEach(function (b) {
        b.addEventListener("click", function () {
          var n = b.getAttribute("data-save-slot");
          try {
            var cur = JSON.parse(localStorage.getItem("hoddernet-logo-slots") || "{}");
            cur["s" + n] = editorEl ? editorEl.value : "";
            localStorage.setItem("hoddernet-logo-slots", JSON.stringify(cur));
          } catch (e) {}
          updateUI();
        });
      });
      slotsEl.querySelectorAll("[data-load-slot]").forEach(function (b) {
        b.addEventListener("click", function () {
          var n = b.getAttribute("data-load-slot");
          try {
            var cur = JSON.parse(localStorage.getItem("hoddernet-logo-slots") || "{}");
            if (cur["s" + n] && editorEl) { pushUndo(); editorEl.value = cur["s" + n]; runCurrent(false); }
          } catch (e) {}
        });
      });
    }

    if (cheatEl) cheatEl.textContent = tr.cheat;

    if (chipsEl) {
      var optsHtml = [2, 3, 4, 5, 6, 8, 12].map(function (n) {
        return '<option value="' + n + '"' + (state.wrapN === n ? " selected" : "") + ">×" + n + "</option>";
      }).join("");
      chipsEl.innerHTML = '<span style="font-weight:800;font-size:0.86rem;opacity:0.85">' + tr.lblAdd + "</span>" +
        ADD_BLOCKS.map(function (c, i) {
          return '<button class="game-pill" type="button" data-add="' + i + '">' + (fr ? c.fr : c.en) + "</button>";
        }).join("") +
        '<span style="display:inline-flex;align-items:center;gap:4px;padding:2px 6px;border-radius:999px;border:1.5px solid var(--border);background:var(--card)">' +
          '<select id="tur-rep-n" aria-label="Repeat count" style="border:none;background:transparent;color:var(--text);font-weight:800;font-size:0.88rem">' + optsHtml + "</select>" +
          '<button class="game-pill active" type="button" id="tur-wrap" style="padding:4px 10px">' + tr.wrapBtn + "</button>" +
        "</span>" +
        '<button class="mini-btn" type="button" id="tur-undo"' + (undoStack.length ? "" : " disabled style=\"opacity:0.45\"") + ">" + tr.undoBtn + "</button>" +
        '<button class="mini-btn" type="button" id="tur-blank">' + tr.blankBtn + "</button>";
      chipsEl.querySelectorAll("[data-add]").forEach(function (b) {
        b.addEventListener("click", function () {
          var blk = ADD_BLOCKS[+b.getAttribute("data-add")];
          if (!editorEl || !blk) return;
          pushUndo();
          editorEl.value = (editorEl.value + blk.code).trim();
          runCurrent(false);
        });
      });
      var selN = document.getElementById("tur-rep-n");
      if (selN) selN.addEventListener("change", function () { state.wrapN = +selN.value || 4; });
      var wb = document.getElementById("tur-wrap");
      if (wb) wb.addEventListener("click", function () {
        if (!editorEl) return;
        pushUndo();
        var n = state.wrapN || 4;
        var cur = editorEl.value.trim();
        if (cur) {
          editorEl.value = "REPEAT " + n + " [ " + cur + " ]";
        } else {
          var ang = Math.round(360 / n);
          editorEl.value = "REPEAT " + n + " [ FD 60 RT " + ang + " ]";
        }
        runCurrent(false);
      });
      var ub = document.getElementById("tur-undo");
      if (ub) ub.addEventListener("click", function () {
        if (!undoStack.length || !editorEl) return;
        editorEl.value = undoStack.pop();
        updateUI();
        runCurrent(true);
      });
      var bb = document.getElementById("tur-blank");
      if (bb) bb.addEventListener("click", function () {
        if (!editorEl) return;
        pushUndo();
        editorEl.value = "";
        stopAnim(); segs = []; clearCanvas();
        drawTurtleSprite(canvas.width / 2, canvas.height / 2, -Math.PI / 2);
        updateUI();
        editorEl.focus();
      });
    }

    if (examplesEl) {
      examplesEl.innerHTML = '<span style="font-weight:800;font-size:0.86rem;opacity:0.85">' + tr.lblEx + "</span>" +
        EXAMPLE_PRESETS.map(function (c, i) {
          return '<button class="mini-btn" type="button" data-ex="' + i + '">' + (fr ? c.fr : c.en) + "</button>";
        }).join("");
      examplesEl.querySelectorAll("[data-ex]").forEach(function (b) {
        b.addEventListener("click", function () {
          var ex = EXAMPLE_PRESETS[+b.getAttribute("data-ex")];
          if (!editorEl || !ex) return;
          pushUndo();
          editorEl.value = ex.code;
          runCurrent(false);
        });
      });
    }

    if (codeBox) {
      if (state.tab === "loop") {
        codeBox.textContent = tr.codeTpl.replace("{r}", state.rep).replace("{l}", state.len).replace("{g}", state.grow).replace("{a}", state.ang);
      } else if (state.tab === "frac") {
        if (state.frac === "mandel") {
          codeBox.textContent = tr.mandelHud.replace("{z}", state.mZoom < 10 ? state.mZoom.toFixed(1) : Math.round(state.mZoom));
        } else {
          codeBox.textContent = "FRACTAL( " + state.frac.toUpperCase() + ", depth=" + state.depth + (state.frac === "tree" ? (", angle=" + state.fang + "°") : "") + " )";
        }
      } else {
        codeBox.textContent = tr.codeSummary
          .replace("{s}", state.lastCodeSteps)
          .replace("{l}", state.lastCodeLoops);
      }
    }

    if (chBar) {
      chBar.innerHTML = "";
      tr.challenges.forEach(function (ch, idx) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "game-pill" + (idx === state.chIdx ? " active" : "");
        b.textContent = (state.cleared[ch.id] ? "✅ " : "") + "#" + (idx + 1);
        b.addEventListener("click", function () {
          state.chIdx = idx;
          state.statusOk = false;
          state.statusMsg = tr.chHint.replace("{i}", idx + 1).replace("{desc}", ch.desc);
          updateUI();
        });
        chBar.appendChild(b);
      });
    }
    if (chStatus) {
      var curCh = tr.challenges[state.chIdx];
      chStatus.textContent = state.statusMsg || tr.chHint.replace("{i}", state.chIdx + 1).replace("{desc}", curCh.desc);
      chStatus.style.color = state.statusOk ? "#16a34a" : "";
    }
  }

  /* Bind controls */
  if (slRep) slRep.addEventListener("input", function () { state.rep = +slRep.value; updateUI(); runCurrent(false); });
  if (slLen) slLen.addEventListener("input", function () { state.len = +slLen.value; updateUI(); runCurrent(false); });
  if (slAng) slAng.addEventListener("input", function () { state.ang = +slAng.value; updateUI(); runCurrent(false); });
  if (slGrow) slGrow.addEventListener("input", function () { state.grow = +slGrow.value; updateUI(); runCurrent(false); });
  if (slDep) slDep.addEventListener("input", function () { state.depth = +slDep.value; updateUI(); runCurrent(false); });
  if (slFang) slFang.addEventListener("input", function () { state.fang = +slFang.value; updateUI(); runCurrent(false); });

  if (btnRun) btnRun.addEventListener("click", function () { runCurrent(false); });
  if (btnClear) btnClear.addEventListener("click", function () {
    stopAnim(); segs = [];
    if (state.tab === "frac" && state.frac === "mandel") {
      state.mCx = -0.5; state.mCy = 0.0; state.mZoom = 1.0;
      renderMandelbrot(); updateUI();
    } else {
      clearCanvas();
    }
  });
  if (btnSpeed) btnSpeed.addEventListener("click", function () { state.speed = (state.speed + 1) % 3; updateUI(); runCurrent(true); });
  if (btnSym) btnSym.addEventListener("click", function () {
    state.sym = state.sym === 1 ? 4 : (state.sym === 4 ? 6 : 1);
    updateUI();
    if (!(state.tab === "frac" && state.frac === "mandel")) runCurrent(true);
  });
  if (btnPal) btnPal.addEventListener("click", function () {
    state.pal = (state.pal + 1) % PALETTES.length;
    updateUI();
    if (state.tab === "frac" && state.frac === "mandel") renderMandelbrot();
    else if (segs.length) renderAllUpTo(segs.length, 0);
  });
  if (btnGlow) btnGlow.addEventListener("click", function () { state.glow = !state.glow; updateUI(); if (segs.length) renderAllUpTo(segs.length, 0); });
  if (btnSave) btnSave.addEventListener("click", function () {
    try {
      var a = document.createElement("a");
      a.download = "hoddernet-turtle-art.png";
      a.href = canvas.toDataURL("image/png");
      a.click();
    } catch (e) {}
  });

  /* Click/Tap-to-Zoom on Mandelbrot canvas */
  canvas.addEventListener("pointerdown", function (e) {
    if (state.tab !== "frac" || state.frac !== "mandel") return;
    var r = canvas.getBoundingClientRect();
    var px = (e.clientX - r.left) * (canvas.width / r.width);
    var py = (e.clientY - r.top) * (canvas.height / r.height);
    var scale = 3.1 / (canvas.width * state.mZoom);
    state.mCx = state.mCx + (px - canvas.width / 2) * scale;
    state.mCy = state.mCy + (py - canvas.height / 2) * scale;
    state.mZoom = Math.min(50000, state.mZoom * 2.5);
    renderMandelbrot();
    if (state.mZoom >= 6 && state.depth < 4) state.depth = 4;
    updateUI();
    checkChallenge();
  });

  [[btnKoch, "koch"], [btnTree, "tree"], [btnSierp, "sierp"], [btnDragon, "dragon"], [btnSpiro, "spiro"], [btnMandel, "mandel"]].forEach(function (it) {
    if (it[0]) it[0].addEventListener("click", function () {
      if (it[1] === "mandel") { state.mCx = -0.5; state.mCy = 0.0; state.mZoom = 1.0; }
      state.frac = it[1];
      updateUI();
      runCurrent(false);
    });
  });

  document.addEventListener("hoddernet:langchange", updateUI);
  window.addEventListener("hoddernet:langchange", updateUI);

  updateUI();
  /* Initial demo render (Pentagon) with skipCheck=true so Challenge 1 NEVER auto-completes on load! */
  runCurrent(true);
})();
