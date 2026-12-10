/* HodderNet Visual Atom Equation Balancer v2.0 (100% Offline, Bilingual EN / FR-CA)
   Features:
   - Live animated tilting balance scale with drawn colored bonded molecules on both pans
   - Color-coded per-element balance pills (Left vs Right)
   - Dynamic Chemist Hint button analyzing your current counts
   - 8 progressive real-world reactions (Water, Salt, Magnesium, Peroxide, Ammonia, Methane, Rust, Propane Boss!)
   - Celebratory reaction particles & gentle chimes when balanced
*/
(function () {
  var canvas = document.getElementById("eq-canvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");

  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };
  var isMuted = function () {
    try { return localStorage.getItem("hoddernet-sfx") === "off"; } catch (e) { return false; }
  };

  var ATOM_STYLE = {
    H:  { col: "#f8fafc", stroke: "#64748b", txt: "#0f172a", r: 7 },
    O:  { col: "#ef4444", stroke: "#991b1b", txt: "#ffffff", r: 10 },
    C:  { col: "#334155", stroke: "#94a3b8", txt: "#ffffff", r: 11 },
    N:  { col: "#3b82f6", stroke: "#1d4ed8", txt: "#ffffff", r: 10 },
    Na: { col: "#a855f7", stroke: "#6b21a8", txt: "#ffffff", r: 11 },
    Cl: { col: "#22c55e", stroke: "#15803d", txt: "#0f172a", r: 11 },
    Mg: { col: "#ec4899", stroke: "#9d174d", txt: "#ffffff", r: 11 },
    Fe: { col: "#f97316", stroke: "#9a3412", txt: "#ffffff", r: 12 }
  };

  var LEVELS = [
    { em: "💧", en: "1. Make Water", fr: "1. Fabriquer de l'eau",
      lhs: [{ f: "H₂", a: { H: 2 } }, { f: "O₂", a: { O: 2 } }],
      rhs: [{ f: "H₂O", a: { H: 2, O: 1 } }] },
    { em: "🧂", en: "2. Table Salt", fr: "2. Sel de table",
      lhs: [{ f: "Na", a: { Na: 1 } }, { f: "Cl₂", a: { Cl: 2 } }],
      rhs: [{ f: "NaCl", a: { Na: 1, Cl: 1 } }] },
    { em: "✨", en: "3. Magnesium Spark", fr: "3. Étincelle de magnésium",
      lhs: [{ f: "Mg", a: { Mg: 1 } }, { f: "O₂", a: { O: 2 } }],
      rhs: [{ f: "MgO", a: { Mg: 1, O: 1 } }] },
    { em: "🧪", en: "4. Peroxide Fizz", fr: "4. Peroxyde d'hydrogène",
      lhs: [{ f: "H₂O₂", a: { H: 2, O: 2 } }],
      rhs: [{ f: "H₂O", a: { H: 2, O: 1 } }, { f: "O₂", a: { O: 2 } }] },
    { em: "🌱", en: "5. Ammonia", fr: "5. Synthèse de l'ammoniac",
      lhs: [{ f: "N₂", a: { N: 2 } }, { f: "H₂", a: { H: 2 } }],
      rhs: [{ f: "NH₃", a: { N: 1, H: 3 } }] },
    { em: "🔥", en: "6. Methane Flame", fr: "6. Flamme de méthane",
      lhs: [{ f: "CH₄", a: { C: 1, H: 4 } }, { f: "O₂", a: { O: 2 } }],
      rhs: [{ f: "CO₂", a: { C: 1, O: 2 } }, { f: "H₂O", a: { H: 2, O: 1 } }] },
    { em: "🪨", en: "7. Iron Rusting", fr: "7. Rouille du fer",
      lhs: [{ f: "Fe", a: { Fe: 1 } }, { f: "O₂", a: { O: 2 } }],
      rhs: [{ f: "Fe₂O₃", a: { Fe: 2, O: 3 } }] },
    { em: "🍔", en: "8. Propane Grill (Boss!)", fr: "8. Propane (Boss !)",
      lhs: [{ f: "C₃H₈", a: { C: 3, H: 8 } }, { f: "O₂", a: { O: 2 } }],
      rhs: [{ f: "CO₂", a: { C: 1, O: 2 } }, { f: "H₂O", a: { H: 2, O: 1 } }] }
  ];

  var lvBar = document.getElementById("eq-levels");
  var titleEl = document.getElementById("eq-title");
  var rowEl = document.getElementById("eq-row");
  var cntEl = document.getElementById("eq-counts");
  var scEl = document.getElementById("eq-score");
  var hintBtn = document.getElementById("eq-hint");
  var resetBtn = document.getElementById("eq-reset");
  var prevBtn = document.getElementById("eq-prev");
  var nextBtn = document.getElementById("eq-next");

  var idx = 0, coeffs = [], solved = {}, tilt = 0, targetTilt = 0, sparks = [], hintMsg = "";
  var ac = null;

  function playTone(freqs) {
    if (isMuted()) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === "suspended") ac.resume();
      freqs.forEach(function (f, i) {
        var o = ac.createOscillator(), g = ac.createGain();
        o.type = "triangle"; o.frequency.value = f;
        g.gain.setValueAtTime(0.08, ac.currentTime + i * 0.08);
        g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + i * 0.08 + 0.18);
        o.connect(g); g.connect(ac.destination);
        o.start(ac.currentTime + i * 0.08); o.stop(ac.currentTime + i * 0.08 + 0.2);
      });
    } catch (e) {}
  }

  function spawnSparks() {
    sparks = [];
    for (var i = 0; i < 24; i++) {
      sparks.push({
        x: canvas.width / 2 + (Math.random() - 0.5) * 260,
        y: 120 + (Math.random() - 0.5) * 60,
        vx: (Math.random() - 0.5) * 3.5,
        vy: -1.5 - Math.random() * 2.5,
        life: 1,
        col: ["#facc15", "#38bdf8", "#4ade80", "#f472b6"][i % 4]
      });
    }
  }

  function sumSide(mols, offset) {
    var tot = {};
    mols.forEach(function (m, i) {
      var c = coeffs[offset + i];
      Object.keys(m.a).forEach(function (el) { tot[el] = (tot[el] || 0) + m.a[el] * c; });
    });
    return tot;
  }

  function totalAtoms(obj) {
    var s = 0;
    Object.keys(obj).forEach(function (k) { s += obj[k]; });
    return s;
  }

  function load(n) {
    idx = (n + LEVELS.length) % LEVELS.length;
    var lv = LEVELS[idx];
    coeffs = lv.lhs.concat(lv.rhs).map(function () { return 1; });
    hintMsg = "";
    render();
  }

  function computeHint() {
    var fr = isFr(), lv = LEVELS[idx];
    var L = sumSide(lv.lhs, 0), R = sumSide(lv.rhs, lv.lhs.length);
    var els = Object.keys(L);
    for (var i = 0; i < els.length; i++) {
      var e = els[i];
      if (L[e] < R[e]) {
        return fr
          ? ("💡 Indice : La gauche a " + L[e] + " " + e + " mais la droite en a " + R[e] + " — augmente une molécule contenant " + e + " à GAUCHE !")
          : ("💡 Hint: Left has " + L[e] + " " + e + " while Right has " + R[e] + " — try increasing a molecule with " + e + " on the LEFT!");
      }
      if (L[e] > R[e]) {
        return fr
          ? ("💡 Indice : La droite a " + R[e] + " " + e + " mais la gauche en a " + L[e] + " — augmente une molécule contenant " + e + " à DROITE !")
          : ("💡 Hint: Right only has " + R[e] + " " + e + " while Left has " + L[e] + " — try increasing a molecule with " + e + " on the RIGHT!");
      }
    }
    return fr ? "🎉 C'est déjà parfaitement équilibré !" : "🎉 It's already perfectly balanced!";
  }

  function render() {
    var fr = isFr(), lv = LEVELS[idx];
    if (prevBtn) prevBtn.textContent = fr ? "⬅️ Préc." : "⬅️ Prev";
    if (nextBtn) nextBtn.textContent = fr ? "Suiv. ➡️" : "Next ➡️";
    if (hintBtn) hintBtn.textContent = fr ? "💡 Indice chimiste" : "💡 Chemist Hint";
    if (resetBtn) resetBtn.textContent = fr ? "🔄 Réinitialiser" : "🔄 Reset";

    if (lvBar) {
      lvBar.innerHTML = LEVELS.map(function (item, i) {
        return '<button class="game-pill' + (i === idx ? " active" : "") + '" type="button" data-lv="' + i + '">' +
          item.em + " #" + (i + 1) + (solved[i] ? " ✅" : "") + "</button>";
      }).join("");
      lvBar.querySelectorAll("[data-lv]").forEach(function (b) {
        b.addEventListener("click", function () { load(+b.getAttribute("data-lv")); });
      });
    }

    if (titleEl) titleEl.textContent = lv.em + " " + (fr ? lv.fr : lv.en) + (solved[idx] ? " ✅" : "");

    rowEl.innerHTML = "";
    function addMol(m, ci, isLast, side) {
      var box = document.createElement("div");
      box.className = "logic-switch";
      box.style.display = "inline-flex"; box.style.alignItems = "center"; box.style.gap = "6px";
      var minus = document.createElement("button"); minus.type = "button"; minus.className = "mini-btn"; minus.textContent = "−";
      var num = document.createElement("strong"); num.textContent = coeffs[ci] + " " + m.f; num.style.fontSize = "1.12rem";
      var plus = document.createElement("button"); plus.type = "button"; plus.className = "mini-btn"; plus.textContent = "+";
      minus.addEventListener("click", function () { if (coeffs[ci] > 1) { coeffs[ci]--; hintMsg = ""; render(); } });
      plus.addEventListener("click", function () { if (coeffs[ci] < 8) { coeffs[ci]++; hintMsg = ""; render(); } });
      box.appendChild(minus); box.appendChild(num); box.appendChild(plus);
      rowEl.appendChild(box);
      if (!isLast) {
        var sep = document.createElement("strong"); sep.textContent = " + "; rowEl.appendChild(sep);
      } else if (side === "lhs") {
        var arr = document.createElement("strong"); arr.textContent = " ➡️ "; rowEl.appendChild(arr);
      }
    }
    lv.lhs.forEach(function (m, i) { addMol(m, i, i === lv.lhs.length - 1, "lhs"); });
    lv.rhs.forEach(function (m, i) { addMol(m, lv.lhs.length + i, i === lv.rhs.length - 1, "rhs"); });

    var L = sumSide(lv.lhs, 0), R = sumSide(lv.rhs, lv.lhs.length);
    var els = Object.keys(L);
    var balanced = true;
    cntEl.innerHTML = els.map(function (e) {
      var ok = L[e] === R[e];
      if (!ok) balanced = false;
      var st = ATOM_STYLE[e] || { col: "#94a3b8", txt: "#0f172a" };
      return '<span style="display:inline-flex;align-items:center;gap:5px;padding:4px 10px;margin:2px 4px;border-radius:999px;border:2px solid ' +
        (ok ? "#16a34a" : "#f59e0b") + ';background:' + (ok ? "rgba(22,163,74,0.14)" : "rgba(245,158,11,0.14)") + ';font-weight:800">' +
        '<span style="width:12px;height:12px;border-radius:999px;background:' + st.col + ';border:1px solid #475569;display:inline-block"></span>' +
        e + ": " + L[e] + (ok ? " = " : " ≠ ") + R[e] + (ok ? " ✅" : " ⚠️") + "</span>";
    }).join("");

    var diff = totalAtoms(R) - totalAtoms(L);
    targetTilt = balanced ? 0 : Math.max(-0.22, Math.min(0.22, diff * 0.035));

    if (balanced) {
      var isNew = !solved[idx];
      solved[idx] = true;
      var sc = Object.keys(solved).length;
      if (isNew) {
        playTone([523, 659, 784]);
        spawnSparks();
        if (sc >= 4 && window.HodderNet && window.HodderNet.markStar) {
          window.HodderNet.markStar("equation-balancer");
        }
      }
      scEl.textContent = fr
        ? ("⚖️ PARFAITEMENT ÉQUILIBRÉ ! " + lv.em + " (" + sc + " / " + LEVELS.length + (sc >= 4 ? " ⭐" : " — 4 pour l'étoile !") + ")")
        : ("⚖️ PERFECTLY BALANCED! " + lv.em + " (" + sc + " / " + LEVELS.length + (sc >= 4 ? " ⭐" : " — balance 4 for a ⭐!") + ")");
      if (titleEl) titleEl.textContent = lv.em + " " + (fr ? lv.fr : lv.en) + " ✅";
    } else {
      scEl.textContent = hintMsg || (fr
        ? ("Équilibrées : " + Object.keys(solved).length + " / " + LEVELS.length + " — ajuste + / − jusqu'à ce que la balance soit droite !")
        : ("Balanced: " + Object.keys(solved).length + " / " + LEVELS.length + " — adjust + / − until the scale snaps level!"));
    }
  }

  /* Draw a miniature bonded molecule cluster at (cx, cy) */
  function drawMoleculeCluster(mol, cx, cy) {
    var atoms = [];
    Object.keys(mol.a).forEach(function (el) {
      for (var k = 0; k < mol.a[el]; k++) atoms.push(el);
    });
    // Sort heavier atoms to center
    atoms.sort(function (a, b) { return ((ATOM_STYLE[b] || { r: 9 }).r) - ((ATOM_STYLE[a] || { r: 9 }).r); });
    var positions = [];
    atoms.forEach(function (el, i) {
      if (i === 0) positions.push({ el: el, x: cx, y: cy });
      else {
        var ang = ((i - 1) / Math.max(1, atoms.length - 1)) * Math.PI * 2 - Math.PI / 2;
        var dist = atoms.length <= 2 ? 12 : 14;
        positions.push({ el: el, x: cx + Math.cos(ang) * dist, y: cy + Math.sin(ang) * dist });
      }
    });
    // Bonds
    ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2.5;
    for (var b = 1; b < positions.length; b++) {
      ctx.beginPath(); ctx.moveTo(positions[0].x, positions[0].y); ctx.lineTo(positions[b].x, positions[b].y); ctx.stroke();
    }
    // Atoms
    positions.forEach(function (p) {
      var st = ATOM_STYLE[p.el] || { col: "#94a3b8", stroke: "#334155", txt: "#fff", r: 9 };
      ctx.fillStyle = st.col; ctx.strokeStyle = st.stroke; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(p.x, p.y, st.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = st.txt; ctx.font = "bold 8px system-ui"; ctx.textAlign = "center";
      ctx.fillText(p.el, p.x, p.y + 3);
    });
  }

  function draw() {
    tilt += (targetTilt - tilt) * 0.16;
    var W = canvas.width, H = canvas.height, cx = W / 2, py = 128;
    var lv = LEVELS[idx], fr = isFr();
    var L = sumSide(lv.lhs, 0), R = sumSide(lv.rhs, lv.lhs.length);
    var balanced = Object.keys(L).every(function (k) { return L[k] === R[k]; });

    ctx.fillStyle = "#0f172a"; ctx.fillRect(0, 0, W, H);

    // Base & Stand
    ctx.fillStyle = "#475569";
    ctx.fillRect(cx - 8, py, 16, 118);
    ctx.fillRect(cx - 86, 238, 172, 14);
    ctx.fillStyle = balanced ? "#22c55e" : "#f59e0b";
    ctx.beginPath(); ctx.arc(cx, py, 12, 0, Math.PI * 2); ctx.fill();

    // Tilting Beam
    var halfLen = 185;
    var bx = halfLen * Math.cos(tilt), by = halfLen * Math.sin(tilt);
    ctx.strokeStyle = balanced ? "#4ade80" : "#f59e0b";
    ctx.lineWidth = 7; ctx.lineCap = "round";
    if (balanced) { ctx.shadowColor = "#4ade80"; ctx.shadowBlur = 14; }
    ctx.beginPath(); ctx.moveTo(cx - bx, py - by); ctx.lineTo(cx + bx, py + by); ctx.stroke();
    ctx.shadowBlur = 0;

    function drawPan(px, py2, mols, offset, label) {
      // Chains & Pan
      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(px, py2); ctx.lineTo(px - 68, py2 + 44);
      ctx.moveTo(px, py2); ctx.lineTo(px + 68, py2 + 44);
      ctx.stroke();
      ctx.fillStyle = balanced ? "#22c55e" : "#fbbf24";
      ctx.beginPath(); ctx.ellipse(px, py2 + 46, 86, 11, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#cbd5e1"; ctx.font = "bold 12px system-ui"; ctx.textAlign = "center";
      ctx.fillText(label, px, py2 + 72);

      // Build list of molecule instances on this pan
      var list = [];
      mols.forEach(function (m, i) {
        for (var c = 0; c < coeffs[offset + i]; c++) list.push(m);
      });
      var cols = Math.min(4, Math.max(1, list.length));
      list.forEach(function (m, k) {
        var col = k % cols;
        var row = Math.floor(k / cols);
        var mx = px - ((cols - 1) * 34) / 2 + col * 34;
        var my = py2 + 24 - row * 30;
        drawMoleculeCluster(m, mx, my);
      });
    }

    drawPan(cx - bx, py - by, lv.lhs, 0, fr ? "GAUCHE (Réactifs)" : "LEFT (Reactants)");
    drawPan(cx + bx, py + by, lv.rhs, lv.lhs.length, fr ? "DROITE (Produits)" : "RIGHT (Products)");

    // Celebration sparks
    sparks.forEach(function (s) {
      s.x += s.vx; s.y += s.vy; s.vy += 0.08; s.life -= 0.025;
      if (s.life > 0) {
        ctx.globalAlpha = s.life;
        ctx.fillStyle = s.col;
        ctx.beginPath(); ctx.arc(s.x, s.y, 4, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;
      }
    });
    sparks = sparks.filter(function (s) { return s.life > 0; });

    requestAnimationFrame(draw);
  }

  if (prevBtn) prevBtn.addEventListener("click", function () { load(idx - 1); });
  if (nextBtn) nextBtn.addEventListener("click", function () { load(idx + 1); });
  if (resetBtn) resetBtn.addEventListener("click", function () { load(idx); });
  if (hintBtn) hintBtn.addEventListener("click", function () { hintMsg = computeHint(); render(); });
  document.addEventListener("hoddernet:langchange", render);
  window.addEventListener("hoddernet:langchange", render);

  load(0);
  draw();
})();
