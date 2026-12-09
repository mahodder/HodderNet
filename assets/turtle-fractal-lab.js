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
      tabCode: "💻 Logo Coder",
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
        { id: "frac", desc: "Morph a FRACTAL to Depth 4+ or run Logo Code!", test: function (s) { return (s.tab === "frac" && s.depth >= 4) || s.tab === "code"; } }
      ]
    },
    fr: {
      tabLoop: "🐢 Formes et spirales",
      tabFrac: "❄️ Labo fractales",
      tabCode: "💻 Codeur Logo",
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
        { id: "frac", desc: "Pousse une FRACTALE à profondeur 4+ ou lance du code Logo !", test: function (s) { return (s.tab === "frac" && s.depth >= 4) || s.tab === "code"; } }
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
  var btnPal = document.getElementById("tur-pal");
  var btnGlow = document.getElementById("tur-glow");
  var btnSave = document.getElementById("tur-save");
  var btnClear = document.getElementById("tur-clear");
  var btnKoch = document.getElementById("tur-p-koch");
  var btnTree = document.getElementById("tur-p-tree");
  var btnSierp = document.getElementById("tur-p-sierp");
  var btnDragon = document.getElementById("tur-p-dragon");
  var btnSpiro = document.getElementById("tur-p-spiro");
  var chipsEl = document.getElementById("tur-chips");
  var editorEl = document.getElementById("tur-editor");

  var state = {
    tab: "loop",       // "loop" | "frac" | "code"
    frac: "koch",      // "koch" | "tree" | "sierp" | "dragon" | "spiro"
    rep: 5,            // Starts as Pentagon (NOT Square!) so Challenge 1 doesn't auto-complete!
    len: 80,
    ang: 72,
    grow: 0,
    depth: 3,
    fang: 28,
    speed: 0,          // 0=Walk, 1=Fast, 2=Instant
    pal: 0,
    glow: true,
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
    ctx.lineCap = "round";
    for (var i = 0; i < count && i < segs.length; i++) {
      var s = segs[i];
      if (!s.pen) continue;
      var col = palFn(i / total);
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
        var ccol = palFn(count / total);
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

  /* Mini Logo Interpreter (supports FD, BK, RT, LT, PU, PD, nested REPEAT N [ ... ]) */
  function buildLogoSegs(src) {
    var tokens = String(src || "").toUpperCase().replace(/\[/g, " [ ").replace(/\]/g, " ] ").trim().split(/\s+/).filter(Boolean);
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
        } else if (tk === "LT" || tk === "LEFT" || tk === "GA") {
          h -= parseFloat(toks[i++]) || 0;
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
    else if (state.tab === "frac") startDrawing(buildFractalSegs(), skipCheck);
    else startDrawing(buildLogoSegs(editorEl ? editorEl.value : ""), skipCheck);
  }

  var CODE_CHIPS = [
    ["⬆️ FD 60", " FD 60"],
    ["↪️ RT 90", " RT 90"],
    ["↩️ LT 60", " LT 60"],
    ["🏠 House", "REPEAT 4 [ FD 80 RT 90 ] FD 80 RT 30 REPEAT 3 [ FD 80 RT 120 ]"],
    ["🌟 Starburst", "REPEAT 18 [ REPEAT 5 [ FD 65 RT 144 ] RT 20 ]"]
  ];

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
    if (btnPal) btnPal.textContent = fr ? PALETTES[state.pal].fr : PALETTES[state.pal].en;

    [[btnKoch, "koch", tr.pKoch], [btnTree, "tree", tr.pTree], [btnSierp, "sierp", tr.pSierp], [btnDragon, "dragon", tr.pDragon], [btnSpiro, "spiro", tr.pSpiro]].forEach(function (it) {
      if (it[0]) { it[0].textContent = it[2]; it[0].classList.toggle("active", state.frac === it[1]); }
    });

    if (chipsEl) {
      chipsEl.innerHTML = CODE_CHIPS.map(function (c, i) {
        return '<button class="game-pill" type="button" data-chip="' + i + '">' + c[0] + "</button>";
      }).join("");
      chipsEl.querySelectorAll("[data-chip]").forEach(function (b) {
        b.addEventListener("click", function () {
          var ci = +b.getAttribute("data-chip");
          if (!editorEl) return;
          if (ci >= 3) editorEl.value = CODE_CHIPS[ci][1];
          else editorEl.value = (editorEl.value + CODE_CHIPS[ci][1]).trim();
          runCurrent(false);
        });
      });
    }

    if (codeBox) {
      if (state.tab === "loop") {
        codeBox.textContent = tr.codeTpl.replace("{r}", state.rep).replace("{l}", state.len).replace("{g}", state.grow).replace("{a}", state.ang);
      } else if (state.tab === "frac") {
        codeBox.textContent = "FRACTAL( " + state.frac.toUpperCase() + ", depth=" + state.depth + (state.frac === "tree" ? (", angle=" + state.fang + "°") : "") + " )";
      } else {
        codeBox.textContent = "LOGO > " + (editorEl ? editorEl.value.slice(0, 64) : "");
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
  if (btnClear) btnClear.addEventListener("click", function () { stopAnim(); segs = []; clearCanvas(); });
  if (btnSpeed) btnSpeed.addEventListener("click", function () { state.speed = (state.speed + 1) % 3; updateUI(); runCurrent(true); });
  if (btnPal) btnPal.addEventListener("click", function () { state.pal = (state.pal + 1) % PALETTES.length; updateUI(); if (segs.length) renderAllUpTo(segs.length, 0); });
  if (btnGlow) btnGlow.addEventListener("click", function () { state.glow = !state.glow; updateUI(); if (segs.length) renderAllUpTo(segs.length, 0); });
  if (btnSave) btnSave.addEventListener("click", function () {
    try {
      var a = document.createElement("a");
      a.download = "hoddernet-turtle-art.png";
      a.href = canvas.toDataURL("image/png");
      a.click();
    } catch (e) {}
  });

  [[btnKoch, "koch"], [btnTree, "tree"], [btnSierp, "sierp"], [btnDragon, "dragon"], [btnSpiro, "spiro"]].forEach(function (it) {
    if (it[0]) it[0].addEventListener("click", function () { state.frac = it[1]; updateUI(); runCurrent(false); });
  });

  document.addEventListener("hoddernet:langchange", updateUI);
  window.addEventListener("hoddernet:langchange", updateUI);

  updateUI();
  /* Initial demo render (Pentagon) with skipCheck=true so Challenge 1 NEVER auto-completes on load! */
  runCurrent(true);
})();
