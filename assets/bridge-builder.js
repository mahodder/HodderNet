/* HodderNet Bridge Builder Truss Physics Lab (100% Offline Canvas) */
(function () {
  var cv = document.getElementById("bridge-canvas");
  var testBtn = document.getElementById("br-test");
  var clearBtn = document.getElementById("br-clear");
  var hintBtn = document.getElementById("br-hint");
  var hudEl = document.getElementById("br-hud");
  var statusEl = document.getElementById("br-status");
  if (!cv || !testBtn) return;
  var ctx = cv.getContext("2d");

  var LEVELS = [
    { name: "Creek Crossing", spans: 3, budget: 280, truckMass: 1.0 },
    { name: "Canyon Gorge",   spans: 4, budget: 420, truckMass: 1.35 },
    { name: "Mega Hauler",    spans: 5, budget: 580, truckMass: 1.7 }
  ];

  var MAT = {
    road:  { name: "Road",  cost: 20, maxStrain: 0.085, color: "#d97706", width: 7 },
    steel: { name: "Steel", cost: 35, maxStrain: 0.145, color: "#475569", width: 5 }
  };

  var lvlIdx = 0;
  var mode = "road"; // "road" | "steel" | "erase"
  var nodes = [];    // { x, y, ox, oy, fixed, row, col }
  var beams = [];    // { a, b, mat, rest, broken, stress }
  var selectedNode = -1;
  var simulating = false;
  var animId = 0;
  var truckX = 0;
  var starred = false;

  function buildGridNodes() {
    var lv = LEVELS[lvlIdx];
    nodes = [];
    beams = [];
    selectedNode = -1;
    simulating = false;
    cancelAnimationFrame(animId);
    var leftX = 90, rightX = cv.width - 90;
    var stepX = (rightX - leftX) / lv.spans;
    var deckY = 205, topY = 125;
    for (var c = 0; c <= lv.spans; c++) {
      var x = leftX + c * stepX;
      var isEnd = (c === 0 || c === lv.spans);
      nodes.push({ x: x, y: deckY, ox: x, oy: deckY, bx: x, by: deckY, fixed: isEnd, row: 0, col: c });
    }
    for (var c2 = 0; c2 < lv.spans; c2++) {
      var mx = leftX + (c2 + 0.5) * stepX;
      nodes.push({ x: mx, y: topY, ox: mx, oy: topY, bx: mx, by: topY, fixed: false, row: 1, col: c2 });
    }
    // Pre-lay the road deck so kids can immediately add triangle supports or test why flat bridges fail!
    for (var i = 0; i < lv.spans; i++) {
      addBeam(i, i + 1, "road");
    }
    updateHud();
    if (statusEl) statusEl.textContent = "Click two dots to add Steel triangles, then hit 🚚 Test Truck!";
    draw();
  }

  function spentBudget() {
    return beams.reduce(function (acc, b) { return acc + MAT[b.mat].cost; }, 0);
  }

  function addBeam(a, b, mat) {
    if (a === b) return false;
    for (var i = 0; i < beams.length; i++) {
      if ((beams[i].a === a && beams[i].b === b) || (beams[i].a === b && beams[i].b === a)) return false;
    }
    var lv = LEVELS[lvlIdx];
    if (spentBudget() + MAT[mat].cost > lv.budget) {
      if (statusEl) statusEl.textContent = "💰 Out of budget! Switch to 🗑️ Erase to remove a beam first.";
      return false;
    }
    var dx = nodes[a].bx - nodes[b].bx;
    var dy = nodes[a].by - nodes[b].by;
    beams.push({ a: a, b: b, mat: mat, rest: Math.hypot(dx, dy), broken: false, stress: 0 });
    return true;
  }

  function updateHud() {
    var lv = LEVELS[lvlIdx];
    var left = lv.budget - spentBudget();
    if (hudEl) {
      hudEl.textContent = "Level " + (lvlIdx + 1) + ": " + lv.name + " · 💰 Budget Left: $" + left + " / $" + lv.budget + " · 🔩 Beams: " + beams.length;
    }
  }

  function applyHintTruss() {
    if (simulating) stopSim();
    buildGridNodes();
    var lv = LEVELS[lvlIdx];
    var topStart = lv.spans + 1;
    for (var i = 0; i < lv.spans; i++) {
      addBeam(i, topStart + i, "steel");
      addBeam(i + 1, topStart + i, "steel");
      if (i < lv.spans - 1) addBeam(topStart + i, topStart + i + 1, "steel");
    }
    updateHud();
    if (statusEl) statusEl.textContent = "💡 Built a classic Warren Triangle Truss! Hit 🚚 Test Truck to see how triangles share the load!";
    draw();
  }

  function stopSim() {
    simulating = false;
    cancelAnimationFrame(animId);
    testBtn.textContent = "🚚 Test Truck!";
    nodes.forEach(function (n) { n.x = n.bx; n.y = n.by; n.ox = n.bx; n.oy = n.by; });
    beams.forEach(function (b) { b.broken = false; b.stress = 0; });
    draw();
  }

  function startSim() {
    if (simulating) { stopSim(); return; }
    simulating = true;
    selectedNode = -1;
    testBtn.textContent = "⏹️ Reset Bridge";
    nodes.forEach(function (n) { n.x = n.bx; n.y = n.by; n.ox = n.bx; n.oy = n.by; });
    beams.forEach(function (b) { b.broken = false; b.stress = 0; });
    truckX = 52;
    if (statusEl) statusEl.textContent = "🚚 Truck crossing... watch beam stress (green = safe, red = snapping)!";
    stepSim();
  }

  function stepSim() {
    if (!simulating) return;
    var lv = LEVELS[lvlIdx];
    truckX += 1.85;

    // Verlet integration + gravity
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (n.fixed) continue;
      var vx = (n.x - n.ox) * 0.94;
      var vy = (n.y - n.oy) * 0.94;
      n.ox = n.x;
      n.oy = n.y;
      n.x += vx;
      n.y += vy + 0.16;
    }

    // Apply truck downward load to nearest road-row nodes
    for (var j = 0; j <= lv.spans; j++) {
      var rn = nodes[j];
      if (rn.fixed) continue;
      var dist = Math.abs(rn.x - truckX);
      if (dist < 110) {
        var factor = (1 - dist / 110) * 1.15 * lv.truckMass;
        rn.y += factor;
      }
    }

    // Satisfy beam constraints (multiple iterations for stiff trusses)
    for (var iter = 0; iter < 8; iter++) {
      for (var k = 0; k < beams.length; k++) {
        var b = beams[k];
        if (b.broken) continue;
        var na = nodes[b.a], nb = nodes[b.b];
        var dx = nb.x - na.x, dy = nb.y - na.y;
        var d = Math.hypot(dx, dy) || 0.0001;
        var diff = (d - b.rest) / d;
        var strain = Math.abs(d - b.rest) / b.rest;
        b.stress = Math.min(1, strain / MAT[b.mat].maxStrain);
        if (strain > MAT[b.mat].maxStrain) {
          b.broken = true;
          continue;
        }
        var mx = dx * 0.5 * diff;
        var my = dy * 0.5 * diff;
        if (!na.fixed && !nb.fixed) {
          na.x += mx; na.y += my;
          nb.x -= mx; nb.y -= my;
        } else if (!na.fixed) {
          na.x += mx * 2; na.y += my * 2;
        } else if (!nb.fixed) {
          nb.x -= mx * 2; nb.y -= my * 2;
        }
      }
    }

    // Check collapse (any deck node fell too low)
    var collapsed = false;
    for (var c = 0; c <= lv.spans; c++) {
      if (nodes[c].y > 275) collapsed = true;
    }
    draw();

    if (collapsed) {
      simulating = false;
      testBtn.textContent = "🚚 Test Truck!";
      if (statusEl) statusEl.textContent = "💥 Splash! The bridge buckled! Add Steel triangles to brace the deck and try again!";
      return;
    }
    if (truckX >= cv.width - 48) {
      simulating = false;
      testBtn.textContent = "🚚 Test Truck!";
      if (!starred) {
        starred = true;
        if (window.HodderNet && window.HodderNet.markStar) window.HodderNet.markStar("bridge-builder");
      }
      if (statusEl) statusEl.textContent = "🎉 Bridge held! Truck crossed safely! ⭐ Star earned — try the next level!";
      return;
    }
    animId = requestAnimationFrame(stepSim);
  }

  function draw() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    // Sky & Water
    ctx.fillStyle = "#e0f2fe";
    ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = "#38bdf8";
    ctx.fillRect(80, 278, cv.width - 160, 62);
    // Left & Right Cliffs
    ctx.fillStyle = "#4d7c0f";
    ctx.fillRect(0, 205, 95, 16);
    ctx.fillRect(cv.width - 95, 205, 95, 16);
    ctx.fillStyle = "#78716c";
    ctx.fillRect(0, 221, 95, 120);
    ctx.fillRect(cv.width - 95, 221, 95, 120);

    // Beams
    beams.forEach(function (b) {
      if (b.broken) return;
      var na = nodes[b.a], nb = nodes[b.b];
      ctx.beginPath();
      ctx.moveTo(na.x, na.y);
      ctx.lineTo(nb.x, nb.y);
      ctx.lineWidth = MAT[b.mat].width;
      if (simulating) {
        if (b.stress > 0.72) ctx.strokeStyle = "#ef4444";
        else if (b.stress > 0.4) ctx.strokeStyle = "#f59e0b";
        else ctx.strokeStyle = "#22c55e";
      } else {
        ctx.strokeStyle = MAT[b.mat].color;
      }
      ctx.stroke();
    });

    // Nodes
    nodes.forEach(function (n, idx) {
      ctx.beginPath();
      ctx.arc(n.x, n.y, idx === selectedNode ? 10 : 7, 0, Math.PI * 2);
      ctx.fillStyle = n.fixed ? "#dc2626" : (idx === selectedNode ? "#facc15" : "#ffffff");
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = "#1e293b";
      ctx.stroke();
    });

    // Truck
    var tx = simulating ? truckX : 46;
    var ty = 205;
    if (simulating && tx > 90 && tx < cv.width - 90) {
      var lv = LEVELS[lvlIdx];
      var bestD = 9999;
      for (var c = 0; c <= lv.spans; c++) {
        var dd = Math.abs(nodes[c].x - tx);
        if (dd < bestD) { bestD = dd; ty = nodes[c].y; }
      }
    }
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(tx - 24, ty - 26, 36, 18);
    ctx.fillStyle = "#fca5a5";
    ctx.fillRect(tx + 12, ty - 20, 12, 12);
    ctx.fillStyle = "#1e293b";
    ctx.beginPath();
    ctx.arc(tx - 12, ty - 6, 6, 0, Math.PI * 2);
    ctx.arc(tx + 12, ty - 6, 6, 0, Math.PI * 2);
    ctx.fill();
  }

  function getPos(e) {
    var rect = cv.getBoundingClientRect();
    var cx = e.touches ? e.touches[0].clientX : e.clientX;
    var cy = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: (cx - rect.left) * (cv.width / rect.width),
      y: (cy - rect.top) * (cv.height / rect.height)
    };
  }

  function handleTap(e) {
    if (simulating) return;
    if (e.touches) e.preventDefault();
    var p = getPos(e);

    if (mode === "erase") {
      for (var i = beams.length - 1; i >= 0; i--) {
        var na = nodes[beams[i].a], nb = nodes[beams[i].b];
        var mx = (na.x + nb.x) / 2, my = (na.y + nb.y) / 2;
        if (Math.hypot(p.x - mx, p.y - my) < 26) {
          beams.splice(i, 1);
          updateHud();
          draw();
          return;
        }
      }
      return;
    }

    var hit = -1;
    for (var j = 0; j < nodes.length; j++) {
      if (Math.hypot(p.x - nodes[j].x, p.y - nodes[j].y) < 22) { hit = j; break; }
    }
    if (hit === -1) { selectedNode = -1; draw(); return; }
    if (selectedNode === -1) {
      selectedNode = hit;
    } else if (selectedNode === hit) {
      selectedNode = -1;
    } else {
      addBeam(selectedNode, hit, mode);
      selectedNode = -1;
      updateHud();
    }
    draw();
  }

  cv.addEventListener("mousedown", handleTap);
  cv.addEventListener("touchstart", handleTap, { passive: false });
  testBtn.addEventListener("click", startSim);
  if (clearBtn) clearBtn.addEventListener("click", buildGridNodes);
  if (hintBtn) hintBtn.addEventListener("click", applyHintTruss);

  document.querySelectorAll("[data-br-mat]").forEach(function (b) {
    b.addEventListener("click", function () {
      mode = b.dataset.brMat;
      selectedNode = -1;
      document.querySelectorAll("[data-br-mat]").forEach(function (x) { x.classList.toggle("active", x === b); });
      draw();
    });
  });
  document.querySelectorAll("[data-br-lvl]").forEach(function (b) {
    b.addEventListener("click", function () {
      lvlIdx = Number(b.dataset.brLvl);
      document.querySelectorAll("[data-br-lvl]").forEach(function (x) { x.classList.toggle("active", x === b); });
      buildGridNodes();
    });
  });

  buildGridNodes();
})();
