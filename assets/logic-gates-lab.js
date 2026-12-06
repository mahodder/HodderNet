/* HodderNet Logic Gates & Computers Lab v2.0 (100% Offline, Bilingual EN / FR-CA) */
(function () {
  var canvas = document.getElementById("lg-canvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");

  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };

  var TXT = {
    en: {
      tabCircuit: "⚡ Circuit Puzzles (6 Levels)",
      tabBinary: "🧮 Binary & Truth Table",
      level: "Level",
      testBtn: "✅ Test All Inputs",
      nextBtn: "Next Level ➡️",
      swTip: "💡 Tip: Tap switches A / B / C on the board OR click the gate buttons to change gates!",
      slot1: "Gate 1:",
      slot2: "Gate 2:",
      pass: "🏆 Circuit Verified! All input combinations match! ",
      starWon: "⭐ Star earned!",
      fail: "❌ Not quite! Failed on {combo}: got {got}, needed {want}. Try a different gate!",
      binTitle: "Make the target number in Binary (Base-2):",
      binTarget: "Target: {t}  (Your binary = {s})",
      binScore: "Binary Solved: {n} / 3 (Solve 3 or pass 4 circuits for a ⭐ star!)",
      binWorth: "worth",
      levels: [
        { name: "1. Vault Lock", desc: "Lamp turns ON only when BOTH Switch A and Switch B are ON.", inputs: 2, mode: "single", check: function (a, b) { return [a && b ? 1 : 0]; } },
        { name: "2. Dual Doorbell", desc: "Lamp turns ON when Switch A OR Switch B (or both) is ON.", inputs: 2, mode: "single", check: function (a, b) { return [a || b ? 1 : 0]; } },
        { name: "3. Hallway 2-Way Switch", desc: "Lamp turns ON when A and B are DIFFERENT (one ON, one OFF).", inputs: 2, mode: "single", check: function (a, b) { return [a !== b ? 1 : 0]; } },
        { name: "4. Emergency Shutoff", desc: "Lamp stays ON unless BOTH A and B are ON at the same time.", inputs: 2, mode: "single", check: function (a, b) { return [!(a && b) ? 1 : 0]; } },
        { name: "5. Castle Drawbridge (2 Gates)", desc: "Gate 1 takes (A, B). Gate 2 takes (Gate 1, C). Goal: (A OR B) AND C!", inputs: 3, mode: "chain", check: function (a, b, c) { return [(a || b) && c ? 1 : 0]; } },
        { name: "6. CPU Half-Adder (2 Outputs!)", desc: "Build a real CPU adder! Gate 1 = SUM (A+B ones bit), Gate 2 = CARRY (twos bit).", inputs: 2, mode: "adder", check: function (a, b) { return [a !== b ? 1 : 0, a && b ? 1 : 0]; } }
      ]
    },
    fr: {
      tabCircuit: "⚡ Défis de circuits (6 niveaux)",
      tabBinary: "🧮 Binaire et table de vérité",
      level: "Niveau",
      testBtn: "✅ Tester toutes les entrées",
      nextBtn: "Niveau suivant ➡️",
      swTip: "💡 Astuce : Clique sur les interrupteurs A / B / C sur la carte OU change les portes logiques ci-dessous !",
      slot1: "Porte 1 :",
      slot2: "Porte 2 :",
      pass: "🏆 Circuit validé ! Toutes les combinaisons fonctionnent ! ",
      starWon: "⭐ Étoile gagnée !",
      fail: "❌ Pas tout à fait ! Échec pour {combo} : obtenu {got}, attendu {want}. Essaie une autre porte !",
      binTitle: "Construis le nombre cible en binaire (base 2) :",
      binTarget: "Cible : {t}  (Ton binaire = {s})",
      binScore: "Défis binaires réussis : {n} / 3 (Réussis-en 3 ou 4 circuits pour une ⭐ étoile !)",
      binWorth: "vaut",
      levels: [
        { name: "1. Coffre-fort", desc: "La lampe s'allume UNIQUEMENT quand A ET B sont allumés.", inputs: 2, mode: "single", check: function (a, b) { return [a && b ? 1 : 0]; } },
        { name: "2. Double sonnette", desc: "La lampe s'allume si A OU B (ou les deux) est allumé.", inputs: 2, mode: "single", check: function (a, b) { return [a || b ? 1 : 0]; } },
        { name: "3. Interrupteur de couloir", desc: "La lampe s'allume quand A et B sont DIFFÉRENTS (un ON, un OFF).", inputs: 2, mode: "single", check: function (a, b) { return [a !== b ? 1 : 0]; } },
        { name: "4. Arrêt d'urgence", desc: "La lampe reste allumée SAUF si A et B sont allumés ensemble.", inputs: 2, mode: "single", check: function (a, b) { return [!(a && b) ? 1 : 0]; } },
        { name: "5. Pont-levis (2 portes)", desc: "Porte 1 prend (A, B). Porte 2 prend (Porte 1, C). But : (A OU B) ET C !", inputs: 3, mode: "chain", check: function (a, b, c) { return [(a || b) && c ? 1 : 0]; } },
        { name: "6. Demi-additionneur CPU !", desc: "Construis un vrai circuit de processeur ! Porte 1 = SOMME, Porte 2 = RETENUE.", inputs: 2, mode: "adder", check: function (a, b) { return [a !== b ? 1 : 0, a && b ? 1 : 0]; } }
      ]
    }
  };
  var T = function () { return TXT[isFr() ? "fr" : "en"]; };

  var GATES = ["AND", "OR", "XOR", "NAND"];
  function evalGate(type, x, y) {
    if (type === "AND") return (x && y) ? 1 : 0;
    if (type === "OR") return (x || y) ? 1 : 0;
    if (type === "XOR") return (x !== y) ? 1 : 0;
    if (type === "NAND") return !(x && y) ? 1 : 0;
    return 0;
  }

  var state = {
    tab: "circuit",
    lvl: 0,
    a: 0, b: 0, c: 0,
    g1: "AND",
    g2: "AND",
    cleared: {},
    statusMsg: "",
    statusOk: false,
    binTarget: 9,
    binBits: [0, 0, 0, 0],
    binSolved: 0,
    pulseT: 0
  };

  /* DOM refs */
  var tabCircuitBtn = document.getElementById("lg-tab-circuit");
  var tabBinaryBtn = document.getElementById("lg-tab-binary");
  var paneCircuit = document.getElementById("lg-pane-circuit");
  var paneBinary = document.getElementById("lg-pane-binary");
  var lvlBar = document.getElementById("lg-levels");
  var lvlDesc = document.getElementById("lg-desc");
  var g1Row = document.getElementById("lg-g1-row");
  var g2Wrap = document.getElementById("lg-g2-wrap");
  var g2Row = document.getElementById("lg-g2-row");
  var g1Lbl = document.getElementById("lg-g1-lbl");
  var g2Lbl = document.getElementById("lg-g2-lbl");
  var btnTest = document.getElementById("lg-btn-test");
  var btnNext = document.getElementById("lg-btn-next");
  var statusEl = document.getElementById("lg-status");
  var tipEl = document.getElementById("lg-tip");
  var binTitleEl = document.getElementById("lg-bin-title");
  var binTargetEl = document.getElementById("lg-bin-target");
  var binBitsEl = document.getElementById("lg-bin-bits");
  var binScoreEl = document.getElementById("lg-bin-score");

  function computeOutputs(a, b, c) {
    var lv = T().levels[state.lvl];
    var out1 = evalGate(state.g1, a, b);
    if (lv.mode === "single") return [out1];
    if (lv.mode === "chain") return [evalGate(state.g2, out1, c), out1];
    if (lv.mode === "adder") return [out1, evalGate(state.g2, a, b)];
    return [out1];
  }

  function renderControls() {
    var t = T();
    var lv = t.levels[state.lvl];
    if (tabCircuitBtn) {
      tabCircuitBtn.textContent = t.tabCircuit;
      tabCircuitBtn.classList.toggle("active", state.tab === "circuit");
    }
    if (tabBinaryBtn) {
      tabBinaryBtn.textContent = t.tabBinary;
      tabBinaryBtn.classList.toggle("active", state.tab === "binary");
    }
    if (paneCircuit) paneCircuit.style.display = state.tab === "circuit" ? "" : "none";
    if (paneBinary) paneBinary.style.display = state.tab === "binary" ? "" : "none";

    if (lvlBar) {
      lvlBar.innerHTML = "";
      t.levels.forEach(function (item, idx) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "game-pill" + (idx === state.lvl ? " active" : "");
        b.textContent = (state.cleared[idx] ? "✅ " : "") + (idx + 1);
        b.addEventListener("click", function () {
          state.lvl = idx;
          state.g1 = "AND";
          state.g2 = "OR";
          state.statusMsg = "";
          renderControls();
        });
        lvlBar.appendChild(b);
      });
    }

    if (lvlDesc) lvlDesc.innerHTML = "<strong>" + lv.name + ":</strong> " + lv.desc;
    if (g1Lbl) g1Lbl.textContent = lv.mode === "adder" ? (isFr() ? "Porte SOMME :" : "SUM Gate:") : t.slot1;
    if (g2Lbl) g2Lbl.textContent = lv.mode === "adder" ? (isFr() ? "Porte RETENUE :" : "CARRY Gate:") : t.slot2;
    if (g2Wrap) g2Wrap.style.display = lv.mode === "single" ? "none" : "flex";

    function buildGateBtns(container, current, setter) {
      if (!container) return;
      container.innerHTML = "";
      GATES.forEach(function (g) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "game-pill" + (g === current ? " active" : "");
        btn.textContent = g;
        btn.addEventListener("click", function () {
          setter(g);
          state.statusMsg = "";
          renderControls();
        });
        container.appendChild(btn);
      });
    }
    buildGateBtns(g1Row, state.g1, function (v) { state.g1 = v; });
    buildGateBtns(g2Row, state.g2, function (v) { state.g2 = v; });

    if (btnTest) btnTest.textContent = t.testBtn;
    if (btnNext) {
      btnNext.textContent = t.nextBtn;
      btnNext.style.display = state.lvl < t.levels.length - 1 ? "" : "none";
    }
    if (tipEl) tipEl.textContent = t.swTip;
    if (statusEl) {
      statusEl.textContent = state.statusMsg;
      statusEl.style.color = state.statusOk ? "#16a34a" : "#dc2626";
    }
    renderBinary();
  }

  function testCircuit() {
    var t = T();
    var lv = t.levels[state.lvl];
    var combos = lv.inputs === 3
      ? [[0,0,0],[0,0,1],[0,1,0],[0,1,1],[1,0,0],[1,0,1],[1,1,0],[1,1,1]]
      : [[0,0,0],[0,1,0],[1,0,0],[1,1,0]];
    for (var i = 0; i < combos.length; i++) {
      var a = combos[i][0], b = combos[i][1], c = combos[i][2];
      var want = lv.check(a, b, c);
      var out = computeOutputs(a, b, c);
      var got = lv.mode === "adder" ? [out[0], out[1]] : [out[0]];
      if (got.join(",") !== want.join(",")) {
        var comboStr = lv.inputs === 3 ? ("A=" + a + ", B=" + b + ", C=" + c) : ("A=" + a + ", B=" + b);
        state.statusOk = false;
        state.statusMsg = t.fail.replace("{combo}", comboStr).replace("{got}", got.join("/")).replace("{want}", want.join("/"));
        renderControls();
        return;
      }
    }
    state.cleared[state.lvl] = true;
    var count = Object.keys(state.cleared).length;
    var extra = "";
    if (count >= 4 && window.HodderNet && window.HodderNet.markStar) {
      window.HodderNet.markStar("redstone-logic");
      if (window.HodderNet.celebrate) window.HodderNet.celebrate();
      extra = t.starWon;
    }
    state.statusOk = true;
    state.statusMsg = t.pass + "(" + count + "/6) " + extra;
    renderControls();
  }

  /* Binary challenge */
  var WEIGHTS = [8, 4, 2, 1];
  function newBinTarget() {
    state.binBits = [0, 0, 0, 0];
    var next = Math.floor(Math.random() * 14) + 2;
    if (next === state.binTarget) next = (next % 14) + 2;
    state.binTarget = next;
  }
  function renderBinary() {
    var t = T();
    var sum = 0;
    for (var i = 0; i < 4; i++) sum += state.binBits[i] * WEIGHTS[i];
    if (binTitleEl) binTitleEl.textContent = t.binTitle;
    if (binTargetEl) binTargetEl.textContent = t.binTarget.replace("{t}", state.binTarget).replace("{s}", sum);
    if (binBitsEl) {
      binBitsEl.innerHTML = "";
      WEIGHTS.forEach(function (w, idx) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "logic-switch" + (state.binBits[idx] ? " on" : "");
        btn.innerHTML = "<strong>" + state.binBits[idx] + "</strong><br><small>" + t.binWorth + " " + w + "</small>";
        btn.addEventListener("click", function () {
          state.binBits[idx] = state.binBits[idx] ? 0 : 1;
          var newSum = 0;
          for (var k = 0; k < 4; k++) newSum += state.binBits[k] * WEIGHTS[k];
          if (newSum === state.binTarget) {
            state.binSolved += 1;
            if (state.binSolved === 3 && window.HodderNet && window.HodderNet.markStar) {
              window.HodderNet.markStar("redstone-logic");
              if (window.HodderNet.celebrate) window.HodderNet.celebrate();
            }
            setTimeout(function () { newBinTarget(); renderBinary(); }, 550);
          }
          renderBinary();
        });
        binBitsEl.appendChild(btn);
      });
    }
    if (binScoreEl) binScoreEl.textContent = t.binScore.replace("{n}", state.binSolved);
  }

  /* Canvas click hitboxes for switches A, B, C */
  var switchBoxes = [];
  canvas.addEventListener("click", function (e) {
    var rect = canvas.getBoundingClientRect();
    var mx = (e.clientX - rect.left) * (canvas.width / rect.width);
    var my = (e.clientY - rect.top) * (canvas.height / rect.height);
    for (var i = 0; i < switchBoxes.length; i++) {
      var sb = switchBoxes[i];
      if (mx >= sb.x && mx <= sb.x + sb.w && my >= sb.y && my <= sb.y + sb.h) {
        state[sb.key] = state[sb.key] ? 0 : 1;
        return;
      }
    }
  });

  if (tabCircuitBtn) tabCircuitBtn.addEventListener("click", function () { state.tab = "circuit"; renderControls(); });
  if (tabBinaryBtn) tabBinaryBtn.addEventListener("click", function () { state.tab = "binary"; renderControls(); });
  if (btnTest) btnTest.addEventListener("click", testCircuit);
  if (btnNext) btnNext.addEventListener("click", function () {
    if (state.lvl < T().levels.length - 1) {
      state.lvl += 1;
      state.statusMsg = "";
      renderControls();
    }
  });
  window.addEventListener("hoddernet:langchange", renderControls);

  function drawWire(x1, y1, x2, y2, on) {
    ctx.strokeStyle = on ? "#f59e0b" : "#475569";
    ctx.lineWidth = on ? 5 : 3;
    ctx.beginPath();
    var midX = (x1 + x2) / 2;
    ctx.moveTo(x1, y1);
    ctx.lineTo(midX, y1);
    ctx.lineTo(midX, y2);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    if (on) {
      /* Animated energy dot flowing along wire */
      var p = (state.pulseT % 1);
      var px, py;
      if (p < 0.33) {
        var t1 = p / 0.33;
        px = x1 + (midX - x1) * t1; py = y1;
      } else if (p < 0.66) {
        var t2 = (p - 0.33) / 0.33;
        px = midX; py = y1 + (y2 - y1) * t2;
      } else {
        var t3 = (p - 0.66) / 0.34;
        px = midX + (x2 - midX) * t3; py = y2;
      }
      ctx.fillStyle = "#fef08a";
      ctx.beginPath();
      ctx.arc(px, py, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawSwitch(x, y, label, val, key) {
    var w = 86, h = 44;
    switchBoxes.push({ x: x, y: y, w: w, h: h, key: key });
    ctx.fillStyle = val ? "#16a34a" : "#334155";
    ctx.strokeStyle = val ? "#86efac" : "#64748b";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 15px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label + ": " + val, x + w / 2, y + h / 2);
  }

  function drawGate(x, y, name, tag) {
    var w = 96, h = 54;
    ctx.fillStyle = "#1d4ed8";
    ctx.strokeStyle = "#93c5fd";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 12);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 17px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(name, x + w / 2, y + h / 2 - (tag ? 6 : 0));
    if (tag) {
      ctx.font = "bold 11px system-ui, sans-serif";
      ctx.fillStyle = "#bfdbfe";
      ctx.fillText(tag, x + w / 2, y + h - 11);
    }
  }

  function drawLamp(x, y, on, label) {
    ctx.save();
    if (on) {
      ctx.shadowColor = "#facc15";
      ctx.shadowBlur = 22;
    }
    ctx.fillStyle = on ? "#facc15" : "#1e293b";
    ctx.strokeStyle = on ? "#fef08a" : "#64748b";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = on ? "#1e293b" : "#94a3b8";
    ctx.font = "bold 16px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(on ? "1 💡" : "0", x, y);
    if (label) {
      ctx.fillStyle = "#e2e8f0";
      ctx.font = "bold 12px system-ui, sans-serif";
      ctx.fillText(label, x, y + 38);
    }
  }

  function draw() {
    state.pulseT += 0.015;
    var W = canvas.width, H = canvas.height;
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, W, H);

    /* Subtle PCB grid */
    ctx.strokeStyle = "rgba(148,163,184,0.1)";
    ctx.lineWidth = 1;
    for (var gx = 20; gx < W; gx += 28) {
      ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke();
    }
    for (var gy = 20; gy < H; gy += 28) {
      ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke();
    }

    switchBoxes = [];
    var lv = T().levels[state.lvl];
    var out = computeOutputs(state.a, state.b, state.c);

    if (lv.mode === "single") {
      drawWire(116, 78, 280, 118, state.a);
      drawWire(116, 178, 280, 142, state.b);
      drawWire(376, 130, 534, 130, out[0]);
      drawSwitch(30, 56, "A", state.a, "a");
      drawSwitch(30, 156, "B", state.b, "b");
      drawGate(280, 103, state.g1, "G1");
      drawLamp(560, 130, out[0], "OUT");
    } else if (lv.mode === "chain") {
      drawWire(116, 52, 220, 74, state.a);
      drawWire(116, 122, 220, 96, state.b);
      drawWire(316, 85, 390, 130, out[1]);
      drawWire(116, 198, 390, 156, state.c);
      drawWire(486, 143, 566, 143, out[0]);
      drawSwitch(30, 30, "A", state.a, "a");
      drawSwitch(30, 100, "B", state.b, "b");
      drawSwitch(30, 176, "C", state.c, "c");
      drawGate(220, 58, state.g1, "G1");
      drawGate(390, 116, state.g2, "G2");
      drawLamp(592, 143, out[0], "OUT");
    } else if (lv.mode === "adder") {
      drawWire(116, 78, 270, 62, state.a);
      drawWire(116, 178, 270, 84, state.b);
      drawWire(116, 78, 270, 172, state.a);
      drawWire(116, 178, 270, 194, state.b);
      drawWire(366, 73, 534, 73, out[0]);
      drawWire(366, 183, 534, 183, out[1]);
      drawSwitch(30, 56, "A", state.a, "a");
      drawSwitch(30, 156, "B", state.b, "b");
      drawGate(270, 46, state.g1, isFr() ? "SOMME" : "SUM");
      drawGate(270, 156, state.g2, isFr() ? "RETENUE" : "CARRY");
      drawLamp(560, 73, out[0], isFr() ? "SOMME" : "SUM");
      drawLamp(560, 183, out[1], isFr() ? "RETENUE" : "CARRY");
    }

    requestAnimationFrame(draw);
  }

  renderControls();
  requestAnimationFrame(draw);
})();
