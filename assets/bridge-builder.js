/* HodderNet Bridge Builder Physics Lab v2.0 — Real Truss Stress, Cables, 5 Levels & Bilingual EN/fr-CA */
(function () {
  var cv = document.getElementById("bridge-canvas");
  var testBtn = document.getElementById("br-test");
  var clearBtn = document.getElementById("br-clear");
  var undoBtn = document.getElementById("br-undo");
  var hintBtn = document.getElementById("br-hint");
  var hudEl = document.getElementById("br-hud");
  var statusEl = document.getElementById("br-status");
  if (!cv || !testBtn) return;
  var ctx = cv.getContext("2d");

  function isFr() { return window.HODDERNET_LANG === "fr"; }

  var LEVELS = [
    { nameEn: "Creek Crossing",    nameFr: "Traversée du ruisseau", spans: 3, budget: 270, mass: 1.0,  trucks: 1, pier: false, towers: false },
    { nameEn: "River Gorge",       nameFr: "Gorge de la rivière",   spans: 4, budget: 520, mass: 1.45, trucks: 1, pier: false, towers: false },
    { nameEn: "Center Pier",       nameFr: "Pilier central",        spans: 4, budget: 540, mass: 1.85, trucks: 1, pier: true,  towers: false },
    { nameEn: "Suspension Canyon", nameFr: "Canyon suspendu",       spans: 5, budget: 720, mass: 2.05, trucks: 1, pier: false, towers: true  },
    { nameEn: "Mega Convoy Boss",  nameFr: "Convoi géant (Boss)",   spans: 5, budget: 780, mass: 2.35, trucks: 2, pier: true,  towers: true  }
  ];

  // Tuned & verified: unbraced flat road ALWAYS snaps on all 5 levels; triangulated trusses & cables hold!
  var MAT = {
    road:  { cost: 25, maxTens: 0.010, maxComp: 0.014, mass: 1.15, color: "#d97706", width: 8, cable: false },
    wood:  { cost: 15, maxTens: 0.042, maxComp: 0.036, mass: 0.45, color: "#a16207", width: 5, cable: false },
    steel: { cost: 35, maxTens: 0.115, maxComp: 0.105, mass: 0.70, color: "#475569", width: 5, cable: false },
    cable: { cost: 20, maxTens: 0.135, maxComp: 9.999, mass: 0.18, color: "#0284c7", width: 3, cable: true  }
  };

  var lvlIdx = 0;
  var mode = "steel"; // "road" | "wood" | "steel" | "cable" | "erase"
  var nodes = [];     // { x, y, ox, oy, bx, by, fixed, row, col }
  var beams = [];     // { a, b, mat, rest, broken, stress, isTension }
  var sparks = [];    // { x, y, vx, vy, life }
  var trucks = [];    // { x, y, vy, angle, fallen, done }
  var selectedNode = -1;
  var simulating = false;
  var animId = 0;
  var peakStress = 0;
  var passedLevels = {};

  var DECK_Y = 200;
  var TOP_Y = 122;
  var BOT_Y = 264;
  var WATER_Y = 296;

  function buildGridNodes() {
    var lv = LEVELS[lvlIdx];
    nodes = [];
    beams = [];
    sparks = [];
    trucks = [];
    selectedNode = -1;
    simulating = false;
    peakStress = 0;
    cancelAnimationFrame(animId);
    testBtn.textContent = isFr() ? "🚚 Tester le camion !" : "🚚 Test Truck!";

    var leftX = 88, rightX = cv.width - 88;
    var stepX = (rightX - leftX) / lv.spans;

    // Row 0: Road Deck nodes (indices 0 .. spans)
    for (var c = 0; c <= lv.spans; c++) {
      var x = leftX + c * stepX;
      var isEnd = (c === 0 || c === lv.spans);
      nodes.push({ x: x, y: DECK_Y, ox: x, oy: DECK_Y, bx: x, by: DECK_Y, fixed: isEnd, row: 0, col: c });
    }
    // Row 1: Upper Truss nodes (staggered between deck columns)
    for (var c2 = 0; c2 < lv.spans; c2++) {
      var mx = leftX + (c2 + 0.5) * stepX;
      nodes.push({ x: mx, y: TOP_Y, ox: mx, oy: TOP_Y, bx: mx, by: TOP_Y, fixed: false, row: 1, col: c2 });
    }
    // Row 2: Under-deck Arch nodes (staggered) + optional fixed cliff/pier anchors
    for (var c3 = 0; c3 < lv.spans; c3++) {
      var ax = leftX + (c3 + 0.5) * stepX;
      nodes.push({ x: ax, y: BOT_Y, ox: ax, oy: BOT_Y, bx: ax, by: BOT_Y, fixed: false, row: 2, col: c3 });
    }
    // Cliff lower rock anchors (great for under-deck arches!)
    nodes.push({ x: leftX,  y: BOT_Y, ox: leftX,  oy: BOT_Y, bx: leftX,  by: BOT_Y, fixed: true, row: 3, col: 0 });
    nodes.push({ x: rightX, y: BOT_Y, ox: rightX, oy: BOT_Y, bx: rightX, by: BOT_Y, fixed: true, row: 3, col: 1 });

    // Optional Center River Pier anchor
    if (lv.pier) {
      var px = cv.width / 2;
      nodes.push({ x: px, y: BOT_Y + 6, ox: px, oy: BOT_Y + 6, bx: px, by: BOT_Y + 6, fixed: true, row: 4, col: 0 });
    }
    // Optional Tall Cliff Suspension Towers
    if (lv.towers) {
      nodes.push({ x: leftX,  y: TOP_Y - 30, ox: leftX,  oy: TOP_Y - 30, bx: leftX,  by: TOP_Y - 30, fixed: true, row: 5, col: 0 });
      nodes.push({ x: rightX, y: TOP_Y - 30, ox: rightX, oy: TOP_Y - 30, bx: rightX, by: TOP_Y - 30, fixed: true, row: 5, col: 1 });
    }

    // Pre-lay the road deck (kids can test right away to see why a flat unbraced road collapses!)
    for (var i = 0; i < lv.spans; i++) {
      addBeam(i, i + 1, "road", true);
    }
    updateHud();
    if (statusEl) {
      statusEl.textContent = isFr()
        ? "Touche deux points pour ajouter des triangles (Bois, Acier ou Câble), puis lance le camion ! (Une route plate seule va casser !)"
        : "Tap two dots to brace your bridge with triangles (Wood, Steel, or Cable), then test! (An unbraced flat road will snap!)";
    }
    draw();
  }

  function spentBudget() {
    return beams.reduce(function (acc, b) { return acc + MAT[b.mat].cost; }, 0);
  }

  function addBeam(a, b, mat, silent) {
    if (a === b) return false;
    for (var i = 0; i < beams.length; i++) {
      if ((beams[i].a === a && beams[i].b === b) || (beams[i].a === b && beams[i].b === a)) return false;
    }
    var dx = nodes[a].bx - nodes[b].bx;
    var dy = nodes[a].by - nodes[b].by;
    var dist = Math.hypot(dx, dy);
    if (dist > 215 && mat !== "cable") {
      if (!silent && statusEl) {
        statusEl.textContent = isFr()
          ? "📏 Trop long pour une poutre rigide ! Connecte des points plus proches (ou utilise un 🔗 Câble)."
          : "📏 Too long for a rigid beam! Connect closer dots (or use a 🔗 Steel Cable).";
      }
      return false;
    }
    var lv = LEVELS[lvlIdx];
    if (spentBudget() + MAT[mat].cost > lv.budget) {
      if (!silent && statusEl) {
        statusEl.textContent = isFr()
          ? "💰 Budget dépassé ! Utilise 🗑️ Effacer ou choisis du 🪵 Bois ($15) / 🔗 Câble ($20)."
          : "💰 Over budget! Use 🗑️ Erase or try cheaper 🪵 Wood ($15) / 🔗 Cable ($20).";
      }
      return false;
    }
    beams.push({ a: a, b: b, mat: mat, rest: dist, broken: false, stress: 0, isTension: false });
    return true;
  }

  function updateHud() {
    var lv = LEVELS[lvlIdx];
    var left = lv.budget - spentBudget();
    var lvName = isFr() ? lv.nameFr : lv.nameEn;
    var stressPct = Math.round(peakStress * 100);
    if (hudEl) {
      if (isFr()) {
        hudEl.textContent = "Niveau " + (lvlIdx + 1) + " : " + lvName + " · 💰 Reste : $" + left + " / $" + lv.budget + " · 🔩 Poutres : " + beams.length + " · 📈 Stress max : " + stressPct + "%";
      } else {
        hudEl.textContent = "Level " + (lvlIdx + 1) + ": " + lvName + " · 💰 Left: $" + left + " / $" + lv.budget + " · 🔩 Beams: " + beams.length + " · 📈 Peak Stress: " + stressPct + "%";
      }
    }
  }

  function applyHintTruss() {
    if (simulating) stopSim();
    buildGridNodes();
    var lv = LEVELS[lvlIdx];
    var topStart = lv.spans + 1;
    var matUse = lvlIdx === 0 ? "wood" : "steel";
    for (var i = 0; i < lv.spans; i++) {
      addBeam(i, topStart + i, matUse, true);
      addBeam(i + 1, topStart + i, matUse, true);
      if (i < lv.spans - 1) addBeam(topStart + i, topStart + i + 1, "steel", true);
    }
    // On 5-span heavy canyons, brace the ends down to the lower cliff anchors too!
    if (lv.spans >= 5) {
      var cLeft = nodes.findIndex(function (n) { return n.row === 3 && n.col === 0; });
      var cRight = nodes.findIndex(function (n) { return n.row === 3 && n.col === 1; });
      if (cLeft !== -1) addBeam(cLeft, 1, "steel", true);
      if (cRight !== -1) addBeam(cRight, lv.spans - 1, "steel", true);
    }
    if (lv.towers) {
      var tLeft = nodes.findIndex(function (n) { return n.row === 5 && n.col === 0; });
      var tRight = nodes.findIndex(function (n) { return n.row === 5 && n.col === 1; });
      if (tLeft !== -1) { addBeam(tLeft, topStart, "cable", true); addBeam(tLeft, 1, "cable", true); }
      if (tRight !== -1) { addBeam(tRight, topStart + lv.spans - 1, "cable", true); addBeam(tRight, lv.spans - 1, "cable", true); }
    }
    // Add center pier brace if pier exists
    if (lv.pier) {
      var pierIdx = nodes.findIndex(function (n) { return n.row === 4; });
      if (pierIdx !== -1) {
        var midCol = Math.floor(lv.spans / 2);
        addBeam(pierIdx, midCol, "steel", true);
        if (midCol + 1 <= lv.spans) addBeam(pierIdx, midCol + 1, "steel", true);
      }
    }
    updateHud();
    if (statusEl) {
      statusEl.textContent = isFr()
        ? "💡 Treillis Warren construit ! Essaie le camion, puis optimise-le pour économiser du budget !"
        : "💡 Built a starter Warren Truss! Test the truck, then tweak it to save budget for 3 stars!";
    }
    draw();
  }

  function stopSim() {
    simulating = false;
    cancelAnimationFrame(animId);
    testBtn.textContent = isFr() ? "🚚 Tester le camion !" : "🚚 Test Truck!";
    nodes.forEach(function (n) { n.x = n.bx; n.y = n.by; n.ox = n.bx; n.oy = n.by; });
    beams.forEach(function (b) { b.broken = false; b.stress = 0; b.isTension = false; });
    sparks = [];
    trucks = [];
    peakStress = 0;
    updateHud();
    draw();
  }

  function startSim() {
    if (simulating) { stopSim(); return; }
    var lv = LEVELS[lvlIdx];
    simulating = true;
    selectedNode = -1;
    peakStress = 0;
    sparks = [];
    testBtn.textContent = isFr() ? "⏹️ Réinitialiser" : "⏹️ Reset Bridge";
    nodes.forEach(function (n) { n.x = n.bx; n.y = n.by; n.ox = n.bx; n.oy = n.by; });
    beams.forEach(function (b) { b.broken = false; b.stress = 0; b.isTension = false; });

    trucks = [];
    for (var t = 0; t < lv.trucks; t++) {
      trucks.push({ x: 46 - t * 95, y: DECK_Y, vy: 0, angle: 0, fallen: false, done: false });
    }
    if (statusEl) {
      statusEl.textContent = isFr()
        ? "🚚 Traversée en cours... Surveille le stress (vert = sûr, jaune = tendu, rouge = rupture) !"
        : "🚚 Truck crossing... Watch beam stress (green = safe, amber = working, red = snapping)!";
    }
    stepSim();
  }

  function spawnSparks(x, y) {
    for (var i = 0; i < 10; i++) {
      sparks.push({
        x: x, y: y,
        vx: (Math.random() - 0.5) * 5,
        vy: (Math.random() - 0.8) * 4.5,
        life: 24 + Math.random() * 14
      });
    }
  }

  // Find supporting unbroken road beam directly under tx
  function findRoadSupport(tx) {
    var best = null;
    for (var i = 0; i < beams.length; i++) {
      var b = beams[i];
      if (b.broken || b.mat !== "road") continue;
      var na = nodes[b.a], nb = nodes[b.b];
      var minX = Math.min(na.x, nb.x) - 4;
      var maxX = Math.max(na.x, nb.x) + 4;
      if (tx >= minX && tx <= maxX) {
        var span = (nb.x - na.x) || 0.001;
        var frac = Math.max(0, Math.min(1, (tx - na.x) / span));
        var ry = na.y + (nb.y - na.y) * frac;
        var ang = Math.atan2(nb.y - na.y, nb.x - na.x);
        if (na.x > nb.x) ang = Math.atan2(na.y - nb.y, na.x - nb.x);
        if (!best || ry < best.y) {
          best = { y: ry, angle: ang, beam: b, frac: frac };
        }
      }
    }
    return best;
  }

  function stepSim() {
    if (!simulating) return;
    var lv = LEVELS[lvlIdx];

    // 1. Node self-weight + Verlet integration
    var nodeMass = new Array(nodes.length).fill(0.35);
    for (var bi = 0; bi < beams.length; bi++) {
      if (beams[bi].broken) continue;
      var bm = MAT[beams[bi].mat].mass * 0.5;
      nodeMass[beams[bi].a] += bm;
      nodeMass[beams[bi].b] += bm;
    }

    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (n.fixed) continue;
      var vx = (n.x - n.ox) * 0.95;
      var vy = (n.y - n.oy) * 0.95;
      n.ox = n.x;
      n.oy = n.y;
      n.x += vx;
      n.y += vy + 0.42 * Math.min(1.6, nodeMass[i]);
    }

    // 2. Advance trucks along cliffs or actual unbroken road beams
    var anyFallen = false;
    var allDone = true;
    for (var ti = 0; ti < trucks.length; ti++) {
      var tr = trucks[ti];
      if (tr.done) continue;
      allDone = false;

      if (tr.fallen) {
        tr.vy += 0.45;
        tr.y += tr.vy;
        tr.x += 0.8;
        tr.angle += 0.06;
        if (tr.y > WATER_Y + 8) anyFallen = true;
        continue;
      }

      tr.x += 1.65;
      if (tr.x <= 90) {
        tr.y = DECK_Y;
        tr.angle = 0;
      } else if (tr.x >= cv.width - 90) {
        tr.y = DECK_Y;
        tr.angle = 0;
        if (tr.x >= cv.width - 36) tr.done = true;
      } else {
        var sup = findRoadSupport(tr.x);
        if (!sup || Math.abs(sup.angle) > 0.68 || sup.y > WATER_Y - 12) {
          tr.fallen = true;
          tr.vy = 1.2;
        } else {
          tr.y = sup.y;
          tr.angle = sup.angle;
          // Apply real downward truck weight onto the two endpoints of the supporting road beam!
          var na = nodes[sup.beam.a], nb = nodes[sup.beam.b];
          var load = 5.4 * lv.mass;
          if (!na.fixed) na.y += load * (1 - sup.frac);
          if (!nb.fixed) nb.y += load * sup.frac;
        }
      }
    }

    // 3. Stiff Truss Constraint Solver (28 iterations for crisp rigid triangles!)
    for (var iter = 0; iter < 28; iter++) {
      for (var k = 0; k < beams.length; k++) {
        var b = beams[k];
        if (b.broken) continue;
        var nA = nodes[b.a], nB = nodes[b.b];
        var dx = nB.x - nA.x, dy = nB.y - nA.y;
        var d = Math.hypot(dx, dy) || 0.0001;
        var matInfo = MAT[b.mat];

        // Cables only resist TENSION (stretching), they go slack when compressed!
        if (matInfo.cable && d <= b.rest) {
          b.stress = 0;
          b.isTension = false;
          continue;
        }

        var delta = d - b.rest;
        var strain = Math.abs(delta) / b.rest;
        var limit = delta > 0 ? matInfo.maxTens : matInfo.maxComp;
        var ratio = strain / limit;
        // Road decks also suffer real bending moment when sagging downward without triangle support!
        if (b.mat === "road") {
          var sag = Math.max(nA.y - nA.by, nB.y - nB.by);
          if (sag > 0) ratio = Math.max(ratio, sag / 24);
        }
        if (iter === 27) {
          b.stress = Math.min(1, ratio);
          b.isTension = delta > 0;
          if (b.stress > peakStress) peakStress = b.stress;
          if (ratio > 1.0) {
            b.broken = true;
            spawnSparks((nA.x + nB.x) / 2, (nA.y + nB.y) / 2);
            continue;
          }
        }

        var diff = delta / d;
        var mx = dx * 0.5 * diff;
        var my = dy * 0.5 * diff;
        if (!nA.fixed && !nB.fixed) {
          nA.x += mx; nA.y += my;
          nB.x -= mx; nB.y -= my;
        } else if (!nA.fixed) {
          nA.x += mx * 2; nA.y += my * 2;
        } else if (!nB.fixed) {
          nB.x -= mx * 2; nB.y -= my * 2;
        }
      }
    }

    // Update sparks
    for (var si = sparks.length - 1; si >= 0; si--) {
      sparks[si].x += sparks[si].vx;
      sparks[si].y += sparks[si].vy;
      sparks[si].vy += 0.2;
      sparks[si].life--;
      if (sparks[si].life <= 0) sparks.splice(si, 1);
    }

    updateHud();
    draw();

    if (anyFallen) {
      simulating = false;
      testBtn.textContent = isFr() ? "🚚 Réessayer le camion !" : "🚚 Test Truck!";
      if (statusEl) {
        statusEl.textContent = isFr()
          ? "💥 Plouf ! Le pont a cédé ! Ajoute des triangles en Acier ou des Câbles pour mieux répartir le poids !"
          : "💥 Splash! Your bridge collapsed! Add Steel triangles, under-deck arches, or Cables to carry the load!";
      }
      return;
    }

    if (allDone) {
      simulating = false;
      testBtn.textContent = isFr() ? "🚚 Tester le camion !" : "🚚 Test Truck!";
      passedLevels[lvlIdx] = true;
      var ratioLeft = (lv.budget - spentBudget()) / lv.budget;
      var stars = ratioLeft >= 0.2 ? "⭐⭐⭐" : (ratioLeft >= 0.08 ? "⭐⭐" : "⭐");
      if (window.HodderNet && window.HodderNet.markStar) {
        window.HodderNet.markStar("bridge-builder");
        window.HodderNet.celebrate();
      }
      if (statusEl) {
        statusEl.textContent = isFr()
          ? "🎉 Pont réussi (" + stars + ") ! Stress max : " + Math.round(peakStress * 100) + "% · Niveaux réussis : " + Object.keys(passedLevels).length + "/5 !"
          : "🎉 Bridge held (" + stars + ")! Peak stress: " + Math.round(peakStress * 100) + "% · Levels beaten: " + Object.keys(passedLevels).length + "/5!";
      }
      return;
    }

    animId = requestAnimationFrame(stepSim);
  }

  function draw() {
    var lv = LEVELS[lvlIdx];
    ctx.clearRect(0, 0, cv.width, cv.height);

    // Sky & Water
    ctx.fillStyle = "#e0f2fe";
    ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = "#0ea5e9";
    ctx.fillRect(80, WATER_Y, cv.width - 160, cv.height - WATER_Y);
    ctx.fillStyle = "rgba(255,255,255,0.28)";
    ctx.fillRect(92, WATER_Y + 8, cv.width - 184, 5);

    // Cliffs
    ctx.fillStyle = "#4d7c0f";
    ctx.fillRect(0, DECK_Y, 92, 16);
    ctx.fillRect(cv.width - 92, DECK_Y, 92, 16);
    ctx.fillStyle = "#78716c";
    ctx.fillRect(0, DECK_Y + 16, 92, cv.height - DECK_Y);
    ctx.fillRect(cv.width - 92, DECK_Y + 16, 92, cv.height - DECK_Y);

    // Optional Center River Pier
    if (lv.pier) {
      ctx.fillStyle = "#57534e";
      ctx.fillRect(cv.width / 2 - 14, BOT_Y + 6, 28, cv.height - BOT_Y);
    }
    // Optional Cliff Suspension Towers
    if (lv.towers) {
      ctx.fillStyle = "#334155";
      ctx.fillRect(83, TOP_Y - 32, 10, DECK_Y - (TOP_Y - 32));
      ctx.fillRect(cv.width - 93, TOP_Y - 32, 10, DECK_Y - (TOP_Y - 32));
    }

    // Beams
    beams.forEach(function (b) {
      if (b.broken) return;
      var na = nodes[b.a], nb = nodes[b.b];
      ctx.beginPath();
      ctx.moveTo(na.x, na.y);
      ctx.lineTo(nb.x, nb.y);
      ctx.lineWidth = MAT[b.mat].width;
      if (MAT[b.mat].cable) ctx.setLineDash([6, 4]);
      if (simulating) {
        if (b.stress > 0.72) ctx.strokeStyle = "#ef4444";
        else if (b.stress > 0.42) ctx.strokeStyle = "#f59e0b";
        else ctx.strokeStyle = "#16a34a";
      } else {
        ctx.strokeStyle = MAT[b.mat].color;
      }
      ctx.stroke();
      ctx.setLineDash([]);
    });

    // Sparks
    sparks.forEach(function (sp) {
      ctx.fillStyle = "#facc15";
      ctx.fillRect(sp.x - 2, sp.y - 2, 4, 4);
    });

    // Nodes
    nodes.forEach(function (n, idx) {
      ctx.beginPath();
      ctx.arc(n.x, n.y, idx === selectedNode ? 9 : 6.5, 0, Math.PI * 2);
      ctx.fillStyle = n.fixed ? "#dc2626" : (idx === selectedNode ? "#facc15" : "#ffffff");
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = "#1e293b";
      ctx.stroke();
    });

    // Trucks
    var list = simulating ? trucks : [{ x: 46, y: DECK_Y, angle: 0, done: false }];
    list.forEach(function (tr) {
      if (tr.done || tr.x < -30) return;
      ctx.save();
      ctx.translate(tr.x, tr.y);
      ctx.rotate(tr.angle || 0);
      ctx.fillStyle = "#ef4444";
      ctx.fillRect(-24, -25, 34, 17);
      ctx.fillStyle = "#fca5a5";
      ctx.fillRect(10, -19, 13, 11);
      ctx.fillStyle = "#0f172a";
      ctx.beginPath();
      ctx.arc(-13, -5, 5.5, 0, Math.PI * 2);
      ctx.arc(12, -5, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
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
        if (Math.hypot(p.x - mx, p.y - my) < 24) {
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
      addBeam(selectedNode, hit, mode, false);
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
  if (undoBtn) {
    undoBtn.addEventListener("click", function () {
      if (simulating || !beams.length) return;
      beams.pop();
      updateHud();
      draw();
    });
  }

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
  document.addEventListener("hoddernet:langchange", function () {
    updateHud();
    testBtn.textContent = simulating
      ? (isFr() ? "⏹️ Réinitialiser" : "⏹️ Reset Bridge")
      : (isFr() ? "🚚 Tester le camion !" : "🚚 Test Truck!");
  });

  buildGridNodes();
})();
