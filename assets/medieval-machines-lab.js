/* History's Wild Inventions — Medieval Waterwheel Power Lab (100% offline, EN/FR-CA) */
(function () {
  var cvs = document.getElementById("med-canvas");
  if (!cvs) return;
  var ctx = cvs.getContext("2d");
  var flowInp = document.getElementById("med-flow");
  var infoEl = document.getElementById("med-info");
  var lang = function () { return document.documentElement.lang === "fr" ? "fr" : "en"; };
  var ang = 0, sacks = 0, starred = false;

  function tick() {
    var flow = +flowInp.value; // 0..10
    ang += flow * 0.018;
    if (flow >= 6) {
      sacks += flow * 0.004;
      if (sacks >= 5 && !starred) {
        starred = true;
        if (window.HodderNet && window.HodderNet.markStar) window.HodderNet.markStar("medieval-inventions");
      }
    }
    var W = cvs.width, H = cvs.height, cx = 200, cy = 115, R = 64;
    var dark = document.body.getAttribute("data-theme") === "space";
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = dark ? "#0f172a" : "#ecfeff"; ctx.fillRect(0, 0, W, H);
    // River water
    ctx.fillStyle = "#0ea5e9"; ctx.fillRect(0, 155, W, 65);
    // Waterwheel
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang);
    ctx.strokeStyle = "#78350f"; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.stroke();
    for (var i = 0; i < 8; i++) {
      var a = (Math.PI / 4) * i;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * (R + 12), Math.sin(a) * (R + 12)); ctx.stroke();
    }
    ctx.restore();
    // Millhouse & flour sacks
    ctx.fillStyle = "#d97706"; ctx.fillRect(320, 60, 150, 100);
    ctx.fillStyle = "#92400e";
    ctx.beginPath(); ctx.moveTo(305, 60); ctx.lineTo(395, 18); ctx.lineTo(485, 60); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = "bold 16px sans-serif"; ctx.textAlign = "center";
    ctx.fillText("🌾 " + Math.floor(sacks) + " sacks", 395, 120);

    var fr = lang() === "fr";
    infoEl.textContent = fr
      ? ("⚙️ Débit de la rivière : " + flow + "/10 · Farine moulue : " + Math.floor(sacks) + " sacs !" + (starred ? " ⭐" : ""))
      : ("⚙️ River Flow: " + flow + "/10 · Grain ground into flour: " + Math.floor(sacks) + " sacks!" + (starred ? " ⭐" : ""));
    requestAnimationFrame(tick);
  }
  tick();
})();
