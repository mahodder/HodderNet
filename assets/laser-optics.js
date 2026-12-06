/* HodderNet Laser & Mirror Optics Puzzle Lab (8 Levels, Ray-Tracing, Bilingual EN + fr-CA) */
(function () {
  var cv = document.getElementById("laser-canvas");
  var clearBtn = document.getElementById("las-clear");
  var hintBtn = document.getElementById("las-hint");
  var nextBtn = document.getElementById("las-next");
  var hudEl = document.getElementById("las-hud");
  var statusEl = document.getElementById("las-status");
  if (!cv) return;
  var ctx = cv.getContext("2d");

  function isFr() { return window.HODDERNET_LANG === "fr"; }

  var COLS = 9, ROWS = 7, CELL = 60;
  // Directions: 0=Right, 1=Down, 2=Left, 3=Up
  var DX = [1, 0, -1, 0];
  var DY = [0, 1, 0, -1];

  var LEVELS = [
    {
      nameEn: "First Bounce", nameFr: "Premier rebond",
      laser: { x: 0, y: 3, dir: 0 },
      targets: [{ x: 5, y: 0 }],
      walls: [{ x: 6, y: 3 }, { x: 4, y: 1 }],
      splitters: [],
      hint: { x: 5, y: 3, m: "/" }
    },
    {
      nameEn: "Around the Wall", nameFr: "Autour du mur",
      laser: { x: 0, y: 1, dir: 0 },
      targets: [{ x: 8, y: 5 }],
      walls: [{ x: 4, y: 0 }, { x: 4, y: 1 }, { x: 4, y: 2 }, { x: 4, y: 3 }],
      splitters: [],
      hint: { x: 2, y: 1, m: "\\" }
    },
    {
      nameEn: "Zig-Zag Hall", nameFr: "Couloir en zig-zag",
      laser: { x: 0, y: 5, dir: 0 },
      targets: [{ x: 8, y: 1 }],
      walls: [{ x: 3, y: 4 }, { x: 3, y: 5 }, { x: 3, y: 6 }, { x: 6, y: 0 }, { x: 6, y: 1 }, { x: 6, y: 2 }],
      splitters: [],
      hint: { x: 2, y: 5, m: "/" }
    },
    {
      nameEn: "Prism Split!", nameFr: "Prisme séparateur !",
      laser: { x: 0, y: 3, dir: 0 },
      targets: [{ x: 4, y: 0 }, { x: 4, y: 6 }],
      walls: [{ x: 6, y: 3 }],
      splitters: [{ x: 4, y: 3 }],
      hint: { x: 4, y: 3, m: "ok" }
    },
    {
      nameEn: "The Vault", nameFr: "Le coffre-fort",
      laser: { x: 1, y: 6, dir: 3 },
      targets: [{ x: 7, y: 5 }],
      walls: [{ x: 3, y: 2 }, { x: 4, y: 2 }, { x: 5, y: 2 }, { x: 4, y: 3 }, { x: 4, y: 4 }, { x: 4, y: 5 }],
      splitters: [],
      hint: { x: 1, y: 1, m: "/" }
    },
    {
      nameEn: "Twin Sensors", nameFr: "Capteurs jumeaux",
      laser: { x: 0, y: 3, dir: 0 },
      targets: [{ x: 8, y: 1 }, { x: 8, y: 5 }],
      walls: [{ x: 5, y: 3 }, { x: 6, y: 3 }],
      splitters: [{ x: 3, y: 3 }],
      hint: { x: 3, y: 1, m: "/" }
    },
    {
      nameEn: "Triple Beam", nameFr: "Triple faisceau",
      laser: { x: 0, y: 3, dir: 0 },
      targets: [{ x: 3, y: 0 }, { x: 6, y: 0 }, { x: 6, y: 6 }],
      walls: [{ x: 3, y: 5 }, { x: 5, y: 3 }],
      splitters: [{ x: 3, y: 3 }, { x: 6, y: 3 }],
      hint: { x: 3, y: 6, m: "\\" }
    },
    {
      nameEn: "Optics Master", nameFr: "Maître de l'optique",
      laser: { x: 0, y: 0, dir: 0 },
      targets: [{ x: 8, y: 0 }, { x: 1, y: 6 }, { x: 8, y: 6 }],
      walls: [{ x: 4, y: 0 }, { x: 4, y: 1 }, { x: 4, y: 2 }, { x: 2, y: 4 }, { x: 6, y: 4 }],
      splitters: [{ x: 4, y: 3 }, { x: 4, y: 6 }],
      hint: { x: 2, y: 0, m: "\\" }
    }
  ];

  var lvlIdx = 0;
  var mirrors = {}; // "x,y" -> "/" or "\\"
  var hintCell = null;
  var solvedMap = {};
  var wonCurrent = false;

  function key(x, y) { return x + "," + y; }

  function isOccupiedFixed(lv, x, y) {
    if (lv.laser.x === x && lv.laser.y === y) return true;
    if (lv.walls.some(function (w) { return w.x === x && w.y === y; })) return true;
    if (lv.targets.some(function (t) { return t.x === x && t.y === y; })) return true;
    if (lv.splitters.some(function (s) { return s.x === x && s.y === y; })) return true;
    return false;
  }

  function reflect(dir, m) {
    // "/" : R(0)->U(3), U(3)->R(0), L(2)->D(1), D(1)->L(2)
    if (m === "/") return [3, 2, 1, 0][dir];
    // "\\" : R(0)->D(1), D(1)->R(0), L(2)->U(3), U(3)->L(2)
    return [1, 0, 3, 2][dir];
  }

  function traceBeams() {
    var lv = LEVELS[lvlIdx];
    var segs = [];
    var hitTargets = {};
    var queue = [{ x: lv.laser.x, y: lv.laser.y, dir: lv.laser.dir }];
    var visited = {};
    var guard = 0;

    while (queue.length && guard < 180) {
      guard++;
      var cur = queue.shift();
      var stateKey = cur.x + "," + cur.y + "," + cur.dir;
      if (visited[stateKey]) continue;
      visited[stateKey] = true;

      var nx = cur.x + DX[cur.dir];
      var ny = cur.y + DY[cur.dir];
      if (nx < 0 || nx >= COLS || ny < 0 || ny >= ROWS) {
        segs.push({ x1: cur.x, y1: cur.y, x2: cur.x + DX[cur.dir] * 0.5, y2: cur.y + DY[cur.dir] * 0.5 });
        continue;
      }

      segs.push({ x1: cur.x, y1: cur.y, x2: nx, y2: ny });

      if (lv.walls.some(function (w) { return w.x === nx && w.y === ny; })) continue;
      if (lv.targets.some(function (t) { return t.x === nx && t.y === ny; })) {
        hitTargets[key(nx, ny)] = true;
        // Beam continues through glass sensor!
        queue.push({ x: nx, y: ny, dir: cur.dir });
        continue;
      }
      if (lv.splitters.some(function (s) { return s.x === nx && s.y === ny; })) {
        // Splits beam perpendicular both ways!
        queue.push({ x: nx, y: ny, dir: (cur.dir + 1) % 4 });
        queue.push({ x: nx, y: ny, dir: (cur.dir + 3) % 4 });
        continue;
      }
      var m = mirrors[key(nx, ny)];
      if (m) {
        queue.push({ x: nx, y: ny, dir: reflect(cur.dir, m) });
      } else {
        queue.push({ x: nx, y: ny, dir: cur.dir });
      }
    }
    return { segs: segs, hitTargets: hitTargets };
  }

  function updateHud(hitCount) {
    var lv = LEVELS[lvlIdx];
    var mCount = Object.keys(mirrors).length;
    var lvName = isFr() ? lv.nameFr : lv.nameEn;
    if (hudEl) {
      if (isFr()) {
        hudEl.textContent = "Niveau " + (lvlIdx + 1) + "/8 : " + lvName + " · 🪞 Miroirs : " + mCount + " · 💎 Capteurs : " + hitCount + "/" + lv.targets.length + " · 🏆 Réussis : " + Object.keys(solvedMap).length + "/8";
      } else {
        hudEl.textContent = "Level " + (lvlIdx + 1) + "/8: " + lvName + " · 🪞 Mirrors: " + mCount + " · 💎 Targets: " + hitCount + "/" + lv.targets.length + " · 🏆 Solved: " + Object.keys(solvedMap).length + "/8";
      }
    }
  }

  function draw() {
    var lv = LEVELS[lvlIdx];
    var res = traceBeams();
    ctx.clearRect(0, 0, cv.width, cv.height);

    // Dark lab grid background
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.strokeStyle = "rgba(148, 163, 184, 0.22)";
    ctx.lineWidth = 1;
    for (var x = 0; x <= COLS; x++) {
      ctx.beginPath(); ctx.moveTo(x * CELL, 0); ctx.lineTo(x * CELL, ROWS * CELL); ctx.stroke();
    }
    for (var y = 0; y <= ROWS; y++) {
      ctx.beginPath(); ctx.moveTo(0, y * CELL); ctx.lineTo(COLS * CELL, y * CELL); ctx.stroke();
    }

    // Hint glow
    if (hintCell) {
      ctx.fillStyle = "rgba(250, 204, 21, 0.24)";
      ctx.fillRect(hintCell.x * CELL + 3, hintCell.y * CELL + 3, CELL - 6, CELL - 6);
    }

    // Walls
    lv.walls.forEach(function (w) {
      ctx.fillStyle = "#334155";
      ctx.fillRect(w.x * CELL + 4, w.y * CELL + 4, CELL - 8, CELL - 8);
      ctx.strokeStyle = "#64748b";
      ctx.lineWidth = 2;
      ctx.strokeRect(w.x * CELL + 4, w.y * CELL + 4, CELL - 8, CELL - 8);
    });

    // Laser beam glow + core
    ctx.save();
    ctx.lineCap = "round";
    res.segs.forEach(function (s) {
      var x1 = (s.x1 + 0.5) * CELL, y1 = (s.y1 + 0.5) * CELL;
      var x2 = (s.x2 + 0.5) * CELL, y2 = (s.y2 + 0.5) * CELL;
      ctx.strokeStyle = "rgba(56, 189, 248, 0.35)";
      ctx.lineWidth = 11;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    });
    ctx.restore();

    // Splitters (crystal prisms)
    lv.splitters.forEach(function (sp) {
      var cx = (sp.x + 0.5) * CELL, cy = (sp.y + 0.5) * CELL;
      ctx.fillStyle = "rgba(192, 132, 252, 0.35)";
      ctx.strokeStyle = "#c084fc";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 18); ctx.lineTo(cx + 18, cy);
      ctx.lineTo(cx, cy + 18); ctx.lineTo(cx - 18, cy);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
    });

    // Mirrors
    Object.keys(mirrors).forEach(function (k) {
      var pts = k.split(",").map(Number);
      var cx = (pts[0] + 0.5) * CELL, cy = (pts[1] + 0.5) * CELL;
      var m = mirrors[k];
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 6;
      ctx.lineCap = "round";
      ctx.beginPath();
      if (m === "/") { ctx.moveTo(cx - 18, cy + 18); ctx.lineTo(cx + 18, cy - 18); }
      else { ctx.moveTo(cx - 18, cy - 18); ctx.lineTo(cx + 18, cy + 18); }
      ctx.stroke();
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 2;
      ctx.stroke();
    });

    // Targets
    var hitCount = 0;
    lv.targets.forEach(function (t) {
      var hit = !!res.hitTargets[key(t.x, t.y)];
      if (hit) hitCount++;
      var cx = (t.x + 0.5) * CELL, cy = (t.y + 0.5) * CELL;
      ctx.fillStyle = hit ? "#22c55e" : "#f59e0b";
      ctx.beginPath(); ctx.arc(cx, cy, 16, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = hit ? "#bbf7d0" : "#fef08a";
      ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = "#0f172a";
      ctx.font = "bold 16px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(hit ? "✓" : "💎", cx, cy);
    });

    // Laser Emitter
    var lx = (lv.laser.x + 0.5) * CELL, ly = (lv.laser.y + 0.5) * CELL;
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(lx - 18, ly - 14, 36, 28);
    ctx.strokeStyle = "#fecaca";
    ctx.lineWidth = 2.5;
    ctx.strokeRect(lx - 18, ly - 14, 36, 28);
    ctx.fillStyle = "#fff";
    ctx.font = "bold 14px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("🔦", lx, ly);

    updateHud(hitCount);

    if (hitCount === lv.targets.length && !wonCurrent) {
      wonCurrent = true;
      solvedMap[lvlIdx] = true;
      var totalSolved = Object.keys(solvedMap).length;
      if (totalSolved >= 3 && window.HodderNet) {
        window.HodderNet.markStar("laser-optics");
        if (totalSolved === 3 || totalSolved === LEVELS.length) window.HodderNet.celebrate();
      }
      if (statusEl) {
        statusEl.textContent = isFr()
          ? "🎉 Niveau réussi ! Tous les capteurs sont allumés ! (" + totalSolved + "/8)"
          : "🎉 Level Solved! All sensors lit up! (" + totalSolved + "/8)";
      }
      if (nextBtn) nextBtn.hidden = (lvlIdx >= LEVELS.length - 1);
    }
  }

  function loadLevel(idx) {
    lvlIdx = idx;
    mirrors = {};
    hintCell = null;
    wonCurrent = false;
    if (nextBtn) nextBtn.hidden = true;
    document.querySelectorAll("[data-las-lvl]").forEach(function (b) {
      b.classList.toggle("active", Number(b.dataset.lasLvl) === lvlIdx);
    });
    if (statusEl) {
      statusEl.textContent = isFr()
        ? "Touche une case vide pour placer un miroir (/), retouche pour le tourner (\\), ou encore pour l'enlever !"
        : "Tap an empty square to place a mirror (/), tap again to rotate (\\), or tap a 3rd time to remove!";
    }
    draw();
  }

  function handleTap(e) {
    if (e.touches) e.preventDefault();
    var rect = cv.getBoundingClientRect();
    var cx = e.touches ? e.touches[0].clientX : e.clientX;
    var cy = e.touches ? e.touches[0].clientY : e.clientY;
    var gx = Math.floor(((cx - rect.left) * (cv.width / rect.width)) / CELL);
    var gy = Math.floor(((cy - rect.top) * (cv.height / rect.height)) / CELL);
    if (gx < 0 || gx >= COLS || gy < 0 || gy >= ROWS) return;
    if (isOccupiedFixed(LEVELS[lvlIdx], gx, gy)) return;

    var k = key(gx, gy);
    if (!mirrors[k]) mirrors[k] = "/";
    else if (mirrors[k] === "/") mirrors[k] = "\\";
    else delete mirrors[k];
    hintCell = null;
    draw();
  }

  cv.addEventListener("mousedown", handleTap);
  cv.addEventListener("touchstart", handleTap, { passive: false });
  if (clearBtn) clearBtn.addEventListener("click", function () { mirrors = {}; hintCell = null; wonCurrent = false; draw(); });
  if (hintBtn) {
    hintBtn.addEventListener("click", function () {
      var h = LEVELS[lvlIdx].hint;
      if (h && h.m !== "ok") {
        hintCell = { x: h.x, y: h.y };
        if (statusEl) {
          statusEl.textContent = isFr()
            ? "💡 Indice : Essaie de placer un miroir " + h.m + " sur la case jaune !"
            : "💡 Hint: Try placing a " + h.m + " mirror on the glowing yellow square!";
        }
        draw();
      } else if (statusEl) {
        statusEl.textContent = isFr()
          ? "💡 Le prisme violet divise déjà le laser vers les deux capteurs !"
          : "💡 The purple prism splits the laser beam straight into both targets!";
      }
    });
  }
  if (nextBtn) nextBtn.addEventListener("click", function () { if (lvlIdx < LEVELS.length - 1) loadLevel(lvlIdx + 1); });
  document.querySelectorAll("[data-las-lvl]").forEach(function (b) {
    b.addEventListener("click", function () { loadLevel(Number(b.dataset.lasLvl)); });
  });
  document.addEventListener("hoddernet:langchange", function () { draw(); });

  loadLevel(0);
})();
