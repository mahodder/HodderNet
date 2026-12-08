/* Australia & the Outback — Interactive Landmark Explorer (100% offline, EN/FR-CA) */
(function () {
  var cvs = document.getElementById("aus-canvas");
  if (!cvs) return;
  var ctx = cvs.getContext("2d");
  var btnsEl = document.getElementById("aus-btns");
  var infoEl = document.getElementById("aus-info");
  var lang = function () { return document.documentElement.lang === "fr" ? "fr" : "en"; };

  var SPOTS = [
    { id: "uluru", x: 265, y: 120, em: "🪨", en: "Uluru", fr: "Uluru",
      fen: "Giant red sandstone monolith in the Outback — sacred to the Anangu people and 348 m tall!",
      ffr: "Immense monolithe de grès rouge dans l'Outback — sacré pour le peuple Anangu (348 m) !" },
    { id: "reef", x: 420, y: 78, em: "🪸", en: "Great Barrier Reef", fr: "Grande Barrière de corail",
      fen: "World's largest coral reef system (2,300 km long) — so huge astronauts can see it from space!",
      ffr: "Le plus grand récif corallien du monde (2 300 km) — visible depuis l'espace !" },
    { id: "syd", x: 432, y: 162, em: "🎭", en: "Sydney Opera House", fr: "Opéra de Sydney",
      fen: "Famous sail-shaped roof covered in over 1 million shiny Swedish ceramic tiles!",
      ffr: "Célèbre toit en forme de voiles recouvert de plus d'un million de tuiles !" },
    { id: "per", x: 120, y: 148, em: "🦘", en: "Western Outback", fr: "Outback de l'Ouest",
      fen: "Home to wild kangaroos and quokkas — Australia has more kangaroos than people!",
      ffr: "Royaume des kangourous et quokkas — il y a plus de kangourous que d'humains en Australie !" },
    { id: "tas", x: 392, y: 205, em: "🐾", en: "Tasmania", fr: "Tasmanie",
      fen: "Island state home to the Tasmanian Devil and ancient giant eucalyptus rainforests!",
      ffr: "État insulaire du diable de Tasmanie et de forêts d'eucalyptus géants !" }
  ];
  var cur = 0, seen = { uluru: true }, starred = false;

  function draw() {
    var W = cvs.width, H = cvs.height, fr = lang() === "fr";
    ctx.fillStyle = "#0284c7"; ctx.fillRect(0, 0, W, H);
    // Stylized Australia mainland silhouette
    ctx.fillStyle = "#ea580c"; ctx.strokeStyle = "#fed7aa"; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(110, 145); ctx.lineTo(135, 85); ctx.lineTo(225, 58); ctx.lineTo(285, 48);
    ctx.lineTo(355, 42); ctx.lineTo(415, 78); ctx.lineTo(445, 138); ctx.lineTo(420, 182);
    ctx.lineTo(340, 180); ctx.lineTo(250, 155); ctx.lineTo(145, 168);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Tasmania
    ctx.beginPath(); ctx.arc(392, 205, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    SPOTS.forEach(function (s, i) {
      ctx.fillStyle = i === cur ? "#facc15" : "#ffffff";
      ctx.beginPath(); ctx.arc(s.x, s.y, i === cur ? 15 : 11, 0, Math.PI * 2); ctx.fill();
      ctx.font = "16px sans-serif"; ctx.textAlign = "center";
      ctx.fillText(s.em, s.x, s.y + 6);
    });
  }

  function render() {
    var fr = lang() === "fr";
    btnsEl.innerHTML = SPOTS.map(function (s, i) {
      return '<button class="game-pill' + (cur === i ? " active" : "") + '" type="button" data-i="' + i + '">' +
        s.em + " " + (fr ? s.fr : s.en) + (seen[s.id] ? " ✓" : "") + "</button>";
    }).join("");
    btnsEl.querySelectorAll("[data-i]").forEach(function (b) {
      b.addEventListener("click", function () {
        cur = +b.getAttribute("data-i");
        seen[SPOTS[cur].id] = true;
        if (Object.keys(seen).length >= 4 && !starred) {
          starred = true;
          if (window.HodderNet && window.HodderNet.markStar) window.HodderNet.markStar("australia");
        }
        render();
      });
    });
    var s = SPOTS[cur];
    infoEl.textContent = s.em + " " + (fr ? s.ffr : s.fen) + (starred ? " ⭐" : " (" + Object.keys(seen).length + "/4 ⭐)");
    draw();
  }

  document.addEventListener("hoddernet:langchange", render);
  window.addEventListener("hoddernet:langchange", render);
  render();
})();
