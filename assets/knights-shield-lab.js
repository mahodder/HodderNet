/* Knights & Castles — Coat of Arms Shield Designer (100% offline, EN/FR-CA) */
(function () {
  var cvs = document.getElementById("knt-canvas");
  if (!cvs) return;
  var ctx = cvs.getContext("2d");
  var ctrlEl = document.getElementById("knt-ctrls");
  var infoEl = document.getElementById("knt-info");
  var lang = function () { return document.documentElement.lang === "fr" ? "fr" : "en"; };

  var COLORS = ["#dc2626", "#2563eb", "#16a34a", "#eab308", "#7c3aed", "#1e293b"];
  var PATS = ["solid", "half", "quarter", "stripe"];
  var EMBLEMS = ["🦁", "🐉", "🦅", "⚔️", "🏰", "⭐"];
  var c1 = 0, c2 = 3, pat = 2, emb = 0, edits = 0, starred = false;

  function draw() {
    var W = cvs.width, H = cvs.height, cx = W / 2;
    var dark = document.body.getAttribute("data-theme") === "space";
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
    // Shield gold border
    ctx.strokeStyle = "#b45309"; ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(cx - 75, 24); ctx.lineTo(cx + 75, 24);
    ctx.lineTo(cx + 75, 118); ctx.quadraticCurveTo(cx + 70, 178, cx, 202);
    ctx.quadraticCurveTo(cx - 70, 178, cx - 75, 118);
    ctx.closePath(); ctx.stroke();
    ctx.font = "54px sans-serif"; ctx.textAlign = "center";
    ctx.fillText(EMBLEMS[emb], cx, 126);
  }

  function bump() {
    edits++;
    if (edits >= 3 && !starred) {
      starred = true;
      if (window.HodderNet && window.HodderNet.markStar) window.HodderNet.markStar("knights-castles");
    }
    render();
  }

  function render() {
    var fr = lang() === "fr";
    var h = '<button class="game-pill" type="button" id="knt-c1">' + (fr ? "🎨 Couleur 1" : "🎨 Color 1") + "</button>" +
            '<button class="game-pill" type="button" id="knt-c2">' + (fr ? "🖌️ Couleur 2" : "🖌️ Color 2") + "</button>" +
            '<button class="game-pill" type="button" id="knt-pat">' + (fr ? "🛡️ Motif" : "🛡️ Pattern") + "</button>";
    EMBLEMS.forEach(function (e, i) {
      h += '<button class="game-pill' + (emb === i ? " active" : "") + '" type="button" data-e="' + i + '">' + e + "</button>";
    });
    h += '<button class="game-pill active" type="button" id="knt-save">' + (fr ? "📸 Enregistrer PNG" : "📸 Save PNG") + "</button>";
    ctrlEl.innerHTML = h;
    document.getElementById("knt-c1").addEventListener("click", function () { c1 = (c1 + 1) % COLORS.length; bump(); });
    document.getElementById("knt-c2").addEventListener("click", function () { c2 = (c2 + 1) % COLORS.length; bump(); });
    document.getElementById("knt-pat").addEventListener("click", function () { pat = (pat + 1) % PATS.length; bump(); });
    ctrlEl.querySelectorAll("[data-e]").forEach(function (b) {
      b.addEventListener("click", function () { emb = +b.getAttribute("data-e"); bump(); });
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
    infoEl.textContent = fr
      ? ("🛡️ Personnalise ton blason de chevalier (couleurs, motif et emblème) !" + (starred ? " ⭐" : ""))
      : ("🛡️ Customize your knight's Coat of Arms shield with colors, patterns & emblems!" + (starred ? " ⭐" : ""));
    draw();
  }

  document.addEventListener("hoddernet:langchange", render);
  window.addEventListener("hoddernet:langchange", render);
  render();
})();
