/* HodderNet Magic Art Studio: Kaleidoscope Symmetry, Famous Brushes & Warhol Pop-Art
   100% Offline, Bilingual EN / FR-CA, Zero External Dependencies */
(function () {
  var canvas = document.getElementById("art-canvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");

  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };

  var PALETTE = [
    "#ef4444", "#f97316", "#facc15", "#22c55e",
    "#06b6d4", "#3b82f6", "#8b5cf6", "#ec4899",
    "#ffffff", "#94a3b8", "#78350f", "#0f172a"
  ];

  var TXT = {
    en: {
      brushes: {
        smooth: "🖌️ Smooth",
        swirl: "🌌 Starry Swirl",
        dots: "🔵 Pointillism",
        rainbow: "🌈 Rainbow",
        neon: "✨ Neon Glow"
      },
      syms: {
        1: "1× Free",
        2: "2× Mirror",
        6: "6× Snowflake",
        8: "8× Mandala",
        12: "12× Kaleidoscope"
      },
      sizeLbl: "🖌️ Size:",
      paperDark: "🌙 Paper: Night",
      paperLight: "☀️ Paper: Cream",
      popArt: "💥 Warhol Pop-Art 4-Panel!",
      undo: "↩️ Undo",
      clear: "🧹 Clear",
      save: "💾 Save PNG",
      tip: "🎨 Pick a symmetry mode & famous art brush, paint on the canvas, or hit 💥 Warhol Pop-Art 4-Panel to remix your artwork! (Try 3 styles for a ⭐ Star!)",
      popDone: "💥 POP-ART REMIX! Your artwork is now an Andy Warhol 4-Panel! (Hit ↩️ Undo anytime to go back!)",
      starWon: " 🏆 MASTER ARTIST! ⭐ Star earned!"
    },
    fr: {
      brushes: {
        smooth: "🖌️ Lisse",
        swirl: "🌌 Nuit étoilée",
        dots: "🔵 Pointillisme",
        rainbow: "🌈 Arc-en-ciel",
        neon: "✨ Néon"
      },
      syms: {
        1: "1× Libre",
        2: "2× Miroir",
        6: "6× Flocon",
        8: "8× Mandala",
        12: "12× Kaléidoscope"
      },
      sizeLbl: "🖌️ Taille :",
      paperDark: "🌙 Papier : Nuit",
      paperLight: "☀️ Papier : Crème",
      popArt: "💥 Pop-Art Warhol 4 panneaux !",
      undo: "↩️ Annuler",
      clear: "🧹 Effacer",
      save: "💾 Enregistrer PNG",
      tip: "🎨 Choisis une symétrie et un pinceau d'artiste célèbre, dessine sur la toile ou clique sur 💥 Pop-Art Warhol ! (Essaie 3 styles pour une ⭐ étoile !)",
      popDone: "💥 REMIX POP-ART ! Ton œuvre est maintenant un quad Andy Warhol ! (Clique ↩️ Annuler pour revenir !)",
      starWon: " 🏆 MAÎTRE ARTISTE ! ⭐ Étoile gagnée !"
    }
  };
  var T = function () { return TXT[isFr() ? "fr" : "en"]; };

  var brushBar = document.getElementById("art-brushes");
  var symBar = document.getElementById("art-syms");
  var palBar = document.getElementById("art-palette");
  var customCol = document.getElementById("art-custom-col");
  var slSize = document.getElementById("art-size");
  var lSize = document.getElementById("art-size-l");
  var vSize = document.getElementById("art-size-v");
  var btnPaper = document.getElementById("art-paper");
  var btnPop = document.getElementById("art-pop");
  var btnUndo = document.getElementById("art-undo");
  var btnClear = document.getElementById("art-clear");
  var btnSave = document.getElementById("art-save");
  var infoEl = document.getElementById("art-info");

  var state = {
    brush: "rainbow",  // smooth | swirl | dots | rainbow | neon
    sym: 8,            // 1 | 2 | 6 | 8 | 12
    color: "#38bdf8",
    size: 8,
    darkPaper: true,
    drawing: false,
    lastX: 0, lastY: 0,
    hue: 0,
    undoStack: [],
    used: { rainbow: true },
    starred: false,
    msg: ""
  };

  function paperColor() {
    return state.darkPaper ? "#0b1120" : "#fefce8";
  }

  function fillPaper() {
    ctx.fillStyle = paperColor();
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  function pushUndo() {
    try {
      state.undoStack.push(canvas.toDataURL("image/png"));
      if (state.undoStack.length > 15) state.undoStack.shift();
      if (btnUndo) btnUndo.disabled = false;
    } catch (e) {}
  }

  function markStyleUsed(tag) {
    state.used[tag] = true;
    if (!state.starred && Object.keys(state.used).length >= 3) {
      state.starred = true;
      if (window.HodderNet && window.HodderNet.markStar) {
        window.HodderNet.markStar("art");
        if (window.HodderNet.celebrate) window.HodderNet.celebrate();
      }
      updateUI();
    }
  }

  function drawSingleStroke(x1, y1, x2, y2, col) {
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    if (state.brush === "dots") {
      /* Pointillism: cluster of pure micro-dots */
      var count = Math.max(4, Math.round(state.size * 0.9));
      for (var i = 0; i < count; i++) {
        var dx = (Math.random() - 0.5) * state.size * 2.6;
        var dy = (Math.random() - 0.5) * state.size * 2.6;
        ctx.fillStyle = i % 4 === 0 ? "#fef08a" : col;
        ctx.beginPath();
        ctx.arc(x2 + dx, y2 + dy, Math.max(1.8, state.size * 0.28), 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (state.brush === "swirl") {
      /* Van Gogh Starry Night layered dashes */
      var ang = Math.atan2(y2 - y1, x2 - x1);
      var perpX = -Math.sin(ang) * (state.size * 0.7);
      var perpY = Math.cos(ang) * (state.size * 0.7);
      ctx.strokeStyle = col;
      ctx.lineWidth = Math.max(2, state.size * 0.65);
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = Math.max(1.5, state.size * 0.35);
      ctx.beginPath(); ctx.moveTo(x1 + perpX, y1 + perpY); ctx.lineTo(x2 + perpX, y2 + perpY); ctx.stroke();
      ctx.strokeStyle = "#38bdf8";
      ctx.beginPath(); ctx.moveTo(x1 - perpX, y1 - perpY); ctx.lineTo(x2 - perpX, y2 - perpY); ctx.stroke();
    } else if (state.brush === "neon") {
      ctx.shadowColor = col;
      ctx.shadowBlur = state.size * 2.2;
      ctx.strokeStyle = col;
      ctx.lineWidth = state.size;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = Math.max(1.5, state.size * 0.35);
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    } else {
      /* Smooth or Rainbow */
      ctx.strokeStyle = col;
      ctx.lineWidth = state.size;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    }
    ctx.restore();
  }

  function paintSymmetry(x1, y1, x2, y2) {
    var col = state.brush === "rainbow" ? ("hsl(" + (state.hue % 360) + ", 92%, 60%)") : state.color;
    state.hue = (state.hue + 4) % 360;
    var cx = canvas.width / 2, cy = canvas.height / 2;

    if (state.sym === 1) {
      drawSingleStroke(x1, y1, x2, y2, col);
      return;
    }
    if (state.sym === 2) {
      drawSingleStroke(x1, y1, x2, y2, col);
      drawSingleStroke(canvas.width - x1, y1, canvas.width - x2, y2, col);
      return;
    }

    var n = state.sym;
    var step = (Math.PI * 2) / n;
    var rx1 = x1 - cx, ry1 = y1 - cy;
    var rx2 = x2 - cx, ry2 = y2 - cy;

    for (var i = 0; i < n; i++) {
      var a = i * step;
      var cosA = Math.cos(a), sinA = Math.sin(a);
      var nx1 = cx + rx1 * cosA - ry1 * sinA;
      var ny1 = cy + rx1 * sinA + ry1 * cosA;
      var nx2 = cx + rx2 * cosA - ry2 * sinA;
      var ny2 = cy + rx2 * sinA + ry2 * cosA;
      drawSingleStroke(nx1, ny1, nx2, ny2, col);

      /* Kaleidoscope 12x also mirrors each petal! */
      if (n === 12) {
        var mx1 = cx + (-rx1) * cosA - ry1 * sinA;
        var my1 = cy + (-rx1) * sinA + ry1 * cosA;
        var mx2 = cx + (-rx2) * cosA - ry2 * sinA;
        var my2 = cy + (-rx2) * sinA + ry2 * cosA;
        drawSingleStroke(mx1, my1, mx2, my2, col);
      }
    }
  }

  function getPos(e) {
    var rect = canvas.getBoundingClientRect();
    return [
      (e.clientX - rect.left) * (canvas.width / rect.width),
      (e.clientY - rect.top) * (canvas.height / rect.height)
    ];
  }

  canvas.addEventListener("pointerdown", function (e) {
    pushUndo();
    state.drawing = true;
    var p = getPos(e);
    state.lastX = p[0]; state.lastY = p[1];
    paintSymmetry(p[0], p[1], p[0] + 0.5, p[1] + 0.5);
    markStyleUsed("brush:" + state.brush);
    markStyleUsed("sym:" + state.sym);
  });
  canvas.addEventListener("pointermove", function (e) {
    if (!state.drawing) return;
    var p = getPos(e);
    paintSymmetry(state.lastX, state.lastY, p[0], p[1]);
    state.lastX = p[0]; state.lastY = p[1];
  });
  window.addEventListener("pointerup", function () { state.drawing = false; });

  /* 💥 Andy Warhol Pop-Art 4-Panel Remix! */
  function applyWarholPopArt() {
    pushUndo();
    var snap = document.createElement("canvas");
    snap.width = canvas.width;
    snap.height = canvas.height;
    snap.getContext("2d").drawImage(canvas, 0, 0);

    var W = canvas.width, H = canvas.height;
    var hw = W / 2, hh = H / 2;
    var tints = [
      { bg: "#ec4899", filter: "hue-rotate(0deg) saturate(1.8) contrast(1.2)" },
      { bg: "#06b6d4", filter: "hue-rotate(95deg) saturate(2.0) contrast(1.2)" },
      { bg: "#facc15", filter: "hue-rotate(190deg) saturate(1.9) contrast(1.25)" },
      { bg: "#8b5cf6", filter: "hue-rotate(275deg) saturate(2.0) contrast(1.2)" }
    ];

    ctx.save();
    tints.forEach(function (t, idx) {
      var ox = (idx % 2) * hw;
      var oy = Math.floor(idx / 2) * hh;
      ctx.fillStyle = t.bg;
      ctx.fillRect(ox, oy, hw, hh);
      ctx.save();
      ctx.filter = t.filter;
      ctx.globalAlpha = 0.88;
      ctx.drawImage(snap, 0, 0, W, H, ox, oy, hw, hh);
      ctx.restore();
    });
    ctx.restore();

    /* Bold Pop-Art panel dividers */
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(hw, 0); ctx.lineTo(hw, H);
    ctx.moveTo(0, hh); ctx.lineTo(W, hh);
    ctx.stroke();

    state.msg = T().popDone;
    markStyleUsed("warhol-pop");
    updateUI();
  }

  function updateUI() {
    var tr = T();
    if (brushBar) {
      brushBar.innerHTML = "";
      ["smooth", "swirl", "dots", "rainbow", "neon"].forEach(function (bKey) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "game-pill" + (state.brush === bKey ? " active" : "");
        b.textContent = tr.brushes[bKey];
        b.addEventListener("click", function () { state.brush = bKey; state.msg = ""; updateUI(); });
        brushBar.appendChild(b);
      });
    }
    if (symBar) {
      symBar.innerHTML = "";
      [1, 2, 6, 8, 12].forEach(function (n) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "game-pill" + (state.sym === n ? " active" : "");
        b.textContent = tr.syms[n];
        b.addEventListener("click", function () { state.sym = n; state.msg = ""; updateUI(); });
        symBar.appendChild(b);
      });
    }
    if (palBar) {
      palBar.innerHTML = "";
      PALETTE.forEach(function (hex) {
        var b = document.createElement("button");
        b.type = "button";
        b.setAttribute("aria-label", hex);
        b.style.cssText = "width:26px;height:26px;border-radius:50%;cursor:pointer;background:" + hex + ";border:" + (state.color === hex && state.brush !== "rainbow" ? "3px solid #facc15" : "2px solid #475569");
        b.addEventListener("click", function () {
          state.color = hex;
          if (state.brush === "rainbow") state.brush = "smooth";
          if (customCol) customCol.value = hex;
          updateUI();
        });
        palBar.appendChild(b);
      });
    }
    if (lSize) lSize.textContent = tr.sizeLbl;
    if (vSize) vSize.textContent = state.size + " px";
    if (btnPaper) btnPaper.textContent = state.darkPaper ? tr.paperDark : tr.paperLight;
    if (btnPop) btnPop.textContent = tr.popArt;
    if (btnUndo) { btnUndo.textContent = tr.undo; btnUndo.disabled = state.undoStack.length === 0; }
    if (btnClear) btnClear.textContent = tr.clear;
    if (btnSave) btnSave.textContent = tr.save;
    if (infoEl) infoEl.textContent = (state.msg || tr.tip) + (state.starred ? tr.starWon : "");
  }

  if (customCol) customCol.addEventListener("input", function () { state.color = customCol.value; if (state.brush === "rainbow") state.brush = "smooth"; updateUI(); });
  if (slSize) slSize.addEventListener("input", function () { state.size = Number(slSize.value); updateUI(); });
  if (btnPaper) btnPaper.addEventListener("click", function () { pushUndo(); state.darkPaper = !state.darkPaper; fillPaper(); updateUI(); });
  if (btnPop) btnPop.addEventListener("click", applyWarholPopArt);
  if (btnUndo) btnUndo.addEventListener("click", function () {
    if (!state.undoStack.length) return;
    var url = state.undoStack.pop();
    var img = new Image();
    img.onload = function () { ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.drawImage(img, 0, 0); };
    img.src = url;
    updateUI();
  });
  if (btnClear) btnClear.addEventListener("click", function () { pushUndo(); fillPaper(); state.msg = ""; updateUI(); });
  if (btnSave) btnSave.addEventListener("click", function () {
    var a = document.createElement("a");
    a.download = "hoddernet-art.png";
    a.href = canvas.toDataURL("image/png");
    a.click();
  });

  /* 3-Slot Offline Artwork Save / Load Gallery */
  var ART_KEY = "hoddernet-art-slots-v1";
  function readSlots() { try { return JSON.parse(localStorage.getItem(ART_KEY) || "{}"); } catch (e) { return {}; } }
  function writeSlots(obj) { try { localStorage.setItem(ART_KEY, JSON.stringify(obj)); } catch (e) {} }
  var slotBar = document.createElement("div");
  slotBar.className = "game-controls";
  slotBar.style.marginTop = "6px";
  if (infoEl && infoEl.parentNode) infoEl.parentNode.insertBefore(slotBar, infoEl);

  function renderSlots() {
    var slots = readSlots();
    var fr = isFr();
    slotBar.innerHTML = "";
    [1, 2, 3].forEach(function (n) {
      var has = !!slots["s" + n];
      var bSave = document.createElement("button");
      bSave.type = "button";
      bSave.className = "mini-btn";
      bSave.textContent = (fr ? "💾 Sauv. #" : "💾 Save #") + n;
      bSave.addEventListener("click", function () {
        var cur = readSlots();
        cur["s" + n] = canvas.toDataURL("image/jpeg", 0.78);
        writeSlots(cur);
        renderSlots();
        state.msg = fr ? ("✅ Œuvre sauvegardée dans #" + n + " !") : ("✅ Artwork saved offline to Slot #" + n + "!");
        updateUI();
      });
      var bLoad = document.createElement("button");
      bLoad.type = "button";
      bLoad.className = "game-pill" + (has ? " active" : "");
      bLoad.disabled = !has;
      bLoad.style.opacity = has ? "1" : "0.5";
      bLoad.textContent = (fr ? "📂 Ouvrir #" : "📂 Load #") + n;
      bLoad.addEventListener("click", function () {
        var cur = readSlots();
        if (!cur["s" + n]) return;
        pushUndo();
        var img = new Image();
        img.onload = function () { ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.drawImage(img, 0, 0); };
        img.src = cur["s" + n];
        state.msg = fr ? ("📂 Œuvre #" + n + " chargée !") : ("📂 Loaded artwork from Slot #" + n + "!");
        updateUI();
      });
      slotBar.appendChild(bSave);
      slotBar.appendChild(bLoad);
    });
  }

  window.addEventListener("hoddernet:langchange", function () { renderSlots(); updateUI(); });

  fillPaper();
  renderSlots();
  updateUI();
})();
