/* Ocean Creatures — Coral Reef Builder & Whale Call Synth (100% offline, EN/FR-CA) */
(function () {
  var cvs = document.getElementById("ocn-canvas");
  if (!cvs) return;
  var ctx = cvs.getContext("2d");
  var addEl = document.getElementById("ocn-add");
  var callEl = document.getElementById("ocn-calls");
  var infoEl = document.getElementById("ocn-info");
  var lang = function () { return document.documentElement.lang === "fr" ? "fr" : "en"; };

  var SPECIES = [
    { em: "🪸", en: "Coral", fr: "Corail", y: 188, sp: 0 },
    { em: "🐠", en: "Clownfish", fr: "Poisson-clown", y: 130, sp: 0.9 },
    { em: "🐢", en: "Sea Turtle", fr: "Tortue marine", y: 95, sp: 0.6 },
    { em: "🐙", en: "Octopus", fr: "Pieuvre", y: 165, sp: 0.5 },
    { em: "🐋", en: "Whale", fr: "Baleine", y: 55, sp: 0.4 }
  ];
  var CALLS = [
    { id: "hump", en: "🐋 Humpback Song", fr: "🐋 Chant à bosse", f1: 260, f2: 140, dur: 1.1 },
    { id: "dolp", en: "🐬 Dolphin Whistle", fr: "🐬 Sifflet dauphin", f1: 1100, f2: 1800, dur: 0.45 },
    { id: "blue", en: "🌊 Blue Whale Pulse", fr: "🌊 Basse rorqual bleu", f1: 95, f2: 65, dur: 1.2 }
  ];
  var items = [{ em: "🪸", x: 110, y: 192, sp: 0 }, { em: "🐠", x: 240, y: 120, sp: 0.9 }];
  var starred = false, ac = null;

  function playCall(c) {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      var o = ac.createOscillator(), g = ac.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(c.f1, ac.currentTime);
      o.frequency.exponentialRampToValueAtTime(c.f2, ac.currentTime + c.dur);
      g.gain.setValueAtTime(0.18, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + c.dur);
      o.connect(g); g.connect(ac.destination);
      o.start(); o.stop(ac.currentTime + c.dur);
    } catch (e) {}
    infoEl.textContent = (lang() === "fr" ? "🔊 Écoute : " : "🔊 Playing: ") + (lang() === "fr" ? c.fr : c.en);
  }

  function renderBtns() {
    var fr = lang() === "fr";
    addEl.innerHTML = SPECIES.map(function (s, i) {
      return '<button class="game-pill" type="button" data-s="' + i + '">+ ' + s.em + " " + (fr ? s.fr : s.en) + "</button>";
    }).join("") + '<button class="game-pill" type="button" id="ocn-clr">' + (fr ? "🧹 Vider" : "🧹 Clear") + "</button>";
    addEl.querySelectorAll("[data-s]").forEach(function (b) {
      b.addEventListener("click", function () {
        var s = SPECIES[+b.getAttribute("data-s")];
        items.push({ em: s.em, x: 40 + Math.random() * 480, y: s.y + (Math.random() * 24 - 12), sp: s.sp * (Math.random() < 0.5 ? 1 : -1) });
        if (items.length >= 6 && !starred) {
          starred = true;
          if (window.HodderNet && window.HodderNet.markStar) window.HodderNet.markStar("ocean-creatures");
        }
        infoEl.textContent = fr
          ? ("🪸 Ton récif abrite " + items.length + " créatures marines !" + (items.length >= 6 ? " ⭐ Étoile gagnée !" : ""))
          : ("🪸 Your coral reef has " + items.length + " ocean creatures!" + (items.length >= 6 ? " ⭐ Star earned!" : ""));
      });
    });
    document.getElementById("ocn-clr").addEventListener("click", function () { items = []; });
    callEl.innerHTML = CALLS.map(function (c, i) {
      return '<button class="game-pill" type="button" data-c="' + i + '">' + (fr ? c.fr : c.en) + "</button>";
    }).join("");
    callEl.querySelectorAll("[data-c]").forEach(function (b) {
      b.addEventListener("click", function () { playCall(CALLS[+b.getAttribute("data-c")]); });
    });
  }

  function tick() {
    var W = cvs.width, H = cvs.height;
    var g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#0284c7"); g.addColorStop(1, "#0f172a");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#d97706"; ctx.fillRect(0, H - 26, W, 26);
    ctx.font = "30px sans-serif"; ctx.textAlign = "center";
    items.forEach(function (it) {
      it.x += it.sp;
      if (it.x > W + 20) it.x = -20;
      if (it.x < -20) it.x = W + 20;
      ctx.fillText(it.em, it.x, it.y);
    });
    requestAnimationFrame(tick);
  }

  document.addEventListener("hoddernet:langchange", renderBtns);
  window.addEventListener("hoddernet:langchange", renderBtns);
  renderBtns();
  infoEl.textContent = lang() === "fr"
    ? "Ajoute 6 créatures pour bâtir ton récif corallien et écoute les chants des baleines !"
    : "Add 6 creatures to build a thriving coral reef, and tap to play real whale & dolphin calls!";
  tick();
})();
