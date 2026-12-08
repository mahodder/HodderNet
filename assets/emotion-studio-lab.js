/* HodderNet Emotion Detective & Face Expression Studio (100% Offline, Bilingual EN / FR-CA) */
(function () {
  var canvas = document.getElementById("emo-canvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");

  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };

  var PRESETS = [
    { id: "happy", brow: 10, eye: 12, mouth: 26, en: "😊 Happy / Proud", fr: "😊 Joyeux / Fier", clueEn: "Relaxed eyes, lifted cheeks, big upward smile!", clueFr: "Yeux détendus, joues relevées, grand sourire !" },
    { id: "surprised", brow: 24, eye: 20, mouth: -2, open: true, en: "😮 Surprised", fr: "😮 Surpris", clueEn: "Eyebrows raised high, eyes wide open, round 'O' mouth!", clueFr: "Sourcils très hauts, yeux grands ouverts, bouche en « O » !" },
    { id: "frustrated", brow: -22, eye: 10, mouth: -20, en: "😠 Frustrated", fr: "😠 Frustré", clueEn: "Eyebrows angled inward, tense jaw, downward mouth!", clueFr: "Sourcils froncés vers le centre, mâchoire tendue !" },
    { id: "worried", brow: 14, eye: 16, mouth: -14, tilt: true, en: "😟 Worried / Overwhelmed", fr: "😟 Inquiet / Surchargé", clueEn: "Inner eyebrows lifted up in worry, wide eyes, downturned mouth!", clueFr: "Intérieur des sourcils relevé, yeux inquiets !" },
    { id: "calm", brow: 2, eye: 7, mouth: 10, en: "😌 Calm & Peaceful", fr: "😌 Calme et paisible", clueEn: "Soft half-relaxed eyelids, level eyebrows, gentle smile!", clueFr: "Paupières douces, sourcils détendus, léger sourire !" }
  ];

  var TXT = {
    en: {
      lBrow: "🤨 Eyebrows:",
      lEye: "👀 Eyes:",
      lMouth: "👄 Mouth:",
      quizOn: "🔬 Back to Face Builder",
      quizOff: "🕵️ Play Emotion Detective!",
      ask: "🕵️ Detective ({n}/4): Look at the eyebrows, eyes & mouth! Which emotion is this?",
      right: "✅ Great reading! {clue}",
      wrong: "🤔 Look closely at the eyebrows & mouth — try another!",
      win: "🏆 EMOTION DETECTIVE! 4/4 emotions decoded! ⭐ Star earned!",
      tip: "🎭 Slide Eyebrows, Eyes & Mouth to build expressions — or play 🕵️ Emotion Detective to earn a ⭐ Star!"
    },
    fr: {
      lBrow: "🤨 Sourcils :",
      lEye: "👀 Yeux :",
      lMouth: "👄 Bouche :",
      quizOn: "🔬 Retour au studio",
      quizOff: "🕵️ Jouer au Détective des émotions !",
      ask: "🕵️ Détective ({n}/4) : Observe les sourcils, les yeux et la bouche ! Quelle émotion est-ce ?",
      right: "✅ Bien observé ! {clue}",
      wrong: "🤔 Regarde bien les sourcils et la bouche — réessaie !",
      win: "🏆 DÉTECTIVE DES ÉMOTIONS ! 4/4 réussies ! ⭐ Étoile gagnée !",
      tip: "🎭 Ajuste Sourcils, Yeux et Bouche pour créer des visages — ou joue au 🕵️ Détective pour une ⭐ étoile !"
    }
  };
  var T = function () { return TXT[isFr() ? "fr" : "en"]; };

  var presetBar = document.getElementById("emo-presets");
  var slBrow = document.getElementById("emo-brow");
  var slEye = document.getElementById("emo-eye");
  var slMouth = document.getElementById("emo-mouth");
  var lBrow = document.getElementById("emo-brow-l");
  var lEye = document.getElementById("emo-eye-l");
  var lMouth = document.getElementById("emo-mouth-l");
  var btnQuiz = document.getElementById("emo-quiz");
  var infoEl = document.getElementById("emo-info");

  var state = {
    brow: 10, eye: 12, mouth: 26, open: false, tilt: false,
    quizMode: false,
    qIdx: 0,
    qScore: 0,
    fb: "",
    starred: false
  };

  function applyPreset(p) {
    state.brow = p.brow;
    state.eye = p.eye;
    state.mouth = p.mouth;
    state.open = !!p.open;
    state.tilt = !!p.tilt;
    if (slBrow) slBrow.value = state.brow;
    if (slEye) slEye.value = state.eye;
    if (slMouth) slMouth.value = state.mouth;
  }

  function updateUI() {
    var tr = T();
    var lang = isFr() ? "fr" : "en";
    if (lBrow) lBrow.textContent = tr.lBrow;
    if (lEye) lEye.textContent = tr.lEye;
    if (lMouth) lMouth.textContent = tr.lMouth;
    if (btnQuiz) { btnQuiz.textContent = state.quizMode ? tr.quizOn : tr.quizOff; btnQuiz.classList.toggle("active", state.quizMode); }

    if (presetBar) {
      presetBar.innerHTML = "";
      PRESETS.forEach(function (p, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "game-pill";
        b.textContent = p[lang];
        b.addEventListener("click", function () {
          if (state.quizMode) {
            if (state.qScore >= 4) return;
            var target = PRESETS[state.qIdx];
            if (p.id === target.id) {
              state.qScore += 1;
              state.fb = tr.right.replace("{clue}", isFr() ? target.clueFr : target.clueEn);
              if (state.qScore >= 4 && !state.starred) {
                state.starred = true;
                if (window.HodderNet && window.HodderNet.markStar) {
                  window.HodderNet.markStar("emotions");
                  if (window.HodderNet.celebrate) window.HodderNet.celebrate();
                }
              } else {
                state.qIdx = (state.qIdx + 1) % PRESETS.length;
                applyPreset(PRESETS[state.qIdx]);
              }
            } else {
              state.fb = tr.wrong;
            }
            updateUI();
          } else {
            applyPreset(p);
            state.fb = (isFr() ? p.clueFr : p.clueEn);
            updateUI();
          }
        });
        presetBar.appendChild(b);
      });
    }

    if (infoEl) {
      if (state.quizMode) {
        if (state.qScore >= 4) infoEl.textContent = tr.win;
        else infoEl.textContent = (state.fb ? state.fb + " — " : "") + tr.ask.replace("{n}", state.qScore);
      } else {
        infoEl.textContent = state.fb || tr.tip;
      }
    }
    drawFace();
  }

  function drawFace() {
    var W = canvas.width, H = canvas.height;
    var cx = W / 2, cy = H / 2;
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, W, H);

    /* Face circle */
    ctx.fillStyle = "#fde047";
    ctx.strokeStyle = "#ca8a04";
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(cx, cy, 92, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    /* Eyes */
    ctx.fillStyle = "#0f172a";
    ctx.beginPath();
    ctx.ellipse(cx - 32, cy - 14, 11, Math.max(4, state.eye), 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 32, cy - 14, 11, Math.max(4, state.eye), 0, 0, Math.PI * 2);
    ctx.fill();
    /* Eye shine */
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(cx - 29, cy - 18, 3.5, 0, Math.PI * 2);
    ctx.arc(cx + 35, cy - 18, 3.5, 0, Math.PI * 2);
    ctx.fill();

    /* Eyebrows */
    ctx.strokeStyle = "#78350f";
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    var by = cy - 42 - state.brow * 0.45;
    var innerDrop = state.tilt ? -8 : (state.brow < 0 ? 12 : -4);
    ctx.beginPath();
    ctx.moveTo(cx - 52, by);
    ctx.lineTo(cx - 16, by + innerDrop);
    ctx.moveTo(cx + 52, by);
    ctx.lineTo(cx + 16, by + innerDrop);
    ctx.stroke();

    /* Mouth */
    ctx.strokeStyle = "#78350f";
    ctx.lineWidth = 6;
    if (state.open) {
      ctx.fillStyle = "#78350f";
      ctx.beginPath(); ctx.ellipse(cx, cy + 40, 16, 20, 0, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.beginPath();
      ctx.moveTo(cx - 36, cy + 36);
      ctx.quadraticCurveTo(cx, cy + 36 + state.mouth * 1.4, cx + 36, cy + 36);
      ctx.stroke();
    }
  }

  if (slBrow) slBrow.addEventListener("input", function () { state.brow = Number(slBrow.value); state.open = false; state.tilt = false; drawFace(); });
  if (slEye) slEye.addEventListener("input", function () { state.eye = Number(slEye.value); drawFace(); });
  if (slMouth) slMouth.addEventListener("input", function () { state.mouth = Number(slMouth.value); state.open = false; drawFace(); });
  if (btnQuiz) btnQuiz.addEventListener("click", function () {
    state.quizMode = !state.quizMode;
    if (state.quizMode) { state.qScore = 0; state.qIdx = 1; state.fb = ""; applyPreset(PRESETS[state.qIdx]); }
    updateUI();
  });
  window.addEventListener("hoddernet:langchange", updateUI);

  updateUI();
})();
