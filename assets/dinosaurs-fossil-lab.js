/* Dinosaurs — Fossil Dig Site & Size Comparator (100% offline, EN/FR-CA) */
(function () {
  var cvs = document.getElementById("dino-canvas");
  if (!cvs) return;
  var ctx = cvs.getContext("2d");
  var btnsEl = document.getElementById("dino-btns");
  var infoEl = document.getElementById("dino-info");
  var lang = function () { return document.documentElement.lang === "fr" ? "fr" : "en"; };

  var DINOS = [
    { id: "vel", em: "🦖", en: "Velociraptor", fr: "Vélociraptor", len: 2, col: "#f97316",
      fen: "Feathered hunter the size of a big turkey (~2 m long)!", ffr: "Chasseur à plumes de la taille d'une grosse dinde (~2 m) !" },
    { id: "tri", em: "🦕", en: "Triceratops", fr: "Tricératops", len: 9, col: "#10b981",
      fen: "3 horns & a bony frill to defend against T. rex (~9 m long)!", ffr: "3 cornes et une collerette osseuse contre le T. rex (~9 m) !" },
    { id: "trex", em: "🦖", en: "T. rex", fr: "T. rex", len: 12, col: "#ef4444",
      fen: "School-bus sized predator with banana-sized teeth (~12 m long)!", ffr: "Prédateur grand comme un autobus scolaire (~12 m) !" },
    { id: "arg", em: "🦕", en: "Argentinosaurus", fr: "Argentinosaure", len: 35, col: "#6366f1",
      fen: "One of the largest land animals EVER — 3 school buses long (~35 m)!", ffr: "L'un des plus grands animaux terrestres de l'histoire (~35 m) !" }
  ];
  var cur = 2, found = {}, sand = [], starred = false;
  function initSand() {
    sand = [];
    for (var r = 0; r < 4; r++) for (var c = 0; c < 8; c++) sand.push({ r: r, c: c, dug: false });
  }

  function draw() {
    var W = cvs.width, H = cvs.height, d = DINOS[cur], fr = lang() === "fr";
    ctx.clearRect(0, 0, W, H);
    // Top half: Size Comparator vs Kid (1.4m) and School Bus (12m)
    ctx.fillStyle = "#0f172a"; ctx.fillRect(0, 0, W, 115);
    var scale = 460 / 36;
    function bar(y, m, col, label) {
      ctx.fillStyle = col;
      ctx.fillRect(24, y, Math.max(8, m * scale), 20);
      ctx.fillStyle = "#f8fafc"; ctx.font = "bold 12px sans-serif"; ctx.textAlign = "left";
      ctx.fillText(label + " (" + m + " m)", 30 + Math.max(8, m * scale), y + 15);
    }
    bar(14, 1.4, "#38bdf8", fr ? "🧒 Enfant" : "🧒 Kid");
    bar(46, 12, "#facc15", fr ? "🚌 Autobus" : "🚌 School Bus");
    bar(78, d.len, d.col, d.em + " " + (fr ? d.fr : d.en));

    // Bottom half: Fossil Dig Site
    ctx.fillStyle = "#451a03"; ctx.fillRect(0, 120, W, 120);
    // Hidden skeleton underneath
    ctx.fillStyle = "#fef3c7"; ctx.font = "bold 20px sans-serif"; ctx.textAlign = "center";
    ctx.fillText("🦴 " + (fr ? d.fr : d.en) + " — " + d.len + " m 🦴", W / 2, 188);
    var cw = W / 8, ch = 120 / 4;
    sand.forEach(function (t) {
      if (!t.dug) {
        ctx.fillStyle = (t.r + t.c) % 2 ? "#d97706" : "#b45309";
        ctx.fillRect(t.c * cw + 1, 120 + t.r * ch + 1, cw - 2, ch - 2);
      }
    });
  }

  function renderBtns() {
    var fr = lang() === "fr";
    btnsEl.innerHTML = DINOS.map(function (d, i) {
      return '<button class="game-pill' + (cur === i ? " active" : "") + '" type="button" data-i="' + i + '">' +
        d.em + " " + (fr ? d.fr : d.en) + (found[d.id] ? " 🦴" : "") + "</button>";
    }).join("");
    btnsEl.querySelectorAll("[data-i]").forEach(function (b) {
      b.addEventListener("click", function () { cur = +b.getAttribute("data-i"); initSand(); renderBtns(); draw(); });
    });
    draw();
  }

  cvs.addEventListener("pointerdown", function (e) {
    var r = cvs.getBoundingClientRect();
    var x = (e.clientX - r.left) * (cvs.width / r.width);
    var y = (e.clientY - r.top) * (cvs.height / r.height);
    if (y < 120) return;
    var cw = cvs.width / 8, ch = 120 / 4;
    var cc = Math.floor(x / cw), rr = Math.floor((y - 120) / ch);
    sand.forEach(function (t) {
      if (Math.abs(t.c - cc) <= 1 && Math.abs(t.r - rr) <= 1) t.dug = true;
    });
    var dugCount = sand.filter(function (t) { return t.dug; }).length;
    var d = DINOS[cur], fr = lang() === "fr";
    if (dugCount >= 18) {
      found[d.id] = true;
      var cnt = Object.keys(found).length;
      infoEl.textContent = "🦴 " + (fr ? d.ffr : d.fen) + " (" + cnt + "/3 ⭐)";
      if (cnt >= 3 && !starred) { starred = true; if (window.HodderNet && window.HodderNet.markStar) window.HodderNet.markStar("dinosaurs"); }
      renderBtns();
    } else {
      draw();
    }
  });

  initSand();
  document.addEventListener("hoddernet:langchange", renderBtns);
  window.addEventListener("hoddernet:langchange", renderBtns);
  renderBtns();
  infoEl.textContent = lang() === "fr"
    ? "Touche le sable en bas pour déterrer le fossile et compare sa taille à un autobus !"
    : "Tap the sandy dig site below to brush away dirt and uncover the fossil!";
})();
