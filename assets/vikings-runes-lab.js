/* Vikings — Elder Futhark Rune Stone Carver (100% offline, EN/FR-CA) */
(function () {
  var cvs = document.getElementById("vik-canvas");
  if (!cvs) return;
  var ctx = cvs.getContext("2d");
  var inp = document.getElementById("vik-input");
  var infoEl = document.getElementById("vik-info");
  var lang = function () { return document.documentElement.lang === "fr" ? "fr" : "en"; };

  var RUNES = {
    A:"ᚨ", B:"ᛒ", C:"ᚲ", D:"ᛞ", E:"ᛖ", F:"ᚠ", G:"ᚷ", H:"ᚺ", I:"ᛁ", J:"ᛃ",
    K:"ᚲ", L:"ᛚ", M:"ᛗ", N:"ᚾ", O:"ᛟ", P:"ᛈ", Q:"ᚲ", R:"ᚱ", S:"ᛋ", T:"ᛏ",
    U:"ᚢ", V:"ᚹ", W:"ᚹ", X:"ᛉ", Y:"ᛇ", Z:"ᛉ"
  };
  var starred = false;

  function draw() {
    var fr = lang() === "fr";
    var txt = (inp.value || "VIKING").toUpperCase().replace(/[^A-Z ]/g, "").slice(0, 12) || "ODIN";
    var carved = txt.split("").map(function (c) { return RUNES[c] || " "; }).join("");
    var W = cvs.width, H = cvs.height;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#0f172a"; ctx.fillRect(0, 0, W, H);
    // Stone slab
    ctx.fillStyle = "#64748b"; ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(90, 195); ctx.lineTo(115, 30); ctx.quadraticCurveTo(W / 2, 10, W - 115, 30); ctx.lineTo(W - 90, 195);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Glowing runes
    ctx.fillStyle = "#38bdf8"; ctx.font = "bold 40px sans-serif"; ctx.textAlign = "center";
    ctx.fillText(carved, W / 2, 110);
    ctx.fillStyle = "#e2e8f0"; ctx.font = "bold 16px sans-serif";
    ctx.fillText(txt, W / 2, 155);
    infoEl.textContent = fr
      ? ("🪓 Runes nordiques gravées : " + carved + (starred ? " ⭐" : ""))
      : ("🪓 Elder Futhark Viking Runes carved: " + carved + (starred ? " ⭐" : ""));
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
      a.download = "hoddernet-viking-runes.png";
      a.href = cvs.toDataURL("image/png");
      a.click();
    } catch (e) {}
  });
  function syncSaveLabel() { saveBtn.textContent = lang() === "fr" ? "📸 Enregistrer la pierre runique PNG" : "📸 Save Rune Stone PNG"; }

  inp.addEventListener("input", function () {
    if ((inp.value || "").replace(/[^A-Za-z]/g, "").length >= 3 && !starred) {
      starred = true;
      if (window.HodderNet && window.HodderNet.markStar) window.HodderNet.markStar("vikings");
    }
    draw();
  });
  document.addEventListener("hoddernet:langchange", function () { syncSaveLabel(); draw(); });
  window.addEventListener("hoddernet:langchange", function () { syncSaveLabel(); draw(); });
  syncSaveLabel();
  draw();
})();
