/* Prehistoric Sea Monsters — Ocean Giant Size Scale (100% offline, EN/FR-CA) */
(function () {
  var cvs = document.getElementById("sm-canvas");
  if (!cvs) return;
  var ctx = cvs.getContext("2d");
  var btnsEl = document.getElementById("sm-btns");
  var infoEl = document.getElementById("sm-info");
  var lang = function () { return document.documentElement.lang === "fr" ? "fr" : "en"; };

  var MONSTERS = [
    { id: "meg", em: "🦈", en: "Megalodon", fr: "Mégalodon", len: 18, era: "23–3.6 Ma", col: "#ef4444",
      fen: "18 m mega-shark! Its teeth were as big as your whole hand (18 cm)!",
      ffr: "Méga-requin de 18 m ! Ses dents étaient aussi grandes que ta main (18 cm) !" },
    { id: "mos", em: "🐊", en: "Mosasaurus", fr: "Mosasaurus", len: 15, era: "70 Ma", col: "#10b981",
      fen: "15 m giant sea lizard with a second set of teeth in the roof of its mouth!",
      ffr: "Lézard marin géant de 15 m avec une deuxième rangée de dents au palais !" },
    { id: "ple", em: "🦕", en: "Elasmosaurus", fr: "Élasmosaure", len: 12, era: "80 Ma", col: "#3b82f6",
      fen: "12 m long-necked plesiosaur with 72 neck bones (humans only have 7)!",
      ffr: "Plésiosaure de 12 m avec 72 vertèbres dans le cou (nous en avons 7) !" },
    { id: "dnk", em: "🐟", en: "Dunkleosteus", fr: "Dunkleosteus", len: 9, era: "360 Ma", col: "#f59e0b",
      fen: "9 m armoured prehistoric fish with bone-shearing scissor jaws instead of teeth!",
      ffr: "Poisson cuirassé de 9 m muni de lames osseuses tranchantes au lieu de dents !" },
    { id: "amm", em: "🐚", en: "Giant Ammonite", fr: "Ammonite géante", len: 2.5, era: "100 Ma", col: "#a855f7",
      fen: "2.5 m spiral-shelled squid cousin as wide as a truck tire!",
      ffr: "Cousin du calmar de 2,5 m à coquille spirale large comme un pneu de camion !" }
  ];
  var cur = 0, seen = { meg: true }, starred = false;

  function draw() {
    var W = cvs.width, H = cvs.height, m = MONSTERS[cur], fr = lang() === "fr";
    var g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#0c4a6e"); g.addColorStop(1, "#020617");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    var pxPerM = 460 / 20;
    function drawBar(y, meters, col, txt) {
      var w = Math.max(12, meters * pxPerM);
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.roundRect ? ctx.roundRect(24, y, w, 28, 8) : ctx.fillRect(24, y, w, 28); ctx.fill();
      ctx.fillStyle = "#f8fafc"; ctx.font = "bold 13px sans-serif"; ctx.textAlign = "left";
      ctx.fillText(txt + " (" + meters + " m)", 32 + w, y + 19);
    }
    drawBar(26, 1.8, "#38bdf8", fr ? "🤿 Plongeur" : "🤿 Scuba Diver");
    drawBar(78, 5.0, "#94a3b8", fr ? "🦈 Grand requin blanc" : "🦈 Great White Shark");
    drawBar(130, m.len, m.col, m.em + " " + (fr ? m.fr : m.en) + " [" + m.era + "]");
    // Scale ticks
    ctx.strokeStyle = "rgba(255,255,255,0.25)"; ctx.lineWidth = 1;
    ctx.fillStyle = "#cbd5e1"; ctx.font = "11px sans-serif"; ctx.textAlign = "center";
    for (var s = 0; s <= 20; s += 5) {
      var sx = 24 + s * pxPerM;
      ctx.beginPath(); ctx.moveTo(sx, 178); ctx.lineTo(sx, 190); ctx.stroke();
      ctx.fillText(s + "m", sx, 204);
    }
  }

  function render() {
    var fr = lang() === "fr";
    btnsEl.innerHTML = MONSTERS.map(function (m, i) {
      return '<button class="game-pill' + (cur === i ? " active" : "") + '" type="button" data-i="' + i + '">' +
        m.em + " " + (fr ? m.fr : m.en) + (seen[m.id] ? " ✓" : "") + "</button>";
    }).join("");
    btnsEl.querySelectorAll("[data-i]").forEach(function (b) {
      b.addEventListener("click", function () {
        cur = +b.getAttribute("data-i");
        seen[MONSTERS[cur].id] = true;
        var cnt = Object.keys(seen).length;
        if (cnt >= 4 && !starred) {
          starred = true;
          if (window.HodderNet && window.HodderNet.markStar) window.HodderNet.markStar("sea-monsters");
        }
        render();
      });
    });
    var m = MONSTERS[cur];
    infoEl.textContent = m.em + " " + (fr ? m.ffr : m.fen) + (starred ? " ⭐" : " (" + Object.keys(seen).length + "/4 ⭐)");
    draw();
  }

  document.addEventListener("hoddernet:langchange", render);
  window.addEventListener("hoddernet:langchange", render);
  render();
})();
