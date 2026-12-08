/* HodderNet Teamwork Crew & Brain Superpower Matcher (100% Offline, Bilingual EN / FR-CA) */
(function () {
  var root = document.getElementById("tm-crew");
  if (!root) return;

  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };

  var CREW = [
    { id: "detail", en: "🔍 Detail Detective (Spots bugs & tiny facts)", fr: "🔍 Détective des détails (Repère les erreurs)" },
    { id: "dreamer", en: "💡 Big-Idea Dreamer (Creative inventions)", fr: "💡 Rêveur d'idées (Inventions créatives)" },
    { id: "calm", en: "📋 Calm Organizer (Plans steps & listens)", fr: "📋 Organisateur calme (Planifie et écoute)" },
    { id: "builder", en: "🔧 Hands-On Builder (Builds models fast)", fr: "🔧 Bâtisseur manuel (Construit vite)" }
  ];

  var MISSIONS = [
    {
      need: "detail",
      en: "Mission 1/4: Our Mars Rover code has 1 tiny typo stopping the wheels! Which teammate spots it fastest?",
      fr: "Mission 1/4 : Le code du rover sur Mars a 1 minuscule erreur ! Quel coéquipier la repère le plus vite ?"
    },
    {
      need: "dreamer",
      en: "Mission 2/4: We need a wild, original theme for the school Science Fair booth! Who sparks the boldest ideas?",
      fr: "Mission 2/4 : On a besoin d'une idée originale pour l'Expo-sciences ! Qui trouve les idées les plus créatives ?"
    },
    {
      need: "calm",
      en: "Mission 3/4: Two teammates disagree on which rule to use and time is ticking! Who helps everyone listen and plan steps?",
      fr: "Mission 3/4 : Deux coéquipiers ne sont pas d'accord sur les règles ! Qui aide tout le monde à s'écouter et planifier ?"
    },
    {
      need: "builder",
      en: "Mission 4/4: The cardboard bridge blueprint is ready — now we need to cut, brace, and assemble it strong! Who takes the lead?",
      fr: "Mission 4/4 : Le plan du pont en carton est prêt — il faut maintenant l'assembler solidement ! Qui mène la construction ?"
    }
  ];

  var promptEl = document.getElementById("tm-prompt");
  var infoEl = document.getElementById("tm-info");

  var state = { idx: 0, score: 0, fb: "", starred: false };

  function updateUI() {
    var fr = isFr();
    var lang = fr ? "fr" : "en";

    if (promptEl) {
      if (state.score >= 4) {
        promptEl.textContent = fr
          ? "🏆 ÉQUIPE DE RÊVE ! 4/4 missions réussies ! Ensemble, nos différents cerveaux sont imbattables ! ⭐ Étoile gagnée !"
          : "🏆 DREAM TEAM! 4/4 missions solved! Diverse thinking styles beat going solo every time! ⭐ Star earned!";
      } else {
        promptEl.textContent = MISSIONS[state.idx][lang];
      }
    }

    root.innerHTML = "";
    CREW.forEach(function (member) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "game-pill";
      b.textContent = member[lang];
      b.addEventListener("click", function () {
        if (state.score >= 4) return;
        var cur = MISSIONS[state.idx];
        if (member.id === cur.need) {
          state.score += 1;
          state.fb = fr ? "✅ Super choix d'équipe ! Chacun brille avec sa force !" : "✅ Great teamwork call! Every brain superpower matters!";
          if (state.score >= 4 && !state.starred) {
            state.starred = true;
            if (window.HodderNet && window.HodderNet.markStar) {
              window.HodderNet.markStar("teamwork");
              if (window.HodderNet.celebrate) window.HodderNet.celebrate();
            }
          } else {
            state.idx = (state.idx + 1) % MISSIONS.length;
          }
        } else {
          state.fb = fr ? "🤔 Bon coéquipier, mais quelqu'un d'autre a la force parfaite pour CETTE étape — essaie encore !" : "🤔 Awesome teammate, but someone else has the exact superpower for THIS step — try another!";
        }
        updateUI();
      });
      root.appendChild(b);
    });

    if (infoEl) {
      infoEl.textContent = state.fb || (fr ? "🤝 Choisis le coéquipier idéal pour chaque mission (4/4 pour une ⭐ étoile !)" : "🤝 Pick the best teammate for each mission (4/4 for a ⭐ Star!)");
    }
  }

  window.addEventListener("hoddernet:langchange", updateUI);
  updateUI();
})();
