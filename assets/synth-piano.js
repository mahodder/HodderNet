/* HodderNet Offline Synth Piano & Melody Challenge v2.0 (Web Audio, Guided Songs, Recorder, Slow/Med/Fast, EN + fr-CA) */
(function () {
  var wrap = document.getElementById("piano-keys");
  var waveCv = document.getElementById("piano-wave");
  var statusEl = document.getElementById("piano-status");
  var dotsEl = document.getElementById("melody-dots");
  var startBtn = document.getElementById("melody-start");
  var replayBtn = document.getElementById("melody-replay");
  var recBtn = document.getElementById("piano-rec");
  var playRecBtn = document.getElementById("piano-play-rec");
  var voiceSel = document.getElementById("piano-voice");
  var speedSel = document.getElementById("piano-speed");
  var songSel = document.getElementById("piano-song");
  if (!wrap) return;

  function isFr() { return window.HODDERNET_LANG === "fr"; }

  var NOTES = [
    { n: "C4", fr: "Do",  k: "a", f: 261.63, col: "#f87171" },
    { n: "D4", fr: "Ré",  k: "s", f: 293.66, col: "#fb923c" },
    { n: "E4", fr: "Mi",  k: "d", f: 329.63, col: "#facc15" },
    { n: "F4", fr: "Fa",  k: "f", f: 349.23, col: "#4ade80" },
    { n: "G4", fr: "Sol", k: "g", f: 392.00, col: "#38bdf8" },
    { n: "A4", fr: "La",  k: "h", f: 440.00, col: "#818cf8" },
    { n: "B4", fr: "Si",  k: "j", f: 493.88, col: "#c084fc" },
    { n: "C5", fr: "Do5", k: "k", f: 523.25, col: "#f472b6" }
  ];

  var SONGS = {
    twinkle: { nameEn: "Twinkle Twinkle", nameFr: "Brille petite étoile", seq: [0, 0, 4, 4, 5, 5, 4, 3, 3, 2, 2, 1, 1, 0] },
    ode:     { nameEn: "Ode to Joy",      nameFr: "Hymne à la joie",      seq: [2, 2, 3, 4, 4, 3, 2, 1, 0, 0, 1, 2, 2, 1, 1] },
    mary:    { nameEn: "Mary's Lamb",     nameFr: "Marie a un petit agneau", seq: [2, 1, 0, 1, 2, 2, 2, 1, 1, 1, 2, 4, 4] },
    space:   { nameEn: "Space Fanfare",   nameFr: "Fanfare spatiale",     seq: [0, 4, 3, 2, 1, 7, 4, 3, 2, 1, 7, 4] }
  };

  var audioCtx = null;
  function getCtx() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!audioCtx) {
      try { audioCtx = new AC({ latencyHint: "interactive" }); } catch (e) { audioCtx = new AC(); }
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }
  function warmAudio() {
    var ctx = getCtx();
    if (!ctx) return;
    try {
      var buf = ctx.createBuffer(1, 1, 22050);
      var src = ctx.createBufferSource();
      src.buffer = buf;
      src.connect(ctx.destination);
      src.start(0);
    } catch (e) { /* ignore */ }
  }
  document.addEventListener("pointerdown", warmAudio, { once: true, passive: true });
  document.addEventListener("keydown", warmAudio, { once: true });

  function playTone(freq, durSec) {
    try {
      var ctx = getCtx();
      if (!ctx) return;
      var voice = (voiceSel && voiceSel.value) || "triangle";
      var now = ctx.currentTime;
      var dur = durSec || 0.48;
      var osc = ctx.createOscillator();
      var g = ctx.createGain();
      osc.type = voice;
      osc.frequency.setValueAtTime(freq, now);
      var peak = voice === "square" || voice === "sawtooth" ? 0.11 : 0.2;
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(peak, now + 0.004);
      g.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    } catch (e) { /* ignore */ }
  }

  function drawWave(freq, col) {
    if (!waveCv) return;
    var ctx = waveCv.getContext("2d");
    var w = waveCv.width, h = waveCv.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, w, h);
    var voice = (voiceSel && voiceSel.value) || "triangle";
    var cycles = Math.max(2, Math.round((freq / 261.63) * 3));
    ctx.strokeStyle = col || "#38bdf8";
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (var x = 0; x <= w; x++) {
      var t = (x / w) * cycles;
      var frac = t - Math.floor(t);
      var yVal = 0;
      if (voice === "sine") yVal = Math.sin(t * Math.PI * 2);
      else if (voice === "square") yVal = frac < 0.5 ? 0.85 : -0.85;
      else if (voice === "sawtooth") yVal = 2 * frac - 1;
      else yVal = frac < 0.5 ? (4 * frac - 1) : (3 - 4 * frac);
      var py = h / 2 - yVal * (h * 0.34);
      if (x === 0) ctx.moveTo(x, py);
      else ctx.lineTo(x, py);
    }
    ctx.stroke();
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "bold 12px sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(Math.round(freq) + " Hz · " + voice.toUpperCase(), w - 10, 18);
  }

  var btns = [];
  var mode = "free"; // "free" | "melody" | "song"
  var pattern = [];
  var inputPos = 0;
  var playingBack = false;
  var timers = [];

  // Recorder state
  var recording = false;
  var recStart = 0;
  var recEvents = [];

  function clearTimers() {
    timers.forEach(function (id) { clearTimeout(id); });
    timers = [];
  }

  function clearGuides() {
    btns.forEach(function (b) { b.classList.remove("guide"); });
  }

  function renderDots() {
    if (!dotsEl) return;
    if (mode === "free" || !pattern.length) { dotsEl.textContent = ""; return; }
    var out = "";
    for (var i = 0; i < pattern.length; i++) {
      out += i < inputPos ? "🟢 " : (i === inputPos ? "🟡 " : "⚪ ");
    }
    dotsEl.textContent = out.trim();
  }

  function flash(i, glowMs) {
    var b = btns[i];
    if (!b) return;
    b.classList.add("active");
    playTone(NOTES[i].f, 0.52);
    drawWave(NOTES[i].f, NOTES[i].col);
    setTimeout(function () { b.classList.remove("active"); }, glowMs || 380);
  }

  function getStepMs() {
    return speedSel ? Number(speedSel.value) : 920;
  }

  function playPattern() {
    clearTimers();
    playingBack = true;
    clearGuides();
    var stepMs = getStepMs();
    var glowMs = Math.round(stepMs * 0.62);
    statusEl.textContent = isFr()
      ? ("👂 Écoute bien... (Niveau " + pattern.length + " · " + pattern.length + " notes)")
      : ("👂 Listen closely... (Level " + pattern.length + " · " + pattern.length + " notes)");
    pattern.forEach(function (ni, step) {
      var id = setTimeout(function () {
        flash(ni, glowMs);
        if (step === pattern.length - 1) {
          var id2 = setTimeout(function () {
            playingBack = false;
            statusEl.textContent = isFr()
              ? ("🎹 À ton tour ! Répète les " + pattern.length + " notes.")
              : ("🎹 Your turn! Repeat the " + pattern.length + " notes.");
            renderDots();
          }, Math.round(stepMs * 0.72));
          timers.push(id2);
        }
      }, step * stepMs + 420);
      timers.push(id);
    });
  }

  function highlightSongNext() {
    clearGuides();
    if (mode === "song" && inputPos < pattern.length) {
      var targetBtn = btns[pattern[inputPos]];
      if (targetBtn) targetBtn.classList.add("guide");
    }
    renderDots();
  }

  function handleNote(i) {
    if (playingBack) return;
    flash(i, 320);

    if (recording) {
      recEvents.push({ i: i, t: Date.now() - recStart });
    }

    if (mode === "free") {
      var lbl = isFr() ? (NOTES[i].fr + " (" + NOTES[i].n + ")") : NOTES[i].n;
      statusEl.textContent = "🎵 " + lbl + " · " + Math.round(NOTES[i].f) + " Hz" + (recording ? (isFr() ? " (🔴 Enregistrement...)" : " (🔴 Recording...)") : "");
      return;
    }

    if (i === pattern[inputPos]) {
      inputPos++;
      if (mode === "song") {
        if (inputPos === pattern.length) {
          clearGuides();
          renderDots();
          if (window.HodderNet) {
            window.HodderNet.markStar("music");
            window.HodderNet.celebrate();
          }
          statusEl.textContent = isFr()
            ? "🎉 Bravo ! Tu as joué toute la chanson ! ⭐ Étoile gagnée !"
            : "🎉 Awesome! You played the whole song! ⭐ Star earned!";
          mode = "free";
          if (songSel) songSel.value = "";
        } else {
          highlightSongNext();
          statusEl.textContent = isFr()
            ? ("✨ Super ! Note " + inputPos + " / " + pattern.length + " — touche la touche dorée suivante !")
            : ("✨ Nice! Note " + inputPos + " / " + pattern.length + " — tap the next glowing key!");
        }
        return;
      }

      // Melody Challenge mode
      renderDots();
      if (inputPos === pattern.length) {
        var lvl = pattern.length;
        var extra = "";
        if (lvl >= 4 && window.HodderNet) {
          window.HodderNet.markStar("music");
          if (lvl === 4) window.HodderNet.celebrate();
          extra = isFr() ? " ⭐ Étoile gagnée !" : " ⭐ Star earned!";
        }
        statusEl.textContent = isFr()
          ? ("🎉 Niveau " + lvl + " réussi !" + extra + " Prochaine note en approche...")
          : ("🎉 Level " + lvl + " cleared!" + extra + " Next note coming up...");
        pattern.push(Math.floor(Math.random() * NOTES.length));
        inputPos = 0;
        timers.push(setTimeout(playPattern, 1150));
      }
    } else {
      if (mode === "song") {
        statusEl.textContent = isFr()
          ? "🎵 Presque ! Regarde la touche entourée d'or et réessaie !"
          : "🎵 Almost! Tap the golden glowing key!";
        return;
      }
      inputPos = 0;
      renderDots();
      statusEl.textContent = isFr()
        ? "😅 Oups, pas celle-là ! Clique sur 🔁 Réécouter ou réessaie depuis le début !"
        : "😅 Almost! Tap 🔁 Replay Pattern to hear it again, or try from note 1!";
    }
  }

  // Build piano keys
  wrap.innerHTML = "";
  NOTES.forEach(function (note, idx) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "piano-key";
    b.style.borderBottomColor = note.col;
    b.innerHTML = '<span>' + note.n + '</span><small>' + note.k.toUpperCase() + '</small>';
    b.addEventListener("pointerdown", function (e) {
      e.preventDefault();
      handleNote(idx);
    });
    wrap.appendChild(b);
    btns.push(b);
  });

  document.addEventListener("keydown", function (e) {
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.tagName === "SELECT")) return;
    var k = (e.key || "").toLowerCase();
    for (var i = 0; i < NOTES.length; i++) {
      if (NOTES[i].k === k) { handleNote(i); break; }
    }
  });

  if (startBtn) {
    startBtn.addEventListener("click", function () {
      clearTimers();
      clearGuides();
      mode = "melody";
      if (songSel) songSel.value = "";
      pattern = [Math.floor(Math.random() * NOTES.length), Math.floor(Math.random() * NOTES.length)];
      inputPos = 0;
      if (replayBtn) replayBtn.hidden = false;
      playPattern();
    });
  }
  if (replayBtn) {
    replayBtn.addEventListener("click", function () {
      if (mode === "melody" && !playingBack) {
        inputPos = 0;
        renderDots();
        playPattern();
      }
    });
  }
  if (songSel) {
    songSel.addEventListener("change", function () {
      clearTimers();
      clearGuides();
      var key = songSel.value;
      if (!key || !SONGS[key]) {
        mode = "free";
        pattern = [];
        renderDots();
        statusEl.textContent = isFr() ? "Mode libre ! Touche une note pour jouer." : "Free-play mode! Tap any key to jam.";
        return;
      }
      mode = "song";
      pattern = SONGS[key].seq.slice();
      inputPos = 0;
      if (replayBtn) replayBtn.hidden = true;
      highlightSongNext();
      var sName = isFr() ? SONGS[key].nameFr : SONGS[key].nameEn;
      statusEl.textContent = isFr()
        ? ("🎼 Chanson : " + sName + " — suis la touche dorée à ton rythme !")
        : ("🎼 Learn Song: " + sName + " — follow the golden key at your own pace!");
    });
  }
  if (recBtn) {
    recBtn.addEventListener("click", function () {
      if (!recording) {
        recording = true;
        recEvents = [];
        recStart = Date.now();
        mode = "free";
        clearGuides();
        renderDots();
        recBtn.textContent = isFr() ? "⏹️ Arrêter" : "⏹️ Stop Rec";
        if (playRecBtn) playRecBtn.hidden = true;
        statusEl.textContent = isFr() ? "🔴 Enregistrement en cours ! Joue ta mélodie..." : "🔴 Recording! Play your melody on the keys...";
      } else {
        recording = false;
        recBtn.textContent = isFr() ? "🔴 Enregistrer" : "🔴 Record";
        if (recEvents.length && playRecBtn) playRecBtn.hidden = false;
        statusEl.textContent = isFr()
          ? ("💾 Enregistré (" + recEvents.length + " notes) ! Clique sur ▶️ Réécouter !")
          : ("💾 Recorded " + recEvents.length + " notes! Hit ▶️ Play Recording to hear it!");
      }
    });
  }
  if (playRecBtn) {
    playRecBtn.addEventListener("click", function () {
      if (!recEvents.length || playingBack) return;
      clearTimers();
      playingBack = true;
      statusEl.textContent = isFr() ? "▶️ Lecture de ta mélodie..." : "▶️ Playing back your recording...";
      var baseT = recEvents[0].t;
      recEvents.forEach(function (ev, idx) {
        timers.push(setTimeout(function () {
          flash(ev.i, 360);
          if (idx === recEvents.length - 1) {
            timers.push(setTimeout(function () {
              playingBack = false;
              statusEl.textContent = isFr() ? "🎵 Lecture terminée !" : "🎵 Playback finished!";
            }, 420));
          }
        }, Math.max(0, ev.t - baseT) + 120));
      });
    });
  }

  /* 3-Slot Offline Melody Save / Load Gallery */
  var PIANO_SAVE_KEY = "hoddernet-piano-slots-v1";
  function readPianoSlots() {
    try { return JSON.parse(localStorage.getItem(PIANO_SAVE_KEY) || "{}"); } catch (e) { return {}; }
  }
  function writePianoSlots(obj) {
    try { localStorage.setItem(PIANO_SAVE_KEY, JSON.stringify(obj)); } catch (e) {}
  }
  var pSlotBar = document.createElement("div");
  pSlotBar.className = "game-controls";
  pSlotBar.style.marginTop = "6px";
  if (statusEl && statusEl.parentNode) statusEl.parentNode.insertBefore(pSlotBar, statusEl);

  function renderPianoSlots() {
    var slots = readPianoSlots();
    var fr = isFr();
    pSlotBar.innerHTML = "";
    [1, 2, 3].forEach(function (n) {
      var has = !!(slots["s" + n] && slots["s" + n].length);
      var bSave = document.createElement("button");
      bSave.type = "button";
      bSave.className = "mini-btn";
      bSave.textContent = (fr ? "💾 Sauv. #" : "💾 Save #") + n;
      bSave.addEventListener("click", function () {
        if (!recEvents.length) {
          if (statusEl) statusEl.textContent = fr ? "🔴 Enregistre d'abord une mélodie avant de sauvegarder !" : "🔴 Record a melody first, then save it to a slot!";
          return;
        }
        var cur = readPianoSlots();
        cur["s" + n] = recEvents.slice();
        writePianoSlots(cur);
        renderPianoSlots();
        if (statusEl) statusEl.textContent = fr ? ("✅ Mélodie sauvegardée dans #" + n + " !") : ("✅ Saved recorded melody to Slot #" + n + "!");
      });
      var bLoad = document.createElement("button");
      bLoad.type = "button";
      bLoad.className = "game-pill" + (has ? " active" : "");
      bLoad.disabled = !has;
      bLoad.style.opacity = has ? "1" : "0.5";
      bLoad.textContent = (fr ? "📂 Ouvrir #" : "📂 Load #") + n;
      bLoad.addEventListener("click", function () {
        var cur = readPianoSlots();
        if (!cur["s" + n] || !cur["s" + n].length) return;
        recEvents = cur["s" + n].slice();
        if (playRecBtn) playRecBtn.hidden = false;
        if (statusEl) statusEl.textContent = fr ? ("📂 Mélodie #" + n + " chargée (" + recEvents.length + " notes) ! Clique sur ▶️ Réécouter !") : ("📂 Loaded Slot #" + n + " (" + recEvents.length + " notes)! Hit ▶️ Play Recording!");
      });
      pSlotBar.appendChild(bSave);
      pSlotBar.appendChild(bLoad);
    });
  }
  window.addEventListener("hoddernet:langchange", renderPianoSlots);
  renderPianoSlots();

  drawWave(261.63, "#38bdf8");
})();
