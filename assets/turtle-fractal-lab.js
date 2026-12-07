/* HodderNet Turtle Graphics & Fractal Geometry Lab (100% Offline, Bilingual EN / FR-CA) */
(function () {
  var canvas = document.getElementById("tur-canvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");

  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };

  var TXT = {
    en: {
      run: "▶️ Draw Shape!",
      clear: "🧹 Clear",
      rainbowOn: "🌈 Rainbow: ON",
      rainbowOff: "🎨 Color: Cyan",
      lblRep: "🔁 Repeat:",
      lblLen: "📏 Forward:",
      lblAng: "↪️ Turn Angle:",
      lblGrow: "🌀 Spiral Grow:",
      presetsLbl: "❄️ Fractals:",
      pKoch: "❄️ Koch Snowflake",
      pTree: "🌳 Fractal Tree",
      pSierp: "🔺 Sierpinski",
      pSpiro: "🌀 Spirograph",
      codeTpl: "REPEAT {r} [ FORWARD {l} (+{g}) ; RIGHT {a}° ]",
      chDone: "🏆 Challenge Complete! ({n}/6)",
      starWon: " ⭐ Star earned!",
      chHint: "🎯 Challenge {i}/6: {desc}",
      challenges: [
        { id: "sq", desc: "Draw a SQUARE! (Hint: Turn 90°, Repeat ≥ 4, Grow 0)", test: function (s) { return s.mode === "loop" && s.ang === 90 && s.rep >= 4 && s.grow === 0; } },
        { id: "tri", desc: "Draw an EQUILATERAL TRIANGLE! (Hint: exterior turn = 120°, Repeat ≥ 3)", test: function (s) { return s.mode === "loop" && s.ang === 120 && s.rep >= 3 && s.grow === 0; } },
        { id: "hex", desc: "Draw a HEXAGON! (Hint: 360° ÷ 6 = 60°, Repeat ≥ 6)", test: function (s) { return s.mode === "loop" && s.ang === 60 && s.rep >= 6 && s.grow === 0; } },
        { id: "star", desc: "Draw a 5-POINT STAR! (Hint: Turn 144°, Repeat ≥ 5, Grow 0)", test: function (s) { return s.mode === "loop" && s.ang === 144 && s.rep >= 5 && s.grow === 0; } },
        { id: "spiral", desc: "Draw a GROWING SPIRAL! (Hint: Repeat ≥ 24 and Spiral Grow ≥ 3)", test: function (s) { return s.mode === "loop" && s.rep >= 24 && s.grow >= 3; } },
        { id: "frac", desc: "Render a RECURSIVE FRACTAL! (Tap Koch Snowflake, Fractal Tree, or Sierpinski!)", test: function (s) { return s.mode === "fractal"; } }
      ]
    },
    fr: {
      run: "▶️ Dessiner !",
      clear: "🧹 Effacer",
      rainbowOn: "🌈 Arc-en-ciel : OUI",
      rainbowOff: "🎨 Couleur : Cyan",
      lblRep: "🔁 Répéter :",
      lblLen: "📏 Avancer :",
      lblAng: "↪️ Angle :",
      lblGrow: "🌀 Spirale (+px) :",
      presetsLbl: "❄️ Fractales :",
      pKoch: "❄️ Flocon de Koch",
      pTree: "🌳 Arbre fractal",
      pSierp: "🔺 Sierpinski",
      pSpiro: "🌀 Spirographe",
      codeTpl: "RÉPÉTER {r} [ AVANCER {l} (+{g}) ; DROITE {a}° ]",
      chDone: "🏆 Défi réussi ! ({n}/6)",
      starWon: " ⭐ Étoile gagnée !",
      chHint: "🎯 Défi {i}/6 : {desc}",
      challenges: [
        { id: "sq", desc: "Dessine un CARRÉ ! (Astuce : Angle 90°, Répéter ≥ 4, Spirale 0)", test: function (s) { return s.mode === "loop" && s.ang === 90 && s.rep >= 4 && s.grow === 0; } },
        { id: "tri", desc: "Dessine un TRIANGLE ÉQUILATÉRAL ! (Astuce : angle extérieur = 120°, Répéter ≥ 3)", test: function (s) { return s.mode === "loop" && s.ang === 120 && s.rep >= 3 && s.grow === 0; } },
        { id: "hex", desc: "Dessine un HEXAGONE ! (Astuce : 360° ÷ 6 = 60°, Répéter ≥ 6)", test: function (s) { return s.mode === "loop" && s.ang === 60 && s.rep >= 6 && s.grow === 0; } },
        { id: "star", desc: "Dessine une ÉTOILE À 5 BRANCHES ! (Astuce : Angle 144°, Répéter ≥ 5, Spirale 0)", test: function (s) { return s.mode === "loop" && s.ang === 144 && s.rep >= 5 && s.grow === 0; } },
        { id: "spiral", desc: "Dessine une SPIRALE ! (Astuce : Répéter ≥ 24 et Spirale ≥ 3)", test: function (s) { return s.mode === "loop" && s.rep >= 24 && s.grow >= 3; } },
        { id: "frac", desc: "Génère une FRACTALE RÉCURSIVE ! (Clique sur Flocon de Koch, Arbre ou Sierpinski !)", test: function (s) { return s.mode === "fractal"; } }
      ]
    }
  };
  var T = function () { return TXT[isFr() ? "fr" : "en"]; };

  var slRep = document.getElementById("tur-rep");
  var slLen = document.getElementById("tur-len");
  var slAng = document.getElementById("tur-ang");
  var slGrow = document.getElementById("tur-grow");
  var vRep = document.getElementById("tur-rep-v");
  var vLen = document.getElementById("tur-len-v");
  var vAng = document.getElementById("tur-ang-v");
  var vGrow = document.getElementById("tur-grow-v");
  var lRep = document.getElementById("tur-rep-l");
  var lLen = document.getElementById("tur-len-l");
  var lAng = document.getElementById("tur-ang-l");
  var lGrow = document.getElementById("tur-grow-l");
  var btnRun = document.getElementById("tur-run");
  var btnClear = document.getElementById("tur-clear");
  var btnRain = document.getElementById("tur-rainbow");
  var codeBox = document.getElementById("tur-code");
  var chBar = document.getElementById("tur-ch-bar");
  var chStatus = document.getElementById("tur-status");
  var btnKoch = document.getElementById("tur-p-koch");
  var btnTree = document.getElementById("tur-p-tree");
  var btnSierp = document.getElementById("tur-p-sierp");
  var btnSpiro = document.getElementById("tur-p-spiro");

  var state = {
    rep: 4,
    len: 90,
    ang: 90,
    grow: 0,
    rainbow: true,
    mode: "loop",
    chIdx: 0,
    cleared: {},
    statusMsg: "",
    statusOk: false
  };

  function clearCanvas() {
    ctx.fillStyle = "#090d1f";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    /* Subtle grid */
    ctx.strokeStyle = "rgba(148,163,184,0.09)";
    ctx.lineWidth = 1;
    for (var x = 32; x < canvas.width; x += 32) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
    }
    for (var y = 32; y < canvas.height; y += 32) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
    }
  }

  function strokeColor(i, total) {
    if (!state.rainbow) return "#38bdf8";
    var hue = Math.round((i / Math.max(1, total)) * 330);
    return "hsl(" + hue + ", 90%, 62%)";
  }

  function checkChallenge() {
    var tr = T();
    var ch = tr.challenges[state.chIdx];
    if (ch && ch.test(state)) {
      state.cleared[ch.id] = true;
      var cnt = Object.keys(state.cleared).length;
      var extra = "";
      if (cnt >= 3 && window.HodderNet && window.HodderNet.markStar) {
        window.HodderNet.markStar("turtle-fractals");
        if (cnt === 3 && window.HodderNet.celebrate) window.HodderNet.celebrate();
        extra = tr.starWon;
      }
      state.statusOk = true;
      state.statusMsg = tr.chDone.replace("{n}", cnt) + extra;
    } else {
      state.statusOk = false;
      state.statusMsg = tr.chHint.replace("{i}", state.chIdx + 1).replace("{desc}", ch.desc);
    }
    updateUI();
  }

  function drawLoop() {
    state.mode = "loop";
    clearCanvas();
    var x = canvas.width / 2, y = canvas.height / 2;
    /* Offset slightly for closed polygons so they sit centered */
    if (state.grow === 0 && state.rep <= 12) {
      x -= state.len * 0.45;
      y -= state.len * 0.35;
    }
    var heading = 0;
    var stepLen = state.len;
    ctx.lineWidth = 2.6;
    ctx.lineCap = "round";

    for (var i = 0; i < state.rep; i++) {
      var rad = (heading * Math.PI) / 180;
      var nx = x + Math.cos(rad) * stepLen;
      var ny = y + Math.sin(rad) * stepLen;
      ctx.strokeStyle = strokeColor(i, state.rep);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(nx, ny);
      ctx.stroke();
      x = nx; y = ny;
      heading += state.ang;
      stepLen = Math.max(4, stepLen + state.grow);
    }
    /* Turtle indicator */
    ctx.font = "20px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("🐢", x, y);
    checkChallenge();
  }

  /* Fractals */
  function drawKoch() {
    state.mode = "fractal";
    clearCanvas();
    var segs = [];
    function koch(x1, y1, x2, y2, depth) {
      if (depth === 0) { segs.push([x1, y1, x2, y2]); return; }
      var dx = (x2 - x1) / 3, dy = (y2 - y1) / 3;
      var ax = x1 + dx, ay = y1 + dy;
      var bx = x1 + 2 * dx, by = y1 + 2 * dy;
      var px = ax + dx * 0.5 - dy * 0.866025;
      var py = ay + dy * 0.5 + dx * 0.866025;
      koch(x1, y1, ax, ay, depth - 1);
      koch(ax, ay, px, py, depth - 1);
      koch(px, py, bx, by, depth - 1);
      koch(bx, by, x2, y2, depth - 1);
    }
    var cx = canvas.width / 2, cy = canvas.height / 2 + 10, R = 140;
    var p1 = [cx, cy - R], p2 = [cx + R * 0.866, cy + R * 0.5], p3 = [cx - R * 0.866, cy + R * 0.5];
    koch(p1[0], p1[1], p2[0], p2[1], 3);
    koch(p2[0], p2[1], p3[0], p3[1], 3);
    koch(p3[0], p3[1], p1[0], p1[1], 3);
    ctx.lineWidth = 1.8;
    segs.forEach(function (s, i) {
      ctx.strokeStyle = strokeColor(i, segs.length);
      ctx.beginPath(); ctx.moveTo(s[0], s[1]); ctx.lineTo(s[2], s[3]); ctx.stroke();
    });
    checkChallenge();
  }

  function drawTree() {
    state.mode = "fractal";
    clearCanvas();
    function branch(x, y, len, ang, depth) {
      if (depth === 0 || len < 4) return;
      var rad = (ang * Math.PI) / 180;
      var nx = x + Math.cos(rad) * len;
      var ny = y + Math.sin(rad) * len;
      ctx.strokeStyle = state.rainbow ? ("hsl(" + (110 + (8 - depth) * 28) + ", 85%, 58%)") : "#4ade80";
      ctx.lineWidth = Math.max(1.2, depth * 1.1);
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(nx, ny); ctx.stroke();
      branch(nx, ny, len * 0.72, ang - 26, depth - 1);
      branch(nx, ny, len * 0.72, ang + 26, depth - 1);
    }
    branch(canvas.width / 2, canvas.height - 24, 92, -90, 8);
    checkChallenge();
  }

  function drawSierpinski() {
    state.mode = "fractal";
    clearCanvas();
    var tris = [];
    function sier(ax, ay, bx, by, cx, cy, depth) {
      if (depth === 0) { tris.push([ax, ay, bx, by, cx, cy]); return; }
      var abx = (ax + bx) / 2, aby = (ay + by) / 2;
      var bcx = (bx + cx) / 2, bcy = (by + cy) / 2;
      var cax = (cx + ax) / 2, cay = (cy + ay) / 2;
      sier(ax, ay, abx, aby, cax, cay, depth - 1);
      sier(abx, aby, bx, by, bcx, bcy, depth - 1);
      sier(cax, cay, bcx, bcy, cx, cy, depth - 1);
    }
    sier(canvas.width / 2, 24, 140, canvas.height - 26, canvas.width - 140, canvas.height - 26, 4);
    tris.forEach(function (t, i) {
      ctx.fillStyle = strokeColor(i, tris.length);
      ctx.beginPath();
      ctx.moveTo(t[0], t[1]); ctx.lineTo(t[2], t[3]); ctx.lineTo(t[4], t[5]);
      ctx.closePath(); ctx.fill();
    });
    checkChallenge();
  }

  function updateUI() {
    var tr = T();
    if (lRep) lRep.textContent = tr.lblRep;
    if (lLen) lLen.textContent = tr.lblLen;
    if (lAng) lAng.textContent = tr.lblAng;
    if (lGrow) lGrow.textContent = tr.lblGrow;
    if (vRep) vRep.textContent = state.rep;
    if (vLen) vLen.textContent = state.len + " px";
    if (vAng) vAng.textContent = state.ang + "°";
    if (vGrow) vGrow.textContent = (state.grow >= 0 ? "+" : "") + state.grow;
    if (btnRun) btnRun.textContent = tr.run;
    if (btnClear) btnClear.textContent = tr.clear;
    if (btnRain) btnRain.textContent = state.rainbow ? tr.rainbowOn : tr.rainbowOff;
    if (btnKoch) btnKoch.textContent = tr.pKoch;
    if (btnTree) btnTree.textContent = tr.pTree;
    if (btnSierp) btnSierp.textContent = tr.pSierp;
    if (btnSpiro) btnSpiro.textContent = tr.pSpiro;
    if (codeBox) {
      codeBox.textContent = tr.codeTpl
        .replace("{r}", state.rep)
        .replace("{l}", state.len)
        .replace("{g}", state.grow)
        .replace("{a}", state.ang);
    }
    if (chBar) {
      chBar.innerHTML = "";
      tr.challenges.forEach(function (c, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "game-pill" + (i === state.chIdx ? " active" : "");
        b.textContent = (state.cleared[c.id] ? "✅ " : "") + (i + 1);
        b.addEventListener("click", function () {
          state.chIdx = i;
          state.statusOk = false;
          state.statusMsg = tr.chHint.replace("{i}", i + 1).replace("{desc}", c.desc);
          updateUI();
        });
        chBar.appendChild(b);
      });
    }
    if (chStatus) {
      chStatus.textContent = state.statusMsg || tr.chHint.replace("{i}", state.chIdx + 1).replace("{desc}", tr.challenges[state.chIdx].desc);
      chStatus.style.color = state.statusOk ? "#16a34a" : "";
    }
  }

  function syncSliders() {
    if (slRep) slRep.value = state.rep;
    if (slLen) slLen.value = state.len;
    if (slAng) slAng.value = state.ang;
    if (slGrow) slGrow.value = state.grow;
  }

  function bindSl(el, key) {
    if (!el) return;
    el.addEventListener("input", function () {
      state[key] = Number(el.value);
      drawLoop();
    });
  }
  bindSl(slRep, "rep");
  bindSl(slLen, "len");
  bindSl(slAng, "ang");
  bindSl(slGrow, "grow");

  if (btnRun) btnRun.addEventListener("click", drawLoop);
  if (btnClear) btnClear.addEventListener("click", clearCanvas);
  if (btnRain) btnRain.addEventListener("click", function () { state.rainbow = !state.rainbow; drawLoop(); });
  if (btnKoch) btnKoch.addEventListener("click", drawKoch);
  if (btnTree) btnTree.addEventListener("click", drawTree);
  if (btnSierp) btnSierp.addEventListener("click", drawSierpinski);
  if (btnSpiro) {
    btnSpiro.addEventListener("click", function () {
      state.rep = 48; state.len = 16; state.ang = 123; state.grow = 4;
      syncSliders();
      drawLoop();
    });
  }
  window.addEventListener("hoddernet:langchange", updateUI);

  syncSliders();
  drawLoop();
})();
