/* Wild & Weird Facts — Fact or Myth Rapid-Fire Buzzer (100% offline, EN/FR-CA) */
(function () {
  var promptEl = document.getElementById("wld-prompt");
  var btnsEl = document.getElementById("wld-btns");
  var infoEl = document.getElementById("wld-info");
  if (!promptEl || !btnsEl) return;
  var lang = function () { return document.documentElement.lang === "fr" ? "fr" : "en"; };

  var CARDS = [
    { fact: true, en: "Octopuses have 3 hearts and blue blood!", fr: "Les pieuvres ont 3 cœurs et du sang bleu !",
      expEn: "REAL FACT! Two hearts pump to the gills, one to the body, and copper makes their blood blue.",
      expFr: "VRAI ! Deux cœurs pour les branchies, un pour le corps, et du cuivre rend le sang bleu !" },
    { fact: false, en: "Goldfish only have a 3-second memory.", fr: "Les poissons rouges n'ont que 3 secondes de mémoire.",
      expEn: "TOTAL MYTH! Goldfish can remember mazes and feeding times for MONTHS!",
      expFr: "MYTHE ! Les poissons rouges se souviennent de labyrinthes pendant des MOIS !" },
    { fact: true, en: "Bananas are botanically berries, while strawberries are NOT!", fr: "Les bananes sont des baies, mais pas les fraises !",
      expEn: "REAL FACT! Scientists classify bananas & watermelons as berries, while strawberries are 'accessory fruits'!",
      expFr: "VRAI ! En botanique, la banane est une baie, tandis que la fraise est un faux-fruit !" },
    { fact: true, en: "A day on Venus is longer than a full year on Venus!", fr: "Une journée sur Vénus dure plus longtemps qu'une année sur Vénus !",
      expEn: "REAL FACT! Venus spins super slowly backwards — 243 Earth days to spin once, vs 225 days to orbit the Sun!",
      expFr: "VRAI ! Vénus tourne si lentement sur elle-même (243 jours) qu'elle fait le tour du Soleil avant (225 jours) !" },
    { fact: false, en: "Bulls get angry specifically because they hate the color red.", fr: "Les taureaux deviennent furieux spécifiquement à cause de la couleur rouge.",
      expEn: "TOTAL MYTH! Bulls are red-green colorblind — they charge because of the waving motion of the cape!",
      expFr: "MYTHE ! Les taureaux sont daltoniens au rouge — c'est le mouvement de la cape qui les attire !" },
    { fact: true, en: "Honey found in 3,000-year-old Egyptian tombs is still edible!", fr: "Du miel trouvé dans des tombes égyptiennes vieilles de 3 000 ans est encore comestible !",
      expEn: "REAL FACT! Honey has almost no water and natural acidity so bacteria can't spoil it!",
      expFr: "VRAI ! Le miel contient si peu d'eau et est si acide que les bactéries ne peuvent pas le gâter !" }
  ];
  var idx = 0, score = 0, starred = false;

  function render() {
    var fr = lang() === "fr", c = CARDS[idx];
    promptEl.textContent = "🤯 " + (fr ? c.fr : c.en);
    btnsEl.innerHTML =
      '<button class="game-pill active" type="button" data-a="1">' + (fr ? "✅ VRAI FAIT !" : "✅ REAL FACT!") + "</button>" +
      '<button class="game-pill" type="button" data-a="0">' + (fr ? "❌ GROS MYTHE !" : "❌ TOTAL MYTH!") + "</button>";
    btnsEl.querySelectorAll("[data-a]").forEach(function (b) {
      b.addEventListener("click", function () {
        var guess = b.getAttribute("data-a") === "1";
        if (guess === c.fact) {
          score++;
          infoEl.textContent = "🎉 " + (fr ? c.expFr : c.expEn) + " (" + score + "/4 ⭐)";
          if (score >= 4 && !starred) {
            starred = true;
            if (window.HodderNet && window.HodderNet.markStar) window.HodderNet.markStar("wild-random-facts");
          }
        } else {
          infoEl.textContent = "😮 " + (fr ? c.expFr : c.expEn);
          if (window.HodderNet && window.HodderNet.wrongPause) window.HodderNet.wrongPause(btnsEl, promptEl, 1400);
        }
        idx = (idx + 1) % CARDS.length;
        render();
      });
    });
  }

  document.addEventListener("hoddernet:langchange", render);
  window.addEventListener("hoddernet:langchange", render);
  render();
  infoEl.textContent = lang() === "fr" ? "Démêle le vrai du faux sur 4 affirmations incroyables pour gagner une ⭐ !" : "Buzz in on 4 wild claims (Real Fact vs. Total Myth) to earn a ⭐ star!";
})();
