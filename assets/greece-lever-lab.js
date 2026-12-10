/* Ancient Greece — Archimedes Lever & Fulcrum Physics Lab (100% offline, EN/FR-CA) */
(function () {
  var cvs = document.getElementById("grk-canvas");
  if (!cvs) return;
  var ctx = cvs.getContext("2d");
  var fulInp = document.getElementById("grk-ful");
  var effInp = document.getElementById("grk-eff");
  var infoEl = document.getElementById("grk-info");
  var lang = function () { return document.documentElement.lang === "fr" ? "fr" : "en"; };
  var starred = false;

  function draw() {
    var W = cvs.width, H = cvs.height, fr = lang() === "fr";
    var ful = +fulInp.value; // 20..80 (% from left)
    var eff = +effInp.value; // 10..60 kg push on right
    var loadKg = 100;
    var leftArm = ful / 100, rightArm = (100 - ful) / 100;
    var torqueLoad = loadKg * leftArm;
    var torqueEffort = eff * rightArm;
    var lifted = torqueEffort >= torqueLoad;
    var angle = lifted ? 0.16 : -0.14;

    var dark = document.body.getAttribute("data-theme") === "space";
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = dark ? "#0f172a" : "#e0f2fe"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#d97706"; ctx.fillRect(0, H - 30, W, 30);

    var fx = 60 + (W - 120) * leftArm, fy = H - 30;
    // Fulcrum triangle
    ctx.fillStyle = "#475569";
    ctx.beginPath(); ctx.moveTo(fx, fy - 42); ctx.lineTo(fx - 20, fy); ctx.lineTo(fx + 20, fy); ctx.closePath(); ctx.fill();

    // Lever beam
    var xL = 60, xR = W - 60;
    var yL = (fy - 44) - (fx - xL) * Math.sin(angle);
    var yR = (fy - 44) + (xR - fx) * Math.sin(angle);
    ctx.strokeStyle = "#78350f"; ctx.lineWidth = 10; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(xL, yL); ctx.lineTo(xR, yR); ctx.stroke();

    // 100 kg Marble block on left
    ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#64748b"; ctx.lineWidth = 2;
    ctx.fillRect(xL - 22, yL - 44, 48, 40); ctx.strokeRect(xL - 22, yL - 44, 48, 40);
    ctx.fillStyle = "#0f172a"; ctx.font = "bold 12px sans-serif"; ctx.textAlign = "center";
    ctx.fillText("100kg", xL + 2, yL - 20);

    // Effort weight on right
    ctx.fillStyle = "#ef4444";
    ctx.beginPath(); ctx.arc(xR, yR - 18, 18, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = "bold 11px sans-serif";
    ctx.fillText(eff + "kg", xR, yR - 14);

    if (lifted && eff <= 35 && !starred) {
      starred = true;
      if (window.HodderNet && window.HodderNet.markStar) window.HodderNet.markStar("ancient-greece");
    }
    infoEl.textContent = lifted
      ? (fr ? ("🏛️ EURÊKA ! Tu as soulevé le bloc de 100 kg avec seulement " + eff + " kg de force !" + (starred ? " ⭐" : ""))
            : ("🏛️ EUREKA! You lifted the 100 kg marble block using only " + eff + " kg of force!" + (starred ? " ⭐" : "")))
      : (fr ? ("⚖️ Déplace le pivot (fulcrum) plus près du bloc de 100 kg pour multiplier ta force !")
            : ("⚖️ Slide the fulcrum closer to the 100 kg block to multiply your leverage!"));
  }

  fulInp.addEventListener("input", draw);
  effInp.addEventListener("input", draw);
  document.addEventListener("hoddernet:langchange", draw);
  window.addEventListener("hoddernet:langchange", draw);
  draw();
})();
