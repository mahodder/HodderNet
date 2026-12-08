/* HodderNet Empathy "Walk in Their Shoes" Perspective Lab (100% Offline, Bilingual EN / FR-CA) */
(function () {
  var root = document.getElementById("emp-scene");
  if (!root) return;

  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };

  var SCENES = [
    {
      en: {
        title: "Scene 1: The Loud Birthday Party 🎈",
        p1Name: "😄 Alex (Loves Noise)",
        p1Thought: "💭 'Yay! Loud music, balloons popping, and 20 people shouting — this is SO exciting!'",
        p2Name: "🎧 Sam (Sensitive Ears)",
        p2Thought: "💭 'Whoa, my ears hurt and my brain feels overloaded — I'm not mad at Alex, I just need 5 quiet minutes in the hallway!'",
        lesson: "🤝 Empathy Insight: Two kids can be at the EXACT same party and feel completely differently! Asking 'Need a quiet break?' is a superpower."
      },
      fr: {
        title: "Scène 1 : La fête d'anniversaire bruyante 🎈",
        p1Name: "😄 Alex (Adore le bruit)",
        p1Thought: "💭 « Youpi ! Musique forte, ballons qui éclatent et 20 amis qui crient — c'est TROP amusant ! »",
        p2Name: "🎧 Sam (Oreilles sensibles)",
        p2Thought: "💭 « Ouf, mes oreilles font mal et mon cerveau est surchargé — je ne suis pas fâché, j'ai juste besoin de 5 minutes au calme ! »",
        lesson: "🤝 Empathie : Deux enfants peuvent vivre la MÊME fête de façon très différente ! Demander « Veux-tu une pause calme ? » est un superpouvoir."
      }
    },
    {
      en: {
        title: "Scene 2: The Knocked-Over LEGO Tower 🧱",
        p1Name: "😢 Maya (Builder)",
        p1Thought: "💭 'I worked on that castle for an hour! Seeing it smash makes my chest feel hot and sad!'",
        p2Name: "😳 Leo (Tripped)",
        p2Thought: "💭 'Oh no! My shoe caught the rug and I tripped by accident! I feel terrible and worried Maya thinks I did it on purpose!'",
        lesson: "🤝 Empathy Insight: Separating an ACCIDENT from someone's BIG FEELINGS helps both friends apologize and rebuild together!"
      },
      fr: {
        title: "Scène 2 : La tour LEGO renversée 🧱",
        p1Name: "😢 Maya (Constructrice)",
        p1Thought: "💭 « J'ai bâti ce château pendant une heure ! Le voir tomber me rend tellement triste et fâchée ! »",
        p2Name: "😳 Léo (A trébuché)",
        p2Thought: "💭 « Oh non ! Mon soulier a accroché le tapis par accident ! Je me sens mal et j'ai peur que Maya croie que c'est exprès ! »",
        lesson: "🤝 Empathie : Distinguer un ACCIDENT des GROSSES ÉMOTIONS aide les deux amis à s'excuser et reconstruire ensemble !"
      }
    },
    {
      en: {
        title: "Scene 3: The Quiet New Kid at Recess 🏫",
        p1Name: "⚽ Jordan (Playing Tag)",
        p1Thought: "💭 'Maybe the new kid wants to sit alone — I don't want to bother them.'",
        p2Name: "🙂 Priya (New Student)",
        p2Thought: "💭 'I really want to play tag, I'm just nervous because I don't know anyone's name or the rules yet!'",
        lesson: "🤝 Empathy Insight: A simple low-pressure invite ('Hey, want to join next round, or just watch?') makes someone's whole week!"
      },
      fr: {
        title: "Scène 3 : La nouvelle élève à la récréation 🏫",
        p1Name: "⚽ Jordan (Joue à la tague)",
        p1Thought: "💭 « Peut-être que la nouvelle veut rester seule — je ne veux pas la déranger. »",
        p2Name: "🙂 Priya (Nouvelle élève)",
        p2Thought: "💭 « J'aimerais tellement jouer, mais je suis nerveuse parce que je ne connais encore personne ni les règles ! »",
        lesson: "🤝 Empathie : Une simple invitation douce (« Veux-tu jouer au prochain tour ou juste regarder ? ») illumine toute une journée !"
      }
    }
  ];

  var navBar = document.getElementById("emp-nav");
  var lensBar = document.getElementById("emp-lens");
  var infoEl = document.getElementById("emp-info");

  var state = { sIdx: 0, who: 0, seen: {}, starred: false };

  function markSeen() {
    state.seen[state.sIdx + ":" + state.who] = true;
    if (Object.keys(state.seen).length >= 4 && !state.starred) {
      state.starred = true;
      if (window.HodderNet && window.HodderNet.markStar) {
        window.HodderNet.markStar("empathy");
        if (window.HodderNet.celebrate) window.HodderNet.celebrate();
      }
    }
  }

  function updateUI() {
    var fr = isFr();
    var lang = fr ? "fr" : "en";
    var sc = SCENES[state.sIdx][lang];
    markSeen();

    if (navBar) {
      navBar.innerHTML = "";
      SCENES.forEach(function (item, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "game-pill" + (i === state.sIdx ? " active" : "");
        b.textContent = (fr ? "Scène " : "Scene ") + (i + 1);
        b.addEventListener("click", function () { state.sIdx = i; state.who = 0; updateUI(); });
        navBar.appendChild(b);
      });
    }
    if (lensBar) {
      lensBar.innerHTML = "";
      [sc.p1Name, sc.p2Name].forEach(function (nm, idx) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "surprise-btn";
        b.style.opacity = state.who === idx ? "1" : "0.65";
        b.textContent = "👓 " + nm;
        b.addEventListener("click", function () { state.who = idx; updateUI(); });
        lensBar.appendChild(b);
      });
    }

    root.innerHTML =
      '<div style="font-weight:800;font-size:1.1rem;margin-bottom:8px">' + sc.title + '</div>' +
      '<div class="periodic-detail" style="font-size:1.05rem;padding:14px">' +
        (state.who === 0 ? sc.p1Thought : sc.p2Thought) +
      '</div>';

    if (infoEl) {
      var extra = state.starred
        ? (fr ? " 🏆 SUPERPOUVOIR D'EMPATHIE ! ⭐ Étoile gagnée !" : " 🏆 EMPATHY SUPERPOWER! ⭐ Star earned!")
        : (" (" + Object.keys(state.seen).length + "/4 ⭐)");
      infoEl.textContent = sc.lesson + extra;
    }
  }

  window.addEventListener("hoddernet:langchange", updateUI);
  updateUI();
})();
