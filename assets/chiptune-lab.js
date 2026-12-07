/* HodderNet 8-Bit Chiptune Beat & Melody Sequencer (100% Offline Web Audio) */
(function () {
  var gridEl = document.getElementById("chip-grid");
  var playBtn = document.getElementById("chip-play");
  var clearBtn = document.getElementById("chip-clear");
  var randBtn = document.getElementById("chip-rand");
  var waveSel = document.getElementById("chip-wave");
  var bpmInput = document.getElementById("chip-bpm");
  var bpmOut = document.getElementById("chip-bpm-out");
  var statusEl = document.getElementById("chip-status");
  if (!gridEl || !playBtn) return;

  var STEPS = 16;
  var ROWS = [
    { name: "C5", freq: 523.25, kind: "note", col: "#a78bfa" },
    { name: "A4", freq: 440.0,  kind: "note", col: "#60a5fa" },
    { name: "G4", freq: 392.0,  kind: "note", col: "#38bdf8" },
    { name: "E4", freq: 329.63, kind: "note", col: "#34d399" },
    { name: "D4", freq: 293.66, kind: "note", col: "#a3e635" },
    { name: "C4", freq: 261.63, kind: "note", col: "#facc15" },
    { name: "A3", freq: 220.0,  kind: "note", col: "#fb923c" },
    { name: "🥁 Kick", freq: 110, kind: "kick", col: "#f87171" },
    { name: "✨ Hat",  freq: 800, kind: "hat",  col: "#f472b6" }
  ];

  var pattern = [];
  for (var r = 0; r < ROWS.length; r++) {
    pattern.push(new Array(STEPS).fill(false));
  }

  var audioCtx = null;
  function getCtx() {
    if (!audioCtx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        try { audioCtx = new AC({ latencyHint: "interactive" }); } catch (e) { audioCtx = new AC(); }
      }
    }
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }
  function warmAudio() {
    var ctx = getCtx();
    if (!ctx) return;
    try {
      var buf = ctx.createBuffer(1, 1, 22050);
      var src = ctx.createBufferSource();
      src.buffer = buf;
      src.connect(ctx.destination);
      src.start(0);
    } catch (e) { /* ignore */ }
  }
  document.addEventListener("pointerdown", warmAudio, { once: true, passive: true });
  document.addEventListener("keydown", warmAudio, { once: true });

  function playNote(row, dur) {
    var ctx = getCtx();
    if (!ctx) return;
    var now = ctx.currentTime;
    if (row.kind === "kick") {
      var osc = ctx.createOscillator();
      var g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(145, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.12);
      g.gain.setValueAtTime(0.18, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(now); osc.stop(now + 0.15);
    } else if (row.kind === "hat") {
      var osc2 = ctx.createOscillator();
      var g2 = ctx.createGain();
      osc2.type = "square";
      osc2.frequency.setValueAtTime(1200 + Math.random() * 500, now);
      g2.gain.setValueAtTime(0.045, now);
      g2.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
      osc2.connect(g2); g2.connect(ctx.destination);
      osc2.start(now); osc2.stop(now + 0.05);
    } else {
      var osc3 = ctx.createOscillator();
      var g3 = ctx.createGain();
      osc3.type = (waveSel && waveSel.value) || "square";
      osc3.frequency.setValueAtTime(row.freq, now);
      g3.gain.setValueAtTime(0.09, now);
      g3.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc3.connect(g3); g3.connect(ctx.destination);
      osc3.start(now); osc3.stop(now + dur + 0.01);
    }
  }

  var cellEls = [];
  function buildGrid() {
    gridEl.innerHTML = "";
    cellEls = [];
    for (var r = 0; r < ROWS.length; r++) {
      var rowEl = document.createElement("div");
      rowEl.className = "chip-row";
      var lbl = document.createElement("span");
      lbl.className = "chip-label";
      lbl.textContent = ROWS[r].name;
      rowEl.appendChild(lbl);
      var rCells = [];
      for (var s = 0; s < STEPS; s++) {
        (function (ri, si) {
          var b = document.createElement("button");
          b.type = "button";
          b.className = "chip-cell" + (si % 4 === 0 ? " beat" : "");
          b.setAttribute("aria-label", ROWS[ri].name + " step " + (si + 1));
          b.addEventListener("pointerdown", function (e) {
            e.preventDefault();
            pattern[ri][si] = !pattern[ri][si];
            b.classList.toggle("on", pattern[ri][si]);
            b.style.background = pattern[ri][si] ? ROWS[ri].col : "";
            if (pattern[ri][si]) playNote(ROWS[ri], 0.16);
          });
          rowEl.appendChild(b);
          rCells.push(b);
        })(r, s);
      }
      gridEl.appendChild(rowEl);
      cellEls.push(rCells);
    }
  }

  function syncGrid() {
    for (var r = 0; r < ROWS.length; r++) {
      for (var s = 0; s < STEPS; s++) {
        var on = pattern[r][s];
        cellEls[r][s].classList.toggle("on", on);
        cellEls[r][s].style.background = on ? ROWS[r].col : "";
      }
    }
  }

  var PRESETS = {
    chill: [
      [0, 0], [2, 2], [3, 4], [5, 6], [0, 8], [1, 10], [2, 12], [3, 14],
      [7, 0], [7, 8], [8, 4], [8, 12]
    ],
    boss: [
      [5, 0], [3, 1], [2, 2], [0, 3], [2, 4], [3, 5], [5, 6], [6, 7],
      [5, 8], [3, 9], [2, 10], [0, 11], [1, 12], [2, 13], [3, 14], [5, 15],
      [7, 0], [7, 4], [7, 8], [7, 12], [8, 2], [8, 6], [8, 10], [8, 14]
    ],
    space: [
      [0, 0], [3, 3], [1, 6], [4, 9], [2, 12], [5, 14],
      [7, 0], [7, 6], [7, 12], [8, 3], [8, 9], [8, 15]
    ]
  };

  function loadPreset(name) {
    for (var r = 0; r < ROWS.length; r++) pattern[r].fill(false);
    (PRESETS[name] || []).forEach(function (pt) {
      if (pattern[pt[0]]) pattern[pt[0]][pt[1]] = true;
    });
    syncGrid();
    if (statusEl) statusEl.textContent = "Loaded preset! Hit ▶️ Play or tap squares to remix it!";
  }

  var playing = false, timer = null, step = 0, starred = false;
  function tick() {
    for (var r = 0; r < ROWS.length; r++) {
      for (var s = 0; s < STEPS; s++) {
        cellEls[r][s].classList.toggle("now", s === step);
      }
      if (pattern[r][step]) playNote(ROWS[r], 0.18);
    }
    step = (step + 1) % STEPS;
  }

  function startStop() {
    if (playing) {
      playing = false;
      clearInterval(timer);
      playBtn.textContent = "▶️ Play Loop";
      for (var r = 0; r < ROWS.length; r++) {
        for (var s = 0; s < STEPS; s++) cellEls[r][s].classList.remove("now");
      }
    } else {
      playing = true;
      step = 0;
      playBtn.textContent = "⏹️ Stop";
      var bpm = bpmInput ? Number(bpmInput.value) : 120;
      var ms = Math.round((60 / bpm / 4) * 1000);
      tick();
      timer = setInterval(tick, ms);
      var count = 0;
      for (var r2 = 0; r2 < ROWS.length; r2++) {
        for (var s2 = 0; s2 < STEPS; s2++) if (pattern[r2][s2]) count++;
      }
      if (count >= 6 && !starred) {
        starred = true;
        if (window.HodderNet && window.HodderNet.markStar) window.HodderNet.markStar("chiptune-synth");
        if (statusEl) statusEl.textContent = "⭐ Awesome chiptune track! Star earned — keep remixing!";
      }
    }
  }

  playBtn.addEventListener("click", startStop);
  if (clearBtn) {
    clearBtn.addEventListener("click", function () {
      for (var r = 0; r < ROWS.length; r++) pattern[r].fill(false);
      syncGrid();
      if (statusEl) statusEl.textContent = "Cleared! Tap any squares to compose your own 8-bit song.";
    });
  }
  if (randBtn) {
    randBtn.addEventListener("click", function () {
      for (var r = 0; r < ROWS.length; r++) {
        for (var s = 0; s < STEPS; s++) {
          if (r < 7) pattern[r][s] = Math.random() < 0.14;
          else if (r === 7) pattern[r][s] = (s % 4 === 0);
          else pattern[r][s] = (s % 4 === 2);
        }
      }
      syncGrid();
      if (statusEl) statusEl.textContent = "🎲 Generated a brand-new 8-bit groove! Hit ▶️ Play Loop!";
    });
  }
  if (bpmInput) {
    bpmInput.addEventListener("input", function () {
      if (bpmOut) bpmOut.textContent = bpmInput.value + " BPM";
      if (playing) {
        clearInterval(timer);
        var ms = Math.round((60 / Number(bpmInput.value) / 4) * 1000);
        timer = setInterval(tick, ms);
      }
    });
  }
  document.querySelectorAll("[data-chip-preset]").forEach(function (b) {
    b.addEventListener("click", function () { loadPreset(b.dataset.chipPreset); });
  });

  /* 3-Slot Offline Save / Load Beat Gallery */
  var CHIP_SAVE_KEY = "hoddernet-chiptune-slots-v1";
  var isFrChip = function () { return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr"; };
  function readChipSlots() {
    try { return JSON.parse(localStorage.getItem(CHIP_SAVE_KEY) || "{}"); } catch (e) { return {}; }
  }
  function writeChipSlots(obj) {
    try { localStorage.setItem(CHIP_SAVE_KEY, JSON.stringify(obj)); } catch (e) {}
  }
  var chipSlotBar = document.createElement("div");
  chipSlotBar.className = "game-controls";
  chipSlotBar.style.marginTop = "8px";
  if (statusEl && statusEl.parentNode) statusEl.parentNode.insertBefore(chipSlotBar, statusEl);

  function renderChipSlots() {
    var slots = readChipSlots();
    var fr = isFrChip();
    chipSlotBar.innerHTML = "";
    [1, 2, 3].forEach(function (n) {
      var has = !!slots["s" + n];
      var bSave = document.createElement("button");
      bSave.type = "button";
      bSave.className = "mini-btn";
      bSave.textContent = (fr ? "💾 Sauv. #" : "💾 Save #") + n;
      bSave.addEventListener("click", function () {
        var cur = readChipSlots();
        cur["s" + n] = { pattern: pattern.map(function (r) { return r.slice(); }), bpm: bpmInput ? Number(bpmInput.value) : 120 };
        writeChipSlots(cur);
        renderChipSlots();
        if (statusEl) statusEl.textContent = fr ? ("✅ Rythme sauvegardé dans #" + n + " !") : ("✅ Beat saved offline to Slot #" + n + "!");
      });
      var bLoad = document.createElement("button");
      bLoad.type = "button";
      bLoad.className = "game-pill" + (has ? " active" : "");
      bLoad.disabled = !has;
      bLoad.style.opacity = has ? "1" : "0.5";
      bLoad.textContent = (fr ? "📂 Ouvrir #" : "📂 Load #") + n;
      bLoad.addEventListener("click", function () {
        var cur = readChipSlots();
        var s = cur["s" + n];
        if (!s || !s.pattern) return;
        for (var r = 0; r < ROWS.length; r++) {
          if (s.pattern[r]) pattern[r] = s.pattern[r].slice();
        }
        if (bpmInput && s.bpm) {
          bpmInput.value = s.bpm;
          if (bpmOut) bpmOut.textContent = s.bpm + " BPM";
        }
        syncGrid();
        if (statusEl) statusEl.textContent = fr ? ("📂 Rythme #" + n + " chargé !") : ("📂 Loaded saved beat from Slot #" + n + "!");
      });
      chipSlotBar.appendChild(bSave);
      chipSlotBar.appendChild(bLoad);
    });
  }
  window.addEventListener("hoddernet:langchange", renderChipSlots);

  buildGrid();
  loadPreset("chill");
  renderChipSlots();
})();
