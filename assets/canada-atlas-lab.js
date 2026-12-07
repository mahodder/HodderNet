/* HodderNet Interactive Canada Map & Provinces Explorer (100% Offline, Bilingual EN / FR-CA) */
(function () {
  var svg = document.getElementById("can-svg");
  if (!svg) return;

  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };

  var REGIONS = {
    bc: {
      en: { name: "British Columbia", abbr: "BC", cap: "Victoria", fact: "🌲 British Columbia (Capital: Victoria) — Pacific coastline, towering rainforest cedars, Rocky Mountains, killer whales (orcas), and Vancouver!" },
      fr: { name: "Colombie-Britannique", abbr: "C.-B.", cap: "Victoria", fact: "🌲 Colombie-Britannique (Capitale : Victoria) — Côte du Pacifique, cèdres géants, montagnes Rocheuses, épaulards et Vancouver !" }
    },
    ab: {
      en: { name: "Alberta", abbr: "AB", cap: "Edmonton", fact: "🦕 Alberta (Capital: Edmonton) — Famous for Banff & Jasper National Parks, turquoise glacier lakes, and the Dinosaur Badlands of Drumheller!" },
      fr: { name: "Alberta", abbr: "Alb.", cap: "Edmonton", fact: "🦕 Alberta (Capitale : Edmonton) — Célèbre pour les parcs Banff et Jasper, les lacs turquoise et les fossiles de dinosaures de Drumheller !" }
    },
    sk: {
      en: { name: "Saskatchewan", abbr: "SK", cap: "Regina", fact: "🌾 Saskatchewan (Capital: Regina) — Land of Living Skies! Golden wheat prairies, 100,000+ northern lakes, and glowing aurora borealis!" },
      fr: { name: "Saskatchewan", abbr: "Sask.", cap: "Regina", fact: "🌾 Saskatchewan (Capitale : Regina) — Terre des ciels vivants ! Prairies dorées, plus de 100 000 lacs et aurores boréales !" }
    },
    mb: {
      en: { name: "Manitoba", abbr: "MB", cap: "Winnipeg", fact: "🐻‍❄️ Manitoba (Capital: Winnipeg) — Churchill on Hudson Bay is the 'Polar Bear Capital of the World' and also hosts thousands of beluga whales!" },
      fr: { name: "Manitoba", abbr: "Man.", cap: "Winnipeg", fact: "🐻‍❄️ Manitoba (Capitale : Winnipeg) — Churchill sur la baie d'Hudson est la « capitale mondiale des ours polaires » et des bélugas !" }
    },
    on: {
      en: { name: "Ontario", abbr: "ON", cap: "Toronto", fact: "🍁 Ontario (Capital: Toronto) — Home to Canada's national capital Ottawa, Niagara Falls, the CN Tower, and 4 of the 5 Great Lakes!" },
      fr: { name: "Ontario", abbr: "Ont.", cap: "Toronto", fact: "🍁 Ontario (Capitale : Toronto) — Abrite Ottawa (capitale du Canada !), les chutes Niagara, la tour CN et 4 des 5 Grands Lacs !" }
    },
    qc: {
      en: { name: "Quebec", abbr: "QC", cap: "Québec City", fact: "⚜️ Quebec (Capital: Québec City) — Largest province by area! Heart of Canadian French culture, maple syrup capital of the world, St. Lawrence River & Old Québec!" },
      fr: { name: "Québec", abbr: "Qc", cap: "Québec", fact: "⚜️ Québec (Capitale : Québec) — Plus grande province du Canada ! Capitale mondiale du sirop d'érable, fleuve Saint-Laurent et Vieux-Québec !" }
    },
    nb: {
      en: { name: "New Brunswick", abbr: "NB", cap: "Fredericton", fact: "🌊 New Brunswick (Capital: Fredericton) — Canada's only officially bilingual province! Home to the Bay of Fundy's Hopewell Rocks & world's highest tides!" },
      fr: { name: "Nouveau-Brunswick", abbr: "N.-B.", cap: "Fredericton", fact: "🌊 Nouveau-Brunswick (Capitale : Fredericton) — Seule province officiellement bilingue du Canada ! Abrite les rochers Hopewell et les plus hautes marées du monde !" }
    },
    ns: {
      en: { name: "Nova Scotia", abbr: "NS", cap: "Halifax", fact: "⚓ Nova Scotia (Capital: Halifax) — 'Canada's Ocean Playground'! Famous for Peggy's Cove lighthouse, Cabot Trail, Bluenose schooner, and Mi'kmaq heritage!" },
      fr: { name: "Nouvelle-Écosse", abbr: "N.-É.", cap: "Halifax", fact: "⚓ Nouvelle-Écosse (Capitale : Halifax) — Célèbre pour le phare de Peggy's Cove, la piste Cabot, la goélette Bluenose et l'héritage mi'kmaq !" }
    },
    pe: {
      en: { name: "Prince Edward Island", abbr: "PE", cap: "Charlottetown", fact: "🏖️ Prince Edward Island (Capital: Charlottetown) — Canada's smallest province! Famous for iron-rich red sand beaches, Anne of Green Gables, and Confederation Bridge!" },
      fr: { name: "Île-du-Prince-Édouard", abbr: "Î.-P.-É.", cap: "Charlottetown", fact: "🏖️ Île-du-Prince-Édouard (Capitale : Charlottetown) — La plus petite province ! Plages de sable rouge, Anne… la maison aux pignons verts et pont de la Confédération !" }
    },
    nl: {
      en: { name: "Newfoundland & Labrador", abbr: "NL", cap: "St. John's", fact: "🧊 Newfoundland & Labrador (Capital: St. John's) — Iceberg Alley, puffins, Gros Morne National Park, and L'Anse aux Meadows (1,000-year-old Viking settlement)!" },
      fr: { name: "Terre-Neuve-et-Labrador", abbr: "T.-N.-L.", cap: "St. John's", fact: "🧊 Terre-Neuve-et-Labrador (Capitale : St. John's) — Allée des icebergs, macareux, parc Gros-Morne et le site viking de L'Anse aux Meadows !" }
    },
    yt: {
      en: { name: "Yukon", abbr: "YT", cap: "Whitehorse", fact: "⛰️ Yukon (Capital: Whitehorse) — Home to Mount Logan (5,959 m — Canada's tallest mountain!), the Midnight Sun, and Klondike Gold Rush history!" },
      fr: { name: "Yukon", abbr: "Yn", cap: "Whitehorse", fact: "⛰️ Yukon (Capitale : Whitehorse) — Abrite le mont Logan (5 959 m, plus haut sommet du Canada !), le soleil de minuit et la ruée vers l'or du Klondike !" }
    },
    nt: {
      en: { name: "Northwest Territories", abbr: "NT", cap: "Yellowknife", fact: "🌌 Northwest Territories (Capital: Yellowknife) — One of the best places on Earth to see the Northern Lights (Aurora Borealis), Great Slave Lake & Mackenzie River!" },
      fr: { name: "Territoires du Nord-Ouest", abbr: "T.N.-O.", cap: "Yellowknife", fact: "🌌 Territoires du Nord-Ouest (Capitale : Yellowknife) — Un des meilleurs endroits sur Terre pour admirer les aurores boréales et le fleuve Mackenzie !" }
    },
    nu: {
      en: { name: "Nunavut", abbr: "NU", cap: "Iqaluit", fact: "❄️ Nunavut (Capital: Iqaluit) — Created in 1999! Means 'Our Land' in Inuktitut — spans massive Arctic islands, narwhals, muskoxen, and Inuksuit!" },
      fr: { name: "Nunavut", abbr: "Nt", cap: "Iqaluit", fact: "❄️ Nunavut (Capitale : Iqaluit) — Créé en 1999 ! Signifie « Notre terre » en inuktitut — îles arctiques, narvals, bœufs musqués et inukshuks !" }
    }
  };

  var TXT = {
    en: {
      modeExplore: "🍁 Explore All 13 Regions",
      modeQuiz: "🧭 Find the Province/Capital Quiz",
      promptStart: "Click any province or territory on the map to explore Canada! ({n}/13 explored — explore 8 or solve 5 quiz questions for a ⭐ Star!)",
      starWon: " 🏆 CANADA EXPLORER! ⭐ Star earned!",
      quizAskName: "🧭 Find on the map ({n}/5): {name}!",
      quizAskCap: "🧭 Which province/territory has the capital {cap}? ({n}/5)",
      quizRight: "✅ Right! That's {name} (Capital: {cap})!",
      quizWrong: "❌ That's {name} — try again!",
      quizWin: "🏆 CANADA GEOGRAPHY MASTER! 5/5 correct! ⭐ Star earned!"
    },
    fr: {
      modeExplore: "🍁 Explorer les 13 régions",
      modeQuiz: "🧭 Quiz Provinces et capitales",
      promptStart: "Clique sur une province ou un territoire pour explorer le Canada ! ({n}/13 explorés — explore 8 régions ou réussis 5 questions pour une ⭐ étoile !)",
      starWon: " 🏆 EXPLORATEUR DU CANADA ! ⭐ Étoile gagnée !",
      quizAskName: "🧭 Trouve sur la carte ({n}/5) : {name} !",
      quizAskCap: "🧭 Quelle province ou territoire a pour capitale {cap} ? ({n}/5)",
      quizRight: "✅ Bravo ! C'est {name} (Capitale : {cap}) !",
      quizWrong: "❌ Ça c'est {name} — essaie encore !",
      quizWin: "🏆 MAÎTRE DE LA GÉOGRAPHIE DU CANADA ! 5/5 ! ⭐ Étoile gagnée !"
    }
  };
  var T = function () { return TXT[isFr() ? "fr" : "en"]; };

  var btnExplore = document.getElementById("can-mode-explore");
  var btnQuiz = document.getElementById("can-mode-quiz");
  var infoEl = document.getElementById("can-info");

  var keys = Object.keys(REGIONS);
  var mode = "explore";
  var seen = {};
  var lastKey = null;
  var qTarget = "qc";
  var qType = "name";
  var qScore = 0;
  var qFb = "";

  function pickQuiz() {
    var next = keys[Math.floor(Math.random() * keys.length)];
    if (next === qTarget) next = keys[(keys.indexOf(next) + 1) % keys.length];
    qTarget = next;
    qType = Math.random() < 0.5 ? "name" : "cap";
  }

  function updateLabels() {
    var lang = isFr() ? "fr" : "en";
    keys.forEach(function (k) {
      var el = document.getElementById("can-lbl-" + k);
      if (el) el.textContent = REGIONS[k][lang].abbr;
    });
  }

  function updateUI() {
    var lang = isFr() ? "fr" : "en";
    var tr = T();
    updateLabels();
    if (btnExplore) {
      btnExplore.textContent = tr.modeExplore;
      btnExplore.classList.toggle("active", mode === "explore");
    }
    if (btnQuiz) {
      btnQuiz.textContent = tr.modeQuiz;
      btnQuiz.classList.toggle("active", mode === "quiz");
    }

    if (mode === "quiz") {
      if (qScore >= 5) {
        infoEl.textContent = tr.quizWin;
      } else {
        var r = REGIONS[qTarget][lang];
        var ask = qType === "name"
          ? tr.quizAskName.replace("{n}", qScore).replace("{name}", r.name)
          : tr.quizAskCap.replace("{n}", qScore).replace("{cap}", r.cap);
        infoEl.textContent = (qFb ? qFb + " — " : "") + ask;
      }
      return;
    }

    var cnt = Object.keys(seen).length;
    var extra = cnt >= 8 ? tr.starWon : "";
    if (lastKey) {
      infoEl.textContent = REGIONS[lastKey][lang].fact + " (" + cnt + "/13)" + extra;
    } else {
      infoEl.textContent = tr.promptStart.replace("{n}", cnt);
    }
  }

  svg.addEventListener("click", function (e) {
    var g = e.target.closest("[data-prov]");
    if (!g) return;
    var k = g.getAttribute("data-prov");
    svg.querySelectorAll("[data-prov] path, [data-prov] rect").forEach(function (p) { p.setAttribute("stroke-width", "2.5"); });
    g.querySelectorAll("path, rect").forEach(function (p) { p.setAttribute("stroke-width", "5.5"); });

    var lang = isFr() ? "fr" : "en";
    if (mode === "quiz") {
      if (qScore < 5) {
        if (k === qTarget) {
          qScore += 1;
          qFb = T().quizRight.replace("{name}", REGIONS[k][lang].name).replace("{cap}", REGIONS[k][lang].cap);
          if (qScore >= 5 && window.HodderNet) {
            window.HodderNet.markStar("canada-explorer");
            if (window.HodderNet.celebrate) window.HodderNet.celebrate();
          } else {
            pickQuiz();
          }
        } else {
          qFb = T().quizWrong.replace("{name}", REGIONS[k][lang].name);
        }
        updateUI();
      }
      return;
    }

    lastKey = k;
    seen[k] = true;
    if (Object.keys(seen).length === 8 && window.HodderNet) {
      window.HodderNet.markStar("canada-explorer");
      if (window.HodderNet.celebrate) window.HodderNet.celebrate();
    }
    updateUI();
  });

  if (btnExplore) btnExplore.addEventListener("click", function () { mode = "explore"; updateUI(); });
  if (btnQuiz) btnQuiz.addEventListener("click", function () { mode = "quiz"; qScore = 0; qFb = ""; pickQuiz(); updateUI(); });
  window.addEventListener("hoddernet:langchange", updateUI);

  updateUI();
})();
