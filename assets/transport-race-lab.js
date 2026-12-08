/* Transport Machines — Speed Drag Race Lab (100% offline, EN/FR-CA) */
(function () {
  var cvs = document.getElementById("trn-canvas");
  if (!cvs) return;
  var ctx = cvs.getContext("2d");
  var btn = document.getElementById("trn-go");
  var infoEl = document.getElementById("trn-info");
  var lang = function () { return document.documentElement.lang === "fr" ? "fr" : "en"; };

  var RACERS = [
    { em: "🚲", en: "Bicycle", fr: "Vélo", kmh: 28, x: 40 },
    { em: "🏎️", en: "Race Car", fr: "Auto de course", kmh: 320, x: 40 },
    { em: "🚄", en: "Maglev Train", fr: "Train Maglev", kmh: 603, x: 40 },
    { em: "✈️", en: "Jet Plane", fr: "Avion à réaction", kmh: 900, x: 40 }
  ];
  var racing = false, runs = 0, starred = false;

  function draw() {
    var W = cvs.width, H = cvs.height, fr = lang() === "fr";
    ctx.fillStyle = "#1e293b"; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "#facc15"; ctx.setLineDash([8, 8]);
    ctx.beginPath(); ctx.moveTo(W - 42, 0); ctx.lineTo(W - 42, H); ctx.stroke();
    ctx.setLineDash([]);
    RACERS.forEach(function (r, i) {
      var y = 24 + i * 48;
      ctx.fillStyle = "#334155"; ctx.fillRect(20, y, W - 40, 36);
      ctx.fillStyle = "#cbd5e1"; ctx.font = "bold 12px sans-serif"; ctx.textAlign = "left";
      ctx.fillText((fr ? r.fr : r.en) + " (" + r.kmh + " km/h)", 28, y + 23);
      ctx.font = "24px sans-serif"; ctx.textAlign = "center";
      ctx.fillText(r.em, r.x, y + 26);
    });
  }

  function step() {
    if (!racing) return;
    var done = 0;
    RACERS.forEach(function (r) {
      r.x = Math.min(cvs.width - 42, r.x + Math.max(0.6, r.kmh / 110));
      if (r.x >= cvs.width - 42) done++;
    });
    draw();
    if (done < RACERS.length) requestAnimationFrame(step);
    else {
      racing = false; runs++;
      if (runs >= 1 && !starred) {
        starred = true;
        if (window.HodderNet && window.HodderNet.markStar) window.HodderNet.markStar("transport");
      }
      var fr = lang() === "fr";
      infoEl.textContent = fr
        ? ("🏁 L'avion à réaction gagne en vitesse (900 km/h), mais le vélo est le champion de l'efficacité énergétique ! ⭐")
        : ("🏁 The Jet Plane wins on speed (900 km/h), while the Bicycle wins on pure energy efficiency! ⭐");
    }
  }

  btn.addEventListener("click", function () {
    RACERS.forEach(function (r) { r.x = 40; });
    racing = true;
    step();
  });

  function updateUI() {
    var fr = lang() === "fr";
    btn.textContent = fr ? "🏁 Lancer la course !" : "🏁 Start Speed Race!";
    infoEl.textContent = fr
      ? "Compare la vitesse réelle du vélo, de la voiture, du train Maglev (603 km/h) et de l'avion !"
      : "Compare real top speeds of a Bicycle, Race Car, Maglev Train (603 km/h), and Jet Plane!";
    draw();
  }
  document.addEventListener("hoddernet:langchange", updateUI);
  window.addEventListener("hoddernet:langchange", updateUI);
  updateUI();
})();
