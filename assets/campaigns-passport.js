/* HodderNet v3.0: Interactive Mission Campaigns & Explorer Passport / Rank System
   100% Offline, Bilingual EN / FR-CA, Zero External Dependencies */
(function () {
  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };

  function readJson(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }

  var CAMPAIGNS = [
    {
      id: "mars",
      emoji: "🚀",
      en: {
        title: "Mars Colony Architect",
        medal: "🚀 Mars Architect",
        desc: "Launch into orbit, power a clean solar colony grid, balance a living bio-dome, and decode deep-space signals!"
      },
      fr: {
        title: "Architecte de colonie sur Mars",
        medal: "🚀 Architecte Mars",
        desc: "Décolle en orbite, alimente un réseau électrique propre, équilibre un biodôme vivant et déchiffre des signaux !"
      },
      steps: [
        { slug: "rocket-launch-sim", en: "1. Rocket Orbit", fr: "1. Orbite fusée" },
        { slug: "energy-power-grid", en: "2. Power Grid", fr: "2. Réseau électrique" },
        { slug: "ecosystem-food-web", en: "3. Bio-Dome Web", fr: "3. Écosystème" },
        { slug: "world-war-codebreakers", en: "4. Decode Signal", fr: "4. Décrypter signal" }
      ]
    },
    {
      id: "ocean",
      emoji: "🌊",
      en: {
        title: "Deep-Earth & Ocean Expedition",
        medal: "🌊 Abyssal Explorer",
        desc: "Pilot a titanium sub to the Mariana Trench, trigger tectonic plates, explore DNA traits, and engineer storms!"
      },
      fr: {
        title: "Expédition Océan et Terre profonde",
        medal: "🌊 Explorateur abyssal",
        desc: "Pilote un sous-marin dans la fosse des Mariannes, teste la tectonique, explore l'ADN et crée des tempêtes !"
      },
      steps: [
        { slug: "ocean-depth-lab", en: "1. Deep-Sea Sub", fr: "1. Sous-marin" },
        { slug: "volcanoes", en: "2. Plate Tectonics", fr: "2. Volcans" },
        { slug: "dna-genetics-lab", en: "3. DNA Genetics", fr: "3. Génétique ADN" },
        { slug: "weather", en: "4. Storm Lab", fr: "4. Labo météo" }
      ]
    },
    {
      id: "retro",
      emoji: "🎮",
      en: {
        title: "Retro Game Creator Studio",
        medal: "🎮 Arcade Architect",
        desc: "Animate a 16×16 pixel hero, compose an 8-bit chiptune theme, wire a CPU half-adder, and code glowing fractals!"
      },
      fr: {
        title: "Studio Créateur de jeux rétro",
        medal: "🎮 Architecte Arcade",
        desc: "Anime un héros 16×16 en pixels, compose une musique 8 bits, câble un additionneur CPU et code des fractales !"
      },
      steps: [
        { slug: "pixel-art-studio", en: "1. Pixel Hero", fr: "1. Héros pixel" },
        { slug: "chiptune-synth", en: "2. 8-Bit Music", fr: "2. Musique 8 bits" },
        { slug: "redstone-logic", en: "3. CPU Logic", fr: "3. Portes CPU" },
        { slug: "turtle-fractals", en: "4. Turtle Fractals", fr: "4. Fractales" }
      ]
    },
    {
      id: "brain",
      emoji: "🧠",
      en: {
        title: "Brain Superpower Academy",
        medal: "🧠 Mind Master",
        desc: "Build your Brain Owner's Manual, master calm sensory tools, conquer side-quests, and decode real-life friendships!"
      },
      fr: {
        title: "Académie des superpouvoirs du cerveau",
        medal: "🧠 Maître du cerveau",
        desc: "Crée ton manuel du cerveau, maîtrise les outils sensoriels calmes, découpe tes quêtes et décode l'amitié !"
      },
      steps: [
        { slug: "amazing-brains", en: "1. Brain Manual", fr: "1. Manuel cerveau" },
        { slug: "sensory-superpowers", en: "2. Calm Lab", fr: "2. Labo calme" },
        { slug: "focus-executive-skills", en: "3. Mission Control", fr: "3. Contrôle quêtes" },
        { slug: "friendship-decoder", en: "4. Friendship", fr: "4. Décodeur social" }
      ]
    },
    {
      id: "time",
      emoji: "⏳",
      en: {
        title: "Time Traveler's Quest",
        medal: "⏳ Time Traveler",
        desc: "Carve a Pharaoh's Cartouche in Egypt, master Roman numerals, engrave Viking runes, and scale the Ancient Wonders!"
      },
      fr: {
        title: "Quête du voyageur dans le temps",
        medal: "⏳ Voyageur du temps",
        desc: "Grave un cartouche en Égypte, maîtrise les chiffres romains, grave des runes vikings et mesure les merveilles antiques !"
      },
      steps: [
        { slug: "ancient-egypt", en: "1. Hieroglyphs", fr: "1. Hiéroglyphes" },
        { slug: "ancient-rome", en: "2. Roman Numerals", fr: "2. Chiffres romains" },
        { slug: "vikings", en: "3. Viking Runes", fr: "3. Runes vikings" },
        { slug: "ancient-wonders", en: "4. Ancient Wonders", fr: "4. Merveilles" }
      ]
    },
    {
      id: "wildlife",
      emoji: "🦖",
      en: {
        title: "Wildlife Ranger Expedition",
        medal: "🦖 Wildlife Ranger",
        desc: "Dig up Dinosaur fossils, build a living Coral Reef, watch Butterfly Metamorphosis, and protect Endangered species!"
      },
      fr: {
        title: "Expédition Garde-parc de la nature",
        medal: "🦖 Garde-parc",
        desc: "Déterre des fossiles de dinosaures, bâtis un récif corallien, observe le monarque et protège les espèces menacées !"
      },
      steps: [
        { slug: "dinosaurs", en: "1. Fossil Dig", fr: "1. Fossiles" },
        { slug: "ocean-creatures", en: "2. Coral Reef", fr: "2. Récif corallien" },
        { slug: "bugs", en: "3. Metamorphosis", fr: "3. Métamorphose" },
        { slug: "endangered", en: "4. Ranger Mission", fr: "4. Espèces menacées" }
      ]
    },
    {
      id: "earth",
      emoji: "🔬",
      en: {
        title: "Earth & Elements Explorer",
        medal: "🔬 Master Geologist",
        desc: "Trigger volcanic eruptions, test Mohs mineral hardness, melt extreme elements, and zoom into invisible microbes!"
      },
      fr: {
        title: "Explorateur de la Terre et des éléments",
        medal: "🔬 Maître géologue",
        desc: "Déclenche des volcans, teste la dureté de Mohs, fais fondre des éléments extrêmes et zoome au microscope !"
      },
      steps: [
        { slug: "volcanoes", en: "1. Volcano Lab", fr: "1. Volcans" },
        { slug: "rocks-minerals", en: "2. Mohs Scale", fr: "2. Échelle Mohs" },
        { slug: "periodic-elements", en: "3. Extreme Elements", fr: "3. Éléments" },
        { slug: "microbes-worlds", en: "4. Microscope", fr: "4. Microscope" }
      ]
    },
    {
      id: "hero",
      emoji: "💛",
      en: {
        title: "Community Kindness Hero",
        medal: "💛 Community Hero",
        desc: "Switch perspectives with the Empathy Lens, bloom a Kindness Garden, build a super-team, and sort recycling!"
      },
      fr: {
        title: "Héros de la communauté",
        medal: "💛 Héros gentillesse",
        desc: "Change de point de vue en Empathie, fais fleurir la Gentillesse, forme une équipe et trie le recyclage !"
      },
      steps: [
        { slug: "empathy", en: "1. Empathy Lens", fr: "1. Empathie" },
        { slug: "kindness", en: "2. Kindness Garden", fr: "2. Gentillesse" },
        { slug: "teamwork", en: "3. Teamwork Crew", fr: "3. Équipe" },
        { slug: "recycling", en: "4. Recycling Belt", fr: "4. Recyclage" }
      ]
    }
  ];

  var RANKS = [
    { min: 0, emo: "🌱", en: "Curious Cadet", fr: "Cadet curieux" },
    { min: 5, emo: "🔭", en: "Trailblazing Scout", fr: "Éclaireur intrépide" },
    { min: 15, emo: "⚙️", en: "Junior Inventor", fr: "Jeune inventeur" },
    { min: 30, emo: "🧪", en: "Chief Scientist", fr: "Scientifique en chef" },
    { min: 50, emo: "🚀", en: "Master Architect", fr: "Maître architecte" },
    { min: 75, emo: "🌌", en: "Galactic Polymath", fr: "Polymathe galactique" }
  ];

  function getProgress() {
    var progObj = readJson("hoddernet-progress", { visited: [], stars: [] });
    var stars = readJson("hoddernet-stars", {});
    var visited = readJson("hoddernet-visited", {});
    if (progObj && Array.isArray(progObj.stars)) {
      progObj.stars.forEach(function (s) { stars[s] = true; });
    }
    if (progObj && Array.isArray(progObj.visited)) {
      progObj.visited.forEach(function (v) { visited[v] = true; });
    }
    var starCount = Object.keys(stars).filter(function (k) { return stars[k]; }).length;
    var visCount = Object.keys(visited).filter(function (k) { return visited[k]; }).length;
    var totalSites = document.querySelectorAll(".tile[data-slug]").length || 90;

    var medals = [];
    CAMPAIGNS.forEach(function (c) {
      var doneCount = c.steps.filter(function (st) { return !!stars[st.slug]; }).length;
      if (doneCount === c.steps.length) medals.push(c);
    });

    /* Bonus: each completed campaign adds +3 rank points toward higher Explorer Ranks! */
    var rankScore = starCount + medals.length * 3;
    var rank = RANKS[0], nextRank = RANKS[1];
    for (var i = 0; i < RANKS.length; i++) {
      if (rankScore >= RANKS[i].min) {
        rank = RANKS[i];
        nextRank = RANKS[i + 1] || null;
      }
    }
    return {
      stars: stars,
      visited: visited,
      starCount: starCount,
      visCount: visCount,
      totalSites: totalSites,
      medals: medals,
      rankScore: rankScore,
      rank: rank,
      nextRank: nextRank
    };
  }

  function renderCampaigns() {
    var listEl = document.getElementById("campaigns-list");
    var summaryEl = document.getElementById("campaigns-summary");
    if (!listEl) return;

    var prog = getProgress();
    var lang = isFr() ? "fr" : "en";
    var fr = isFr();

    if (summaryEl) {
      summaryEl.textContent = fr
        ? ("🏅 Médailles de campagne : " + prog.medals.length + " / " + CAMPAIGNS.length + " · Rang : " + prog.rank.emo + " " + prog.rank.fr)
        : ("🏅 Campaign Medals Earned: " + prog.medals.length + " / " + CAMPAIGNS.length + " · Rank: " + prog.rank.emo + " " + prog.rank.en);
    }

    listEl.innerHTML = "";
    /* Daily Featured Lab Spotlight (100% offline, deterministic by calendar date) */
    var allSites = window.HODDERNET_SITES || [];
    if (allSites.length) {
      var d = new Date();
      var daySeed = d.getFullYear() * 372 + (d.getMonth() + 1) * 31 + d.getDate();
      var spot = allSites[daySeed % allSites.length];
      var frTitles = (window.HODDERNET_FR && window.HODDERNET_FR.siteTitles) || {};
      var spotTitle = (fr && frTitles[spot.slug]) ? frTitles[spot.slug] : spot.title;
      var spotDone = !!prog.stars[spot.slug];
      var dailyCard = document.createElement("div");
      dailyCard.className = "campaign-card" + (spotDone ? " complete" : "");
      dailyCard.innerHTML =
        '<div class="campaign-head">' +
          '<strong>📅 ' + (fr ? "Labo vedette du jour : " : "Featured Lab of the Day: ") + spot.emoji + " " + spotTitle + '</strong>' +
          '<span class="campaign-badge">' + (spotDone ? "⭐ " + (fr ? "Réussi !" : "Completed!") : (fr ? "Défi du jour" : "Daily Pick")) + '</span>' +
        '</div>' +
        '<div style="margin-top:8px;text-align:right">' +
          '<a class="surprise-btn wn-link" href="sites/' + spot.slug + '/index.html">' + (fr ? "▶️ Ouvrir le labo du jour →" : "▶️ Try Today's Lab →") + '</a>' +
        '</div>';
      listEl.appendChild(dailyCard);
    }
    CAMPAIGNS.forEach(function (c) {
      var doneCount = c.steps.filter(function (st) { return !!prog.stars[st.slug]; }).length;
      var complete = doneCount === c.steps.length;
      var nextStep = c.steps.filter(function (st) { return !prog.stars[st.slug]; })[0] || c.steps[0];
      var pct = Math.round((doneCount / c.steps.length) * 100);

      var card = document.createElement("div");
      card.className = "campaign-card" + (complete ? " complete" : "");

      var stepsHtml = c.steps.map(function (st) {
        var starred = !!prog.stars[st.slug];
        var vis = !!prog.visited[st.slug];
        var icon = starred ? "⭐" : (vis ? "👀" : "⬜");
        var cls = "campaign-step" + (starred ? " done" : "");
        return '<a class="' + cls + '" href="sites/' + st.slug + '/index.html">' + icon + " " + st[lang] + "</a>";
      }).join('<span class="campaign-arrow">→</span>');

      var btnLabel = complete
        ? (fr ? "🏆 Campagne terminée ! Rejouer" : "🏆 Campaign Complete! Replay")
        : (fr ? ("▶️ Lancer : " + nextStep.fr + " →") : ("▶️ Next Mission: " + nextStep.en + " →"));

      card.innerHTML =
        '<div class="campaign-head">' +
          '<strong>' + c.emoji + " " + c[lang].title + '</strong>' +
          '<span class="campaign-badge">' + (complete ? ("🏅 " + c[lang].medal) : (doneCount + " / " + c.steps.length + " ⭐")) + '</span>' +
        '</div>' +
        '<p class="campaign-desc">' + c[lang].desc + '</p>' +
        '<div class="mastery-bar" style="margin:6px 0 8px"><div class="mastery-fill" style="width:' + pct + '%"></div></div>' +
        '<div class="campaign-steps">' + stepsHtml + '</div>' +
        '<div style="margin-top:8px;text-align:right">' +
          '<a class="surprise-btn wn-link" href="sites/' + nextStep.slug + '/index.html">' + btnLabel + '</a>' +
        '</div>';
      listEl.appendChild(card);
    });
  }

  function renderPassport() {
    var slot = document.getElementById("profile-passport-slot");
    if (!slot) return;
    var prog = getProgress();
    var lang = isFr() ? "fr" : "en";
    var fr = isFr();

    var nextTxt = prog.nextRank
      ? (fr
          ? ("Prochain rang (" + prog.nextRank.emo + " " + prog.nextRank.fr + ") dans " + Math.max(1, prog.nextRank.min - prog.rankScore) + " pts ⭐")
          : ("Next rank (" + prog.nextRank.emo + " " + prog.nextRank.en + ") in " + Math.max(1, prog.nextRank.min - prog.rankScore) + " ⭐ pts"))
      : (fr ? "🌌 RANG MAXIMUM ATTEINT !" : "🌌 MAX EXPLORER RANK ACHIEVED!");

    var stampsHtml = CAMPAIGNS.map(function (c) {
      var earned = prog.medals.indexOf(c) !== -1;
      return '<span class="passport-stamp' + (earned ? " earned" : "") + '">' +
        (earned ? "🏅 " : "🔒 ") + c[lang].medal + '</span>';
    }).join("");

    slot.innerHTML =
      '<div class="passport-rank-box">' +
        '<div class="passport-rank-title">' +
          '<strong>🛂 ' + (fr ? "Passeport d'explorateur · Rang : " : "Explorer Passport · Rank: ") + prog.rank.emo + " " + prog.rank[lang] + '</strong>' +
          '<span style="font-size:0.84rem;opacity:0.85">' + nextTxt + '</span>' +
        '</div>' +
        '<div class="passport-stamps">' + stampsHtml + '</div>' +
      '</div>';

    /* Enhance the printable certificate preview with Rank & Campaign Medals */
    var cert = document.getElementById("prof-cert-preview");
    if (cert && !cert.querySelector(".cert-passport-extra")) {
      var extra = document.createElement("div");
      extra.className = "cert-passport-extra";
      extra.style.marginTop = "8px";
      extra.style.fontSize = "0.9rem";
      extra.innerHTML =
        "<strong>" + (fr ? "Rang officiel : " : "Official Rank: ") + prog.rank.emo + " " + prog.rank[lang] + "</strong> · " +
        (fr ? "Médailles de campagne : " : "Campaign Medals: ") + prog.medals.length + "/" + CAMPAIGNS.length;
      cert.appendChild(extra);
    }
  }

  /* Wire #tool-campaigns button & #modal-campaigns */
  var campBtn = document.getElementById("tool-campaigns");
  var campModal = document.getElementById("modal-campaigns");
  if (campBtn && campModal) {
    campBtn.addEventListener("click", function () {
      renderCampaigns();
      campModal.classList.add("open");
      var closeBtn = campModal.querySelector(".modal-close");
      if (closeBtn) closeBtn.focus();
    });
    campModal.addEventListener("click", function (e) {
      if (e.target === campModal || e.target.closest(".modal-close")) {
        campModal.classList.remove("open");
      }
    });
  }

  var profBtn = document.getElementById("tool-profile");
  if (profBtn) {
    profBtn.addEventListener("click", function () {
      setTimeout(renderPassport, 40);
    });
  }

  function updateBtnCounts() {
    var prog = getProgress();
    if (campBtn) {
      var fr = isFr();
      campBtn.textContent = (fr ? "🗺️ Campagnes (" : "🗺️ Campaigns (") + prog.medals.length + "/" + CAMPAIGNS.length + ")";
    }
  }

  document.addEventListener("hoddernet:langchange", function () {
    updateBtnCounts();
    renderCampaigns();
    renderPassport();
  });

  document.addEventListener("DOMContentLoaded", function () {
    updateBtnCounts();
    renderCampaigns();
    renderPassport();
  });
})();
