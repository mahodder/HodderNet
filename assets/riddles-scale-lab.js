/* Riddles & Puzzles — Balance Scale Coin Detective (100% offline, EN/FR-CA) */
(function () {
  var cvs = document.getElementById("rid-canvas");
  if (!cvs) return;
  var ctx = cvs.getContext("2d");
  var coinsEl = document.getElementById("rid-coins");
  var actEl = document.getElementById("rid-actions");
  var infoEl = document.getElementById("rid-info");
  var lang = function () { return document.documentElement.lang === "fr" ? "fr" : "en"; };
  var T = {
    en: {
      intro: "8 coins look identical, but 1 is secretly HEAVIER! Tap coins to place them on Left (L) or Right (R) pan, then weigh!",
      weigh: "⚖️ Weigh Pans", clear: "🔄 Clear Pans", newg: "🎲 New Puzzle",
      guess: "🎯 Accuse Coin #", tries: "Weighings used: ",
      leftHeavy: "⬅️ Left pan is HEAVIER!", rightHeavy: "➡️ Right pan is HEAVIER!", balanced: "⚖️ Perfectly BALANCED! The heavy coin is NOT on the scale.",
      needBoth: "Put at least 1 coin on each pan first!",
      win: "⭐ GENIUS! Coin #{c} was the heavy one — solved in {w} weighing(s)!",
      wrong: "❌ Coin #{c} is normal weight! Keep deducing with the balance scale."
    },
    fr: {
      intro: "8 pièces semblent identiques, mais 1 est secrètement PLUS LOURDE ! Touche les pièces pour les mettre à Gauche (G) ou Droite (D), puis pèse !",
      weigh: "⚖️ Peser les plateaux", clear: "🔄 Vider plateaux", newg: "🎲 Nouveau défi",
      guess: "🎯 Choisir pièce #", tries: "Pesées utilisées : ",
      leftHeavy: "⬅️ Le plateau de GAUCHE est plus lourd !", rightHeavy: "➡️ Le plateau de DROITE est plus lourd !", balanced: "⚖️ Parfaitement ÉQUILIBRÉ ! La pièce lourde n'est PAS sur la balance.",
      needBoth: "Mets au moins 1 pièce sur chaque plateau !",
      win: "⭐ GÉNIE ! La pièce #{c} était la plus lourde — résolu en {w} pesée(s) !",
      wrong: "❌ La pièce #{c} a un poids normal ! Continue tes déductions."
    }
  };
  var heavy = 1 + Math.floor(Math.random() * 8);
  var side = {}; // coin 1..8 -> "L" | "R" | ""
  var tilt = 0, targetTilt = 0, weighings = 0, solved = false;

  function resetGame() {
    heavy = 1 + Math.floor(Math.random() * 8);
    side = {}; tilt = 0; targetTilt = 0; weighings = 0; solved = false;
    renderAll();
    infoEl.textContent = T[lang()].intro;
  }

  function renderAll() {
    var t = T[lang()], h = "";
    for (var i = 1; i <= 8; i++) {
      var s = side[i] || "";
      var lbl = s ? ("🪙#" + i + " (" + s + ")") : ("🪙#" + i);
      h += '<button class="game-pill' + (s ? " active" : "") + '" type="button" data-coin="' + i + '">' + lbl + "</button>";
    }
    coinsEl.innerHTML = h;
    coinsEl.querySelectorAll("[data-coin]").forEach(function (b) {
      b.addEventListener("click", function () {
        var c = +b.getAttribute("data-coin");
        side[c] = !side[c] ? "L" : (side[c] === "L" ? "R" : "");
        renderAll();
      });
    });
    var ah = '<button class="game-pill active" type="button" id="rid-w">' + t.weigh + " (" + weighings + ")</button>" +
             '<button class="game-pill" type="button" id="rid-c">' + t.clear + "</button>" +
             '<button class="game-pill" type="button" id="rid-n">' + t.newg + "</button>";
    for (var j = 1; j <= 8; j++) {
      ah += '<button class="game-pill" type="button" data-acc="' + j + '">' + t.guess + j + "</button>";
    }
    actEl.innerHTML = ah;
    document.getElementById("rid-w").addEventListener("click", doWeigh);
    document.getElementById("rid-c").addEventListener("click", function () { side = {}; targetTilt = 0; renderAll(); });
    document.getElementById("rid-n").addEventListener("click", resetGame);
    actEl.querySelectorAll("[data-acc]").forEach(function (b) {
      b.addEventListener("click", function () {
        var g = +b.getAttribute("data-acc"), t2 = T[lang()];
        if (g === heavy) {
          solved = true;
          infoEl.textContent = t2.win.replace("{c}", g).replace("{w}", weighings);
          if (window.HodderNet && window.HodderNet.markStar) window.HodderNet.markStar("riddles");
        } else {
          infoEl.textContent = t2.wrong.replace("{c}", g);
        }
      });
    });
    draw();
  }

  function doWeigh() {
    var l = 0, r = 0, lw = 0, rw = 0;
    for (var i = 1; i <= 8; i++) {
      if (side[i] === "L") { l++; lw += (i === heavy ? 1.5 : 1); }
      if (side[i] === "R") { r++; rw += (i === heavy ? 1.5 : 1); }
    }
    var t = T[lang()];
    if (!l || !r) { infoEl.textContent = t.needBoth; return; }
    weighings++;
    if (lw > rw) { targetTilt = -0.22; infoEl.textContent = t.leftHeavy + " (" + t.tries + weighings + ")"; }
    else if (rw > lw) { targetTilt = 0.22; infoEl.textContent = t.rightHeavy + " (" + t.tries + weighings + ")"; }
    else { targetTilt = 0; infoEl.textContent = t.balanced + " (" + t.tries + weighings + ")"; }
    renderAll();
  }

  function draw() {
    tilt += (targetTilt - tilt) * 0.25;
    var W = cvs.width, H = cvs.height, cx = W / 2, py = 95;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#0f172a"; ctx.fillRect(0, 0, W, H);
    // Stand
    ctx.fillStyle = "#94a3b8";
    ctx.fillRect(cx - 8, py, 16, 105);
    ctx.fillRect(cx - 70, 195, 140, 14);
    // Beam
    var bx = 155 * Math.cos(tilt), by = 155 * Math.sin(tilt);
    ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 8; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(cx - bx, py - by); ctx.lineTo(cx + bx, py + by); ctx.stroke();
    // Pans
    function drawPan(px, py2, which) {
      ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(px, py2); ctx.lineTo(px - 36, py2 + 46); ctx.moveTo(px, py2); ctx.lineTo(px + 36, py2 + 46); ctx.stroke();
      ctx.fillStyle = "#fbbf24";
      ctx.beginPath(); ctx.ellipse(px, py2 + 48, 46, 10, 0, 0, Math.PI * 2); ctx.fill();
      var list = [];
      for (var i = 1; i <= 8; i++) if (side[i] === which) list.push(i);
      list.forEach(function (c, idx) {
        var ox = px - (list.length - 1) * 11 + idx * 22;
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(ox, py2 + 34, 11, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#b45309"; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = "#78350f"; ctx.font = "bold 11px sans-serif"; ctx.textAlign = "center";
        ctx.fillText(c, ox, py2 + 38);
      });
    }
    drawPan(cx - bx, py - by, "L");
    drawPan(cx + bx, py + by, "R");
    if (Math.abs(targetTilt - tilt) > 0.004) requestAnimationFrame(draw);
  }

  document.addEventListener("hoddernet:langchange", renderAll);
  window.addEventListener("hoddernet:langchange", renderAll);
  resetGame();
})();
