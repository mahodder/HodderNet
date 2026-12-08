/* HodderNet In-App 100% Offline Animated Kids Tour (EN <-> fr-CA, Voiceover + Gentle Music + Captions) */
(function () {
  var btn = document.getElementById("tool-tour");
  var modal = document.getElementById("modal-tour");
  var cvs = document.getElementById("tour-canvas");
  if (!btn || !modal || !cvs) return;

  var ctx = cvs.getContext("2d");
  var titleEl = document.getElementById("tour-step-title");
  var capEl = document.getElementById("tour-caption");
  var progEl = document.getElementById("tour-prog");
  var playBtn = document.getElementById("tour-play");
  var prevBtn = document.getElementById("tour-prev");
  var nextBtn = document.getElementById("tour-next");
  var voBtn = document.getElementById("tour-vo");
  var musBtn = document.getElementById("tour-mus");

  var isFr = function () { return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr"; };
  var isMuted = function () {
    try { return localStorage.getItem("hoddernet-sfx") === "off"; } catch (e) { return false; }
  };

  var SLIDES = [
    {
      bg: ["#2e1065", "#4c1d95"],
      en: { t: "1/8 · 🌈 Welcome to HodderNet!", c: "Your super-safe, 100% offline playground with 90 awesome mini-sites — zero ads, zero logins, and no internet needed!" },
      fr: { t: "1/8 · 🌈 Bienvenue sur HodderNet !", c: "Ton terrain de jeu 100 % hors ligne et sécuritaire avec 90 mini-sites géniaux — zéro pub, zéro compte et sans internet !" }
    },
    {
      bg: ["#0c4a6e", "#0284c7"],
      en: { t: "2/8 · 🌐 7 Worlds + Canadian French!", c: "Explore Science, Space, Coding, History, Animals, Math & Art! Tap ⭐ To Explore to find new places, or 🌐 EN / FR anytime!" },
      fr: { t: "2/8 · 🌐 7 mondes + Français canadien !", c: "Explore Sciences, Espace, Code, Histoire, Animaux, Maths et Art ! Touche ⭐ À explorer ou 🌐 EN / FR n'importe quand !" }
    },
    {
      bg: ["#020617", "#1e1b4b"],
      en: { t: "3/8 · 🕳️ 90 Hands-On Interactive Labs!", c: "Every single mini-site has its own interactive lab! Bend light around a Black Hole, dive to the Mariana Trench, or use a Microscope!" },
      fr: { t: "3/8 · 🕳️ 90 labos interactifs !", c: "Chaque mini-site possède son propre labo ! Courbe la lumière d'un trou noir, plonge en sous-marin ou observe au microscope !" }
    },
    {
      bg: ["#500724", "#be185d"],
      en: { t: "4/8 · 🎨 Paint, Animate & Save PNG!", c: "Paint glowing mandalas & Warhol Pop-Art, carve Egyptian Hieroglyphs or Viking Runes, and tap 📸 Save PNG to keep your art!" },
      fr: { t: "4/8 · 🎨 Peins, anime et enregistre en PNG !", c: "Peins des mandalas et du Pop-Art Warhol, grave des hiéroglyphes ou des runes vikings, et touche 📸 Enregistrer PNG !" }
    },
    {
      bg: ["#064e3b", "#059669"],
      en: { t: "5/8 · ⚛️ Fun Toolbox & 216-Question Trivia Boss!", c: "Open the Fun Toolbox anytime: explore all 118 Elements, spin 1,216 Wild Facts, or challenge the 216-question Trivia Boss!" },
      fr: { t: "5/8 · ⚛️ Boîte à outils et 216 questions de quiz !", c: "Ouvre la boîte à outils : explore les 118 éléments, découvre 1 216 faits fous ou affronte le Défi quiz de 216 questions !" }
    },
    {
      bg: ["#312e81", "#6d28d9"],
      en: { t: "6/8 · 🗺️ 8 Story Campaigns & Passport!", c: "Earn gold ⭐ stars across 8 Story Campaigns like Mars Colony & Time Traveler, try the Daily Featured Lab, and print your Certificate!" },
      fr: { t: "6/8 · 🗺️ 8 campagnes et Passeport d'explorateur !", c: "Gagne des ⭐ étoiles dans 8 campagnes comme Colonie sur Mars et Voyageur du temps, essaie le Labo du jour et imprime ton certificat !" }
    },
    {
      bg: ["#0f172a", "#0f766e"],
      en: { t: "7/8 · 🌬️ Cozy Themes, 1-Tap Mute & Calm Corner!", c: "Switch to Space Dark Mode, tap 🔇 Mute for quiet play, or open the Calm Corner for guided box breathing anytime!" },
      fr: { t: "7/8 · 🌬️ Thèmes doux, Muet 1-clic et Coin calme !", c: "Passe au mode Espace sombre, touche 🔇 Sons pour jouer en silence ou ouvre le Coin calme pour respirer en carré !" }
    },
    {
      bg: ["#431407", "#ea580c"],
      en: { t: "8/8 · 🚀 Ready to Start Your Adventure?", c: "90 interactive labs, 1,216 facts, 100% offline! Close this tour, tap any tile, and start exploring HodderNet!" },
      fr: { t: "8/8 · 🚀 Prêt pour ton aventure ?", c: "90 labos interactifs, 1 216 faits, 100 % hors ligne ! Ferme cette visite, touche une tuile et explore HodderNet !" }
    }
  ];

  var idx = 0, playing = false, voOn = true, musOn = true, open = false;
  var t0 = 0, autoTimer = null, musTimer = null, ac = null, rafId = null;

  function stopSpeech() {
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
  }

  function speakCurrent() {
    stopSpeech();
    if (!voOn || !open || isMuted()) return;
    try {
      if (!window.speechSynthesis) return;
      var fr = isFr();
      var s = SLIDES[idx][fr ? "fr" : "en"];
      var u = new SpeechSynthesisUtterance(s.c);
      u.lang = fr ? "fr-CA" : "en-US";
      u.rate = 0.98;
      u.pitch = 1.05;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  var NOTES = [523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 392.0];
  var noteStep = 0;
  function playNote() {
    if (!musOn || !open || !playing || isMuted()) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === "suspended") ac.resume();
      var o = ac.createOscillator(), g = ac.createGain();
      o.type = "sine";
      o.frequency.value = NOTES[noteStep % NOTES.length];
      noteStep++;
      g.gain.setValueAtTime(0.045, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0008, ac.currentTime + 0.45);
      o.connect(g); g.connect(ac.destination);
      o.start(); o.stop(ac.currentTime + 0.48);
    } catch (e) {}
  }

  function startMusic() {
    if (musTimer) clearInterval(musTimer);
    musTimer = setInterval(playNote, 520);
  }
  function stopMusic() {
    if (musTimer) { clearInterval(musTimer); musTimer = null; }
  }

  function scheduleNext() {
    if (autoTimer) clearTimeout(autoTimer);
    if (!playing || !open) return;
    autoTimer = setTimeout(function () {
      if (idx < SLIDES.length - 1) {
        idx++;
        updateSlide(true);
      } else {
        playing = false;
        stopMusic();
        updateControls();
      }
    }, 11500);
  }

  function updateControls() {
    var fr = isFr();
    playBtn.textContent = playing ? (fr ? "⏸️ Pause" : "⏸️ Pause") : (fr ? "▶️ Lire" : "▶️ Play");
    prevBtn.textContent = fr ? "⬅️ Précédent" : "⬅️ Back";
    nextBtn.textContent = fr ? "Suivant ➡️" : "Next ➡️";
    voBtn.textContent = (voOn ? "🗣️ " : "🔇 ") + (fr ? (voOn ? "Voix : OUI" : "Voix : NON") : (voOn ? "Voice: ON" : "Voice: OFF"));
    musBtn.textContent = (musOn ? "🎵 " : "🔇 ") + (fr ? (musOn ? "Musique : OUI" : "Musique : NON") : (musOn ? "Music: ON" : "Music: OFF"));
  }

  function updateSlide(doSpeak) {
    var fr = isFr(), s = SLIDES[idx][fr ? "fr" : "en"];
    titleEl.textContent = s.t;
    capEl.textContent = s.c;
    progEl.style.width = Math.round(((idx + 1) / SLIDES.length) * 100) + "%";
    updateControls();
    if (doSpeak) speakCurrent();
    if (playing) scheduleNext();
  }

  function drawFrame() {
    if (!open) return;
    t0 += 0.035;
    var W = cvs.width, H = cvs.height, sl = SLIDES[idx];
    var g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, sl.bg[0]); g.addColorStop(1, sl.bg[1]);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

    ctx.textAlign = "center";
    if (idx === 0) {
      var tiles = ["🚀", "🦕", "🎨", "⚛️", "🏺", "🌊", "🎵", "🧠"];
      tiles.forEach(function (em, i) {
        var x = 80 + (i % 4) * 160;
        var y = 95 + Math.floor(i / 4) * 130 + Math.sin(t0 * 2 + i) * 10;
        ctx.fillStyle = "rgba(255,255,255,0.16)";
        ctx.beginPath(); ctx.arc(x, y, 42, 0, Math.PI * 2); ctx.fill();
        ctx.font = "38px sans-serif"; ctx.fillText(em, x, y + 14);
      });
    } else if (idx === 1) {
      var cats = ["🧱", "🔬", "🏛️", "🔢", "🦁", "🎨", "💛"];
      cats.forEach(function (em, i) {
        var a = t0 * 0.7 + (i * Math.PI * 2) / cats.length;
        ctx.font = "34px sans-serif";
        ctx.fillText(em, W / 2 + Math.cos(a) * 190, H / 2 + Math.sin(a) * 95 + 12);
      });
      ctx.fillStyle = "#fde047"; ctx.font = "bold 30px sans-serif";
      ctx.fillText(Math.sin(t0 * 1.4) > 0 ? "🌐 English" : "🇨🇦 Français (CA)", W / 2, H / 2 + 10);
    } else if (idx === 2) {
      // Swirling black hole + light rays
      for (var r = 90; r > 28; r -= 12) {
        ctx.strokeStyle = "rgba(251,146,60," + (0.2 + (90 - r) / 100) + ")";
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.ellipse(W / 2, H / 2, r * 1.35, r * 0.65, t0 * 0.4, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.fillStyle = "#000"; ctx.beginPath(); ctx.arc(W / 2, H / 2, 34, 0, Math.PI * 2); ctx.fill();
      ctx.font = "36px sans-serif";
      ctx.fillText("🔬", 120, 120 + Math.sin(t0 * 2) * 10);
      ctx.fillText("🌊", 520, 210 + Math.cos(t0 * 2) * 10);
    } else if (idx === 3) {
      // Spinning 8-way mandala + Save PNG
      ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(t0 * 0.4);
      var cols = ["#f43f5e", "#f59e0b", "#10b981", "#38bdf8", "#a855f7", "#ec4899", "#facc15", "#2dd4bf"];
      for (var k = 0; k < 8; k++) {
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = cols[k];
        ctx.beginPath(); ctx.ellipse(68, 0, 44, 16, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
      ctx.fillStyle = "#fff"; ctx.font = "bold 20px sans-serif";
      ctx.fillText("📸 Save PNG · 🏺 · 🛡️ · 🪓", W / 2, H - 24);
    } else if (idx === 4) {
      // Periodic Table + Dice + Trophy
      for (var p = 0; p < 12; p++) {
        ctx.fillStyle = "rgba(255,255,255," + (0.18 + 0.12 * Math.sin(t0 * 3 + p)) + ")";
        ctx.fillRect(90 + (p % 6) * 78, 70 + Math.floor(p / 6) * 78, 64, 64);
      }
      ctx.fillStyle = "#fde047"; ctx.font = "bold 26px sans-serif";
      ctx.fillText("⚛️ 118 Elements · 🎲 1,216 Facts · 🏆 216 Trivia", W / 2, 265);
    } else if (idx === 5) {
      // 4-step campaign trail + rocket
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 5; ctx.setLineDash([10, 8]);
      ctx.beginPath(); ctx.moveTo(95, 160); ctx.lineTo(545, 160); ctx.stroke(); ctx.setLineDash([]);
      [95, 245, 395, 545].forEach(function (x, i) {
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(x, 160, 26, 0, Math.PI * 2); ctx.fill();
        ctx.font = "28px sans-serif"; ctx.fillText(i === 3 ? "🏅" : "⭐", x, 170);
      });
      var rx = 95 + ((t0 * 65) % 450);
      ctx.font = "36px sans-serif"; ctx.fillText("🚀", rx, 110 + Math.sin(t0 * 4) * 6);
    } else if (idx === 6) {
      // Gentle Box Breathing orb
      var rad = 52 + Math.sin(t0 * 1.1) * 26;
      ctx.fillStyle = "rgba(45,212,191,0.32)";
      ctx.beginPath(); ctx.arc(W / 2, H / 2, rad + 22, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#2dd4bf";
      ctx.beginPath(); ctx.arc(W / 2, H / 2, rad, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#0f172a"; ctx.font = "bold 22px sans-serif";
      ctx.fillText(Math.sin(t0 * 1.1) > 0 ? "🌬️ Breathe In…" : "✨ Breathe Out…", W / 2, H / 2 + 8);
    } else {
      // Confetti celebration
      for (var c = 0; c < 28; c++) {
        var cx = (c * 73 + t0 * 40) % W;
        var cy = (c * 51 + t0 * 75) % H;
        ctx.fillStyle = ["#fde047", "#38bdf8", "#f472b6", "#4ade80"][c % 4];
        ctx.fillRect(cx, cy, 10, 10);
      }
      ctx.fillStyle = "#fff"; ctx.font = "bold 36px sans-serif";
      ctx.fillText("🌈 HodderNet · 90/90 Labs! ⭐", W / 2, H / 2 + 12);
    }
    rafId = requestAnimationFrame(drawFrame);
  }

  function closeModal() {
    open = false;
    playing = false;
    if (autoTimer) clearTimeout(autoTimer);
    stopSpeech();
    stopMusic();
    if (rafId) cancelAnimationFrame(rafId);
    modal.classList.remove("open");
  }

  btn.addEventListener("click", function () {
    open = true;
    idx = 0;
    playing = true;
    modal.classList.add("open");
    startMusic();
    updateSlide(true);
    drawFrame();
  });
  modal.addEventListener("click", function (e) {
    if (e.target === modal || e.target.closest(".modal-close")) closeModal();
  });
  playBtn.addEventListener("click", function () {
    playing = !playing;
    if (playing) { startMusic(); speakCurrent(); scheduleNext(); }
    else { if (autoTimer) clearTimeout(autoTimer); stopSpeech(); stopMusic(); }
    updateControls();
  });
  prevBtn.addEventListener("click", function () {
    idx = (idx - 1 + SLIDES.length) % SLIDES.length;
    updateSlide(true);
  });
  nextBtn.addEventListener("click", function () {
    idx = (idx + 1) % SLIDES.length;
    updateSlide(true);
  });
  voBtn.addEventListener("click", function () {
    voOn = !voOn;
    if (!voOn) stopSpeech(); else speakCurrent();
    updateControls();
  });
  musBtn.addEventListener("click", function () {
    musOn = !musOn;
    if (!musOn) stopMusic(); else if (playing) startMusic();
    updateControls();
  });
  document.addEventListener("hoddernet:langchange", function () {
    if (open) updateSlide(false);
  });
})();
