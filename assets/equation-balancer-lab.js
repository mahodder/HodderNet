/* HodderNet Visual Atom Equation Balancer v2.1 — Kid-Friendly Edition (ages 8-12, 100% Offline, EN / FR-CA)
   Features:
   - Plain everyday molecule names + BEFORE / AFTER tilting scale
   - Countable colored atom dots side-by-side (visual counting, zero high-school jargon!)
   - 6 approachable levels (all answers use small numbers 1-3)
   - Smart glowing Hint that pulses the exact + button to try next!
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
    H:  { col: "#f8fafc", stroke: "#64748b", txt: "#0f172a", r: 8,  en: "White",  fr: "blanche" },
    O:  { col: "#ef4444", stroke: "#991b1b", txt: "#ffffff", r: 11, en: "Red",    fr: "rouge" },
    C:  { col: "#475569", stroke: "#cbd5e1", txt: "#ffffff", r: 12, en: "Grey",   fr: "grise" },
    N:  { col: "#3b82f6", stroke: "#1d4ed8", txt: "#ffffff", r: 11, en: "Blue",   fr: "bleue" },
    Na: { col: "#a855f7", stroke: "#6b21a8", txt: "#ffffff", r: 12, en: "Purple", fr: "mauve" },
    Cl: { col: "#22c55e", stroke: "#15803d", txt: "#0f172a", r: 12, en: "Green",  fr: "verte" },
    Mg: { col: "#ec4899", stroke: "#9d174d", txt: "#ffffff", r: 12, en: "Pink",   fr: "rose" }
  };

  var LEVELS = [
    { em: "💧", en: "1. Make Water", fr: "1. Fabriquer de l'eau",
      lhs: [{ f: "H₂", en: "Hydrogen", fr: "Hydrogène", a: { H: 2 } }, { f: "O₂", en: "Oxygen", fr: "Oxygène", a: { O: 2 } }],
      rhs: [{ f: "H₂O", en: "Water", fr: "Eau", a: { H: 2, O: 1 } }] },
    { em: "🧂", en: "2. Make Salt", fr: "2. Fabriquer du sel",
      lhs: [{ f: "Na", en: "Sodium", fr: "Sodium", a: { Na: 1 } }, { f: "Cl₂", en: "Chlorine", fr: "Chlore", a: { Cl: 2 } }],
      rhs: [{ f: "NaCl", en: "Salt", fr: "Sel", a: { Na: 1, Cl: 1 } }] },
    { em: "✨", en: "3. Sparkler Glow", fr: "3. Étincelle magique",
      lhs: [{ f: "Mg", en: "Magnesium", fr: "Magnésium", a: { Mg: 1 } }, { f: "O₂", en: "Oxygen", fr: "Oxygène", a: { O: 2 } }],
      rhs: [{ f: "MgO", en: "Spark Ash", fr: "Cendre", a: { Mg: 1, O: 1 } }] },
    { em: "🫧", en: "4. Fizzy Bubbles", fr: "4. Bulles pétillantes",
      lhs: [{ f: "H₂O₂", en: "Peroxide", fr: "Peroxyde", a: { H: 2, O: 2 } }],
      rhs: [{ f: "H₂O", en: "Water", fr: "Eau", a: { H: 2, O: 1 } }, { f: "O₂", en: "Oxygen", fr: "Oxygène", a: { O: 2 } }] },
    { em: "🌱", en: "5. Plant Food", fr: "5. Engrais des plantes",
      lhs: [{ f: "N₂", en: "Nitrogen", fr: "Azote", a: { N: 2 } }, { f: "H₂", en: "Hydrogen", fr: "Hydrogène", a: { H: 2 } }],
      rhs: [{ f: "NH₃", en: "Ammonia", fr: "Ammoniac", a: { N: 1, H: 3 } }] },
    { em: "🔥", en: "6. Campfire Flame", fr: "6. Feu de camp",
      lhs: [{ f: "CH₄", en: "Fuel Gas", fr: "Gaz", a: { C: 1, H: 4 } }, { f: "O₂", en: "Oxygen", fr: "Oxygène", a: { O: 2 } }],
      rhs: [{ f: "CO₂", en: "CO₂ Air", fr: "CO₂", a: { C: 1, O: 2 } }, { f: "H₂O", en: "Water", fr: "Eau", a: { H: 2, O: 1 } }] }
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

  var idx = 0, coeffs = [], solved = {}, tilt = 0, targetTilt = 0, sparks = [];
  var hintMsg = "", hintTargetCi = -1;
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
    hintTargetCi = -1;
    render();
  }

  function triggerHint() {
    var fr = isFr(), lv = LEVELS[idx];
    var L = sumSide(lv.lhs, 0), R = sumSide(lv.rhs, lv.lhs.length);
    var els = Object.keys(L);
    hintTargetCi = -1;
    for (var i = 0; i < els.length; i++) {
      var e = els[i];
      var st = ATOM_STYLE[e] || { en: e, fr: e };
      if (L[e] < R[e]) {
        // Find molecule on LEFT containing e
        for (var li = 0; li < lv.lhs.length; li++) {
          if (lv.lhs[li].a[e]) {
            hintTargetCi = li;
            var nm = fr ? lv.lhs[li].fr : lv.lhs[li].en;
            hintMsg = fr
              ? ("💡 AVANT a besoin de plus de boules " + st.fr + "s (" + e + ") — touche + sur " + nm + " !")
              : ("💡 BEFORE needs more " + st.en + " (" + e + ") balls — try tapping + on " + nm + "!");
            return;
          }
        }
      }
      if (L[e] > R[e]) {
        for (var ri = 0; ri < lv.rhs.length; ri++) {
          if (lv.rhs[ri].a[e]) {
            hintTargetCi = lv.lhs.length + ri;
            var nm2 = fr ? lv.rhs[ri].fr : lv.rhs[ri].en;
            hintMsg = fr
              ? ("💡 APRÈS a besoin de plus de boules " + st.fr + "s (" + e + ") — touche + sur " + nm2 + " !")
              : ("💡 AFTER needs more " + st.en + " (" + e + ") balls — try tapping + on " + nm2 + "!");
            return;
          }
        }
      }
    }
    hintMsg = fr ? "🎉 C'est déjà parfaitement équilibré !" : "🎉 It's already perfectly balanced!";
  }

  function makeDots(count, col) {
    var shown = Math.min(8, count), out = "";
    for (var i = 0; i < shown; i++) {
      out += '<span style="width:11px;height:11px;border-radius:999px;background:' + col + ';border:1px solid #475569;display:inline-block;margin:0 1px"></span>';
    }
    if (count > 8) out += " +" + (count - 8);
    return out;
  }

  function render() {
    var fr = isFr(), lv = LEVELS[idx];
    if (prevBtn) prevBtn.textContent = fr ? "⬅️ Préc." : "⬅️ Prev";
    if (nextBtn) nextBtn.textContent = fr ? "Suiv. ➡️" : "Next ➡️";
    if (hintBtn) hintBtn.textContent = fr ? "💡 Indice" : "💡 Hint";
    if (resetBtn) resetBtn.textContent = fr ? "🔄 Zéro" : "🔄 Reset";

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
      box.className = "logic-switch" + (ci === hintTargetCi ? " clue-pulse" : "");
      box.style.display = "inline-flex"; box.style.flexDirection = "column"; box.style.alignItems = "center"; box.style.gap = "2px";
      if (ci === hintTargetCi) box.style.borderColor = "#f59e0b";

      var topRow = document.createElement("div");
      topRow.style.display = "inline-flex"; topRow.style.alignItems = "center"; topRow.style.gap = "6px";
      var minus = document.createElement("button"); minus.type = "button"; minus.className = "mini-btn"; minus.textContent = "−";
      var num = document.createElement("strong"); num.textContent = coeffs[ci] + "× " + m.f; num.style.fontSize = "1.12rem";
      var plus = document.createElement("button"); plus.type = "button"; plus.className = "mini-btn"; plus.textContent = "+";
      if (ci === hintTargetCi) { plus.style.background = "#f59e0b"; plus.style.color = "#0f172a"; }
      minus.addEventListener("click", function () { if (coeffs[ci] > 1) { coeffs[ci]--; hintMsg = ""; hintTargetCi = -1; render(); } });
      plus.addEventListener("click", function () { if (coeffs[ci] < 6) { coeffs[ci]++; hintMsg = ""; hintTargetCi = -1; render(); } });
      topRow.appendChild(minus); topRow.appendChild(num); topRow.appendChild(plus);

      var sub = document.createElement("span");
      sub.textContent = fr ? m.fr : m.en;
      sub.style.fontSize = "0.78rem"; sub.style.opacity = "0.8"; sub.style.fontWeight = "700";
      box.appendChild(topRow);
      box.appendChild(sub);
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
      var st = ATOM_STYLE[e] || { col: "#94a3b8", en: e, fr: e };
      return '<div style="display:inline-flex;align-items:center;gap:6px;padding:6px 12px;margin:3px 5px;border-radius:999px;border:2px solid ' +
        (ok ? "#16a34a" : "#f59e0b") + ';background:' + (ok ? "rgba(22,163,74,0.14)" : "rgba(245,158,11,0.14)") + ';font-weight:800">' +
        '<span>' + e + ':</span> ' +
        makeDots(L[e], st.col) + " (" + L[e] + ")" +
        '<span style="opacity:0.7">' + (ok ? " = " : " vs ") + "</span>" +
        makeDots(R[e], st.col) + " (" + R[e] + ") " +
        (ok ? "✅" : "⚠️") + "</div>";
    }).join("");

    var diff = totalAtoms(R) - totalAtoms(L);
    targetTilt = balanced ? 0 : Math.max(-0.22, Math.min(0.22, diff * 0.04));

    if (balanced) {
      var isNew = !solved[idx];
      solved[idx] = true;
      var sc = Object.keys(solved).length;
      if (isNew) {
        playTone([523, 659, 784]);
        spawnSparks();
        if (sc >= 3 && window.HodderNet && window.HodderNet.markStar) {
          window.HodderNet.markStar("equation-balancer");
        }
      }
      scEl.textContent = fr
        ? ("🎉 BRAVO ! Les deux côtés sont égaux ! " + lv.em + " (" + sc + " / " + LEVELS.length + (sc >= 3 ? " ⭐" : " — 3 pour l'étoile !") + ")")
        : ("🎉 AWESOME! Both sides match! " + lv.em + " (" + sc + " / " + LEVELS.length + (sc >= 3 ? " ⭐" : " — solve 3 for a ⭐!") + ")");
      if (titleEl) titleEl.textContent = lv.em + " " + (fr ? lv.fr : lv.en) + " ✅";
    } else {
      scEl.textContent = hintMsg || (fr
        ? ("🎯 Règle : Mets le MÊME nombre de boules de chaque couleur à AVANT et APRÈS ! (Besoin d'aide ? Touche 💡 Indice !)")
        : ("🎯 Goal: Make the SAME number of each color ball on BEFORE and AFTER! (Stuck? Tap 💡 Hint!)"));
    }
  }

  function drawMoleculeCluster(mol, cx, cy) {
    var atoms = [];
    Object.keys(mol.a).forEach(function (el) {
      for (var k = 0; k < mol.a[el]; k++) atoms.push(el);
    });
    atoms.sort(function (a, b) { return ((ATOM_STYLE[b] || { r: 9 }).r) - ((ATOM_STYLE[a] || { r: 9 }).r); });
    var positions = [];
    atoms.forEach(function (el, i) {
      if (i === 0) positions.push({ el: el, x: cx, y: cy });
      else {
        var ang = ((i - 1) / Math.max(1, atoms.length - 1)) * Math.PI * 2 - Math.PI / 2;
        var dist = atoms.length <= 2 ? 14 : 16;
        positions.push({ el: el, x: cx + Math.cos(ang) * dist, y: cy + Math.sin(ang) * dist });
      }
    });
    ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 3;
    for (var b = 1; b < positions.length; b++) {
      ctx.beginPath(); ctx.moveTo(positions[0].x, positions[0].y); ctx.lineTo(positions[b].x, positions[b].y); ctx.stroke();
    }
    positions.forEach(function (p) {
      var st = ATOM_STYLE[p.el] || { col: "#94a3b8", stroke: "#334155", txt: "#fff", r: 10 };
      ctx.fillStyle = st.col; ctx.strokeStyle = st.stroke; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(p.x, p.y, st.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = st.txt; ctx.font = "bold 9px system-ui"; ctx.textAlign = "center";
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
    ctx.fillStyle = "#475569";
    ctx.fillRect(cx - 8, py, 16, 118);
    ctx.fillRect(cx - 86, 238, 172, 14);
    ctx.fillStyle = balanced ? "#22c55e" : "#f59e0b";
    ctx.beginPath(); ctx.arc(cx, py, 12, 0, Math.PI * 2); ctx.fill();

    var halfLen = 185;
    var bx = halfLen * Math.cos(tilt), by = halfLen * Math.sin(tilt);
    ctx.strokeStyle = balanced ? "#4ade80" : "#f59e0b";
    ctx.lineWidth = 7; ctx.lineCap = "round";
    if (balanced) { ctx.shadowColor = "#4ade80"; ctx.shadowBlur = 14; }
    ctx.beginPath(); ctx.moveTo(cx - bx, py - by); ctx.lineTo(cx + bx, py + by); ctx.stroke();
    ctx.shadowBlur = 0;

    function drawPan(px, py2, mols, offset, label) {
      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(px, py2); ctx.lineTo(px - 68, py2 + 44);
      ctx.moveTo(px, py2); ctx.lineTo(px + 68, py2 + 44);
      ctx.stroke();
      ctx.fillStyle = balanced ? "#22c55e" : "#fbbf24";
      ctx.beginPath(); ctx.ellipse(px, py2 + 46, 86, 11, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#e2e8f0"; ctx.font = "bold 13px system-ui"; ctx.textAlign = "center";
      ctx.fillText(label, px, py2 + 72);

      var list = [];
      mols.forEach(function (m, i) {
        for (var c = 0; c < coeffs[offset + i]; c++) list.push(m);
      });
      var cols = Math.min(3, Math.max(1, list.length));
      list.forEach(function (m, k) {
        var col = k % cols;
        var row = Math.floor(k / cols);
        var mx = px - ((cols - 1) * 44) / 2 + col * 44;
        var my = py2 + 22 - row * 34;
        drawMoleculeCluster(m, mx, my);
      });
    }

    drawPan(cx - bx, py - by, lv.lhs, 0, fr ? "⬅️ AVANT" : "⬅️ BEFORE");
    drawPan(cx + bx, py + by, lv.rhs, lv.lhs.length, fr ? "➡️ APRÈS" : "➡️ AFTER");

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
  if (hintBtn) hintBtn.addEventListener("click", function () { triggerHint(); render(); });
  document.addEventListener("hoddernet:langchange", render);
  window.addEventListener("hoddernet:langchange", render);

  load(0);
  draw();
})();
