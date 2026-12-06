/* ============ HodderNet Conway's Game of Life (38x22 grid · Gliders · Pulsar · Gosper Glider Gun) ============ */
(function () {
  var canvas = document.getElementById("gol-canvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  var COLS = 38, ROWS = 22, CELL = 16;
  canvas.width = COLS * CELL;
  canvas.height = ROWS * CELL;

  var grid = makeEmpty();
  var running = false, timer = null, gen = 0, drawing = false, drawVal = 1, starred = false;
  var playBtn = document.getElementById("gol-play");
  var speedIn = document.getElementById("gol-speed");
  var stEl = document.getElementById("gol-status");

  function makeEmpty() {
    var g = [];
    for (var r = 0; r < ROWS; r++) {
      g[r] = [];
      for (var c = 0; c < COLS; c++) g[r][c] = 0;
    }
    return g;
  }

  function countAlive() {
    var n = 0;
    for (var r = 0; r < ROWS; r++) for (var c = 0; c < COLS; c++) n += grid[r][c];
    return n;
  }

  function draw() {
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    for (var r = 0; r < ROWS; r++) {
      for (var c = 0; c < COLS; c++) {
        if (grid[r][c]) {
          ctx.fillStyle = "#34d399";
          ctx.fillRect(c * CELL + 1, r * CELL + 1, CELL - 2, CELL - 2);
        } else {
          ctx.strokeStyle = "rgba(148,163,184,0.12)";
          ctx.strokeRect(c * CELL + 0.5, r * CELL + 0.5, CELL - 1, CELL - 1);
        }
      }
    }
    if (stEl) {
      stEl.textContent = "Generation: " + gen + "  ·  Living Cells: " + countAlive() + (starred ? "  ·  ⭐ Star earned!" : "");
    }
  }

  function step() {
    var next = makeEmpty();
    for (var r = 0; r < ROWS; r++) {
      for (var c = 0; c < COLS; c++) {
        var nb = 0;
        for (var dr = -1; dr <= 1; dr++) {
          for (var dc = -1; dc <= 1; dc++) {
            if (!dr && !dc) continue;
            var nr = (r + dr + ROWS) % ROWS;
            var nc = (c + dc + COLS) % COLS;
            nb += grid[nr][nc];
          }
        }
        if (grid[r][c]) next[r][c] = (nb === 2 || nb === 3) ? 1 : 0;
        else next[r][c] = (nb === 3) ? 1 : 0;
      }
    }
    grid = next;
    gen++;
    if (gen >= 30 && !starred && countAlive() > 0) {
      starred = true;
      if (window.HodderNet) {
        window.HodderNet.markStar("game-of-life");
        window.HodderNet.celebrate();
      }
    }
    draw();
  }

  function stop() {
    running = false;
    if (timer) { clearInterval(timer); timer = null; }
    if (playBtn) playBtn.textContent = "▶️ Play";
  }

  function start() {
    stop();
    running = true;
    if (playBtn) playBtn.textContent = "⏸️ Pause";
    var delay = Math.max(40, 320 - Number(speedIn ? speedIn.value : 180));
    timer = setInterval(step, delay);
  }

  function stamp(coords, offR, offC) {
    stop();
    grid = makeEmpty();
    gen = 0;
    coords.forEach(function (pt) {
      var r = pt[0] + offR, c = pt[1] + offC;
      if (r >= 0 && r < ROWS && c >= 0 && c < COLS) grid[r][c] = 1;
    });
    draw();
  }

  var PATTERNS = {
    glider: [[0, 1], [1, 2], [2, 0], [2, 1], [2, 2]],
    spaceship: [[0, 1], [0, 4], [1, 0], [2, 0], [2, 4], [3, 0], [3, 1], [3, 2], [3, 3]],
    pulsar: [
      [0, 2], [0, 3], [0, 4], [0, 8], [0, 9], [0, 10],
      [2, 0], [3, 0], [4, 0], [2, 5], [3, 5], [4, 5], [2, 7], [3, 7], [4, 7], [2, 12], [3, 12], [4, 12],
      [5, 2], [5, 3], [5, 4], [5, 8], [5, 9], [5, 10],
      [7, 2], [7, 3], [7, 4], [7, 8], [7, 9], [7, 10],
      [8, 0], [9, 0], [10, 0], [8, 5], [9, 5], [10, 5], [8, 7], [9, 7], [10, 7], [8, 12], [9, 12], [10, 12],
      [12, 2], [12, 3], [12, 4], [12, 8], [12, 9], [12, 10]
    ],
    gun: [
      [5, 1], [5, 2], [6, 1], [6, 2],
      [5, 11], [6, 11], [7, 11], [4, 12], [8, 12], [3, 13], [9, 13], [3, 14], [9, 14],
      [6, 15], [4, 16], [8, 16], [5, 17], [6, 17], [7, 17], [6, 18],
      [3, 21], [4, 21], [5, 21], [3, 22], [4, 22], [5, 22], [2, 23], [6, 23],
      [1, 25], [2, 25], [6, 25], [7, 25],
      [3, 35], [4, 35], [3, 36], [4, 36]
    ]
  };

  function cellAt(e) {
    var rect = canvas.getBoundingClientRect();
    var src = e.touches ? e.touches[0] : e;
    var c = Math.floor(((src.clientX - rect.left) * (canvas.width / rect.width)) / CELL);
    var r = Math.floor(((src.clientY - rect.top) * (canvas.height / rect.height)) / CELL);
    return (r >= 0 && r < ROWS && c >= 0 && c < COLS) ? [r, c] : null;
  }

  canvas.addEventListener("mousedown", function (e) {
    var pt = cellAt(e); if (!pt) return;
    drawing = true;
    drawVal = grid[pt[0]][pt[1]] ? 0 : 1;
    grid[pt[0]][pt[1]] = drawVal;
    draw();
  });
  canvas.addEventListener("mousemove", function (e) {
    if (!drawing) return;
    var pt = cellAt(e); if (!pt) return;
    grid[pt[0]][pt[1]] = drawVal;
    draw();
  });
  window.addEventListener("mouseup", function () { drawing = false; });
  canvas.addEventListener("touchstart", function (e) {
    var pt = cellAt(e); if (!pt) return;
    drawing = true;
    drawVal = grid[pt[0]][pt[1]] ? 0 : 1;
    grid[pt[0]][pt[1]] = drawVal;
    draw();
    if (e.cancelable) e.preventDefault();
  }, { passive: false });
  canvas.addEventListener("touchmove", function (e) {
    if (!drawing) return;
    var pt = cellAt(e); if (!pt) return;
    grid[pt[0]][pt[1]] = drawVal;
    draw();
    if (e.cancelable) e.preventDefault();
  }, { passive: false });
  canvas.addEventListener("touchend", function () { drawing = false; });

  playBtn.addEventListener("click", function () { if (running) stop(); else start(); });
  document.getElementById("gol-step").addEventListener("click", function () { stop(); step(); });
  document.getElementById("gol-clear").addEventListener("click", function () { stop(); grid = makeEmpty(); gen = 0; draw(); });
  document.getElementById("gol-rand").addEventListener("click", function () {
    stop(); gen = 0;
    for (var r = 0; r < ROWS; r++) for (var c = 0; c < COLS; c++) grid[r][c] = Math.random() < 0.28 ? 1 : 0;
    draw();
  });
  if (speedIn) {
    speedIn.addEventListener("input", function () { if (running) start(); });
  }
  document.querySelectorAll("[data-gol]").forEach(function (b) {
    b.addEventListener("click", function () {
      var k = b.dataset.gol;
      if (k === "gun") stamp(PATTERNS.gun, 1, 0);
      else if (k === "pulsar") stamp(PATTERNS.pulsar, 4, 12);
      else if (k === "spaceship") stamp(PATTERNS.spaceship, 8, 4);
      else stamp(PATTERNS.glider, 3, 4);
    });
  });

  stamp(PATTERNS.gun, 1, 0);
})();
