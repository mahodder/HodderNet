/* HodderNet Kindness Ripple Effect Garden (100% Offline, Bilingual EN / FR-CA) */
(function () {
  var canvas = document.getElementById("kind-canvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");

  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };

  var ACTIONS = [
    { en: "📚 Help pick up dropped books", fr: "📚 Aider à ramasser des livres", emo: "🌸" },
    { en: "🎮 Invite someone sitting alone", fr: "🎮 Inviter quelqu'un qui est seul", emo: "🌻" },
    { en: "💌 Write a thank-you note", fr: "💌 Écrire un mot de merci", emo: "🌷" },
    { en: "🎧 Share a calm break tip", fr: "🎧 Partager un truc calme", emo: "🌺" },
    { en: "👏 Cheer for a friend's project", fr: "👏 Encourager le projet d'un ami", emo: "🌼" }
  ];

  var QUESTS = {
    en: [
      "💌 Real-Life Kindness Quest: Tell someone in your family ONE specific thing you appreciate about them today!",
      "🧹 Real-Life Kindness Quest: Do one tiny helpful chore (like putting away shoes or tidying a table) without being asked!",
      "😊 Real-Life Kindness Quest: Give a genuine compliment to a friend, sibling, or teacher about something they worked hard on!",
      "🎨 Real-Life Kindness Quest: Draw a mini thank-you card or pixel sprite for someone you care about!"
    ],
    fr: [
      "💌 Défi gentillesse : Dis à quelqu'un de ta famille UNE chose précise que tu apprécies chez lui ou elle aujourd'hui !",
      "🧹 Défi gentillesse : Fais une petite tâche utile (ranger des souliers ou la table) sans qu'on te le demande !",
      "😊 Défi gentillesse : Fais un vrai compliment à un ami, un frère, une sœur ou un prof sur un effort qu'il a fait !",
      "🎨 Défi gentillesse : Dessine une mini carte de merci pour quelqu'un que tu aimes !"
    ]
  };

  var actBar = document.getElementById("kind-actions");
  var btnQuest = document.getElementById("kind-quest");
  var infoEl = document.getElementById("kind-info");

  var state = {
    ripples: [],
    flowers: [],
    count: 0,
    starred: false,
    msg: ""
  };

  function sendRipple(act) {
    var x = 90 + Math.random() * (canvas.width - 180);
    var y = 80 + Math.random() * (canvas.height - 130);
    state.ripples.push({ x: x, y: y, r: 8, alpha: 0.95 });
    state.flowers.push({ x: x, y: y, emo: act.emo, s: 0.1 });
    if (state.flowers.length > 24) state.flowers.shift();
    state.count += 1;

    var fr = isFr();
    var extra = "";
    if (state.count >= 5 && !state.starred) {
      state.starred = true;
      if (window.HodderNet && window.HodderNet.markStar) {
        window.HodderNet.markStar("kindness");
        if (window.HodderNet.celebrate) window.HodderNet.celebrate();
      }
      extra = fr ? " 🏆 JARDIN DE GENTILLESSE ! ⭐ Étoile gagnée !" : " 🏆 KINDNESS GARDEN BLOOMED! ⭐ Star earned!";
    }
    state.msg = (fr ? "💛 Onde de gentillesse #" + state.count + " ! " : "💛 Kindness Ripple #" + state.count + "! ") + (fr ? act.fr : act.en) + extra;
    updateUI();
  }

  function updateUI() {
    var fr = isFr();
    if (actBar) {
      actBar.innerHTML = "";
      ACTIONS.forEach(function (a) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "game-pill";
        b.textContent = fr ? a.fr : a.en;
        b.addEventListener("click", function () { sendRipple(a); });
        actBar.appendChild(b);
      });
    }
    if (btnQuest) btnQuest.textContent = fr ? "🎲 Idée de gentillesse réelle !" : "🎲 Real-Life Kindness Quest!";
    if (infoEl) {
      infoEl.textContent = state.msg || (fr
        ? "💛 Choisis 5 gestes de gentillesse pour faire fleurir tout le jardin et gagner une ⭐ étoile !"
        : "💛 Tap 5 kindness actions above to spread golden ripples across the neighborhood garden for a ⭐ Star!");
    }
  }

  if (btnQuest) {
    btnQuest.addEventListener("click", function () {
      var list = QUESTS[isFr() ? "fr" : "en"];
      state.msg = list[Math.floor(Math.random() * list.length)];
      updateUI();
    });
  }
  window.addEventListener("hoddernet:langchange", updateUI);

  function draw() {
    var W = canvas.width, H = canvas.height;
    /* Warm sky & meadow that brightens as kindness grows! */
    var glow = Math.min(1, state.count / 6);
    ctx.fillStyle = glow > 0.5 ? "#bae6fd" : "#cbd5e1";
    ctx.fillRect(0, 0, W, 62);
    ctx.fillStyle = glow > 0.5 ? "#4ade80" : "#86efac";
    ctx.fillRect(0, 62, W, H - 62);

    /* Sun brightening */
    ctx.fillStyle = "#fde047";
    ctx.beginPath(); ctx.arc(W - 55, 32, 16 + glow * 8, 0, Math.PI * 2); ctx.fill();

    /* Expanding golden kindness ripples */
    for (var i = state.ripples.length - 1; i >= 0; i--) {
      var rp = state.ripples[i];
      rp.r += 3.2;
      rp.alpha *= 0.965;
      ctx.strokeStyle = "rgba(250, 204, 21, " + rp.alpha + ")";
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2); ctx.stroke();
      if (rp.alpha < 0.04) state.ripples.splice(i, 1);
    }

    /* Blooming flowers */
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    state.flowers.forEach(function (fl) {
      fl.s += (1 - fl.s) * 0.12;
      ctx.font = Math.round(28 * fl.s) + "px system-ui";
      ctx.fillText(fl.emo, fl.x, fl.y);
    });

    requestAnimationFrame(draw);
  }

  updateUI();
  requestAnimationFrame(draw);
})();
