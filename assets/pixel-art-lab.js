/* HodderNet 16x16 Pixel Art & 4-Frame Sprite Animation Studio (100% Offline, Bilingual EN / FR-CA) */
(function () {
  var canvas = document.getElementById("px-canvas");
  var prevCanvas = document.getElementById("px-preview");
  if (!canvas || !prevCanvas) return;
  var ctx = canvas.getContext("2d");
  var pctx = prevCanvas.getContext("2d");

  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };

  var GRID = 16;
  var CELL = canvas.width / GRID;
  var PALETTE = [
    "#1e293b", "#ef4444", "#f97316", "#facc15",
    "#22c55e", "#06b6d4", "#3b82f6", "#a855f7",
    "#ec4899", "#ffffff", "#94a3b8", "#78350f"
  ];

  var TXT = {
    en: {
      mirrorOn: "🪞 Mirror: ON",
      mirrorOff: "🪞 Mirror: OFF",
      eraseOn: "🧽 Eraser: ON",
      eraseOff: "✏️ Draw Mode",
      play: "▶️ Play Animation",
      stop: "⏸️ Pause",
      copy: "📋 Copy to Next Frame",
      clear: "🧹 Clear Frame",
      save: "💾 Save PNG",
      frame: "Frame",
      pAlien: "👾 Alien",
      pRocket: "🚀 Rocket",
      pHeart: "❤️ Heart",
      tip: "🎨 Click or drag pixels to draw! Turn on 🪞 Mirror for instant symmetry, animate 2+ frames, or save your sprite as PNG! (Draw 12+ pixels for a ⭐ Star!)",
      starWon: " 🏆 PIXEL ARTIST! ⭐ Star earned!"
    },
    fr: {
      mirrorOn: "🪞 Miroir : OUI",
      mirrorOff: "🪞 Miroir : NON",
      eraseOn: "🧽 Gomme : OUI",
      eraseOff: "✏️ Mode Dessin",
      play: "▶️ Jouer l'animation",
      stop: "⏸️ Pause",
      copy: "📋 Copier vers cadre suiv.",
      clear: "🧹 Effacer cadre",
      save: "💾 Enregistrer PNG",
      frame: "Cadre",
      pAlien: "👾 Alien",
      pRocket: "🚀 Fusée",
      pHeart: "❤️ Cœur",
      tip: "🎨 Clique ou glisse pour dessiner des pixels ! Active 🪞 Miroir pour une symétrie magique, anime 2+ cadres ou sauvegarde en PNG ! (Dessine 12+ pixels pour une ⭐ étoile !)",
      starWon: " 🏆 ARTISTE PIXEL ! ⭐ Étoile gagnée !"
    }
  };
  var T = function () { return TXT[isFr() ? "fr" : "en"]; };

  var palBar = document.getElementById("px-palette");
  var frameBar = document.getElementById("px-frames");
  var btnMirror = document.getElementById("px-mirror");
  var btnErase = document.getElementById("px-erase");
  var btnPlay = document.getElementById("px-play");
  var btnCopy = document.getElementById("px-copy");
  var btnClear = document.getElementById("px-clear");
  var btnSave = document.getElementById("px-save");
  var btnAlien = document.getElementById("px-p-alien");
  var btnRocket = document.getElementById("px-p-rocket");
  var btnHeart = document.getElementById("px-p-heart");
  var infoEl = document.getElementById("px-info");

  function emptyFrame() {
    var f = [];
    for (var i = 0; i < GRID * GRID; i++) f.push(null);
    return f;
  }

  var state = {
    frames: [emptyFrame(), emptyFrame(), emptyFrame(), emptyFrame()],
    curFrame: 0,
    color: "#3b82f6",
    mirror: true,
    erasing: false,
    playing: false,
    playIdx: 0,
    drawing: false,
    starred: false
  };

  function countPainted() {
    var total = 0;
    state.frames.forEach(function (fr) {
      fr.forEach(function (c) { if (c) total++; });
    });
    return total;
  }

  function paintCell(gx, gy) {
    if (gx < 0 || gx >= GRID || gy < 0 || gy >= GRID) return;
    var val = state.erasing ? null : state.color;
    var fr = state.frames[state.curFrame];
    fr[gy * GRID + gx] = val;
    if (state.mirror) {
      fr[gy * GRID + (GRID - 1 - gx)] = val;
    }
    if (!state.starred && countPainted() >= 12) {
      state.starred = true;
      if (window.HodderNet && window.HodderNet.markStar) {
        window.HodderNet.markStar("pixel-art-studio");
      }
      updateUI();
    }
    drawEditor();
    drawPreview(state.curFrame);
  }

  function getCellFromEvent(e) {
    var rect = canvas.getBoundingClientRect();
    var clientX = e.touches ? e.touches[0].clientX : e.clientX;
    var clientY = e.touches ? e.touches[0].clientY : e.clientY;
    var mx = (clientX - rect.left) * (canvas.width / rect.width);
    var my = (clientY - rect.top) * (canvas.height / rect.height);
    return [Math.floor(mx / CELL), Math.floor(my / CELL)];
  }

  canvas.addEventListener("pointerdown", function (e) {
    state.drawing = true;
    var c = getCellFromEvent(e);
    paintCell(c[0], c[1]);
  });
  canvas.addEventListener("pointermove", function (e) {
    if (!state.drawing) return;
    var c = getCellFromEvent(e);
    paintCell(c[0], c[1]);
  });
  window.addEventListener("pointerup", function () { state.drawing = false; });

  function drawFrameTo(c2d, frame, size) {
    var cell = size / GRID;
    c2d.fillStyle = "#0f172a";
    c2d.fillRect(0, 0, size, size);
    for (var y = 0; y < GRID; y++) {
      for (var x = 0; x < GRID; x++) {
        var col = frame[y * GRID + x];
        if (col) {
          c2d.fillStyle = col;
          c2d.fillRect(x * cell, y * cell, cell, cell);
        }
      }
    }
  }

  function drawEditor() {
    drawFrameTo(ctx, state.frames[state.curFrame], canvas.width);
    /* Grid lines */
    ctx.strokeStyle = "rgba(148,163,184,0.22)";
    ctx.lineWidth = 1;
    for (var i = 1; i < GRID; i++) {
      ctx.beginPath(); ctx.moveTo(i * CELL, 0); ctx.lineTo(i * CELL, canvas.height); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i * CELL); ctx.lineTo(canvas.width, i * CELL); ctx.stroke();
    }
    /* Mirror center guide line */
    if (state.mirror) {
      ctx.strokeStyle = "rgba(250, 204, 21, 0.7)";
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(canvas.width / 2, 0); ctx.lineTo(canvas.width / 2, canvas.height); ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  function drawPreview(idx) {
    drawFrameTo(pctx, state.frames[idx], prevCanvas.width);
  }

  /* Starter Sprite Presets (half-rows mirrored automatically!) */
  function loadPreset(rows, col1, col2) {
    var fr = emptyFrame();
    rows.forEach(function (str, y) {
      for (var x = 0; x < str.length; x++) {
        var ch = str[x];
        if (ch === "#") { fr[y * GRID + x] = col1; fr[y * GRID + (GRID - 1 - x)] = col1; }
        else if (ch === "@") { fr[y * GRID + x] = col2; fr[y * GRID + (GRID - 1 - x)] = col2; }
      }
    });
    state.frames[state.curFrame] = fr;
    drawEditor();
    drawPreview(state.curFrame);
  }

  function updateUI() {
    var tr = T();
    if (palBar) {
      palBar.innerHTML = "";
      PALETTE.forEach(function (hex) {
        var b = document.createElement("button");
        b.type = "button";
        b.setAttribute("aria-label", hex);
        b.style.cssText = "width:28px;height:28px;border-radius:8px;cursor:pointer;background:" + hex + ";border:" + (!state.erasing && state.color === hex ? "3px solid #facc15" : "2px solid #475569");
        b.addEventListener("click", function () { state.color = hex; state.erasing = false; updateUI(); });
        palBar.appendChild(b);
      });
    }
    if (frameBar) {
      frameBar.innerHTML = "";
      state.frames.forEach(function (_, idx) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "game-pill" + (idx === state.curFrame ? " active" : "");
        b.textContent = tr.frame + " " + (idx + 1);
        b.addEventListener("click", function () {
          state.curFrame = idx;
          drawEditor();
          drawPreview(idx);
          updateUI();
        });
        frameBar.appendChild(b);
      });
    }
    if (btnMirror) { btnMirror.textContent = state.mirror ? tr.mirrorOn : tr.mirrorOff; btnMirror.classList.toggle("active", state.mirror); }
    if (btnErase) { btnErase.textContent = state.erasing ? tr.eraseOn : tr.eraseOff; btnErase.classList.toggle("active", state.erasing); }
    if (btnPlay) { btnPlay.textContent = state.playing ? tr.stop : tr.play; btnPlay.classList.toggle("active", state.playing); }
    if (btnCopy) btnCopy.textContent = tr.copy;
    if (btnClear) btnClear.textContent = tr.clear;
    if (btnSave) btnSave.textContent = tr.save;
    if (btnAlien) btnAlien.textContent = tr.pAlien;
    if (btnRocket) btnRocket.textContent = tr.pRocket;
    if (btnHeart) btnHeart.textContent = tr.pHeart;
    if (infoEl) infoEl.textContent = tr.tip + (state.starred ? tr.starWon : "");
  }

  if (btnMirror) btnMirror.addEventListener("click", function () { state.mirror = !state.mirror; drawEditor(); updateUI(); });
  if (btnErase) btnErase.addEventListener("click", function () { state.erasing = !state.erasing; updateUI(); });
  if (btnPlay) btnPlay.addEventListener("click", function () { state.playing = !state.playing; updateUI(); });
  if (btnCopy) btnCopy.addEventListener("click", function () {
    var next = (state.curFrame + 1) % state.frames.length;
    state.frames[next] = state.frames[state.curFrame].slice();
    state.curFrame = next;
    drawEditor();
    drawPreview(next);
    updateUI();
  });
  if (btnClear) btnClear.addEventListener("click", function () {
    state.frames[state.curFrame] = emptyFrame();
    drawEditor();
    drawPreview(state.curFrame);
  });
  if (btnSave) btnSave.addEventListener("click", function () {
    var a = document.createElement("a");
    a.download = "hoddernet-sprite.png";
    a.href = prevCanvas.toDataURL("image/png");
    a.click();
  });
  if (btnAlien) btnAlien.addEventListener("click", function () {
    loadPreset([
      "........","........","....#...",".....#..","....####","...##@##","..######","..#.####","..#.#...",".....##.","........"
    ], "#22c55e", "#facc15");
  });
  if (btnRocket) btnRocket.addEventListener("click", function () {
    loadPreset([
      ".......#","......##",".....###",".....#@#",".....###","....####","...#####","...##.##","......@#",".....@@."
    ], "#f8fafc", "#ef4444");
  });
  if (btnHeart) btnHeart.addEventListener("click", function () {
    loadPreset([
      "........","........","...###..","..#####.","..######","..######","...#####","....####",".....###","......##",".......#"
    ], "#ef4444", "#f472b6");
  });
  window.addEventListener("hoddernet:langchange", updateUI);

  setInterval(function () {
    if (!state.playing) return;
    /* Cycle through frames that have pixels (or all 4 if empty) */
    var active = [];
    state.frames.forEach(function (f, i) { if (f.some(Boolean)) active.push(i); });
    if (!active.length) active = [0];
    state.playIdx = (state.playIdx + 1) % active.length;
    drawPreview(active[state.playIdx]);
  }, 240);

  /* 3-Slot Offline Save / Load Gallery */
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
      var has = !!slots["s" + n];
      var bSave = document.createElement("button");
      bSave.type = "button";
      bSave.className = "mini-btn";
      bSave.textContent = (fr ? "💾 Sauv. #" : "💾 Save #") + n;
      bSave.addEventListener("click", function () {
        var cur = readPxSlots();
        cur["s" + n] = state.frames;
        writePxSlots(cur);
        renderPxSlots();
        if (infoEl) infoEl.textContent = fr ? ("✅ Sprite sauvegardé dans l'emplacement #" + n + " !") : ("✅ Saved your 4-frame sprite to Slot #" + n + "!");
      });
      var bLoad = document.createElement("button");
      bLoad.type = "button";
      bLoad.className = "game-pill" + (has ? " active" : "");
      bLoad.disabled = !has;
      bLoad.style.opacity = has ? "1" : "0.5";
      bLoad.textContent = (fr ? "📂 Ouvrir #" : "📂 Load #") + n;
      bLoad.addEventListener("click", function () {
        var cur = readPxSlots();
        if (!cur["s" + n]) return;
        state.frames = cur["s" + n].map(function (f) { return f.slice(); });
        state.curFrame = 0;
        drawEditor();
        drawPreview(0);
        updateUI();
        if (infoEl) infoEl.textContent = fr ? ("📂 Emplacement #" + n + " chargé !") : ("📂 Loaded sprite from Slot #" + n + "!");
      });
      slotBar.appendChild(bSave);
      slotBar.appendChild(bLoad);
    });
  }
  window.addEventListener("hoddernet:langchange", renderPxSlots);

  /* Load friendly alien starter in Frame 1 */
  loadPreset([
    "........","........","....#...",".....#..","....####","...##@##","..######","..#.####","..#.#...",".....##."
  ], "#22c55e", "#facc15");
  renderPxSlots();
  updateUI();
})();
