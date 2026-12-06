/* HodderNet Interactive World Atlas Explorer v2.0 (100% Offline, Bilingual EN / FR-CA) */
(function () {
  var svg = document.getElementById("world-svg");
  if (!svg) return;

  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };

  var CONTINENTS = {
    na: {
      en: { name: "North America", stats: "23 countries · Peak: Denali (6,190 m)", fact: "🌎 North America — Home to Canada's Rocky Mountains, Niagara Falls, the Grand Canyon, Great Lakes, giant redwoods, and NASA's Kennedy Space Center!", clue: "Which continent is home to Canada, the Grand Canyon, and the Great Lakes?" },
      fr: { name: "Amérique du Nord", stats: "23 pays · Sommet : Denali (6 190 m)", fact: "🌎 Amérique du Nord — Abrite les montagnes Rocheuses du Canada, les chutes Niagara, le Grand Canyon, les Grands Lacs et le centre spatial Kennedy !", clue: "Quel continent abrite le Canada, le Grand Canyon et les Grands Lacs ?" }
    },
    sa: {
      en: { name: "South America", stats: "12 countries · Peak: Aconcagua (6,961 m)", fact: "🌎 South America — Home to the Amazon Rainforest, the 7,000-km Andes Mountains, Inca Machu Picchu, and Angel Falls (world's tallest waterfall at 979 m)!", clue: "Which continent has the Amazon Rainforest and the ancient Inca city of Machu Picchu?" },
      fr: { name: "Amérique du Sud", stats: "12 pays · Sommet : Aconcagua (6 961 m)", fact: "🌎 Amérique du Sud — Abrite la forêt amazonienne, la cordillère des Andes (7 000 km), le Machu Picchu inca et le Salto Ángel (plus haute chute : 979 m) !", clue: "Quel continent abrite la forêt amazonienne et la cité inca du Machu Picchu ?" }
    },
    eu: {
      en: { name: "Europe", stats: "~44 countries · Peak: Mt. Elbrus (5,642 m)", fact: "🌍 Europe — Home to Ancient Greece & Rome, Viking Scandinavia, the Eiffel Tower, Stonehenge, the Alps, and the CERN Large Hadron Collider!", clue: "Which continent is home to the Eiffel Tower, the Alps, and Ancient Greece?" },
      fr: { name: "Europe", stats: "~44 pays · Sommet : mont Elbrouz (5 642 m)", fact: "🌍 Europe — Berceau de la Grèce et de la Rome antiques, de la tour Eiffel, de Stonehenge, des Alpes et du grand collisionneur du CERN !", clue: "Quel continent abrite la tour Eiffel, les Alpes et la Grèce antique ?" }
    },
    af: {
      en: { name: "Africa", stats: "54 countries · Peak: Kilimanjaro (5,895 m)", fact: "🌍 Africa — Most countries of any continent! Home to the Great Pyramids of Giza, the Sahara Desert, the Nile River, Serengeti wildlife, and Timbuktu!", clue: "Which continent has 54 countries, the Sahara Desert, and the Great Pyramids of Giza?" },
      fr: { name: "Afrique", stats: "54 pays · Sommet : Kilimandjaro (5 895 m)", fact: "🌍 Afrique — Le continent avec le plus de pays ! Abrite les pyramides de Gizeh, le désert du Sahara, le Nil, le Serengeti et Tombouctou !", clue: "Quel continent compte 54 pays, le désert du Sahara et les pyramides de Gizeh ?" }
    },
    as: {
      en: { name: "Asia", stats: "48 countries · Peak: Mt. Everest (8,849 m)", fact: "🌏 Asia — Earth's largest & most populated continent! Home to Mount Everest, the Great Wall, giant pandas, and the inventions of paper, printing, and the compass!", clue: "Which largest continent is home to Mount Everest (8,849 m) and giant pandas?" },
      fr: { name: "Asie", stats: "48 pays · Sommet : mont Everest (8 849 m)", fact: "🌏 Asie — Le plus grand et plus peuplé continent ! Abrite le mont Everest, la Grande Muraille, les pandas géants et l'invention du papier et de la boussole !", clue: "Quel immense continent abrite le mont Everest (8 849 m) et les pandas géants ?" }
    },
    oc: {
      en: { name: "Oceania", stats: "14 countries · Great Barrier Reef", fact: "🦘 Oceania — Australia, New Zealand & Pacific Islands! Home to kangaroos, koalas, the Great Barrier Reef, and First Nations cultures over 60,000 years old!", clue: "Which continent region is home to Australia, kangaroos, and the Great Barrier Reef?" },
      fr: { name: "Océanie", stats: "14 pays · Grande Barrière de corail", fact: "🦘 Océanie — Australie, Nouvelle-Zélande et îles du Pacifique ! Abrite les kangourous, les koalas, la Grande Barrière de corail et des cultures vieilles de 60 000 ans !", clue: "Quelle région abrite l'Australie, les kangourous et la Grande Barrière de corail ?" }
    },
    an: {
      en: { name: "Antarctica", stats: "0 countries · ~40+ science bases", fact: "🧊 Antarctica — Earth's coldest, windiest, and driest continent (−89.2°C record)! Holds ~70% of Earth's fresh water as ice and is home to emperor penguins!", clue: "Which icy continent has zero permanent cities and holds 70% of Earth's fresh water?" },
      fr: { name: "Antarctique", stats: "0 pays · ~40+ bases scientifiques", fact: "🧊 Antarctique — Le continent le plus froid, venteux et sec (−89,2 °C record) ! Contient ~70 % de l'eau douce de la Terre et abrite les manchots empereurs !", clue: "Quel continent glacé n'a aucune ville permanente et contient 70 % de l'eau douce terrestre ?" }
    }
  };

  var PINS = [
    { id: "rockies", cont: "na", x: 112, y: 88, emo: "🍁", en: "🍁 Canadian Rockies & Niagara Falls — Towering glaciers, turquoise lakes, and 3,160 tonnes of water plunging every second!", fr: "🍁 Rocheuses canadiennes et chutes Niagara — Glaciers géants, lacs turquoise et 3 160 tonnes d'eau par seconde !" },
    { id: "machu", cont: "sa", x: 192, y: 262, emo: "🏔️", en: "🏔️ Machu Picchu (Peru) — A breathtaking 15th-century Inca citadel perched 2,430 m high in the Andes Mountains!", fr: "🏔️ Machu Picchu (Pérou) — Une incroyable cité inca du XVe siècle perchée à 2 430 m dans les Andes !" },
    { id: "eiffel", cont: "eu", x: 368, y: 92, emo: "🗼", en: "🗼 Eiffel Tower (Paris) — Built in 1889 out of 18,038 iron parts; it grows up to 15 cm taller in summer heat!", fr: "🗼 Tour Eiffel (Paris) — Construite en 1889 avec 18 038 pièces de fer ; elle grandit de 15 cm en été avec la chaleur !" },
    { id: "giza", cont: "af", x: 422, y: 158, emo: "🔺", en: "🔺 Great Pyramid of Giza (Egypt) — Built ~4,500 years ago from 2.3 million stone blocks; tallest human structure for 3,800 years!", fr: "🔺 Grande Pyramide de Gizeh (Égypte) — Bâtie il y a ~4 500 ans avec 2,3 millions de blocs de pierre !" },
    { id: "everest", cont: "as", x: 562, y: 146, emo: "⛰️", en: "⛰️ Mount Everest (Himalayas) — Earth's highest mountain above sea level at 8,849 m, still growing ~4 mm each year!", fr: "⛰️ Mont Everest (Himalaya) — Le plus haut sommet de la Terre (8 849 m), qui grandit encore d'environ 4 mm par an !" },
    { id: "reef", cont: "oc", x: 678, y: 266, emo: "🐠", en: "🐠 Great Barrier Reef (Australia) — Over 2,300 km long: the largest living structure on Earth, visible from space!", fr: "🐠 Grande Barrière de corail (Australie) — Plus de 2 300 km de long : la plus grande structure vivante sur Terre !" },
    { id: "pole", cont: "an", x: 380, y: 372, emo: "🐧", en: "🐧 South Pole Research Station — Scientists study Antarctica's ice cores to read 800,000 years of Earth's ancient climate!", fr: "🐧 Station du pôle Sud — Les scientifiques analysent la glace pour lire 800 000 ans d'histoire du climat terrestre !" }
  ];

  var TXT = {
    en: {
      modeExplore: "🗺️ Explore Atlas & Landmarks",
      modeQuiz: "🧭 Where in the World? Quiz",
      promptStart: "Tap any continent OR landmark pin (🍁 🏔️ 🗼 🔺 ⛰️ 🐠 🐧) to explore! ({n}/7 continents)",
      allExplored: " 🏆 ALL 7 CONTINENTS EXPLORED! ⭐ Star earned!",
      quizPrompt: "🧭 Clue ({n}/4): {clue}",
      quizRight: "✅ Correct! That's {name}!",
      quizWrong: "❌ That's {name} — try another continent for this clue!",
      quizWin: "🏆 WORLD EXPLORER MASTER! 4/4 clues solved! ⭐ Star earned!"
    },
    fr: {
      modeExplore: "🗺️ Explorer l'atlas et les merveilles",
      modeQuiz: "🧭 Où sur la Terre ? Quiz",
      promptStart: "Clique sur un continent OU une merveille (🍁 🏔️ 🗼 🔺 ⛰️ 🐠 🐧) pour explorer ! ({n}/7 continents)",
      allExplored: " 🏆 LES 7 CONTINENTS EXPLORÉS ! ⭐ Étoile gagnée !",
      quizPrompt: "🧭 Indice ({n}/4) : {clue}",
      quizRight: "✅ Bravo ! C'est bien {name} !",
      quizWrong: "❌ Ça c'est {name} — essaie un autre continent pour cet indice !",
      quizWin: "🏆 MAÎTRE EXPLORATEUR DU MONDE ! 4/4 indices réussis ! ⭐ Étoile gagnée !"
    }
  };
  var T = function () { return TXT[isFr() ? "fr" : "en"]; };

  var modeExploreBtn = document.getElementById("world-mode-explore");
  var modeQuizBtn = document.getElementById("world-mode-quiz");
  var infoEl = document.getElementById("world-info");
  var pinsGroup = document.getElementById("world-pins");

  var mode = "explore";
  var seen = {};
  var lastKey = null;
  var lastPin = null;
  var quizKeys = ["na", "sa", "eu", "af", "as", "oc", "an"];
  var quizTarget = "af";
  var quizScore = 0;
  var quizFb = "";

  function pickNextQuiz() {
    var next = quizKeys[Math.floor(Math.random() * quizKeys.length)];
    if (next === quizTarget) next = quizKeys[(quizKeys.indexOf(next) + 1) % quizKeys.length];
    quizTarget = next;
  }

  function renderPins() {
    if (!pinsGroup) return;
    pinsGroup.innerHTML = "";
    PINS.forEach(function (pin) {
      var g = document.createElementNS("http://www.w3.org/2000/svg", "g");
      g.setAttribute("data-pin", pin.id);
      g.style.cursor = "pointer";
      var c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      c.setAttribute("cx", pin.x);
      c.setAttribute("cy", pin.y);
      c.setAttribute("r", "14");
      c.setAttribute("fill", "#ffffff");
      c.setAttribute("stroke", "#1e293b");
      c.setAttribute("stroke-width", "2");
      var tx = document.createElementNS("http://www.w3.org/2000/svg", "text");
      tx.setAttribute("x", pin.x);
      tx.setAttribute("y", pin.y + 5);
      tx.setAttribute("font-size", "14");
      tx.setAttribute("text-anchor", "middle");
      tx.textContent = pin.emo;
      g.appendChild(c);
      g.appendChild(tx);
      pinsGroup.appendChild(g);
    });
  }

  function updateSvgLabels() {
    var lang = isFr() ? "fr" : "en";
    Object.keys(CONTINENTS).forEach(function (k) {
      var lbl = document.getElementById("lbl-" + k);
      if (lbl) lbl.textContent = CONTINENTS[k][lang].name;
    });
  }

  function updateUI() {
    var lang = isFr() ? "fr" : "en";
    var tr = T();
    updateSvgLabels();
    if (modeExploreBtn) {
      modeExploreBtn.textContent = tr.modeExplore;
      modeExploreBtn.classList.toggle("active", mode === "explore");
    }
    if (modeQuizBtn) {
      modeQuizBtn.textContent = tr.modeQuiz;
      modeQuizBtn.classList.toggle("active", mode === "quiz");
    }

    if (mode === "quiz") {
      if (quizScore >= 4) {
        infoEl.textContent = tr.quizWin;
      } else {
        var clue = CONTINENTS[quizTarget][lang].clue;
        infoEl.textContent = (quizFb ? quizFb + " — " : "") + tr.quizPrompt.replace("{n}", quizScore).replace("{clue}", clue);
      }
      return;
    }

    var cnt = Object.keys(seen).length;
    var extra = cnt === 7 ? tr.allExplored : "";
    if (lastPin) {
      infoEl.textContent = lastPin[lang] + " (" + cnt + "/7)" + extra;
    } else if (lastKey) {
      var c = CONTINENTS[lastKey][lang];
      infoEl.textContent = c.fact + " [" + c.stats + "] (" + cnt + "/7)" + extra;
    } else {
      infoEl.textContent = tr.promptStart.replace("{n}", cnt);
    }
  }

  svg.addEventListener("click", function (e) {
    var pinEl = e.target.closest("[data-pin]");
    if (pinEl && mode === "explore") {
      var pid = pinEl.getAttribute("data-pin");
      var found = PINS.filter(function (p) { return p.id === pid; })[0];
      if (found) {
        lastPin = found;
        lastKey = found.cont;
        seen[found.cont] = true;
        if (Object.keys(seen).length === 7 && window.HodderNet) {
          window.HodderNet.markStar("world-explorer");
          if (window.HodderNet.celebrate) window.HodderNet.celebrate();
        }
        updateUI();
      }
      return;
    }

    var g = e.target.closest("[data-cont]");
    if (!g) return;
    var k = g.getAttribute("data-cont");
    svg.querySelectorAll("[data-cont] path").forEach(function (p) { p.setAttribute("stroke-width", "3"); });
    var path = g.querySelector("path");
    if (path) path.setAttribute("stroke-width", "6");

    var lang = isFr() ? "fr" : "en";
    if (mode === "quiz") {
      if (quizScore < 4) {
        if (k === quizTarget) {
          quizScore += 1;
          quizFb = T().quizRight.replace("{name}", CONTINENTS[k][lang].name);
          if (quizScore >= 4 && window.HodderNet) {
            window.HodderNet.markStar("world-explorer");
            if (window.HodderNet.celebrate) window.HodderNet.celebrate();
          } else {
            pickNextQuiz();
          }
        } else {
          quizFb = T().quizWrong.replace("{name}", CONTINENTS[k][lang].name);
        }
        updateUI();
      }
      return;
    }

    lastPin = null;
    lastKey = k;
    seen[k] = true;
    if (Object.keys(seen).length === 7 && window.HodderNet) {
      window.HodderNet.markStar("world-explorer");
      if (window.HodderNet.celebrate) window.HodderNet.celebrate();
    }
    updateUI();
  });

  if (modeExploreBtn) modeExploreBtn.addEventListener("click", function () { mode = "explore"; updateUI(); });
  if (modeQuizBtn) modeQuizBtn.addEventListener("click", function () { mode = "quiz"; quizScore = 0; quizFb = ""; pickNextQuiz(); updateUI(); });
  window.addEventListener("hoddernet:langchange", updateUI);

  renderPins();
  updateUI();
})();
