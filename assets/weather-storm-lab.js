/* HodderNet Weather, Lightning & Storm Simulator Lab (100% Offline, Bilingual EN / FR-CA) */
(function () {
  var canvas = document.getElementById("wx-canvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");

  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };

  /* Low-latency Web Audio Thunder Rumble */
  var audioCtx = null;
  function playThunder() {
    if (window.HodderNet && window.HodderNet.soundEnabled === false) return;
    try {
      if (!audioCtx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        audioCtx = new AC({ latencyHint: "interactive" });
      }
      if (audioCtx.state === "suspended") audioCtx.resume();
      var dur = 0.75;
      var buf = audioCtx.createBuffer(1, Math.floor(audioCtx.sampleRate * dur), audioCtx.sampleRate);
      var data = buf.getChannelData(0);
      for (var i = 0; i < data.length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 1.8);
      }
      var src = audioCtx.createBufferSource();
      src.buffer = buf;
      var flt = audioCtx.createBiquadFilter();
      flt.type = "lowpass";
      flt.frequency.value = 180;
      var g = audioCtx.createGain();
      g.gain.value = 0.32;
      src.connect(flt); flt.connect(g); g.connect(audioCtx.destination);
      src.start();
    } catch (e) {}
  }

  var TXT = {
    en: {
      lTemp: "🌡️ Air Temp:",
      lHum: "💧 Humidity:",
      lWind: "💨 Wind Shear:",
      boltBtn: "⚡ Flash Lightning!",
      states: {
        sunny: "☀️ CLEAR & SUNNY — Low humidity keeps the sky bright and calm!",
        rain: "🌧️ RAINSTORM — Warm moist air rises, cools into clouds, and falls as rain!",
        snow: "❄️ SNOWSTORM — Freezing air (≤ 2°C) + high humidity grows 6-sided ice crystals!",
        thunder: "⛈️ SUPERCELL THUNDERSTORM — Hot humid air + strong wind charges clouds with lightning!",
        tornado: "🌪️ SPINNING TORNADO! — Extreme wind shear tilts rising thunderstorm updrafts into a funnel!"
      },
      starWon: " 🏆 MASTER METEOROLOGIST! ⭐ Star earned!",
      missions: [
        { id: "snow", label: "❄️ Snowstorm" },
        { id: "rain", label: "🌧️ Rainstorm" },
        { id: "thunder", label: "⛈️ Thunderstorm" },
        { id: "tornado", label: "🌪️ Tornado" }
      ],
      mHint: "🎯 Dial Temperature, Humidity & Wind to create all 4 weather types ({n}/4 — unlock 3 for a ⭐ Star!)"
    },
    fr: {
      lTemp: "🌡️ Température :",
      lHum: "💧 Humidité :",
      lWind: "💨 Vent :",
      boltBtn: "⚡ Éclair !",
      states: {
        sunny: "☀️ CIEL ENSOLEILLÉ — Une faible humidité garde le ciel bleu et calme !",
        rain: "🌧️ AVERSES DE PLUIE — L'air chaud et humide monte, refroidit en nuages et tombe en pluie !",
        snow: "❄️ TEMPÊTE DE NEIGE — L'air glacial (≤ 2 °C) + forte humidité forme des flocons à 6 côtés !",
        thunder: "⛈️ ORAGE SUPERCELLULAIRE — Air chaud humide + vent fort chargent les nuages d'éclairs !",
        tornado: "🌪️ TORNADE ! — Le cisaillement extrême du vent fait tourbillonner l'orage en entonnoir !"
      },
      starWon: " 🏆 MAÎTRE MÉTÉOROLOGUE ! ⭐ Étoile gagnée !",
      missions: [
        { id: "snow", label: "❄️ Tempête de neige" },
        { id: "rain", label: "🌧️ Pluie" },
        { id: "thunder", label: "⛈️ Orage" },
        { id: "tornado", label: "🌪️ Tornade" }
      ],
      mHint: "🎯 Ajuste Température, Humidité et Vent pour créer les 4 phénomènes météo ({n}/4 — 3 pour une ⭐ étoile !)"
    }
  };
  var T = function () { return TXT[isFr() ? "fr" : "en"]; };

  var slTemp = document.getElementById("wx-temp");
  var slHum = document.getElementById("wx-hum");
  var slWind = document.getElementById("wx-wind");
  var vTemp = document.getElementById("wx-temp-v");
  var vHum = document.getElementById("wx-hum-v");
  var vWind = document.getElementById("wx-wind-v");
  var lTemp = document.getElementById("wx-temp-l");
  var lHum = document.getElementById("wx-hum-l");
  var lWind = document.getElementById("wx-wind-l");
  var btnBolt = document.getElementById("wx-bolt");
  var mBar = document.getElementById("wx-missions");
  var infoEl = document.getElementById("wx-info");

  var state = {
    temp: 22,
    hum: 30,
    wind: 15,
    found: {},
    flash: 0,
    boltX: 320,
    t: 0
  };

  function getWeather() {
    if (state.hum < 48) return "sunny";
    if (state.temp <= 2) return "snow";
    if (state.temp >= 20 && state.hum >= 70 && state.wind >= 85) return "tornado";
    if (state.temp >= 20 && state.hum >= 70 && state.wind >= 45) return "thunder";
    return "rain";
  }

  function updateUI() {
    var tr = T();
    var wx = getWeather();
    if (wx !== "sunny") {
      state.found[wx] = true;
      var cnt = Object.keys(state.found).length;
      if (cnt >= 3 && window.HodderNet && window.HodderNet.markStar) {
        window.HodderNet.markStar("weather");
        if (cnt === 3 && window.HodderNet.celebrate) window.HodderNet.celebrate();
      }
    }

    if (lTemp) lTemp.textContent = tr.lTemp;
    if (lHum) lHum.textContent = tr.lHum;
    if (lWind) lWind.textContent = tr.lWind;
    if (vTemp) vTemp.textContent = state.temp + " °C";
    if (vHum) vHum.textContent = state.hum + "%";
    if (vWind) vWind.textContent = state.wind + " km/h";
    if (btnBolt) btnBolt.textContent = tr.boltBtn;

    var cnt2 = Object.keys(state.found).length;
    if (mBar) {
      mBar.innerHTML = "";
      tr.missions.forEach(function (m) {
        var sp = document.createElement("span");
        sp.className = "game-pill" + (state.found[m.id] ? " active" : "");
        sp.textContent = (state.found[m.id] ? "✅ " : "⬜ ") + m.label;
        mBar.appendChild(sp);
      });
    }
    if (infoEl) {
      infoEl.textContent = tr.states[wx] + (cnt2 >= 3 ? tr.starWon : " · " + tr.mHint.replace("{n}", cnt2));
    }
  }

  function triggerBolt() {
    state.flash = 16;
    state.boltX = 180 + Math.random() * 280;
    playThunder();
  }

  if (slTemp) slTemp.addEventListener("input", function () { state.temp = Number(slTemp.value); updateUI(); });
  if (slHum) slHum.addEventListener("input", function () { state.hum = Number(slHum.value); updateUI(); });
  if (slWind) slWind.addEventListener("input", function () { state.wind = Number(slWind.value); updateUI(); });
  if (btnBolt) btnBolt.addEventListener("click", triggerBolt);
  window.addEventListener("hoddernet:langchange", updateUI);

  function draw() {
    state.t += 0.04;
    if (state.flash > 0) state.flash -= 1;
    var W = canvas.width, H = canvas.height;
    var wx = getWeather();

    /* Occasional natural lightning during thunderstorms */
    if ((wx === "thunder" || wx === "tornado") && Math.random() < 0.008) {
      state.flash = 12;
      state.boltX = 160 + Math.random() * 320;
    }

    /* Sky */
    var skyTop = wx === "sunny" ? "#38bdf8" : wx === "snow" ? "#64748b" : wx === "rain" ? "#475569" : "#1e293b";
    var skyBot = wx === "sunny" ? "#bae6fd" : wx === "snow" ? "#cbd5e1" : wx === "rain" ? "#94a3b8" : "#334155";
    var g = ctx.createLinearGradient(0, 0, 0, H - 55);
    g.addColorStop(0, skyTop);
    g.addColorStop(1, skyBot);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    /* Lightning sky flash */
    if (state.flash > 8) {
      ctx.fillStyle = "rgba(255, 255, 255, 0.45)";
      ctx.fillRect(0, 0, W, H);
    }

    /* Sun when sunny */
    if (wx === "sunny") {
      ctx.fillStyle = "#fde047";
      ctx.beginPath(); ctx.arc(W - 85, 62, 30, 0, Math.PI * 2); ctx.fill();
    }

    /* Ground */
    ctx.fillStyle = wx === "snow" ? "#f1f5f9" : "#22c55e";
    ctx.fillRect(0, H - 52, W, 52);

    /* Clouds proportional to humidity */
    if (state.hum >= 35) {
      var cloudCol = (wx === "thunder" || wx === "tornado") ? "#1e293b" : wx === "rain" ? "#64748b" : "#f8fafc";
      ctx.fillStyle = cloudCol;
      for (var c = 0; c < 5; c++) {
        var cx = ((c * 145 + state.t * (state.wind * 0.12)) % (W + 140)) - 70;
        ctx.beginPath();
        ctx.arc(cx, 66, 36, 0, Math.PI * 2);
        ctx.arc(cx + 34, 58, 42, 0, Math.PI * 2);
        ctx.arc(cx + 74, 68, 34, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    /* Tornado Funnel */
    if (wx === "tornado") {
      var tx = W / 2 + Math.sin(state.t * 1.8) * 45;
      for (var s = 0; s < 14; s++) {
        var fy = 82 + s * 12;
        var fw = 62 - s * 3.8;
        var sway = Math.sin(state.t * 5 + s * 0.5) * (s * 1.4);
        ctx.fillStyle = "rgba(100, 116, 139, 0.72)";
        ctx.beginPath();
        ctx.ellipse(tx + sway, fy, Math.max(8, fw), 8, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    /* Lightning bolt */
    if (state.flash > 0) {
      ctx.strokeStyle = "#fef08a";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(state.boltX, 72);
      ctx.lineTo(state.boltX - 18, 135);
      ctx.lineTo(state.boltX + 12, 165);
      ctx.lineTo(state.boltX - 10, H - 52);
      ctx.stroke();
    }

    /* Rain / Snow particles */
    if (wx === "rain" || wx === "thunder" || wx === "tornado") {
      ctx.strokeStyle = "rgba(186, 230, 253, 0.75)";
      ctx.lineWidth = 1.6;
      var slant = state.wind * 0.14;
      for (var r = 0; r < 55; r++) {
        var rx = ((r * 47 + state.t * (40 + state.wind * 1.5)) % (W + 40)) - 20;
        var ry = 80 + ((r * 31 + state.t * 145) % (H - 132));
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - slant, ry + 14);
        ctx.stroke();
      }
    } else if (wx === "snow") {
      ctx.fillStyle = "#ffffff";
      for (var sn = 0; sn < 55; sn++) {
        var sx = ((sn * 53 + Math.sin(state.t + sn) * 22 + state.t * state.wind * 0.4) % W + W) % W;
        var sy = 80 + ((sn * 29 + state.t * 36) % (H - 132));
        ctx.beginPath(); ctx.arc(sx, sy, 3.2, 0, Math.PI * 2); ctx.fill();
      }
    }

    /* Little house on ground */
    ctx.font = "34px system-ui";
    ctx.textAlign = "center";
    ctx.fillText("🏡", 110, H - 50);
    ctx.fillText("🌲", 530, H - 50);

    requestAnimationFrame(draw);
  }

  updateUI();
  requestAnimationFrame(draw);
})();
