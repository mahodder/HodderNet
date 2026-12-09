/* Famous Inventors — Invention Workshop Matcher (100% offline, EN/FR-CA) */
(function () {
  var promptEl = document.getElementById("inv-prompt");
  var choicesEl = document.getElementById("inv-choices");
  var infoEl = document.getElementById("inv-info");
  if (!promptEl || !choicesEl) return;
  var lang = function () { return document.documentElement.lang === "fr" ? "fr" : "en"; };

  var ITEMS = [
    { em: "💻", invEn: "First Computer Algorithm (1843)", invFr: "Premier algorithme informatique (1843)",
      who: "Ada Lovelace", whyEn: "Ada Lovelace wrote the first program for Babbage's Analytical Engine!", whyFr: "Ada Lovelace a écrit le premier programme pour la machine de Babbage !" },
    { em: "✈️", invEn: "First Powered Airplane Flight (1903)", invFr: "Premier vol d'avion motorisé (1903)",
      who: "Wright Brothers", whyEn: "Orville & Wilbur Wright flew 12 seconds at Kitty Hawk!", whyFr: "Orville et Wilbur Wright ont volé 12 secondes à Kitty Hawk !" },
    { em: "📖", invEn: "Movable-Type Printing Press (1440)", invFr: "Imprimerie à caractères mobiles (1440)",
      who: "Johannes Gutenberg", whyEn: "Gutenberg's press made books affordable for millions of people!", whyFr: "La presse de Gutenberg a rendu les livres accessibles à des millions de gens !" },
    { em: "☢️", invEn: "Discovered Polonium & Radium (1898)", invFr: "Découverte du polonium et du radium (1898)",
      who: "Marie Curie", whyEn: "Marie Curie was the first person to win TWO Nobel Prizes!", whyFr: "Marie Curie fut la première personne à gagner DEUX prix Nobel !" },
    { em: "☎️", invEn: "First Practical Telephone (1876)", invFr: "Premier téléphone pratique (1876)",
      who: "Alexander Graham Bell", whyEn: "Alexander Graham Bell carried out his famous telephone work in Canada & the US!", whyFr: "Alexander Graham Bell a réalisé ses célèbres travaux sur le téléphone au Canada et aux États-Unis !" }
  ];
  var idx = 0, score = 0, starred = false;

  function render() {
    var fr = lang() === "fr", it = ITEMS[idx];
    promptEl.textContent = it.em + " " + (fr ? "Qui a créé : " : "Who created: ") + (fr ? it.invFr : it.invEn) + " ?";
    choicesEl.innerHTML = ITEMS.map(function (x, i) {
      return '<button class="game-pill" type="button" data-i="' + i + '">' + x.who + "</button>";
    }).join("");
    choicesEl.querySelectorAll("[data-i]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (+b.getAttribute("data-i") === idx) {
          score++;
          infoEl.textContent = "💡 " + (fr ? it.whyFr : it.whyEn) + " (" + score + "/4 ⭐)";
          if (score >= 4 && !starred) {
            starred = true;
            if (window.HodderNet && window.HodderNet.markStar) window.HodderNet.markStar("inventors");
          }
          idx = (idx + 1) % ITEMS.length;
          render();
        } else {
          infoEl.textContent = fr ? "👀 Relis l'invention ci-dessus — qui l'a créée ?" : "👀 Read the invention clue above — who created it?";
          if (window.HodderNet && window.HodderNet.wrongPause) window.HodderNet.wrongPause(choicesEl, promptEl, 1400);
        }
      });
    });
  }

  document.addEventListener("hoddernet:langchange", render);
  window.addEventListener("hoddernet:langchange", render);
  render();
  infoEl.textContent = lang() === "fr" ? "Associe 4 inventions à leur inventeur pour gagner une ⭐ !" : "Match 4 famous inventions to their inventor to earn a ⭐ star!";
})();
