/* HodderNet Sound Waves & Oscilloscope Lab (100% Offline, Bilingual EN / FR-CA) */
(function () {
  var canvas = document.getElementById("snd-canvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");

  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };

  var TXT = {
    en: {
      play: "🔊 Play Tone",
      stop: "🔇 Stop Tone",
      lFreq: "🎵 Frequency (Pitch):",
      lAmp: "🔊 Amplitude (Loudness):",
      wave2On: "🌊 Wave #2 Beats: ON (+5 Hz)",
      wave2Off: "🌊 Add Wave #2 (Beats)",
      chBtn: "🎯 Match Mystery Pitch!",
      chCheck: "✅ Check Pitch Match!",
      chPrompt: "🎯 Mystery Pitch ({n}/3): Match the dashed yellow wave with your green wave, then click Check!",
      chClose: "Almost! Your wave is at {f} Hz — adjust frequency to line up with the yellow dashed wave!",
      chHit: "✅ PERFECT MATCH! ({f} Hz)",
      chWin: "🏆 ACOUSTICS ENGINEER! 3/3 mystery pitches matched! ⭐ Star earned!",
      tip: "🔊 Higher frequency = faster waves & higher pitch! Bigger amplitude = taller waves & louder sound! Turn on Wave #2 to hear & see acoustic beats!"
    },
    fr: {
      play: "🔊 Jouer le son",
      stop: "🔇 Arrêter le son",
      lFreq: "🎵 Fréquence (Hauteur) :",
      lAmp: "🔊 Amplitude (Volume) :",
      wave2On: "🌊 Onde #2 Battements : OUI (+5 Hz)",
      wave2Off: "🌊 Ajouter Onde #2 (Battements)",
      chBtn: "🎯 Défi Fréquence mystère !",
      chCheck: "✅ Vérifier l'accord !",
      chPrompt: "🎯 Défi ({n}/3) : Aligne ton onde verte avec l'onde jaune pointillée, puis clique sur Vérifier !",
      chClose: "Presque ! Tu es à {f} Hz — ajuste la fréquence pour aligner les vagues !",
      chHit: "✅ ACCORD PARFAIT ! ({f} Hz)",
      chWin: "🏆 INGÉNIEUR DU SON ! 3/3 réussis ! ⭐ Étoile gagnée !",
      tip: "🔊 Plus haute fréquence = vagues plus serrées et son plus aigu ! Plus grande amplitude = vagues plus hautes et son plus fort !"
    }
  };
  var T = function () { return TXT[isFr() ? "fr" : "en"]; };

  var NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  function freqToNote(f) {
    var midi = Math.round(12 * Math.log2(f / 440) + 69);
    var name = NOTES[((midi % 12) + 12) % 12];
    var oct = Math.floor(midi / 12) - 1;
    return name + oct;
  }

  var btnPlay = document.getElementById("snd-play");
  var btnWave2 = document.getElementById("snd-w2");
  var btnCh = document.getElementById("snd-ch");
  var btnCheck = document.getElementById("snd-check");
  var wfBar = document.getElementById("snd-wf");
  var slFreq = document.getElementById("snd-freq");
  var slAmp = document.getElementById("snd-amp");
  var lFreq = document.getElementById("snd-freq-l");
  var lAmp = document.getElementById("snd-amp-l");
  var vFreq = document.getElementById("snd-freq-v");
  var vAmp = document.getElementById("snd-amp-v");
  var infoEl = document.getElementById("snd-info");

  var state = {
    playing: false,
    freq: 440,
    amp: 50,
    wave: "sine",
    wave2: false,
    chMode: false,
    chTarget: 330,
    chScore: 0,
    chFb: "",
    t: 0
  };

  /* Web Audio nodes */
  var ac = null, osc1 = null, osc2 = null, gainNode = null;
  function stopAudio() {
    try { if (osc1) osc1.stop(); } catch (e) {}
    try { if (osc2) osc2.stop(); } catch (e) {}
    osc1 = null; osc2 = null;
    state.playing = false;
  }
  function startAudio() {
    if (window.HodderNet && window.HodderNet.soundEnabled === false) return;
    try {
      if (!ac) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        ac = new AC({ latencyHint: "interactive" });
      }
      if (ac.state === "suspended") ac.resume();
      stopAudio();
      gainNode = ac.createGain();
      gainNode.gain.value = (state.amp / 100) * 0.16;
      gainNode.connect(ac.destination);

      osc1 = ac.createOscillator();
      osc1.type = state.wave;
      osc1.frequency.value = state.freq;
      osc1.connect(gainNode);
      osc1.start();

      if (state.wave2) {
        osc2 = ac.createOscillator();
        osc2.type = state.wave;
        osc2.frequency.value = state.freq + 5;
        osc2.connect(gainNode);
        osc2.start();
      }
      state.playing = true;
    } catch (e) {}
  }
  function syncAudio() {
    if (!state.playing || !ac || !osc1) return;
    osc1.type = state.wave;
    osc1.frequency.setTargetAtTime(state.freq, ac.currentTime, 0.015);
    if (gainNode) gainNode.gain.setTargetAtTime((state.amp / 100) * 0.16, ac.currentTime, 0.02);
    if (state.wave2 && !osc2) startAudio();
    else if (!state.wave2 && osc2) startAudio();
    else if (osc2) {
      osc2.type = state.wave;
      osc2.frequency.setTargetAtTime(state.freq + 5, ac.currentTime, 0.015);
    }
  }
  window.addEventListener("pagehide", stopAudio);

  function pickTarget() {
    var choices = [220, 262, 330, 392, 523, 660];
    var next = choices[Math.floor(Math.random() * choices.length)];
    if (next === state.chTarget) next = choices[(choices.indexOf(next) + 1) % choices.length];
    state.chTarget = next;
  }

  function evalWave(type, phase) {
    var p = phase % (Math.PI * 2);
    if (p < 0) p += Math.PI * 2;
    if (type === "sine") return Math.sin(p);
    if (type === "square") return p < Math.PI ? 0.85 : -0.85;
    if (type === "triangle") return (2 / Math.PI) * Math.asin(Math.sin(p));
    return (p / Math.PI) - 1; // sawtooth
  }

  function updateUI() {
    var tr = T();
    if (lFreq) lFreq.textContent = tr.lFreq;
    if (lAmp) lAmp.textContent = tr.lAmp;
    if (vFreq) vFreq.textContent = state.freq + " Hz (" + freqToNote(state.freq) + ")";
    if (vAmp) vAmp.textContent = state.amp + "%";
    if (btnPlay) { btnPlay.textContent = state.playing ? tr.stop : tr.play; btnPlay.classList.toggle("active", state.playing); }
    if (btnWave2) { btnWave2.textContent = state.wave2 ? tr.wave2On : tr.wave2Off; btnWave2.classList.toggle("active", state.wave2); }
    if (btnCh) { btnCh.textContent = tr.chBtn; btnCh.classList.toggle("active", state.chMode); }
    if (btnCheck) { btnCheck.textContent = tr.chCheck; btnCheck.style.display = state.chMode && state.chScore < 3 ? "" : "none"; }

    if (wfBar) {
      wfBar.innerHTML = "";
      [
        ["sine", "〰️ Sine"],
        ["square", "⎍ Square"],
        ["triangle", "🔺 Triangle"],
        ["sawtooth", "⚡ Saw"]
      ].forEach(function (w) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "game-pill" + (state.wave === w[0] ? " active" : "");
        b.textContent = w[1];
        b.addEventListener("click", function () { state.wave = w[0]; syncAudio(); updateUI(); });
        wfBar.appendChild(b);
      });
    }

    if (infoEl) {
      if (state.chMode) {
        if (state.chScore >= 3) infoEl.textContent = tr.chWin;
        else infoEl.textContent = (state.chFb ? state.chFb + " — " : "") + tr.chPrompt.replace("{n}", state.chScore);
      } else {
        infoEl.textContent = tr.tip;
      }
    }
  }

  if (btnPlay) btnPlay.addEventListener("click", function () { if (state.playing) stopAudio(); else startAudio(); updateUI(); });
  if (btnWave2) btnWave2.addEventListener("click", function () { state.wave2 = !state.wave2; syncAudio(); updateUI(); });
  if (slFreq) slFreq.addEventListener("input", function () { state.freq = Number(slFreq.value); syncAudio(); updateUI(); });
  if (slAmp) slAmp.addEventListener("input", function () { state.amp = Number(slAmp.value); syncAudio(); updateUI(); });
  if (btnCh) btnCh.addEventListener("click", function () {
    state.chMode = !state.chMode;
    if (state.chMode) { state.chScore = 0; state.chFb = ""; state.wave2 = false; pickTarget(); }
    updateUI();
  });
  if (btnCheck) btnCheck.addEventListener("click", function () {
    if (Math.abs(state.freq - state.chTarget) <= 18) {
      state.chScore += 1;
      state.chFb = T().chHit.replace("{f}", state.chTarget);
      if (state.chScore >= 3 && window.HodderNet && window.HodderNet.markStar) {
        window.HodderNet.markStar("sound-waves-lab");
        if (window.HodderNet.celebrate) window.HodderNet.celebrate();
      } else {
        pickTarget();
      }
    } else {
      state.chFb = T().chClose.replace("{f}", state.freq);
    }
    updateUI();
  });
  window.addEventListener("hoddernet:langchange", updateUI);

  function draw() {
    state.t += 0.08;
    var W = canvas.width, H = canvas.height, mid = H / 2;
    ctx.fillStyle = "#06111c";
    ctx.fillRect(0, 0, W, H);

    /* Oscilloscope grid */
    ctx.strokeStyle = "rgba(34, 197, 94, 0.16)";
    ctx.lineWidth = 1;
    for (var gx = 32; gx < W; gx += 32) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke(); }
    for (var gy = 26; gy < H; gy += 26) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke(); }
    ctx.strokeStyle = "rgba(34, 197, 94, 0.35)";
    ctx.beginPath(); ctx.moveTo(0, mid); ctx.lineTo(W, mid); ctx.stroke();

    /* Target mystery wave (dashed yellow) when in challenge mode */
    if (state.chMode && state.chScore < 3) {
      var tCycles = (state.chTarget / 110) * 1.6;
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 2.5;
      ctx.setLineDash([6, 5]);
      ctx.beginPath();
      for (var tx = 0; tx < W; tx += 3) {
        var phT = (tx / W) * tCycles * Math.PI * 2 - state.t * 0.5;
        var ty = mid - evalWave(state.wave, phT) * 72;
        if (tx === 0) ctx.moveTo(tx, ty); else ctx.lineTo(tx, ty);
      }
      ctx.stroke();
      ctx.setLineDash([]);
    }

    /* Main sound wave (glowing green) */
    var cycles = (state.freq / 110) * 1.6;
    var ampPx = (state.amp / 100) * 90;
    ctx.save();
    ctx.shadowColor = "#4ade80";
    ctx.shadowBlur = 10;
    ctx.strokeStyle = "#4ade80";
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (var x = 0; x < W; x += 2) {
      var ph1 = (x / W) * cycles * Math.PI * 2 - state.t * 0.5;
      var yVal = evalWave(state.wave, ph1);
      if (state.wave2) {
        var ph2 = (x / W) * ((state.freq + 14) / 110) * 1.6 * Math.PI * 2 - state.t * 0.5;
        yVal = (yVal + evalWave(state.wave, ph2)) * 0.55;
      }
      var y = mid - yVal * ampPx;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();

    requestAnimationFrame(draw);
  }

  updateUI();
  requestAnimationFrame(draw);
})();
