/* Ancient Wonders — Megastructure Height Comparator (100% offline, EN/FR-CA) */
(function () {
  var cvs = document.getElementById("wnd-canvas");
  if (!cvs) return;
  var ctx = cvs.getContext("2d");
  var btnsEl = document.getElementById("wnd-btns");
  var infoEl = document.getElementById("wnd-info");
  var lang = function () { return document.documentElement.lang === "fr" ? "fr" : "en"; };

  var WONDERS = [
    { id: "giza", em: "🔺", en: "Great Pyramid of Giza", fr: "Grande Pyramide de Gizeh", h: 146, col: "#eab308",
      fen: "146 m tall! Built ~4,500 years ago from 2.3 million stone blocks — tallest human structure for 3,800 years!",
      ffr: "146 m de haut ! Bâtie il y a 4 500 ans avec 2,3 millions de blocs de pierre !" },
    { id: "alex", em: "🗼", en: "Lighthouse of Alexandria", fr: "Phare d'Alexandrie", h: 110, col: "#f97316",
      fen: "110 m tall! Used a giant bronze mirror by day and roaring fire by night to guide ships 50 km away!",
      ffr: "110 m de haut ! Un miroir en bronze guidait les navires à 50 km !" },
    { id: "angk", em: "🛕", en: "Angkor Wat", fr: "Angkor Vat", h: 65, col: "#10b981",
      fen: "65 m central tower! The largest religious monument on Earth, surrounded by a massive hand-dug moat!",
      ffr: "Tour centrale de 65 m ! Le plus grand monument religieux du monde !" },
    { id: "col", em: "🗽", en: "Colossus of Rhodes", fr: "Colosse de Rhodes", h: 33, col: "#3b82f6",
      fen: "33 m bronze statue — about the same height as the Statue of Liberty (without pedestal)!",
      ffr: "Statue de bronze de 33 m — presque la même taille que la statue de la Liberté !" },
    { id: "stnh", em: "🪨", en: "Stonehenge", fr: "Stonehenge", h: 7, col: "#64748b",
      fen: "7 m tall sarsen stones weighing 25 tonnes each, aligned with the summer & winter solstices!",
      ffr: "Pierres de 7 m et 25 tonnes alignées avec les solstices d'été et d'hiver !" }
  ];
  var cur = 0, seen = { giza: true }, starred = false;

  function draw() {
    var W = cvs.width, H = cvs.height, w = WONDERS[cur], fr = lang() === "fr";
    ctx.fillStyle = "#0f172a"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#334155"; ctx.fillRect(0, H - 24, W, 24);
    var pxPerM = 160 / 150;
    function tower(x, meters, col, lbl) {
      var bh = Math.max(8, meters * pxPerM);
      ctx.fillStyle = col;
      ctx.fillRect(x - 32, H - 24 - bh, 64, bh);
      ctx.fillStyle = "#f8fafc"; ctx.font = "bold 11px sans-serif"; ctx.textAlign = "center";
      ctx.fillText(lbl, x, H - 30 - bh);
      ctx.fillText(meters + "m", x, H - 8);
    }
    tower(105, 18, "#38bdf8", fr ? "🏢 5 étages" : "🏢 5-Storey");
    tower(280, w.h, w.col, w.em + " " + (fr ? w.fr.split(" ")[0] : w.en.split(" ")[0]));
    tower(455, 93, "#94a3b8", fr ? "🗽 Liberté" : "🗽 Liberty");
  }

  function render() {
    var fr = lang() === "fr";
    btnsEl.innerHTML = WONDERS.map(function (w, i) {
      return '<button class="game-pill' + (cur === i ? " active" : "") + '" type="button" data-i="' + i + '">' +
        w.em + " " + (fr ? w.fr : w.en) + (seen[w.id] ? " ✓" : "") + "</button>";
    }).join("");
    btnsEl.querySelectorAll("[data-i]").forEach(function (b) {
      b.addEventListener("click", function () {
        cur = +b.getAttribute("data-i");
        seen[WONDERS[cur].id] = true;
        if (Object.keys(seen).length >= 4 && !starred) {
          starred = true;
          if (window.HodderNet && window.HodderNet.markStar) window.HodderNet.markStar("ancient-wonders");
        }
        render();
      });
    });
    var w = WONDERS[cur];
    infoEl.textContent = w.em + " " + (fr ? w.ffr : w.fen) + (starred ? " ⭐" : " (" + Object.keys(seen).length + "/4 ⭐)");
    draw();
  }

  document.addEventListener("hoddernet:langchange", render);
  window.addEventListener("hoddernet:langchange", render);
  render();
})();
