/* HodderNet Five Senses & Brain-Trick Experiment Lab (4 Interactive Stations)
   100% Offline, Bilingual EN / FR-CA, Zero External Dependencies */
(function () {
  var illCanvas = document.getElementById("fs-ill-canvas");
  var aniCanvas = document.getElementById("fs-ani-canvas");
  if (!illCanvas || !aniCanvas) return;
  var ictx = illCanvas.getContext("2d");
  var actx = aniCanvas.getContext("2d");

  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };

  /* Low-latency Web Audio beep for Sound Reaction Test */
  var ac = null;
  function playBeep() {
    if (window.HodderNet && window.HodderNet.soundEnabled === false) return;
    try {
      if (!ac) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        ac = new AC({ latencyHint: "interactive" });
      }
      if (ac.state === "suspended") ac.resume();
      var osc = ac.createOscillator();
      var g = ac.createGain();
      osc.type = "sine";
      osc.frequency.value = 880;
      g.gain.setValueAtTime(0.22, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.18);
      osc.connect(g); g.connect(ac.destination);
      osc.start(); osc.stop(ac.currentTime + 0.19);
    } catch (e) {}
  }

  var TXT = {
    en: {
      tabs: ["👁️ Illusions", "⚡ Reaction Speed", "👅 Taste + Smell", "🐾 Animal Eyes"],
      illModes: { muller: "📏 Arrow Illusion", ebb: "🟠 Circle Size", stroop: "🎨 Stroop Words" },
      illSlider: "Adjust right side until both look EQUAL:",
      illReveal: "👀 Reveal Truth!",
      illTruth: "Truth: Left = {l}px, Your Right = {r}px (off by {d}px)! Outward/big surroundings trick your visual cortex!",
      stroopAsk: "Tap the INK COLOR (ignore what the word says!):",
      stroopRight: "✅ Fast brain! Score: {s}",
      stroopWrong: "❌ Brain tricked by reading! Try again!",
      rxSight: "👁️ Sight Flash Test",
      rxSound: "👂 Sound Beep Test",
      rxStart: "▶️ Start Reaction Test",
      rxWait: "⏳ Wait for the signal...",
      rxGoSight: "🟢 TAP NOW!",
      rxGoSound: "🔊 BEEP! TAP NOW!",
      rxEarly: "😅 Too early! Wait for the flash/beep and try again!",
      rxRes: "⚡ {ms} ms! ({rank}) · Best Sight: {bs} · Best Sound: {ba}",
      rxRank: function (ms) {
        if (ms < 190) return "🏎️ F1 Driver reflexes!";
        if (ms < 260) return "🚀 Super fast human!";
        if (ms < 360) return "👍 Solid human reflex!";
        return "🐢 Relaxed speed — try again!";
      },
      plugOn: "🤧 Nose: PLUGGED (Cold!)",
      plugOff: "👃 Nose: OPEN (Smelling!)",
      tastes: [["sweet", "🍯 Sweet"], ["salty", "🧂 Salty"], ["sour", "🍋 Sour"], ["bitter", "☕ Bitter"], ["umami", "🍄 Umami"]],
      aromas: [["berry", "🍓 Strawberry"], ["pizza", "🍕 Pizza"], ["mint", "🌿 Mint"], ["lemon", "🍋 Lemon"]],
      flavorOpen: "✨ FULL FLAVOR: Your tongue detects {t} AND your nose smells {a} — 80% of 'taste' is actually smell!",
      flavorPlug: "🤧 STUFFY NOSE: Your nose is blocked, so {a} disappears! Your tongue alone only feels: {t}!",
      animals: {
        human: { btn: "🧑 Human", desc: "🧑 HUMAN (RGB): 3 color cones (Red, Green, Blue) let us see ~10 million colors in daylight!" },
        dog: { btn: "🐶 Dog", desc: "🐶 DOG (2-Color): Dogs have Blue & Yellow cones (no Red!) — red flowers look brownish-yellow, but they spot movement super fast!" },
        bee: { btn: "🐝 Honeybee", desc: "🐝 HONEYBEE (Ultraviolet!): Bees see invisible UV light — flowers have glowing ultraviolet bullseyes pointing right to the nectar!" },
        viper: { btn: "🐍 Pit Viper", desc: "🐍 PIT VIPER (Infrared Heat!): Special heat pits let vipers 'see' warm-blooded mice glowing bright orange even in pitch darkness!" },
        bat: { btn: "🦇 Bat", desc: "🦇 BAT (Echolocation Sonar!): Bats paint a 3D map of pitch-black caves by listening to ultrasonic echoes bouncing off trees & moths!" }
      },
      starWon: " 🏆 SENSES SCIENTIST! ⭐ Star earned!"
    },
    fr: {
      tabs: ["👁️ Illusions", "⚡ Réflexes", "👅 Goût + Odorat", "🐾 Yeux d'animaux"],
      illModes: { muller: "📏 Flèches", ebb: "🟠 Cercles", stroop: "🎨 Mots Stroop" },
      illSlider: "Ajuste la droite jusqu'à ce que les deux semblent ÉGAUX :",
      illReveal: "👀 Révéler la vérité !",
      illTruth: "Vérité : Gauche = {l}px, Droite = {r}px (écart de {d}px) ! Le contexte autour trompe ton cerveau visuel !",
      stroopAsk: "Touche la COULEUR DE L'ENCRE (ignore le mot écrit !) :",
      stroopRight: "✅ Cerveau rapide ! Score : {s}",
      stroopWrong: "❌ Piégé par la lecture ! Réessaie !",
      rxSight: "👁️ Test Vue (Flash)",
      rxSound: "👂 Test Ouïe (Bip)",
      rxStart: "▶️ Lancer le test",
      rxWait: "⏳ Attends le signal...",
      rxGoSight: "🟢 CLIQUE MAINTENANT !",
      rxGoSound: "🔊 BIP ! CLIQUE !",
      rxEarly: "😅 Trop tôt ! Attends le signal et réessaie !",
      rxRes: "⚡ {ms} ms ! ({rank}) · Meilleur Vue : {bs} · Ouïe : {ba}",
      rxRank: function (ms) {
        if (ms < 190) return "🏎️ Réflexes de pilote F1 !";
        if (ms < 260) return "🚀 Humain super rapide !";
        if (ms < 360) return "👍 Bons réflexes !";
        return "🐢 Détendu — réessaie !";
      },
      plugOn: "🤧 Nez : BOUCHÉ (Rhume !)",
      plugOff: "👃 Nez : OUVERT",
      tastes: [["sweet", "🍯 Sucré"], ["salty", "🧂 Salé"], ["sour", "🍋 Acide"], ["bitter", "☕ Amer"], ["umami", "🍄 Umami"]],
      aromas: [["berry", "🍓 Fraise"], ["pizza", "🍕 Pizza"], ["mint", "🌿 Menthe"], ["lemon", "🍋 Citron"]],
      flavorOpen: "✨ SAVEUR COMPLÈTE : Ta langue goûte {t} ET ton nez sent {a} — 80 % du « goût » vient de l'odorat !",
      flavorPlug: "🤧 NEZ BOUCHÉ : L'arôme {a} disparaît ! Ta langue seule ne détecte que : {t} !",
      animals: {
        human: { btn: "🧑 Humain", desc: "🧑 HUMAIN (RVB) : 3 types de cônes (Rouge, Vert, Bleu) permettent de voir ~10 millions de couleurs !" },
        dog: { btn: "🐶 Chien", desc: "🐶 CHIEN (2 couleurs) : Voit le bleu et le jaune (pas le rouge !) — les fleurs rouges paraissent brun-jaune !" },
        bee: { btn: "🐝 Abeille", desc: "🐝 ABEILLE (Ultraviolet !) : Voit la lumière UV invisible — les fleurs brillent avec des cibles UV pointant vers le nectar !" },
        viper: { btn: "🐍 Vipère", desc: "🐍 VIPÈRE (Infrarouge !) : Des capteurs thermiques lui permettent de « voir » les souris chaudes briller dans le noir !" },
        bat: { btn: "🦇 Chauve-souris", desc: "🦇 CHAUVE-SOURIS (Écholocalisation !) : Cartographie le noir complet en écoutant l'écho de ses ultrasons !" }
      },
      starWon: " 🏆 SCIENTIFIQUE DES SENS ! ⭐ Étoile gagnée !"
    }
  };
  var T = function () { return TXT[isFr() ? "fr" : "en"]; };

  var tabBar = document.getElementById("fs-tabs");
  var panes = [
    document.getElementById("fs-pane-0"),
    document.getElementById("fs-pane-1"),
    document.getElementById("fs-pane-2"),
    document.getElementById("fs-pane-3")
  ];

  /* Station 1 refs */
  var illModesBar = document.getElementById("fs-ill-modes");
  var illSl = document.getElementById("fs-ill-sl");
  var illSlWrap = document.getElementById("fs-ill-sl-wrap");
  var illSlLbl = document.getElementById("fs-ill-sl-l");
  var illRevealBtn = document.getElementById("fs-ill-reveal");
  var stroopWrap = document.getElementById("fs-stroop-wrap");
  var stroopWord = document.getElementById("fs-stroop-word");
  var stroopBtns = document.getElementById("fs-stroop-btns");
  var illInfo = document.getElementById("fs-ill-info");

  /* Station 2 refs */
  var rxSightBtn = document.getElementById("fs-rx-sight");
  var rxSoundBtn = document.getElementById("fs-rx-sound");
  var rxPad = document.getElementById("fs-rx-pad");
  var rxInfo = document.getElementById("fs-rx-info");

  /* Station 3 refs */
  var tasteBar = document.getElementById("fs-tastes");
  var aromaBar = document.getElementById("fs-aromas");
  var plugBtn = document.getElementById("fs-plug");
  var flavInfo = document.getElementById("fs-flav-info");

  /* Station 4 refs */
  var aniBar = document.getElementById("fs-ani-bar");
  var aniInfo = document.getElementById("fs-ani-info");

  var state = {
    tab: 0,
    visited: { 0: true },
    starred: false,
    /* Illusions */
    illMode: "muller",
    illVal: 130,
    illRevealed: false,
    stroopScore: 0,
    stroopTarget: null,
    stroopFb: "",
    /* Reaction */
    rxMode: "sight", // sight | sound
    rxState: "idle", // idle | wait | go
    rxTimer: null,
    rxStart: 0,
    bestSight: null,
    bestSound: null,
    rxMsg: "",
    /* Flavor */
    tastes: { sweet: true },
    aroma: "berry",
    plugged: false,
    /* Animal Vision */
    animal: "human",
    t: 0
  };

  function markStation(idx) {
    state.visited[idx] = true;
    if (!state.starred && Object.keys(state.visited).length >= 3) {
      state.starred = true;
      if (window.HodderNet && window.HodderNet.markStar) {
        window.HodderNet.markStar("five-senses");
        if (window.HodderNet.celebrate) window.HodderNet.celebrate();
      }
    }
  }

  /* Stroop helper */
  var STROOP_COLS = [
    { id: "red", hex: "#ef4444", en: "RED", fr: "ROUGE" },
    { id: "blue", hex: "#3b82f6", en: "BLUE", fr: "BLEU" },
    { id: "green", hex: "#22c55e", en: "GREEN", fr: "VERT" },
    { id: "yellow", hex: "#eab308", en: "YELLOW", fr: "JAUNE" }
  ];
  function nextStroop() {
    var w = STROOP_COLS[Math.floor(Math.random() * 4)];
    var ink = STROOP_COLS[Math.floor(Math.random() * 4)];
    if (ink.id === w.id) ink = STROOP_COLS[(STROOP_COLS.indexOf(ink) + 1) % 4];
    state.stroopTarget = { word: w, ink: ink };
  }
  nextStroop();

  function updateUI() {
    var tr = T();
    var lang = isFr() ? "fr" : "en";
    var starTag = state.starred ? tr.starWon : "";

    if (tabBar) {
      tabBar.innerHTML = "";
      tr.tabs.forEach(function (lbl, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "game-pill" + (state.tab === i ? " active" : "");
        b.textContent = lbl;
        b.addEventListener("click", function () {
          state.tab = i;
          markStation(i);
          updateUI();
        });
        tabBar.appendChild(b);
      });
    }
    panes.forEach(function (p, i) { if (p) p.style.display = state.tab === i ? "" : "none"; });

    /* Station 1: Illusions */
    if (illModesBar) {
      illModesBar.innerHTML = "";
      ["muller", "ebb", "stroop"].forEach(function (m) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "game-pill" + (state.illMode === m ? " active" : "");
        b.textContent = tr.illModes[m];
        b.addEventListener("click", function () {
          state.illMode = m;
          state.illRevealed = false;
          state.illVal = m === "muller" ? 130 : 28;
          if (illSl) {
            illSl.min = m === "muller" ? 90 : 16;
            illSl.max = m === "muller" ? 210 : 46;
            illSl.value = state.illVal;
          }
          updateUI();
        });
        illModesBar.appendChild(b);
      });
    }
    var isStroop = state.illMode === "stroop";
    if (illCanvas) illCanvas.style.display = isStroop ? "none" : "";
    if (illSlWrap) illSlWrap.style.display = isStroop ? "none" : "";
    if (stroopWrap) stroopWrap.style.display = isStroop ? "" : "none";
    if (illSlLbl) illSlLbl.textContent = tr.illSlider;
    if (illRevealBtn) illRevealBtn.textContent = tr.illReveal;

    if (isStroop && stroopWord && stroopBtns) {
      stroopWord.textContent = state.stroopTarget.word[lang];
      stroopWord.style.color = state.stroopTarget.ink.hex;
      stroopBtns.innerHTML = "";
      STROOP_COLS.forEach(function (c) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "game-pill";
        b.textContent = c[lang];
        b.addEventListener("click", function () {
          if (c.id === state.stroopTarget.ink.id) {
            state.stroopScore += 1;
            state.stroopFb = tr.stroopRight.replace("{s}", state.stroopScore);
            nextStroop();
          } else {
            state.stroopFb = tr.stroopWrong;
          }
          updateUI();
        });
        stroopBtns.appendChild(b);
      });
      if (illInfo) illInfo.textContent = (state.stroopFb || tr.stroopAsk) + starTag;
    } else if (illInfo) {
      var targetPx = state.illMode === "muller" ? 150 : 30;
      if (state.illRevealed) {
        illInfo.textContent = tr.illTruth
          .replace("{l}", targetPx)
          .replace("{r}", state.illVal)
          .replace("{d}", Math.abs(state.illVal - targetPx)) + starTag;
      } else {
        illInfo.textContent = tr.illSlider + starTag;
      }
    }
    drawIllusion();

    /* Station 2: Reaction */
    if (rxSightBtn) { rxSightBtn.textContent = tr.rxSight; rxSightBtn.classList.toggle("active", state.rxMode === "sight"); }
    if (rxSoundBtn) { rxSoundBtn.textContent = tr.rxSound; rxSoundBtn.classList.toggle("active", state.rxMode === "sound"); }
    if (rxPad) {
      if (state.rxState === "idle") {
        rxPad.textContent = tr.rxStart;
        rxPad.style.background = "#1e293b";
        rxPad.style.color = "#ffffff";
      } else if (state.rxState === "wait") {
        rxPad.textContent = tr.rxWait;
        rxPad.style.background = "#b45309";
        rxPad.style.color = "#ffffff";
      } else {
        rxPad.textContent = state.rxMode === "sight" ? tr.rxGoSight : tr.rxGoSound;
        rxPad.style.background = "#16a34a";
        rxPad.style.color = "#ffffff";
      }
    }
    if (rxInfo) rxInfo.textContent = (state.rxMsg || (isFr() ? "Teste Vue vs Ouïe : le cerveau réagit souvent ~40 ms plus vite au son qu'à la vue !" : "Compare Sight vs. Sound: human brains react ~40 ms faster to sound than sight!")) + starTag;

    /* Station 3: Flavor Mixer */
    if (tasteBar) {
      tasteBar.innerHTML = "";
      tr.tastes.forEach(function (pair) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "game-pill" + (state.tastes[pair[0]] ? " active" : "");
        b.textContent = pair[1];
        b.addEventListener("click", function () {
          state.tastes[pair[0]] = !state.tastes[pair[0]];
          updateUI();
        });
        tasteBar.appendChild(b);
      });
    }
    if (aromaBar) {
      aromaBar.innerHTML = "";
      tr.aromas.forEach(function (pair) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "game-pill" + (state.aroma === pair[0] ? " active" : "");
        b.textContent = pair[1];
        b.addEventListener("click", function () { state.aroma = pair[0]; updateUI(); });
        aromaBar.appendChild(b);
      });
    }
    if (plugBtn) {
      plugBtn.textContent = state.plugged ? tr.plugOn : tr.plugOff;
      plugBtn.classList.toggle("active", state.plugged);
    }
    if (flavInfo) {
      var activeTastes = tr.tastes.filter(function (p) { return state.tastes[p[0]]; }).map(function (p) { return p[1]; });
      var tStr = activeTastes.length ? activeTastes.join(" + ") : (isFr() ? "rien" : "nothing");
      var aObj = tr.aromas.filter(function (p) { return p[0] === state.aroma; })[0];
      var aStr = aObj ? aObj[1] : "";
      flavInfo.textContent = (state.plugged ? tr.flavorPlug : tr.flavorOpen)
        .replace("{t}", tStr).replace("{a}", aStr) + starTag;
    }

    /* Station 4: Animal Eyes */
    if (aniBar) {
      aniBar.innerHTML = "";
      ["human", "dog", "bee", "viper", "bat"].forEach(function (k) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "game-pill" + (state.animal === k ? " active" : "");
        b.textContent = tr.animals[k].btn;
        b.addEventListener("click", function () { state.animal = k; updateUI(); });
        aniBar.appendChild(b);
      });
    }
    if (aniInfo) aniInfo.textContent = tr.animals[state.animal].desc + starTag;
  }

  /* Illusion Canvas drawing */
  function drawIllusion() {
    var W = illCanvas.width, H = illCanvas.height;
    ictx.fillStyle = "#0f172a";
    ictx.fillRect(0, 0, W, H);

    if (state.illMode === "muller") {
      var y1 = 80, y2 = 165, lx = 120;
      var len1 = 150, len2 = state.illVal;
      ictx.strokeStyle = "#38bdf8";
      ictx.lineWidth = 4;
      /* Top line with INWARD fins (looks longer!) */
      ictx.beginPath(); ictx.moveTo(lx, y1); ictx.lineTo(lx + len1, y1); ictx.stroke();
      ictx.strokeStyle = "#facc15";
      ictx.beginPath();
      ictx.moveTo(lx - 22, y1 - 20); ictx.lineTo(lx, y1); ictx.lineTo(lx - 22, y1 + 20);
      ictx.moveTo(lx + len1 + 22, y1 - 20); ictx.lineTo(lx + len1, y1); ictx.lineTo(lx + len1 + 22, y1 + 20);
      ictx.stroke();

      /* Bottom line with OUTWARD fins (looks shorter!) */
      ictx.strokeStyle = "#4ade80";
      ictx.beginPath(); ictx.moveTo(lx, y2); ictx.lineTo(lx + len2, y2); ictx.stroke();
      ictx.strokeStyle = "#facc15";
      ictx.beginPath();
      ictx.moveTo(lx + 22, y2 - 20); ictx.lineTo(lx, y2); ictx.lineTo(lx + 22, y2 + 20);
      ictx.moveTo(lx + len2 - 22, y2 - 20); ictx.lineTo(lx + len2, y2); ictx.lineTo(lx + len2 - 22, y2 + 20);
      ictx.stroke();

      if (state.illRevealed) {
        ictx.strokeStyle = "rgba(255,255,255,0.6)";
        ictx.setLineDash([5, 5]);
        ictx.lineWidth = 2;
        ictx.beginPath();
        ictx.moveTo(lx + len1, 40); ictx.lineTo(lx + len1, 200);
        ictx.stroke();
        ictx.setLineDash([]);
      }
    } else if (state.illMode === "ebb") {
      /* Left: 30px orange circle surrounded by BIG circles */
      var c1x = 175, c2x = 435, cy = 122;
      ictx.fillStyle = "#64748b";
      for (var i = 0; i < 6; i++) {
        var a = (i / 6) * Math.PI * 2;
        ictx.beginPath(); ictx.arc(c1x + Math.cos(a) * 74, cy + Math.sin(a) * 74, 30, 0, Math.PI * 2); ictx.fill();
      }
      ictx.fillStyle = "#f97316";
      ictx.beginPath(); ictx.arc(c1x, cy, 30, 0, Math.PI * 2); ictx.fill();

      /* Right: user-adjusted orange circle surrounded by TINY circles */
      ictx.fillStyle = "#64748b";
      for (var j = 0; j < 8; j++) {
        var b = (j / 8) * Math.PI * 2;
        ictx.beginPath(); ictx.arc(c2x + Math.cos(b) * 56, cy + Math.sin(b) * 56, 11, 0, Math.PI * 2); ictx.fill();
      }
      ictx.fillStyle = "#f97316";
      ictx.beginPath(); ictx.arc(c2x, cy, state.illVal, 0, Math.PI * 2); ictx.fill();

      if (state.illRevealed) {
        ictx.strokeStyle = "#ffffff";
        ictx.lineWidth = 2;
        ictx.setLineDash([4, 4]);
        ictx.beginPath(); ictx.arc(c2x, cy, 30, 0, Math.PI * 2); ictx.stroke();
        ictx.setLineDash([]);
      }
    }
  }

  /* Animal Vision Animated Canvas */
  function drawAnimalVision() {
    state.t += 0.04;
    if (state.tab !== 3) { requestAnimationFrame(drawAnimalVision); return; }
    var W = aniCanvas.width, H = aniCanvas.height;
    var mode = state.animal;

    if (mode === "bat") {
      actx.fillStyle = "#030712";
      actx.fillRect(0, 0, W, H);
      /* Pulsing cyan sonar rings from bat on left */
      var bx = 95, by = 120;
      for (var r = 0; r < 4; r++) {
        var rad = ((state.t * 55 + r * 110) % 440);
        actx.strokeStyle = "rgba(34, 211, 238, " + (1 - rad / 440) + ")";
        actx.lineWidth = 2.5;
        actx.beginPath(); actx.arc(bx, by, rad, -0.7, 0.7); actx.stroke();
      }
      actx.font = "30px system-ui";
      actx.fillText("🦇", bx - 15, by + 10);
      /* Glowing wireframe sonar targets (tree + flying moth) */
      var mx = 420 + Math.sin(state.t * 2) * 30, my = 115 + Math.cos(state.t * 3) * 20;
      actx.strokeStyle = "#22d3ee";
      actx.lineWidth = 2;
      actx.beginPath(); actx.arc(mx, my, 18, 0, Math.PI * 2); actx.stroke();
      actx.fillText("🦋", mx - 14, my + 10);
      actx.strokeRect(500, 70, 55, 130);
    } else if (mode === "viper") {
      /* Thermal Infrared: dark cold blue meadow, hot mouse & sun glow bright red-yellow! */
      actx.fillStyle = "#172554";
      actx.fillRect(0, 0, W, H);
      actx.fillStyle = "#1e3a8a";
      actx.fillRect(0, 165, W, 85);
      /* Warm mouse heat signature */
      var px = 310 + Math.sin(state.t * 1.4) * 90, py = 192;
      var hg = actx.createRadialGradient(px, py, 6, px, py, 52);
      hg.addColorStop(0, "#fef08a");
      hg.addColorStop(0.45, "#ef4444");
      hg.addColorStop(1, "rgba(239,68,68,0)");
      actx.fillStyle = hg;
      actx.beginPath(); actx.arc(px, py, 52, 0, Math.PI * 2); actx.fill();
      actx.font = "28px system-ui";
      actx.fillText("🐁", px - 14, py + 10);
    } else {
      /* Meadow for Human, Dog, Bee */
      actx.fillStyle = mode === "bee" ? "#312e81" : mode === "dog" ? "#60a5fa" : "#7dd3fc";
      actx.fillRect(0, 0, W, 165);
      actx.fillStyle = mode === "bee" ? "#1e40af" : mode === "dog" ? "#a3a355" : "#22c55e";
      actx.fillRect(0, 165, W, 85);

      /* Sun */
      actx.fillStyle = mode === "bee" ? "#c084fc" : "#fde047";
      actx.beginPath(); actx.arc(540, 48, 24, 0, Math.PI * 2); actx.fill();

      /* 3 Flowers (Red in Human, Yellow-Brown in Dog, Glowing UV Bullseye in Bee!) */
      [150, 300, 450].forEach(function (fx) {
        actx.strokeStyle = mode === "dog" ? "#78716c" : "#15803d";
        actx.lineWidth = 5;
        actx.beginPath(); actx.moveTo(fx, 195); actx.lineTo(fx, 130); actx.stroke();
        actx.fillStyle = mode === "dog" ? "#ca8a04" : mode === "bee" ? "#38bdf8" : "#ef4444";
        actx.beginPath(); actx.arc(fx, 122, 24, 0, Math.PI * 2); actx.fill();
        /* Center / UV Nectar Bullseye */
        actx.fillStyle = mode === "bee" ? "#f0abfc" : "#fde047";
        actx.beginPath(); actx.arc(fx, 122, mode === "bee" ? 13 : 8, 0, Math.PI * 2); actx.fill();
        if (mode === "bee") {
          actx.strokeStyle = "#e879f9";
          actx.lineWidth = 2;
          actx.beginPath(); actx.arc(fx, 122, 30 + Math.sin(state.t * 3) * 3, 0, Math.PI * 2); actx.stroke();
        }
      });

      /* Moving mouse */
      var mx2 = 280 + Math.sin(state.t * 1.4) * 90;
      actx.font = "28px system-ui";
      actx.fillText("🐁", mx2, 204);
    }

    requestAnimationFrame(drawAnimalVision);
  }

  /* Bind events */
  if (illSl) illSl.addEventListener("input", function () { state.illVal = Number(illSl.value); state.illRevealed = false; updateUI(); });
  if (illRevealBtn) illRevealBtn.addEventListener("click", function () { state.illRevealed = true; updateUI(); });
  if (rxSightBtn) rxSightBtn.addEventListener("click", function () { state.rxMode = "sight"; state.rxState = "idle"; clearTimeout(state.rxTimer); updateUI(); });
  if (rxSoundBtn) rxSoundBtn.addEventListener("click", function () { state.rxMode = "sound"; state.rxState = "idle"; clearTimeout(state.rxTimer); updateUI(); });
  if (rxPad) rxPad.addEventListener("click", function () {
    var tr = T();
    if (state.rxState === "idle") {
      state.rxState = "wait";
      updateUI();
      state.rxTimer = setTimeout(function () {
        state.rxState = "go";
        state.rxStart = performance.now();
        if (state.rxMode === "sound") playBeep();
        updateUI();
      }, 1200 + Math.random() * 2000);
    } else if (state.rxState === "wait") {
      clearTimeout(state.rxTimer);
      state.rxState = "idle";
      state.rxMsg = tr.rxEarly;
      updateUI();
    } else {
      var ms = Math.round(performance.now() - state.rxStart);
      state.rxState = "idle";
      if (state.rxMode === "sight") state.bestSight = state.bestSight ? Math.min(state.bestSight, ms) : ms;
      else state.bestSound = state.bestSound ? Math.min(state.bestSound, ms) : ms;
      state.rxMsg = tr.rxRes
        .replace("{ms}", ms)
        .replace("{rank}", tr.rxRank(ms))
        .replace("{bs}", state.bestSight ? state.bestSight + " ms" : "—")
        .replace("{ba}", state.bestSound ? state.bestSound + " ms" : "—");
      updateUI();
    }
  });
  if (plugBtn) plugBtn.addEventListener("click", function () { state.plugged = !state.plugged; updateUI(); });
  window.addEventListener("hoddernet:langchange", updateUI);

  updateUI();
  requestAnimationFrame(drawAnimalVision);
})();
