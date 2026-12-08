/* Ancient Egypt — Hieroglyph Cartouche Writer (100% offline, EN/FR-CA) */
(function () {
  var cvs = document.getElementById("egy-canvas");
  if (!cvs) return;
  var ctx = cvs.getContext("2d");
  var inp = document.getElementById("egy-input");
  var infoEl = document.getElementById("egy-info");
  var lang = function () { return document.documentElement.lang === "fr" ? "fr" : "en"; };

  var MAP = {
    A:"🦅", B:"🦶", C:"🧺", D:"✋", E:"🪶", F:"🐍", G:"🏺", H:"🪢", I:"🪶", J:"🐍",
    K:"🧺", L:"🦁", M:"🦉", N:"🌊", O:"🪢", P:"🪑", Q:"⛰️", R:"👄", S:"🧣", T:"🍞",
    U:"🐤", V:"🐍", W:"🐤", X:"🧺", Y:"🪶", Z:"🚪"
  };
  var starred = false;

  function draw() {
    var fr = lang() === "fr";
    var txt = (inp.value || "PHARAOH").toUpperCase().replace(/[^A-Z]/g, "").slice(0, 10) || "RA";
    var W = cvs.width, H = cvs.height;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#fef3c7"; ctx.fillRect(0, 0, W, H);
    // Royal Gold Cartouche oval
    ctx.fillStyle = "#fde68a"; ctx.strokeStyle = "#b45309"; ctx.lineWidth = 8;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(35, 38, W - 90, 124, 60);
    else ctx.rect(35, 38, W - 90, 124);
    ctx.fill(); ctx.stroke();
    // End bar of cartouche
    ctx.fillStyle = "#b45309";
    ctx.fillRect(W - 50, 32, 12, 136);

    var n = txt.length;
    var step = Math.min(46, (W - 140) / Math.max(1, n));
    var startX = (W - 55) / 2 - ((n - 1) * step) / 2;
    ctx.textAlign = "center";
    for (var i = 0; i < n; i++) {
      var ch = txt[i], x = startX + i * step;
      ctx.font = "30px sans-serif";
      ctx.fillText(MAP[ch] || "✨", x, 102);
      ctx.fillStyle = "#78350f"; ctx.font = "bold 14px sans-serif";
      ctx.fillText(ch, x, 134);
    }
    infoEl.textContent = fr
      ? ("🏺 Ton cartouche royal pour « " + txt + " » (" + n + " hiéroglyphes) !" + (starred ? " ⭐" : ""))
      : ("🏺 Your royal Pharaoh Cartouche for \"" + txt + "\" (" + n + " hieroglyphs)!" + (starred ? " ⭐" : ""));
  }

  var saveWrap = document.createElement("div");
  saveWrap.className = "game-controls";
  saveWrap.style.marginBottom = "8px";
  var saveBtn = document.createElement("button");
  saveBtn.className = "game-pill active";
  saveBtn.type = "button";
  saveWrap.appendChild(saveBtn);
  cvs.parentNode.insertBefore(saveWrap, infoEl);
  saveBtn.addEventListener("click", function () {
    try {
      var a = document.createElement("a");
      a.download = "hoddernet-cartouche.png";
      a.href = cvs.toDataURL("image/png");
      a.click();
    } catch (e) {}
  });
  function syncSaveLabel() { saveBtn.textContent = lang() === "fr" ? "📸 Enregistrer le cartouche PNG" : "📸 Save Cartouche PNG"; }

  inp.addEventListener("input", function () {
    if ((inp.value || "").replace(/[^A-Za-z]/g, "").length >= 3 && !starred) {
      starred = true;
      if (window.HodderNet && window.HodderNet.markStar) window.HodderNet.markStar("ancient-egypt");
    }
    draw();
  });
  document.addEventListener("hoddernet:langchange", function () { syncSaveLabel(); draw(); });
  window.addEventListener("hoddernet:langchange", function () { syncSaveLabel(); draw(); });
  syncSaveLabel();
  draw();
})();
