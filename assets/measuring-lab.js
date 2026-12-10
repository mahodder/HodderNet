/* Measuring Basics — Virtual Ruler & Metric Estimator Lab (100% offline, EN/FR-CA) */
(function () {
  var cvs = document.getElementById("msr-canvas");
  if (!cvs) return;
  var ctx = cvs.getContext("2d");
  var objsEl = document.getElementById("msr-objs");
  var slider = document.getElementById("msr-slide");
  var valEl = document.getElementById("msr-val");
  var chkBtn = document.getElementById("msr-check");
  var infoEl = document.getElementById("msr-info");
  var lang = function () { return document.documentElement.lang === "fr" ? "fr" : "en"; };

  var ITEMS = [
    { id: "bug", em: "🐞", en: "Ladybug", fr: "Coccinelle", cm: 1, col: "#ef4444" },
    { id: "key", em: "🔑", en: "House Key", fr: "Clé de maison", cm: 6, col: "#f59e0b" },
    { id: "pen", em: "✏️", en: "Pencil", fr: "Crayon", cm: 16, col: "#eab308" },
    { id: "book", em: "📘", en: "Notebook", fr: "Cahier", cm: 22, col: "#3b82f6" },
    { id: "shoe", em: "👟", en: "Sneaker", fr: "Espadrille", cm: 26, col: "#10b981" }
  ];
  var cur = 0, measured = {}, starred = false;

  function draw() {
    var W = cvs.width, H = cvs.height, item = ITEMS[cur], guess = +slider.value;
    var dark = document.body.getAttribute("data-theme") === "space";
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = dark ? "#0f172a" : "#f8fafc"; ctx.fillRect(0, 0, W, H);
    // Object bar scaled: 0..30 cm -> x=30..530 (16.66 px per cm)
    var pxPerCm = 500 / 30;
    var objW = item.cm * pxPerCm;
    ctx.fillStyle = item.col;
    ctx.fillRect(30, 38, objW, 50);
    ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2;
    ctx.strokeRect(30, 38, objW, 50);
    ctx.font = "28px sans-serif"; ctx.textAlign = "left";
    ctx.fillText(item.em, 36 + objW + 8, 74);

    // Ruler
    ctx.fillStyle = "#fef08a";
    ctx.fillRect(30, 115, 500, 56);
    ctx.strokeStyle = "#a16207"; ctx.lineWidth = 2;
    ctx.strokeRect(30, 115, 500, 56);
    ctx.fillStyle = "#422006"; ctx.font = "bold 11px sans-serif"; ctx.textAlign = "center";
    for (var cm = 0; cm <= 30; cm++) {
      var x = 30 + cm * pxPerCm;
      var tall = cm % 5 === 0 ? 22 : 12;
      ctx.beginPath(); ctx.moveTo(x, 115); ctx.lineTo(x, 115 + tall); ctx.stroke();
      if (cm % 5 === 0) ctx.fillText(cm + "cm", x, 156);
    }
    // Red measurement marker
    var mx = 30 + guess * pxPerCm;
    ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(mx, 22); ctx.lineTo(mx, 180); ctx.stroke();
    ctx.fillStyle = "#dc2626"; ctx.font = "bold 13px sans-serif";
    ctx.fillText(guess + " cm = " + (guess * 10) + " mm", Math.min(480, Math.max(85, mx)), 200);
    valEl.textContent = guess + " cm (" + (guess * 10) + " mm / " + (guess / 100).toFixed(2) + " m)";
  }

  function renderButtons() {
    var fr = lang() === "fr";
    objsEl.innerHTML = ITEMS.map(function (it, idx) {
      return '<button class="game-pill' + (cur === idx ? " active" : "") + '" type="button" data-i="' + idx + '">' +
        it.em + " " + (fr ? it.fr : it.en) + (measured[it.id] ? " ✅" : "") + "</button>";
    }).join("");
    objsEl.querySelectorAll("[data-i]").forEach(function (b) {
      b.addEventListener("click", function () { cur = +b.getAttribute("data-i"); renderButtons(); draw(); });
    });
    chkBtn.textContent = fr ? "📏 Vérifier ma mesure" : "📏 Check Measurement";
    draw();
  }

  chkBtn.addEventListener("click", function () {
    var fr = lang() === "fr", item = ITEMS[cur], g = +slider.value;
    if (g === item.cm) {
      measured[item.id] = true;
      var cnt = Object.keys(measured).length;
      infoEl.textContent = fr
        ? ("🎯 Exact ! " + item.fr + " mesure " + item.cm + " cm (" + (item.cm * 10) + " mm) ! (" + cnt + "/3 pour l'étoile ⭐)")
        : ("🎯 Spot on! The " + item.en + " is " + item.cm + " cm (" + (item.cm * 10) + " mm)! (" + cnt + "/3 for star ⭐)");
      if (cnt >= 3 && !starred) {
        starred = true;
        if (window.HodderNet && window.HodderNet.markStar) window.HodderNet.markStar("measuring");
      }
      renderButtons();
    } else {
      infoEl.textContent = fr
        ? (g < item.cm ? "➡️ Trop court ! Glisse le curseur un peu plus à droite." : "⬅️ Trop long ! Glisse le curseur un peu vers la gauche.")
        : (g < item.cm ? "➡️ Too short! Slide the red marker further right." : "⬅️ Too long! Slide the red marker back to the left.");
    }
  });

  slider.addEventListener("input", draw);
  document.addEventListener("hoddernet:langchange", renderButtons);
  window.addEventListener("hoddernet:langchange", renderButtons);
  renderButtons();
  infoEl.textContent = lang() === "fr"
    ? "Glisse la ligne rouge jusqu'au bout de l'objet pour le mesurer en cm et mm !"
    : "Slide the red marker to the right edge of each object to measure it in cm & mm!";
})();
