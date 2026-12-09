/* Pets & How They Think — Dog & Cat Body-Language Translator (100% offline, EN/FR-CA) */
(function () {
  var promptEl = document.getElementById("pet-prompt");
  var choicesEl = document.getElementById("pet-choices");
  var infoEl = document.getElementById("pet-info");
  if (!promptEl || !choicesEl) return;
  var lang = function () { return document.documentElement.lang === "fr" ? "fr" : "en"; };

  var CLUES = [
    { em: "🐱", sigEn: "Cat looks at you and slowly blinks both eyes", sigFr: "Le chat te regarde et cligne lentement des deux yeux",
      ans: 0,
      optsEn: ["💖 'I trust & love you!' (Cat Kiss)", "😠 'Stay away from me!'", "🍽️ 'My bowl is empty!'"],
      optsFr: ["💖 « Je t'aime et j'ai confiance ! » (Bisou de chat)", "😠 « Reste loin de moi ! »", "🍽️ « Mon bol est vide ! »"],
      expEn: "Slow blinking is called a 'cat kiss'! Blink slowly back and your cat will feel safe.",
      expFr: "Cligner lentement est un « bisou de chat » ! Cligne lentement en retour pour le rassurer." },
    { em: "🐶", sigEn: "Dog lowers front elbows to the floor, rear end up, tail wagging!", sigFr: "Le chien baisse ses pattes avant au sol, arrière-train en l'air, queue qui remue !",
      ans: 1,
      optsEn: ["😴 'I am sleepy'", "🎾 'Let's play right now!' (Play Bow)", "😨 'I am scared of thunder'"],
      optsFr: ["😴 « J'ai sommeil »", "🎾 « Jouons tout de suite ! » (Référence de jeu)", "😨 « J'ai peur du tonnerre »"],
      expEn: "That's the famous Play Bow! Dogs use it to say everything that follows is just friendly play.",
      expFr: "C'est la fameuse position de jeu ! Le chien dit que tout ce qui suit est un jeu amical." },
    { em: "🐶", sigEn: "Dog tucks tail tightly between legs and flattens ears back", sigFr: "Le chien rentre la queue entre ses pattes et plaque ses oreilles en arrière",
      ans: 2,
      optsEn: ["🎉 'I want a belly rub!'", "🏃 'Chase me!'", "🛡️ 'I feel nervous — please give me space'"],
      optsFr: ["🎉 « Je veux une gratouille ! »", "🏃 « Cours après moi ! »", "🛡️ « Je suis nerveux — laisse-moi de l'espace »"],
      expEn: "A tucked tail & flat ears mean a dog feels overwhelmed or scared. Calm space helps them relax!",
      expFr: "Queue rentrée et oreilles plaquées veulent dire qu'il a peur. Lui laisser de l'espace l'aide à se calmer !" },
    { em: "🐱", sigEn: "Cat arches its back high and puffs its tail like a bottle brush", sigFr: "Le chat arque son dos très haut et gonfle sa queue comme un goupillon",
      ans: 0,
      optsEn: ["⚡ 'I'm startled — trying to look BIG!'", "😴 'Ready for a nap'", "🥛 'Time for treats'"],
      optsFr: ["⚡ « Je suis surpris — j'essaie de paraître GRAND ! »", "😴 « Prêt pour une sieste »", "🥛 « C'est l'heure des gâteries »"],
      expEn: "Puffing fur (piloerection) makes a startled cat look bigger to scare away threats!",
      expFr: "Gonfler ses poils fait paraître le chat plus gros pour faire peur à une menace !" },
    { em: "🐱", sigEn: "Cat walks over with tail straight up and a little question-mark curl at the tip", sigFr: "Le chat s'approche avec la queue droite et un petit crochet en point d'interrogation",
      ans: 1,
      optsEn: ["😡 'Don't touch me!'", "😊 'Happy to see you, friend!'", "🐭 'I found a mouse'"],
      optsFr: ["😡 « Ne me touche pas ! »", "😊 « Content de te voir, ami ! »", "🐭 « J'ai trouvé une souris »"],
      expEn: "A question-mark tail is the happiest cat greeting!",
      expFr: "La queue en point d'interrogation est la salutation la plus joyeuse d'un chat !" }
  ];
  var idx = 0, score = 0, starred = false;

  function render() {
    var fr = lang() === "fr", c = CLUES[idx];
    promptEl.textContent = c.em + " " + (fr ? c.sigFr : c.sigEn);
    var opts = fr ? c.optsFr : c.optsEn;
    choicesEl.innerHTML = opts.map(function (o, i) {
      return '<button class="game-pill" type="button" data-i="' + i + '">' + o + "</button>";
    }).join("");
    choicesEl.querySelectorAll("[data-i]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (+b.getAttribute("data-i") === c.ans) {
          score++;
          infoEl.textContent = "✅ " + (fr ? c.expFr : c.expEn) + " (" + score + "/4 ⭐)";
          if (score >= 4 && !starred) {
            starred = true;
            if (window.HodderNet && window.HodderNet.markStar) window.HodderNet.markStar("pets");
          }
          idx = (idx + 1) % CLUES.length;
          render();
        } else {
          infoEl.textContent = fr ? "👀 Relis le signal ci-dessus — regarde bien les oreilles et la queue !" : "👀 Read the pet clue above — look closely at the ears, eyes, and tail!";
          if (window.HodderNet && window.HodderNet.wrongPause) window.HodderNet.wrongPause(choicesEl, promptEl, 1400);
        }
      });
    });
  }

  document.addEventListener("hoddernet:langchange", render);
  window.addEventListener("hoddernet:langchange", render);
  render();
  infoEl.textContent = lang() === "fr" ? "Traduis 4 signaux de chiens et chats pour gagner une ⭐ !" : "Translate 4 dog & cat body-language signals to earn a ⭐ star!";
})();
