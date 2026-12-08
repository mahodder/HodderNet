/* Early Explorers — Compass Rose & Island Navigator (100% offline, EN/FR-CA) */
(function () {
  var cvs = document.getElementById("exp-canvas");
  if (!cvs) return;
  var ctx = cvs.getContext("2d");
  var dirsEl = document.getElementById("exp-dirs");
  var infoEl = document.getElementById("exp-info");
  var lang = function () { return document.documentElement.lang === "fr" ? "fr" : "en"; };

  var DIRS = [
    { id: "N", dx: 0, dy: -28, en: "⬆️ North", fr: "⬆️ Nord" },
    { id: "S", dx: 0, dy: 28, en: "⬇️ South", fr: "⬇️ Sud" },
    { id: "W", dx: -36, dy: 0, en: "⬅️ West", fr: "⬅️ Ouest" },
    { id: "E", dx: 36, dy: 0, en: "➡️ East", fr: "➡️ Est" }
  ];
  var ISLANDS = [
    { x: 110, y: 55, em: "🏝️", en: "Spice Island", fr: "Île aux Épices", found: false },
    { x: 460, y: 65, em: "🏔️", en: "Glacier Bay", fr: "Baie des Glaciers", found: false },
    { x: 440, y: 175, em: "🌋", en: "Volcano Atoll", fr: "Atoll Volcanique", found: false }
  ];
  var sx = 280, sy = 115, starred = false;

  function draw() {
    var W = cvs.width, H = cvs.height, fr = lang() === "fr";
    ctx.fillStyle = "#0369a1"; ctx.fillRect(0, 0, W, H);
    // Grid lines (latitude/longitude)
    ctx.strokeStyle = "rgba(255,255,255,0.18)"; ctx.lineWidth = 1;
    for (var x = 70; x < W; x += 70) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (var y = 55; y < H; y += 55) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    // Compass letters
    ctx.fillStyle = "#bae6fd"; ctx.font = "bold 13px sans-serif"; ctx.textAlign = "center";
    ctx.fillText("N", W / 2, 16); ctx.fillText("S", W / 2, H - 6);
    ctx.fillText(fr ? "O" : "W", 14, H / 2); ctx.fillText("E", W - 14, H / 2);
    // Islands
    ISLANDS.forEach(function (isl) {
      ctx.font = "28px sans-serif";
      ctx.fillText(isl.found ? "✅" : isl.em, isl.x, isl.y + 8);
      ctx.fillStyle = "#f8fafc"; ctx.font = "bold 11px sans-serif";
      ctx.fillText(fr ? isl.fr : isl.en, isl.x, isl.y + 24);
    });
    // Ship
    ctx.font = "30px sans-serif";
    ctx.fillText("⛵", sx, sy + 10);
  }

  function move(dx, dy) {
    sx = Math.max(30, Math.min(cvs.width - 30, sx + dx));
    sy = Math.max(30, Math.min(cvs.height - 30, sy + dy));
    var fr = lang() === "fr";
    ISLANDS.forEach(function (isl) {
      if (!isl.found && Math.hypot(sx - isl.x, sy - isl.y) < 42) {
        isl.found = true;
        var cnt = ISLANDS.filter(function (k) { return k.found; }).length;
        infoEl.textContent = (fr ? "🗺️ Découvert : " : "🗺️ Discovered: ") + (fr ? isl.fr : isl.en) + "! (" + cnt + "/3 ⭐)";
        if (cnt === 3 && !starred) {
          starred = true;
          if (window.HodderNet && window.HodderNet.markStar) window.HodderNet.markStar("explorers");
        }
      }
    });
    draw();
  }

  function render() {
    var fr = lang() === "fr";
    dirsEl.innerHTML = DIRS.map(function (d, i) {
      return '<button class="game-pill" type="button" data-i="' + i + '">' + (fr ? d.fr : d.en) + "</button>";
    }).join("");
    dirsEl.querySelectorAll("[data-i]").forEach(function (b) {
      b.addEventListener("click", function () { var d = DIRS[+b.getAttribute("data-i")]; move(d.dx, d.dy); });
    });
    draw();
  }

  document.addEventListener("hoddernet:langchange", render);
  window.addEventListener("hoddernet:langchange", render);
  render();
  infoEl.textContent = lang() === "fr" ? "Navigue au Nord, Sud, Est et Ouest pour découvrir les 3 îles mystères !" : "Sail North, South, East & West to chart all 3 mystery islands!";
})();
