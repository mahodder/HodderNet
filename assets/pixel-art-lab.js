/* HodderNet 16x16 Pixel Art & 12-Frame Sprite Animation Studio v2.0
   100% Offline, Bilingual EN / FR-CA, Zero External Dependencies */
(function () {
  var canvas = document.getElementById("px-canvas");
  var prevCanvas = document.getElementById("px-preview");
  var gameCanvas = document.getElementById("px-game-canvas");
  if (!canvas || !prevCanvas) return;
  var ctx = canvas.getContext("2d");
  var pctx = prevCanvas.getContext("2d");
  var gctx = gameCanvas ? gameCanvas.getContext("2d") : null;

  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };

  var GRID = 16;
  var MAX_FRAMES = 12;
  var CELL = canvas.width / GRID;
  var PALETTE = [
    "#0f172a", "#475569", "#94a3b8", "#ffffff",
    "#ef4444", "#f97316", "#facc15", "#84cc16",
    "#22c55e", "#14b8a6", "#06b6d4", "#3b82f6",
    "#6366f1", "#a855f7", "#ec4899", "#fb7185",
    "#fde68a", "#fed7aa", "#a16207", "#78350f"
  ];

  var TXT = {
    en: {
      tDraw: "✏️ Draw",
      tFill: "🪣 Bucket",
      tPick: "💉 Pick",
      tErase: "🧽 Erase",
      mirrorOn: "🪞 Mirror: ON",
      mirrorOff: "🪞 Mirror: OFF",
      onionOn: "👻 Onion Skin: ON",
      onionOff: "👻 Onion Skin: OFF",
      undo: "↩️ Undo",
      redo: "↪️ Redo",
      play: "▶️ Play",
      stop: "⏸️ Pause",
      addFr: "➕ Add Frame",
      dupFr: "📋 Duplicate",
      delFr: "🗑️ Delete",
      clear: "🧹 Clear",
      save: "💾 PNG",
      sheet: "🎞️ Sprite Sheet",
      testOn: "🛑 Stop Test-Drive",
      testOff: "🕹️ Test-Drive Sprite!",
      pAlien: "👾 Dancing Alien (4f)",
      pRocket: "🚀 Blasting Rocket (4f)",
      pHeart: "❤️ Beating Heart (4f)",
      gameHint: "🕹️ Steer your animated sprite with Arrow keys / WASD or tap/drag on the arcade box! Collect ⭐ stars & dodge ☄️ rocks!",
      tip: "🎨 Draw with Bucket, Mirror & Onion Skin across up to 12 frames, save to 3 offline slots, or hit 🕹️ Test-Drive Sprite to PLAY as your creation!",
      starWon: " 🏆 PIXEL ANIMATOR! ⭐ Star earned!"
    },
    fr: {
      tDraw: "✏️ Crayon",
      tFill: "🪣 Pot",
      tPick: "💉 Pipette",
      tErase: "🧽 Gomme",
      mirrorOn: "🪞 Miroir : OUI",
      mirrorOff: "🪞 Miroir : NON",
      onionOn: "👻 Pelure d'oignon : OUI",
      onionOff: "👻 Pelure d'oignon : NON",
      undo: "↩️ Annuler",
      redo: "↪️ Refaire",
      play: "▶️ Jouer",
      stop: "⏸️ Pause",
      addFr: "➕ Ajouter cadre",
      dupFr: "📋 Dupliquer",
      delFr: "🗑️ Supprimer",
      clear: "🧹 Effacer",
      save: "💾 PNG",
      sheet: "🎞️ Planche sprites",
      testOn: "🛑 Quitter le mini-jeu",
      testOff: "🕹️ Tester mon sprite !",
      pAlien: "👾 Alien danseur (4c)",
      pRocket: "🚀 Fusée en feu (4c)",
      pHeart: "❤️ Cœur battant (4c)",
      gameHint: "🕹️ Pilote ton sprite animé avec les flèches / WASD ou touche l'écran ! Attrape les ⭐ étoiles et évite les ☄️ astéroïdes !",
      tip: "🎨 Dessine avec Pot, Miroir et Pelure d'oignon jusqu'à 12 cadres, sauvegarde dans 3 emplacements ou clique sur 🕹️ Tester mon sprite !",
      starWon: " 🏆 ANIMATEUR PIXEL ! ⭐ Étoile gagnée !"
    }
  };
  var T = function () { return TXT[isFr() ? "fr" : "en"]; };

  /* DOM refs */
  var palBar = document.getElementById("px-palette");
  var customCol = document.getElementById("px-custom-col");
  var frameBar = document.getElementById("px-frames");
  var toolDraw = document.getElementById("px-t-draw");
  var toolFill = document.getElementById("px-t-fill");
  var toolPick = document.getElementById("px-t-pick");
  var toolErase = document.getElementById("px-t-erase");
  var btnMirror = document.getElementById("px-mirror");
  var btnOnion = document.getElementById("px-onion");
  var btnUndo = document.getElementById("px-undo");
  var btnRedo = document.getElementById("px-redo");
  var btnPlay = document.getElementById("px-play");
  var btnFps = document.getElementById("px-fps");
  var btnAddFr = document.getElementById("px-add-fr");
  var btnDupFr = document.getElementById("px-copy");
  var btnDelFr = document.getElementById("px-del-fr");
  var btnClear = document.getElementById("px-clear");
  var btnSave = document.getElementById("px-save");
  var btnSheet = document.getElementById("px-sheet");
  var btnTest = document.getElementById("px-test-btn");
  var gameWrap = document.getElementById("px-game-wrap");
  var gameScoreEl = document.getElementById("px-game-score");
  var btnAlien = document.getElementById("px-p-alien");
  var btnRocket = document.getElementById("px-p-rocket");
  var btnHeart = document.getElementById("px-p-heart");
  var infoEl = document.getElementById("px-info");

  function emptyFrame() {
    var f = [];
    for (var i = 0; i < GRID * GRID; i++) f.push(null);
    return f;
  }

  var FPS_MODES = [
    { fps: 3, lbl: "🐢 3 FPS" },
    { fps: 6, lbl: "⚡ 6 FPS" },
    { fps: 10, lbl: "🚀 10 FPS" }
  ];

  var state = {
    frames: [emptyFrame(), emptyFrame(), emptyFrame(), emptyFrame()],
    curFrame: 0,
    color: "#3b82f6",
    tool: "draw", // draw | fill | pick | erase
    mirror: true,
    onion: true,
    playing: true,
    fpsIdx: 1,
    playIdx: 0,
    drawing: false,
    undoStack: [],
    redoStack: [],
    starred: false,
    testMode: false
  };

  function pushUndo() {
    state.undoStack.push({
      cur: state.curFrame,
      frame: state.frames[state.curFrame].slice()
    });
    if (state.undoStack.length > 25) state.undoStack.shift();
    state.redoStack = [];
  }

  function earnStarIfReady() {
    if (state.starred) return;
    var painted = 0;
    state.frames.forEach(function (f) { f.forEach(function (c) { if (c) painted++; }); });
    if (painted >= 12) {
      state.starred = true;
      if (window.HodderNet && window.HodderNet.markStar) {
        window.HodderNet.markStar("pixel-art-studio");
      }
      updateUI();
    }
  }

  function floodFill(gx, gy, newCol) {
    var fr = state.frames[state.curFrame];
    var target = fr[gy * GRID + gx];
    if (target === newCol) return;
    var stack = [[gx, gy]];
    while (stack.length) {
      var pt = stack.pop();
      var x = pt[0], y = pt[1];
      if (x < 0 || x >= GRID || y < 0 || y >= GRID) continue;
      if (fr[y * GRID + x] !== target) continue;
      fr[y * GRID + x] = newCol;
      stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
    }
  }

  function nudgeFrame(dx, dy) {
    pushUndo();
    var src = state.frames[state.curFrame];
    var dst = emptyFrame();
    for (var y = 0; y < GRID; y++) {
      for (var x = 0; x < GRID; x++) {
        var nx = x + dx, ny = y + dy;
        if (nx >= 0 && nx < GRID && ny >= 0 && ny < GRID) {
          dst[ny * GRID + nx] = src[y * GRID + x];
        }
      }
    }
    state.frames[state.curFrame] = dst;
    drawEditor();
    drawPreview(state.curFrame);
  }

  function applyToolAt(gx, gy, isClick) {
    if (gx < 0 || gx >= GRID || gy < 0 || gy >= GRID) return;
    var fr = state.frames[state.curFrame];
    if (state.tool === "pick") {
      var picked = fr[gy * GRID + gx];
      if (picked) {
        state.color = picked;
        state.tool = "draw";
        if (customCol) customCol.value = picked;
        updateUI();
      }
      return;
    }
    if (state.tool === "fill") {
      if (!isClick) return;
      pushUndo();
      floodFill(gx, gy, state.color);
      earnStarIfReady();
      drawEditor();
      drawPreview(state.curFrame);
      return;
    }
    var val = state.tool === "erase" ? null : state.color;
    fr[gy * GRID + gx] = val;
    if (state.mirror) fr[gy * GRID + (GRID - 1 - gx)] = val;
    earnStarIfReady();
    drawEditor();
    drawPreview(state.curFrame);
  }

  function getCellFromEvent(e) {
    var rect = canvas.getBoundingClientRect();
    var mx = (e.clientX - rect.left) * (canvas.width / rect.width);
    var my = (e.clientY - rect.top) * (canvas.height / rect.height);
    return [Math.floor(mx / CELL), Math.floor(my / CELL)];
  }

  canvas.addEventListener("pointerdown", function (e) {
    if (state.tool === "draw" || state.tool === "erase") pushUndo();
    state.drawing = true;
    var c = getCellFromEvent(e);
    applyToolAt(c[0], c[1], true);
  });
  canvas.addEventListener("pointermove", function (e) {
    if (!state.drawing) return;
    var c = getCellFromEvent(e);
    applyToolAt(c[0], c[1], false);
  });
  window.addEventListener("pointerup", function () { state.drawing = false; });

  function drawFramePixels(c2d, frame, ox, oy, size, alpha) {
    var cell = size / GRID;
    c2d.save();
    if (alpha !== undefined) c2d.globalAlpha = alpha;
    for (var y = 0; y < GRID; y++) {
      for (var x = 0; x < GRID; x++) {
        var col = frame[y * GRID + x];
        if (col) {
          c2d.fillStyle = col;
          c2d.fillRect(ox + x * cell, oy + y * cell, Math.ceil(cell), Math.ceil(cell));
        }
      }
    }
    c2d.restore();
  }

  function drawEditor() {
    /* Subtle dark transparent checkerboard */
    for (var y = 0; y < GRID; y++) {
      for (var x = 0; x < GRID; x++) {
        ctx.fillStyle = (x + y) % 2 === 0 ? "#131c31" : "#1c2842";
        ctx.fillRect(x * CELL, y * CELL, CELL, CELL);
      }
    }
    /* Onion Skin: translucent ghost of previous frame */
    if (state.onion && state.curFrame > 0) {
      drawFramePixels(ctx, state.frames[state.curFrame - 1], 0, 0, canvas.width, 0.28);
    }
    /* Current frame */
    drawFramePixels(ctx, state.frames[state.curFrame], 0, 0, canvas.width, 1);

    /* Grid lines */
    ctx.strokeStyle = "rgba(148,163,184,0.16)";
    ctx.lineWidth = 1;
    for (var i = 1; i < GRID; i++) {
      ctx.beginPath(); ctx.moveTo(i * CELL, 0); ctx.lineTo(i * CELL, canvas.height); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i * CELL); ctx.lineTo(canvas.width, i * CELL); ctx.stroke();
    }
    if (state.mirror) {
      ctx.strokeStyle = "rgba(250, 204, 21, 0.72)";
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(canvas.width / 2, 0); ctx.lineTo(canvas.width / 2, canvas.height); ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  function drawPreview(idx) {
    pctx.fillStyle = "#0f172a";
    pctx.fillRect(0, 0, prevCanvas.width, prevCanvas.height);
    if (state.frames[idx]) {
      drawFramePixels(pctx, state.frames[idx], 0, 0, prevCanvas.width, 1);
    }
  }

  /* Helper to build mirrored frame from half-rows */
  function makeMirrorFrame(rows, c1, c2, c3) {
    var fr = emptyFrame();
    rows.forEach(function (str, y) {
      for (var x = 0; x < str.length; x++) {
        var ch = str[x];
        var col = ch === "#" ? c1 : ch === "@" ? c2 : ch === "+" ? c3 : null;
        if (col) { fr[y * GRID + x] = col; fr[y * GRID + (GRID - 1 - x)] = col; }
      }
    });
    return fr;
  }

  function loadAnimatedAlien() {
    var f0 = makeMirrorFrame(["........","........","....#...",".....#..","....####","...##@##","..######","..#.####","..#.#...",".....##."], "#22c55e", "#facc15");
    var f1 = makeMirrorFrame(["........","....#...",".....#..","....####","...##@##","..######",".#..####",".#..#...","....##..","........"], "#22c55e", "#facc15");
    var f2 = makeMirrorFrame(["........","........","....#...",".....#..","....####","...##@##","..######","..#.####","..#.#...","....#..."], "#22c55e", "#facc15");
    var f3 = makeMirrorFrame(["........","...#....","....#...","....####","...##@##","..######","..#.####","....#...","...#....","........"], "#22c55e", "#facc15");
    state.frames = [f0, f1, f2, f3];
    state.curFrame = 0;
    drawEditor(); drawPreview(0); updateUI();
  }

  function loadAnimatedRocket() {
    var base = [".......#","......##",".....###",".....#@#",".....###","....####","...#####","...##.##"];
    var f0 = makeMirrorFrame(base.concat(["......+.",".....++.","......+."]), "#f8fafc", "#38bdf8", "#f97316");
    var f1 = makeMirrorFrame(base.concat([".....++.","......+.",".....+.."]), "#f8fafc", "#38bdf8", "#facc15");
    var f2 = makeMirrorFrame(base.concat(["......+.","....+++.","......+."]), "#f8fafc", "#38bdf8", "#ef4444");
    var f3 = makeMirrorFrame(base.concat([".....++.",".....++.","........"]), "#f8fafc", "#38bdf8", "#f97316");
    state.frames = [f0, f1, f2, f3];
    state.curFrame = 0;
    drawEditor(); drawPreview(0); updateUI();
  }

  function loadAnimatedHeart() {
    var f0 = makeMirrorFrame(["........","........","...###..","..#####.","..##@###","..######","...#####","....####",".....###","......##",".......#"], "#ef4444", "#fbcfe8");
    var f1 = makeMirrorFrame(["........","..####..",".#######",".###@###",".#######","..######","...#####","....####",".....###","......##",".......#"], "#ef4444", "#ffffff");
    var f2 = makeMirrorFrame(["........","........","...###..","..#####.","..##@###","..######","...#####","....####",".....###","......##",".......#"], "#ec4899", "#fbcfe8");
    var f3 = makeMirrorFrame(["........","........","....##..","...####.","...#####","....####",".....###","......##",".......#"], "#ef4444", "#fbcfe8");
    state.frames = [f0, f1, f2, f3];
    state.curFrame = 0;
    drawEditor(); drawPreview(0); updateUI();
  }

  function updateUI() {
    var tr = T();
    if (palBar) {
      palBar.innerHTML = "";
      PALETTE.forEach(function (hex) {
        var b = document.createElement("button");
        b.type = "button";
        b.setAttribute("aria-label", hex);
        b.style.cssText = "width:24px;height:24px;border-radius:6px;cursor:pointer;background:" + hex + ";border:" + (state.tool !== "erase" && state.color === hex ? "3px solid #facc15" : "2px solid #475569");
        b.addEventListener("click", function () {
          state.color = hex;
          if (state.tool === "erase" || state.tool === "pick") state.tool = "draw";
          if (customCol) customCol.value = hex;
          updateUI();
        });
        palBar.appendChild(b);
      });
    }
    if (frameBar) {
      frameBar.innerHTML = "";
      state.frames.forEach(function (_, idx) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "game-pill" + (idx === state.curFrame ? " active" : "");
        b.style.padding = "4px 10px";
        b.textContent = (idx + 1);
        b.addEventListener("click", function () {
          state.curFrame = idx;
          drawEditor();
          drawPreview(idx);
          updateUI();
        });
        frameBar.appendChild(b);
      });
    }

    if (toolDraw) { toolDraw.textContent = tr.tDraw; toolDraw.classList.toggle("active", state.tool === "draw"); }
    if (toolFill) { toolFill.textContent = tr.tFill; toolFill.classList.toggle("active", state.tool === "fill"); }
    if (toolPick) { toolPick.textContent = tr.tPick; toolPick.classList.toggle("active", state.tool === "pick"); }
    if (toolErase) { toolErase.textContent = tr.tErase; toolErase.classList.toggle("active", state.tool === "erase"); }
    if (btnMirror) { btnMirror.textContent = state.mirror ? tr.mirrorOn : tr.mirrorOff; btnMirror.classList.toggle("active", state.mirror); }
    if (btnOnion) { btnOnion.textContent = state.onion ? tr.onionOn : tr.onionOff; btnOnion.classList.toggle("active", state.onion); }
    if (btnUndo) { btnUndo.textContent = tr.undo; btnUndo.disabled = state.undoStack.length === 0; }
    if (btnRedo) { btnRedo.textContent = tr.redo; btnRedo.disabled = state.redoStack.length === 0; }
    if (btnPlay) { btnPlay.textContent = state.playing ? tr.stop : tr.play; btnPlay.classList.toggle("active", state.playing); }
    if (btnFps) btnFps.textContent = FPS_MODES[state.fpsIdx].lbl;
    if (btnAddFr) { btnAddFr.textContent = tr.addFr + " (" + state.frames.length + "/" + MAX_FRAMES + ")"; btnAddFr.disabled = state.frames.length >= MAX_FRAMES; }
    if (btnDupFr) { btnDupFr.textContent = tr.dupFr; btnDupFr.disabled = state.frames.length >= MAX_FRAMES; }
    if (btnDelFr) { btnDelFr.textContent = tr.delFr; btnDelFr.disabled = state.frames.length <= 1; }
    if (btnClear) btnClear.textContent = tr.clear;
    if (btnSave) btnSave.textContent = tr.save;
    if (btnSheet) btnSheet.textContent = tr.sheet;
    if (btnTest) { btnTest.textContent = state.testMode ? tr.testOn : tr.testOff; btnTest.classList.toggle("active", state.testMode); }
    if (gameWrap) gameWrap.style.display = state.testMode ? "" : "none";
    if (btnAlien) btnAlien.textContent = tr.pAlien;
    if (btnRocket) btnRocket.textContent = tr.pRocket;
    if (btnHeart) btnHeart.textContent = tr.pHeart;
    if (infoEl) infoEl.textContent = (state.testMode ? tr.gameHint : tr.tip) + (state.starred ? tr.starWon : "");
  }

  /* Wire tool buttons */
  if (toolDraw) toolDraw.addEventListener("click", function () { state.tool = "draw"; updateUI(); });
  if (toolFill) toolFill.addEventListener("click", function () { state.tool = "fill"; updateUI(); });
  if (toolPick) toolPick.addEventListener("click", function () { state.tool = "pick"; updateUI(); });
  if (toolErase) toolErase.addEventListener("click", function () { state.tool = "erase"; updateUI(); });
  if (customCol) customCol.addEventListener("input", function () { state.color = customCol.value; state.tool = "draw"; updateUI(); });
  if (btnMirror) btnMirror.addEventListener("click", function () { state.mirror = !state.mirror; drawEditor(); updateUI(); });
  if (btnOnion) btnOnion.addEventListener("click", function () { state.onion = !state.onion; drawEditor(); updateUI(); });
  if (btnUndo) btnUndo.addEventListener("click", function () {
    if (!state.undoStack.length) return;
    var prev = state.undoStack.pop();
    state.redoStack.push({ cur: state.curFrame, frame: state.frames[state.curFrame].slice() });
    state.curFrame = Math.min(state.frames.length - 1, prev.cur);
    state.frames[state.curFrame] = prev.frame;
    drawEditor(); drawPreview(state.curFrame); updateUI();
  });
  if (btnRedo) btnRedo.addEventListener("click", function () {
    if (!state.redoStack.length) return;
    var next = state.redoStack.pop();
    state.undoStack.push({ cur: state.curFrame, frame: state.frames[state.curFrame].slice() });
    state.curFrame = Math.min(state.frames.length - 1, next.cur);
    state.frames[state.curFrame] = next.frame;
    drawEditor(); drawPreview(state.curFrame); updateUI();
  });

  /* Nudge arrows */
  document.querySelectorAll("[data-px-nudge]").forEach(function (b) {
    b.addEventListener("click", function () {
      var d = b.getAttribute("data-px-nudge").split(",");
      nudgeFrame(Number(d[0]), Number(d[1]));
    });
  });

  /* Timeline controls (up to 12 frames!) */
  if (btnPlay) btnPlay.addEventListener("click", function () { state.playing = !state.playing; updateUI(); });
  if (btnFps) btnFps.addEventListener("click", function () {
    state.fpsIdx = (state.fpsIdx + 1) % FPS_MODES.length;
    restartAnimTimer();
    updateUI();
  });
  if (btnAddFr) btnAddFr.addEventListener("click", function () {
    if (state.frames.length >= MAX_FRAMES) return;
    state.frames.splice(state.curFrame + 1, 0, emptyFrame());
    state.curFrame += 1;
    drawEditor(); drawPreview(state.curFrame); updateUI();
  });
  if (btnDupFr) btnDupFr.addEventListener("click", function () {
    if (state.frames.length >= MAX_FRAMES) return;
    state.frames.splice(state.curFrame + 1, 0, state.frames[state.curFrame].slice());
    state.curFrame += 1;
    drawEditor(); drawPreview(state.curFrame); updateUI();
  });
  if (btnDelFr) btnDelFr.addEventListener("click", function () {
    if (state.frames.length <= 1) return;
    state.frames.splice(state.curFrame, 1);
    state.curFrame = Math.max(0, state.curFrame - 1);
    drawEditor(); drawPreview(state.curFrame); updateUI();
  });
  if (btnClear) btnClear.addEventListener("click", function () {
    pushUndo();
    state.frames[state.curFrame] = emptyFrame();
    drawEditor(); drawPreview(state.curFrame); updateUI();
  });

  /* Exports: single PNG + full Sprite Sheet PNG */
  if (btnSave) btnSave.addEventListener("click", function () {
    var a = document.createElement("a");
    a.download = "hoddernet-sprite.png";
    a.href = prevCanvas.toDataURL("image/png");
    a.click();
  });
  if (btnSheet) btnSheet.addEventListener("click", function () {
    var active = state.frames.filter(function (f) { return f.some(Boolean); });
    if (!active.length) active = [state.frames[0]];
    var scale = 8;
    var tmp = document.createElement("canvas");
    tmp.width = active.length * GRID * scale;
    tmp.height = GRID * scale;
    var tctx = tmp.getContext("2d");
    active.forEach(function (fr, idx) {
      drawFramePixels(tctx, fr, idx * GRID * scale, 0, GRID * scale, 1);
    });
    var a = document.createElement("a");
    a.download = "hoddernet-spritesheet-" + active.length + "f.png";
    a.href = tmp.toDataURL("image/png");
    a.click();
  });

  if (btnAlien) btnAlien.addEventListener("click", loadAnimatedAlien);
  if (btnRocket) btnRocket.addEventListener("click", loadAnimatedRocket);
  if (btnHeart) btnHeart.addEventListener("click", loadAnimatedHeart);

  /* Animation timer */
  var animTimer = null;
  function getActiveFrameIndices() {
    var out = [];
    state.frames.forEach(function (f, i) { if (f.some(Boolean)) out.push(i); });
    return out.length ? out : [0];
  }
  function restartAnimTimer() {
    if (animTimer) clearInterval(animTimer);
    var ms = Math.round(1000 / FPS_MODES[state.fpsIdx].fps);
    animTimer = setInterval(function () {
      if (!state.playing && !state.testMode) return;
      var active = getActiveFrameIndices();
      state.playIdx = (state.playIdx + 1) % active.length;
      drawPreview(active[state.playIdx]);
    }, ms);
  }

  /* 🕹️ Test-Drive Your Sprite! Mini-Game */
  var game = {
    x: 160, y: 150, tx: null, ty: null,
    score: 0,
    stars: [{ x: 80, y: 40 }, { x: 240, y: 90 }],
    rocks: [{ x: 120, y: -20, vy: 2.0 }, { x: 260, y: -90, vy: 2.3 }],
    keys: {}
  };
  if (btnTest) btnTest.addEventListener("click", function () {
    state.testMode = !state.testMode;
    if (state.testMode) {
      game.score = 0; game.x = 160; game.y = 150;
      earnStarIfReady();
    }
    updateUI();
  });
  document.addEventListener("keydown", function (e) {
    if (!state.testMode) return;
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].indexOf(e.key) !== -1) e.preventDefault();
    game.keys[e.key] = true;
  });
  document.addEventListener("keyup", function (e) { game.keys[e.key] = false; });
  if (gameCanvas) {
    gameCanvas.addEventListener("pointerdown", function (e) {
      var r = gameCanvas.getBoundingClientRect();
      game.tx = (e.clientX - r.left) * (gameCanvas.width / r.width);
      game.ty = (e.clientY - r.top) * (gameCanvas.height / r.height);
    });
    gameCanvas.addEventListener("pointermove", function (e) {
      if (e.buttons !== 1) return;
      var r = gameCanvas.getBoundingClientRect();
      game.tx = (e.clientX - r.left) * (gameCanvas.width / r.width);
      game.ty = (e.clientY - r.top) * (gameCanvas.height / r.height);
    });
  }

  function gameLoop() {
    if (state.testMode && gctx) {
      var W = gameCanvas.width, H = gameCanvas.height;
      if (game.keys.ArrowLeft || game.keys.a || game.keys.A) { game.x -= 4; game.tx = null; }
      if (game.keys.ArrowRight || game.keys.d || game.keys.D) { game.x += 4; game.tx = null; }
      if (game.keys.ArrowUp || game.keys.w || game.keys.W) { game.y -= 4; game.ty = null; }
      if (game.keys.ArrowDown || game.keys.s || game.keys.S) { game.y += 4; game.ty = null; }
      if (game.tx !== null) {
        game.x += (game.tx - game.x) * 0.14;
        game.y += (game.ty - game.y) * 0.14;
      }
      game.x = Math.max(20, Math.min(W - 20, game.x));
      game.y = Math.max(20, Math.min(H - 20, game.y));

      gctx.fillStyle = "#060b18";
      gctx.fillRect(0, 0, W, H);

      /* Stars to collect */
      gctx.font = "20px system-ui";
      gctx.textAlign = "center";
      gctx.textBaseline = "middle";
      game.stars.forEach(function (st) {
        gctx.fillText("⭐", st.x, st.y);
        if (Math.hypot(st.x - game.x, st.y - game.y) < 26) {
          game.score += 1;
          st.x = 26 + Math.random() * (W - 52);
          st.y = 26 + Math.random() * (H - 52);
        }
      });

      /* Falling rocks */
      game.rocks.forEach(function (rk) {
        rk.y += rk.vy;
        if (rk.y > H + 16) { rk.y = -16; rk.x = 24 + Math.random() * (W - 48); }
        gctx.fillText("☄️", rk.x, rk.y);
        if (Math.hypot(rk.x - game.x, rk.y - game.y) < 22) {
          game.score = Math.max(0, game.score - 1);
          rk.y = -20;
        }
      });

      /* Draw player's animated pixel sprite! */
      var active = getActiveFrameIndices();
      var fr = state.frames[active[state.playIdx % active.length]];
      drawFramePixels(gctx, fr, game.x - 20, game.y - 20, 40, 1);

      if (gameScoreEl) {
        gameScoreEl.textContent = (isFr() ? "⭐ Étoiles attrapées : " : "⭐ Stars Collected: ") + game.score;
      }
    }
    requestAnimationFrame(gameLoop);
  }

  /* 3-Slot Offline Save / Load Gallery (supports 1..12 frames!) */
  var PX_SAVE_KEY = "hoddernet-pixel-slots-v1";
  function readPxSlots() {
    try { return JSON.parse(localStorage.getItem(PX_SAVE_KEY) || "{}"); } catch (e) { return {}; }
  }
  function writePxSlots(obj) {
    try { localStorage.setItem(PX_SAVE_KEY, JSON.stringify(obj)); } catch (e) {}
  }
  var slotBar = document.createElement("div");
  slotBar.className = "game-controls";
  slotBar.style.marginTop = "6px";
  if (infoEl && infoEl.parentNode) infoEl.parentNode.insertBefore(slotBar, infoEl);

  function renderPxSlots() {
    var slots = readPxSlots();
    var fr = isFr();
    slotBar.innerHTML = "";
    [1, 2, 3].forEach(function (n) {
      var has = !!(slots["s" + n] && slots["s" + n].length);
      var bSave = document.createElement("button");
      bSave.type = "button";
      bSave.className = "mini-btn";
      bSave.textContent = (fr ? "💾 Sauv. #" : "💾 Save #") + n;
      bSave.addEventListener("click", function () {
        var cur = readPxSlots();
        cur["s" + n] = state.frames.map(function (f) { return f.slice(); });
        writePxSlots(cur);
        renderPxSlots();
        if (infoEl) infoEl.textContent = fr
          ? ("✅ Animation (" + state.frames.length + " cadres) sauvegardée dans #" + n + " !")
          : ("✅ Saved " + state.frames.length + "-frame animation to Slot #" + n + "!");
      });
      var bLoad = document.createElement("button");
      bLoad.type = "button";
      bLoad.className = "game-pill" + (has ? " active" : "");
      bLoad.disabled = !has;
      bLoad.style.opacity = has ? "1" : "0.5";
      bLoad.textContent = (fr ? "📂 Ouvrir #" : "📂 Load #") + n + (has ? " (" + slots["s" + n].length + "f)" : "");
      bLoad.addEventListener("click", function () {
        var cur = readPxSlots();
        if (!cur["s" + n] || !cur["s" + n].length) return;
        state.frames = cur["s" + n].map(function (f) { return f.slice(); });
        state.curFrame = 0;
        drawEditor(); drawPreview(0); updateUI();
        if (infoEl) infoEl.textContent = fr ? ("📂 Emplacement #" + n + " chargé !") : ("📂 Loaded animation from Slot #" + n + "!");
      });
      slotBar.appendChild(bSave);
      slotBar.appendChild(bLoad);
    });
  }

  window.addEventListener("hoddernet:langchange", function () {
    renderPxSlots();
    updateUI();
  });

  loadAnimatedAlien();
  renderPxSlots();
  restartAnimTimer();
  requestAnimationFrame(gameLoop);
})();
