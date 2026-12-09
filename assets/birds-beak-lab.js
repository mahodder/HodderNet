/* Amazing Birds — Beak & Adaptation Matcher (100% offline, EN/FR-CA) */
(function () {
  var promptEl = document.getElementById("brd-prompt");
  var choicesEl = document.getElementById("brd-choices");
  var infoEl = document.getElementById("brd-info");
  if (!promptEl || !choicesEl) return;
  var lang = function () { return document.documentElement.lang === "fr" ? "fr" : "en"; };

  var BIRDS = [
    { id: "hum", em: "🐦", en: "Hummingbird (Thin Straw Beak)", fr: "Colibri (Bec en paille)",
      foodEn: "🌺 Deep flower nectar", foodFr: "🌺 Nectar au fond des fleurs",
      whyEn: "Its needle-like beak and long tongue sip sweet nectar while hovering!", whyFr: "Son bec fin et sa longue langue aspirent le nectar en vol stationnaire !" },
    { id: "eag", em: "🦅", en: "Eagle (Sharp Hooked Beak)", fr: "Aigle (Bec crochu tranchant)",
      foodEn: "🐟 Slippery fish & prey", foodFr: "🐟 Poissons glissants et proies",
      whyEn: "A razor-sharp hooked beak tears tough meat easily!", whyFr: "Un bec crochu très coupant déchiquette facilement les proies !" },
    { id: "pel", em: "🦢", en: "Pelican (Giant Scoop Pouch)", fr: "Pélican (Poche-épuisette géante)",
      foodEn: "🐠 Whole schools of fish", foodFr: "🐠 Bancs de poissons entiers",
      whyEn: "Its stretchy throat pouch acts like a giant fishing net that drains water!", whyFr: "Sa poche extensible agit comme un grand filet qui laisse couler l'eau !" },
    { id: "wdp", em: "🪵", en: "Woodpecker (Chisel Beak)", fr: "Pic-bois (Bec ciseau)",
      foodEn: "🐛 Insects hidden inside tree bark", foodFr: "🐛 Insectes cachés dans l'écorce",
      whyEn: "Its chisel beak hammers wood 20× per second with a shock-absorbing skull!", whyFr: "Son bec ciseau frappe le bois 20 fois par seconde grâce à un crâne amortisseur !" },
    { id: "par", em: "🦜", en: "Parrot (Nutcracker Beak)", fr: "Perroquet (Bec casse-noix)",
      foodEn: "🥜 Hard-shelled nuts & seeds", foodFr: "🥜 Noix et graines à coque dure",
      whyEn: "Thick curved jaws crack open Brazil nuts like pliers!", whyFr: "Ses mâchoires épaisses cassent les noix les plus dures comme des pinces !" }
  ];
  var qIdx = 0, score = 0, starred = false;

  function render() {
    var fr = lang() === "fr", b = BIRDS[qIdx];
    promptEl.textContent = (fr ? "Quel oiseau a le meilleur bec pour manger : " : "Which bird has the best beak to eat: ") + (fr ? b.foodFr : b.foodEn) + " ?";
    choicesEl.innerHTML = BIRDS.map(function (it, i) {
      return '<button class="game-pill" type="button" data-i="' + i + '">' + it.em + " " + (fr ? it.fr : it.en) + "</button>";
    }).join("");
    choicesEl.querySelectorAll("[data-i]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var pick = +btn.getAttribute("data-i");
        if (pick === qIdx) {
          score++;
          infoEl.textContent = "✅ " + (fr ? b.whyFr : b.whyEn) + " (" + score + "/4 ⭐)";
          if (score >= 4 && !starred) {
            starred = true;
            if (window.HodderNet && window.HodderNet.markStar) window.HodderNet.markStar("birds");
          }
          qIdx = (qIdx + 1) % BIRDS.length;
          render();
        } else {
          infoEl.textContent = fr ? "👀 Ralentis et relis l'indice ! Quel bec convient à cette nourriture ?" : "👀 Slow down & read the clue above! Which beak fits that food?";
          if (window.HodderNet && window.HodderNet.wrongPause) window.HodderNet.wrongPause(choicesEl, promptEl, 1400);
        }
      });
    });
  }

  document.addEventListener("hoddernet:langchange", render);
  window.addEventListener("hoddernet:langchange", render);
  render();
  infoEl.textContent = lang() === "fr" ? "Associe 4 becs d'oiseaux à leur nourriture pour gagner une ⭐ !" : "Match 4 bird beaks to their food to earn a ⭐ star!";
})();
