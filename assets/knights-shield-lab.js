/* Knights & Castles v2.0 — Coat of Arms Shield Designer + Castle Catapult Physics (100% offline, EN/FR-CA) */
(function () {
  var cvs = document.getElementById("knt-canvas");
  if (!cvs) return;
  var ctx = cvs.getContext("2d");
  var ctrlEl = document.getElementById("knt-ctrls");
  var infoEl = document.getElementById("knt-info");
  var lang = function () { return document.documentElement.lang === "fr" ? "fr" : "en"; };
  var isMuted = function () {
    try { return localStorage.getItem("hoddernet-sfx") === "off"; } catch (e) { return false; }
  };

  var COLORS = ["#dc2626", "#2563eb", "#16a34a", "#eab308", "#7c3aed", "#1e293b"];
  var PATS = ["solid", "half", "quarter", "stripe"];
  var EMBLEMS = ["🦁", "🐉", "🦅", "⚔️", "🏰", "⭐"];
  var mode = "catapult"; // Default to fun playable Catapult (or switch to Shield Designer!)
  var c1 = 0, c2 = 3, pat = 2, emb = 0, edits = 0, starred = false;

  /* Catapult Physics State */
  var angle = 45, power = 72, armSwing = 0;
  var ball = null, blocks = [], hits = 0, ac = null;

  function playCrash(freq) {
    if (isMuted()) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === "suspended") ac.resume();
      var o = ac.createOscillator(), g = ac.createGain();
      o.type = "sawtooth";
      o.frequency.setValueAtTime(freq || 180, ac.currentTime);
      o.frequency.exponentialRampToValueAtTime(55, ac.currentTime + 0.16);
      g.gain.setValueAtTime(0.09, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.18);
      o.connect(g); g.connect(ac.destination);
      o.start(); o.stop(ac.currentTime + 0.19);
    } catch (e) {}
  }

  function resetCastle() {
    ball = null; hits = 0; armSwing = 0;
    blocks = [
      { x: 420, y: 170, w: 36, h: 24, vx: 0, vy: 0, hit: false },
      { x: 460, y: 170, w: 36, h: 24, vx: 0, vy: 0, hit: false },
      { x: 420, y: 144, w: 36, h: 24, vx: 0, vy: 0, hit: false },
      { x: 460, y: 144, w: 36, h: 24, vx: 0, vy: 0, hit: false },
      { x: 440, y: 118, w: 36, h: 24, vx: 0, vy: 0, hit: false },
      { x: 440, y: 92,  w: 36, h: 24, vx: 0, vy: 0, hit: false }
    ];
  }
  resetCastle();

  function launchBoulder() {
    var rad = (angle * Math.PI) / 180;
    var spd = 4.2 + (power / 100) * 6.8;
    ball = { x: 94, y: 150, vx: Math.cos(rad) * spd, vy: -Math.sin(rad) * spd };
    armSwing = 1.0;
    playCrash(320);
  }

  function drawShield() {
    var W = cvs.width, H = cvs.height, cx = W / 2;
    var dark = document.body.getAttribute("data-theme") === "space" || document.body.getAttribute("data-theme") === "arcade";
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = dark ? "#0f172a" : "#f1f5f9"; ctx.fillRect(0, 0, W, H);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx - 75, 24); ctx.lineTo(cx + 75, 24);
    ctx.lineTo(cx + 75, 118); ctx.quadraticCurveTo(cx + 70, 178, cx, 202);
    ctx.quadraticCurveTo(cx - 70, 178, cx - 75, 118);
    ctx.closePath();
    ctx.clip();
    ctx.fillStyle = COLORS[c1]; ctx.fillRect(cx - 80, 20, 160, 190);
    ctx.fillStyle = COLORS[c2];
    if (pat === 1) { ctx.fillRect(cx, 20, 80, 190); }
    else if (pat === 2) { ctx.fillRect(cx, 20, 80, 90); ctx.fillRect(cx - 80, 110, 80, 100); }
    else if (pat === 3) { ctx.fillRect(cx - 80, 92, 160, 34); }
    ctx.restore();
    ctx.strokeStyle = "#b45309"; ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(cx - 75, 24); ctx.lineTo(cx + 75, 24);
    ctx.lineTo(cx + 75, 118); ctx.quadraticCurveTo(cx + 70, 178, cx, 202);
    ctx.quadraticCurveTo(cx - 70, 178, cx - 75, 118);
    ctx.closePath(); ctx.stroke();
    ctx.font = "54px sans-serif"; ctx.textAlign = "center";
    ctx.fillText(EMBLEMS[emb], cx, 126);
  }

  function drawCatapult() {
    var W = cvs.width, H = cvs.height;
    ctx.fillStyle = "#0f172a"; ctx.fillRect(0, 0, W, H);
    // Ground
    ctx.fillStyle = "#166534"; ctx.fillRect(0, 194, W, 26);

    // Aim trajectory preview dots
    var rad = (angle * Math.PI) / 180;
    var spd = 4.2 + (power / 100) * 6.8;
    ctx.fillStyle = "rgba(250, 204, 21, 0.55)";
    for (var s = 2; s <= 18; s += 3) {
      var px = 94 + Math.cos(rad) * spd * s;
      var py = 150 - Math.sin(rad) * spd * s + 0.5 * 0.22 * s * s;
      if (py < 194) { ctx.beginPath(); ctx.arc(px, py, 2.5, 0, Math.PI * 2); ctx.fill(); }
    }

    // Wooden Catapult Base & Arm
    ctx.fillStyle = "#92400e"; ctx.fillRect(58, 176, 62, 18);
    ctx.strokeStyle = "#d97706"; ctx.lineWidth = 6; ctx.lineCap = "round";
    armSwing *= 0.92;
    var armAng = -2.2 + armSwing * 1.4;
    ctx.beginPath();
    ctx.moveTo(88, 178);
    ctx.lineTo(88 + Math.cos(armAng) * 44, 178 + Math.sin(armAng) * 44);
    ctx.stroke();

    // Update & Draw Castle Tower Blocks
    blocks.forEach(function (b) {
      if (b.hit) {
        b.x += b.vx; b.y += b.vy; b.vy += 0.35;
        if (b.y + b.h > 194) { b.y = 194 - b.h; b.vy *= -0.25; b.vx *= 0.7; }
      }
      ctx.fillStyle = b.hit ? "#64748b" : "#94a3b8";
      ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 2;
      ctx.fillRect(b.x, b.y, b.w, b.h);
      ctx.strokeRect(b.x, b.y, b.w, b.h);
    });

    // Update & Draw Boulder
    if (ball) {
      ball.x += ball.vx; ball.y += ball.vy; ball.vy += 0.22;
      ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#475569"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(ball.x, ball.y, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      blocks.forEach(function (b) {
        if (!b.hit && ball.x + 10 > b.x && ball.x - 10 < b.x + b.w && ball.y + 10 > b.y && ball.y - 10 < b.y + b.h) {
          b.hit = true;
          b.vx = 2.5 + Math.random() * 3;
          b.vy = -2.5 - Math.random() * 2.5;
          hits++;
          playCrash(160);
          if (hits >= 3 && !starred) {
            starred = true;
            if (window.HodderNet && window.HodderNet.markStar) window.HodderNet.markStar("knights-castles");
            updateInfo();
          }
        }
      });
      if (ball.y > 194 || ball.x > W + 20) ball = null;
    }
  }

  function updateInfo() {
    var fr = lang() === "fr";
    if (mode === "catapult") {
      infoEl.textContent = fr
        ? ("☄️ Ajuste l'angle (" + angle + "°) et la puissance (" + power + " %) pour abattre 3 blocs du château ! Blocs touchés : " + hits + "/6" + (starred ? " ⭐" : ""))
        : ("☄️ Tune Angle (" + angle + "°) & Power (" + power + "%) and fire to knock down 3 castle stones! Stones hit: " + hits + "/6" + (starred ? " ⭐" : ""));
    } else {
      infoEl.textContent = fr
        ? ("🛡️ Personnalise ton blason de chevalier (couleurs, motif, emblème) et enregistre-le en PNG !" + (starred ? " ⭐" : ""))
        : ("🛡️ Customize your knight's Coat of Arms shield and tap Save PNG to keep it!" + (starred ? " ⭐" : ""));
    }
  }

  function bumpShield() {
    edits++;
    if (edits >= 3 && !starred) {
      starred = true;
      if (window.HodderNet && window.HodderNet.markStar) window.HodderNet.markStar("knights-castles");
    }
    render();
  }

  function render() {
    var fr = lang() === "fr";
    var tabs =
      '<div style="width:100%;display:flex;justify-content:center;gap:6px;margin-bottom:6px">' +
        '<button class="game-pill' + (mode === "catapult" ? " active" : "") + '" type="button" id="knt-m-cat">' + (fr ? "☄️ Catapulte physique" : "☄️ Castle Catapult") + "</button>" +
        '<button class="game-pill' + (mode === "shield" ? " active" : "") + '" type="button" id="knt-m-shd">' + (fr ? "🛡️ Studio de blason" : "🛡️ Shield Designer") + "</button>" +
      "</div>";

    if (mode === "catapult") {
      ctrlEl.innerHTML = tabs +
        '<div style="width:100%;max-width:480px;display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:6px">' +
          '<label style="font-weight:700;font-size:0.88rem">' + (fr ? "📐 Angle : " : "📐 Angle: ") + angle + '°<input id="knt-ang" type="range" min="20" max="75" value="' + angle + '" style="width:100%"></label>' +
          '<label style="font-weight:700;font-size:0.88rem">' + (fr ? "⚖️ Puissance : " : "⚖️ Power: ") + power + '%<input id="knt-pow" type="range" min="30" max="100" value="' + power + '" style="width:100%"></label>' +
        "</div>" +
        '<button class="surprise-btn" type="button" id="knt-fire">' + (fr ? "🔥 LANCER !" : "🔥 LAUNCH!") + "</button>" +
        '<button class="mini-btn" type="button" id="knt-rst">' + (fr ? "🏰 Reconstruire tour" : "🏰 Rebuild Tower") + "</button>";
      document.getElementById("knt-ang").addEventListener("input", function (e) { angle = +e.target.value; updateInfo(); });
      document.getElementById("knt-pow").addEventListener("input", function (e) { power = +e.target.value; updateInfo(); });
      document.getElementById("knt-fire").addEventListener("click", launchBoulder);
      document.getElementById("knt-rst").addEventListener("click", function () { resetCastle(); updateInfo(); });
    } else {
      var h = tabs +
        '<button class="game-pill" type="button" id="knt-c1">' + (fr ? "🎨 Couleur 1" : "🎨 Color 1") + "</button>" +
        '<button class="game-pill" type="button" id="knt-c2">' + (fr ? "🖌️ Couleur 2" : "🖌️ Color 2") + "</button>" +
        '<button class="game-pill" type="button" id="knt-pat">' + (fr ? "🛡️ Motif" : "🛡️ Pattern") + "</button>";
      EMBLEMS.forEach(function (e, i) {
        h += '<button class="game-pill' + (emb === i ? " active" : "") + '" type="button" data-e="' + i + '">' + e + "</button>";
      });
      h += '<button class="game-pill active" type="button" id="knt-save">' + (fr ? "📸 Enregistrer PNG" : "📸 Save PNG") + "</button>";
      ctrlEl.innerHTML = h;
      document.getElementById("knt-c1").addEventListener("click", function () { c1 = (c1 + 1) % COLORS.length; bumpShield(); });
      document.getElementById("knt-c2").addEventListener("click", function () { c2 = (c2 + 1) % COLORS.length; bumpShield(); });
      document.getElementById("knt-pat").addEventListener("click", function () { pat = (pat + 1) % PATS.length; bumpShield(); });
      ctrlEl.querySelectorAll("[data-e]").forEach(function (b) {
        b.addEventListener("click", function () { emb = +b.getAttribute("data-e"); bumpShield(); });
      });
      var sv = document.getElementById("knt-save");
      if (sv) sv.addEventListener("click", function () {
        try {
          var a = document.createElement("a");
          a.download = "hoddernet-coat-of-arms.png";
          a.href = cvs.toDataURL("image/png");
          a.click();
        } catch (e) {}
      });
    }
    document.getElementById("knt-m-cat").addEventListener("click", function () { mode = "catapult"; render(); });
    document.getElementById("knt-m-shd").addEventListener("click", function () { mode = "shield"; render(); });
    updateInfo();
  }

  function loop() {
    if (mode === "catapult") drawCatapult();
    else drawShield();
    requestAnimationFrame(loop);
  }

  document.addEventListener("hoddernet:langchange", render);
  window.addEventListener("hoddernet:langchange", render);
  render();
  loop();
})();
