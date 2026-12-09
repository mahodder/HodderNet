/* Endangered Animals — Wildlife Conservation Ranger Mission (100% offline, EN/FR-CA) */
(function () {
  var promptEl = document.getElementById("end-prompt");
  var choicesEl = document.getElementById("end-choices");
  var infoEl = document.getElementById("end-info");
  if (!promptEl || !choicesEl) return;
  var lang = function () { return document.documentElement.lang === "fr" ? "fr" : "en"; };

  var MISSIONS = [
    { em: "🐼", spEn: "Giant Panda (China)", spFr: "Panda géant (Chine)",
      probEn: "Bamboo forests are split by roads so pandas can't find food or mates!",
      probFr: "Les forêts de bambou sont coupées par des routes !",
      actEn: "🎋 Plant Bamboo Wildlife Corridors", actFr: "🎋 Planter des corridors de bambou",
      resEn: "Pandas moved from Endangered to Vulnerable thanks to bamboo reserves!", resFr: "Les pandas sont passés d'En danger à Vulnérable grâce aux réserves de bambou !" },
    { em: "🐢", spEn: "Sea Turtle Hatchlings", spFr: "Bébés tortues marines",
      probEn: "Bright beach hotel lights confuse baby turtles away from the ocean!",
      probFr: "Les lumières vives sur la plage désorientent les bébés tortues !",
      actEn: "🌙 Switch to Turtle-Safe Dark Beaches", actFr: "🌙 Éteindre les lumières sur les plages",
      resEn: "Dark beaches let hatchlings follow natural moonlight straight to the sea!", resFr: "Les plages sombres laissent les bébés suivre la lune vers l'océan !" },
    { em: "🦋", spEn: "Monarch Butterfly", spFr: "Papillon monarque",
      probEn: "Monarch caterpillars can ONLY eat milkweed, which is disappearing!",
      probFr: "Les chenilles monarques ne mangent QUE l'asclépiade, qui disparaît !",
      actEn: "🌼 Plant Native Milkweed Gardens", actFr: "🌼 Planter des jardins d'asclépiade",
      resEn: "Backyard milkweed stations fuel their 4,000 km migration to Mexico!", resFr: "Les jardins d'asclépiade soutiennent leur migration de 4 000 km !" },
    { em: "🐘", spEn: "African Elephant", spFr: "Éléphant d'Afrique",
      probEn: "Poachers threaten elephant herds for their ivory tusks!",
      probFr: "Les braconniers menacent les troupeaux pour leurs défenses en ivoire !",
      actEn: "🛡️ Fund Rangers & Wildlife Sanctuaries", actFr: "🛡️ Soutenir les gardes-parcs et réserves",
      resEn: "Protected sanctuaries and community rangers help herds bounce back safely!", resFr: "Les sanctuaires protégés et les gardes-parcs aident les troupeaux à renaître !" }
  ];
  var idx = 0, saved = 0, starred = false;

  function render() {
    var fr = lang() === "fr", m = MISSIONS[idx];
    promptEl.textContent = m.em + " " + (fr ? m.spFr : m.spEn) + " — " + (fr ? m.probFr : m.probEn);
    choicesEl.innerHTML = MISSIONS.map(function (it, i) {
      return '<button class="game-pill" type="button" data-i="' + i + '">' + (fr ? it.actFr : it.actEn) + "</button>";
    }).join("");
    choicesEl.querySelectorAll("[data-i]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (+b.getAttribute("data-i") === idx) {
          saved++;
          infoEl.textContent = "🌍 " + (fr ? m.resFr : m.resEn) + " (" + saved + "/4 ⭐)";
          if (saved >= 4 && !starred) {
            starred = true;
            if (window.HodderNet && window.HodderNet.markStar) window.HodderNet.markStar("endangered");
          }
          idx = (idx + 1) % MISSIONS.length;
          render();
        } else {
          infoEl.textContent = fr ? "👀 Relis le problème ci-dessus et choisis l'action qui le règle !" : "👀 Read the threat above and pick the action that solves it!";
          if (window.HodderNet && window.HodderNet.wrongPause) window.HodderNet.wrongPause(choicesEl, promptEl, 1400);
        }
      });
    });
  }

  document.addEventListener("hoddernet:langchange", render);
  window.addEventListener("hoddernet:langchange", render);
  render();
  infoEl.textContent = lang() === "fr" ? "Protège 4 espèces menacées en choisissant la bonne action écologique !" : "Protect 4 endangered species by choosing the right conservation action!";
})();
