/* HodderNet Power Grid & Energy Transmission Lab v2.0 — 24h Cycle, Real Battery, Voltage Loss (120V/12kV/230kV), Weather Events & Tap-to-Inspect (EN + fr-CA) */
(function () {
  var cv = document.getElementById("grid-canvas");
  var hudEl = document.getElementById("grid-hud");
  var statusEl = document.getElementById("grid-status");
  var inspectEl = document.getElementById("grid-inspect");
  var playBtn = document.getElementById("grid-play-24h");
  var eventBtn = document.getElementById("grid-weather-btn");
  var slSolar = document.getElementById("gr-solar");
  var slWind = document.getElementById("gr-wind");
  var slHydro = document.getElementById("gr-hydro");
  var slFossil = document.getElementById("gr-fossil");
  if (!cv || !slSolar) return;
  var ctx = cv.getContext("2d");

  function isFr() { return window.HODDERNET_LANG === "fr"; }

  var VOLTAGES = {
    120:    { label: "120 V",   loss: 0.72, hot: true  },
    12000:  { label: "12 kV",   loss: 0.22, hot: false },
    230000: { label: "230 kV",  loss: 0.03, hot: false }
  };

  var EVENTS = [
    { id: "clear", en: "☀️ Clear Skies", fr: "☀️ Ciel dégagé", sunMul: 1.0, windMul: 1.0, demAdd: 0 },
    { id: "cloud", en: "☁️ Cloud Bank (Solar -70%!)", fr: "☁️ Gros nuages (Solaire -70 % !)", sunMul: 0.3, windMul: 1.0, demAdd: 0 },
    { id: "gust",  en: "💨 Wind Gust (Wind +40%!)",   fr: "💨 Rafales de vent (Éolien +40 % !)", sunMul: 0.9, windMul: 1.4, demAdd: 0 },
    { id: "heat",  en: "🥵 Heatwave (+35 MW AC!)",    fr: "🥵 Canicule (+35 MW clim !)", sunMul: 1.0, windMul: 0.7, demAdd: 35 }
  ];

  var STATIONS = [
    {
      x1: 20, x2: 116,
      en: "🏭 Power Plants: Solar panels knock electrons loose with sunlight; Wind, Hydro, Nuclear & Fossil plants spin copper-coil generators!",
      fr: "🏭 Centrales : Les panneaux solaires libèrent des électrons grâce au soleil ; l'éolien, l'hydro, le nucléaire et les fossiles font tourner des génératrices !"
    },
    {
      x1: 135, x2: 204,
      en: "🔌 Step-Up Transformer: Uses magnetic coils to boost voltage up to 230,000 V! Higher voltage = lower current = way less heat wasted in long wires (P = I²R)!",
      fr: "🔌 Transformateur élévateur : Monte la tension jusqu'à 230 000 V ! Plus de tension = moins de courant = beaucoup moins de chaleur perdue (P = I²R) !"
    },
    {
      x1: 230, x2: 375,
      en: "🗼 High-Voltage Towers: Carry huge power across hundreds of kilometres! Try switching Voltage to 120 V above to watch the wires overheat and lose 72% of power!",
      fr: "🗼 Pylônes haute tension : Transportent l'électricité sur des centaines de km ! Essaie 120 V ci-dessus pour voir les fils surchauffer et perdre 72 % de l'énergie !"
    },
    {
      x1: 398, x2: 468,
      en: "⚡ Substation Transformer: Steps dangerous 230,000 V transmission power safely down to neighbourhood levels and finally 120 V for your wall outlets!",
      fr: "⚡ Sous-station : Abaisse les 230 000 V dangereux à des niveaux sécuritaires pour le quartier, puis à 120 V pour tes prises de maison !"
    },
    {
      x1: 486, x2: 598,
      en: "🏘️ City Homes & 🔋 Grid Battery: Demand peaks in the evening (the 'Duck Curve')! Excess daytime green power charges the Grid Battery for nighttime!",
      fr: "🏘️ Maisons et 🔋 Batterie de réseau : La demande explose le soir (la « courbe du canard ») ! Le surplus vert du jour recharge la batterie pour la nuit !"
    }
  ];

  var voltage = 12000;
  var hour = 12.0;          // 0..24
  var running24h = false;
  var batteryPct = 35.0;    // 0..100%
  var eventIdx = 0;
  var pulseT = 0;
  var hoursSurvived = 0;
  var hadBlackout = false;
  var co2Sum = 0;
  var co2Samples = 0;
  var selectedStation = -1;
  var starred = false;
  var finalResultMsg = "";

  function envAtHour(h) {
    // Sun peaks at 13:00, 0 before 6:00 or after 20:00
    var sun = (h >= 6 && h <= 20) ? Math.max(0, Math.sin(((h - 6) / 14) * Math.PI)) : 0;
    // Wind breezes stronger in evening/afternoon
    var wind = 0.45 + 0.35 * Math.sin(((h - 8) / 24) * Math.PI * 2);
    // Real Duck-Curve city demand: quiet night (~95 MW), morning bump (~120), evening rush (~160)
    var demand = 95 + 22 * Math.exp(-Math.pow(h - 8.5, 2) / 6) + 65 * Math.exp(-Math.pow(h - 18.5, 2) / 10);
    var ev = EVENTS[eventIdx];
    return {
      sun: Math.min(1, sun * ev.sunMul),
      wind: Math.min(1.2, wind * ev.windMul),
      demand: Math.round(demand + ev.demAdd)
    };
  }

  function calcState() {
    var env = envAtHour(hour);
    var solarMW = Math.round(Number(slSolar.value) * env.sun);
    var windMW = Math.round(Number(slWind.value) * env.wind);
    var hydroMW = Math.round(Number(slHydro.value));
    var fossilMW = Math.round(Number(slFossil.value));
    var genMW = solarMW + windMW + hydroMW + fossilMW;

    var vInfo = VOLTAGES[voltage] || VOLTAGES[230000];
    var deliveredBeforeBatt = Math.round(genMW * (1 - vInfo.loss));
    var battFlow = 0; // >0 discharging to city, <0 charging from surplus

    if (deliveredBeforeBatt < env.demand && batteryPct > 0.5) {
      battFlow = Math.min(65, env.demand - deliveredBeforeBatt);
    } else if (deliveredBeforeBatt > env.demand + 5 && batteryPct < 100) {
      battFlow = -Math.min(50, deliveredBeforeBatt - env.demand);
    }

    var finalSupply = deliveredBeforeBatt + Math.max(0, battFlow);
    var co2Pct = genMW > 0 ? Math.round((fossilMW / genMW) * 100) : 0;
    var powered = finalSupply >= env.demand;

    return {
      env: env, solarMW: solarMW, windMW: windMW, hydroMW: hydroMW, fossilMW: fossilMW,
      genMW: genMW, vInfo: vInfo, deliveredBeforeBatt: deliveredBeforeBatt,
      battFlow: battFlow, finalSupply: finalSupply, co2Pct: co2Pct, powered: powered
    };
  }

  function fmtHour(h) {
    var hh = Math.floor(h) % 24;
    var mm = Math.floor((h - Math.floor(h)) * 60);
    return (hh < 10 ? "0" : "") + hh + ":" + (mm < 10 ? "0" : "") + mm;
  }

  function skyColor(h) {
    if (h < 5.5 || h >= 21) return "#0f172a";
    if (h < 7.5) return "#fdba74";
    if (h < 17.5) return "#bae6fd";
    if (h < 20.5) return "#fb923c";
    return "#1e293b";
  }

  function updateUI(st) {
    var fr = isFr();
    [["gr-solar-v", st.solarMW + " MW"], ["gr-wind-v", st.windMW + " MW"], ["gr-hydro-v", st.hydroMW + " MW"], ["gr-fossil-v", st.fossilMW + " MW"]].forEach(function (p) {
      var el = document.getElementById(p[0]);
      if (el) el.textContent = p[1];
    });

    var battLabel = Math.round(batteryPct) + "%" + (st.battFlow > 0 ? " ⬇️" : (st.battFlow < 0 ? " ⬆️" : ""));
    if (hudEl) {
      if (fr) {
        hudEl.textContent = "🕐 " + fmtHour(hour) + " · ⚡ Livré : " + st.finalSupply + " / " + st.env.demand + " MW · 🔥 Pertes ligne : " + Math.round(st.vInfo.loss * 100) + "% · 🔋 Batterie : " + battLabel + " · 💨 CO₂ : " + st.co2Pct + "%";
      } else {
        hudEl.textContent = "🕐 " + fmtHour(hour) + " · ⚡ Delivered: " + st.finalSupply + " / " + st.env.demand + " MW · 🔥 Line Loss: " + Math.round(st.vInfo.loss * 100) + "% · 🔋 Battery: " + battLabel + " · 💨 CO₂: " + st.co2Pct + "%";
      }
    }

    if (statusEl) {
      if (finalResultMsg && !running24h) {
        statusEl.textContent = finalResultMsg;
      } else if (st.vInfo.hot) {
        statusEl.textContent = fr
          ? "🔥 Fils en surchauffe à 120 V ! 72 % de l'électricité part en chaleur — monte à 230 kV !"
          : "🔥 Wires overheating at 120 V! 72% of power is wasted as heat — switch Step-Up to 230 kV!";
      } else if (!st.powered) {
        statusEl.textContent = fr
          ? ("🌑 Panne de courant ! Il manque " + (st.env.demand - st.finalSupply) + " MW (Batterie : " + Math.round(batteryPct) + "%) !")
          : ("🌑 Blackout! Short by " + (st.env.demand - st.finalSupply) + " MW (Battery: " + Math.round(batteryPct) + "%)!");
      } else if (st.co2Pct > 25) {
        statusEl.textContent = fr
          ? ("⚠️ Ville allumée, mais CO₂ élevé (" + st.co2Pct + "%) — baisse les fossiles sous 25 % !")
          : ("⚠️ City powered, but CO₂ is high (" + st.co2Pct + "%) — lower Fossil Fuels below 25%!");
      } else if (running24h) {
        statusEl.textContent = fr
          ? ("🌟 Réseau vert en direct ! Heures tenues : " + Math.floor(hoursSurvived) + " / 24h (" + EVENTS[eventIdx].fr + ")")
          : ("🌟 Live Green Grid! Survived: " + Math.floor(hoursSurvived) + " / 24h (" + EVENTS[eventIdx].en + ")");
      } else {
        statusEl.textContent = fr
          ? ("✅ Réseau vert stable ! Clique sur ▶️ Lancer 24h pour tester une journée complète !")
          : ("✅ Clean Green Grid! Hit ▶️ Run 24h Day to survive a full day/night cycle!");
      }
    }
  }

  function loop() {
    var st = calcState();

    // Update 24h clock & real battery charge/discharge
    if (running24h) {
      var dh = 0.022;
      hour = (hour + dh) % 24;
      hoursSurvived += dh;
      if (!st.powered) hadBlackout = true;
      co2Sum += st.co2Pct;
      co2Samples++;

      // Battery charges on surplus, drains on deficit
      if (st.battFlow > 0) batteryPct = Math.max(0, batteryPct - st.battFlow * 0.0065);
      else if (st.battFlow < 0) batteryPct = Math.min(100, batteryPct - st.battFlow * 0.0045);

      // Scheduled realistic grid events during the 24h challenge!
      if (hoursSurvived > 6.5 && hoursSurvived < 9.5) eventIdx = 1;       // Afternoon Cloud Bank
      else if (hoursSurvived > 11.5 && hoursSurvived < 14.5) eventIdx = 3; // Evening Rush Heatwave
      else if (hoursSurvived > 16.5 && hoursSurvived < 19.5) eventIdx = 2; // Night Wind Gust
      else eventIdx = 0;

      if (hoursSurvived >= 24) {
        running24h = false;
        if (playBtn) playBtn.textContent = isFr() ? "▶️ Lancer 24h" : "▶️ Run 24h Day";
        var avgCo2 = Math.round(co2Sum / Math.max(1, co2Samples));
        if (!hadBlackout && avgCo2 <= 25) {
          if (!starred && window.HodderNet) {
            starred = true;
            window.HodderNet.markStar("energy-power-grid");
            window.HodderNet.celebrate();
          }
          finalResultMsg = isFr()
            ? ("🏆 24 HEURES RÉUSSIES sans panne ! CO₂ moyen : " + avgCo2 + "% ⭐ Étoile gagnée !")
            : ("🏆 24-HOUR CYCLE MASTERED with zero blackouts! Avg CO₂: " + avgCo2 + "% ⭐ Star earned!");
        } else {
          finalResultMsg = isFr()
            ? ("⏰ 24h terminées ! " + (hadBlackout ? "Il y a eu une panne — " : "") + "CO₂ moyen : " + avgCo2 + "% (objectif : ≤ 25 %). Réessaie !")
            : ("⏰ 24h finished! " + (hadBlackout ? "Had a blackout — " : "") + "Avg CO₂: " + avgCo2 + "% (goal: ≤ 25%). Try again!");
        }
      }
    }

    updateUI(st);

    // Draw Canvas
    ctx.clearRect(0, 0, cv.width, cv.height);
    var isNight = (hour < 6 || hour >= 20.5);
    ctx.fillStyle = skyColor(hour);
    ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = isNight ? "#14532d" : "#4ade80";
    ctx.fillRect(0, 195, cv.width, 65);

    // Arcing Sun / Moon
    var skyArc = isNight ? 0.5 : Math.sin(((hour - 6) / 14) * Math.PI);
    var orbX = isNight ? 520 : (60 + ((hour - 6) / 14) * 480);
    var orbY = isNight ? 48 : (115 - skyArc * 78);
    ctx.beginPath();
    ctx.arc(orbX, orbY, 16, 0, Math.PI * 2);
    ctx.fillStyle = isNight ? "#e2e8f0" : "#facc15";
    ctx.fill();

    // Highlight selected inspect station
    if (selectedStation >= 0 && STATIONS[selectedStation]) {
      var sp = STATIONS[selectedStation];
      ctx.fillStyle = "rgba(250, 204, 21, 0.22)";
      ctx.fillRect(sp.x1, 86, sp.x2 - sp.x1, 114);
    }

    // 1. Power Plants
    ctx.fillStyle = "#475569";
    ctx.fillRect(24, 130, 88, 65);
    ctx.fillStyle = "#facc15";
    ctx.font = "bold 11px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(isFr() ? "CENTRALES" : "PLANTS", 68, 149);
    ctx.fillStyle = "#fff";
    ctx.font = "14px sans-serif";
    ctx.fillText((st.solarMW > 0 ? "☀️" : "") + (st.windMW > 0 ? "💨" : "") + (st.hydroMW > 0 ? "💧" : "") + (st.fossilMW > 0 ? "🔥" : ""), 68, 174);

    if (st.fossilMW > 0) {
      ctx.fillStyle = "rgba(100,116,139,0.55)";
      for (var sm = 0; sm < 3; sm++) {
        var sy = 118 - ((pulseT * 18 + sm * 18) % 48);
        ctx.beginPath(); ctx.arc(98 + sm * 5, sy, 6 + sm * 2, 0, Math.PI * 2); ctx.fill();
      }
    }

    // 2. Step-Up Transformer
    ctx.fillStyle = st.vInfo.hot ? "#dc2626" : "#1d4ed8";
    ctx.fillRect(140, 154, 58, 41);
    ctx.fillStyle = "#fff";
    ctx.font = "bold 10px sans-serif";
    ctx.fillText(st.vInfo.label, 169, 171);
    ctx.fillText(isFr() ? "Élévateur" : "Step-Up", 169, 185);

    // 3. High-Voltage Towers
    [255, 345].forEach(function (tx) {
      ctx.strokeStyle = isNight ? "#94a3b8" : "#334155";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(tx - 14, 195); ctx.lineTo(tx, 96); ctx.lineTo(tx + 14, 195);
      ctx.moveTo(tx - 20, 118); ctx.lineTo(tx + 20, 118);
      ctx.stroke();
    });

    // 4. Substation
    ctx.fillStyle = "#0f766e";
    ctx.fillRect(404, 154, 58, 41);
    ctx.fillStyle = "#fff";
    ctx.font = "bold 10px sans-serif";
    ctx.fillText("120 V", 433, 171);
    ctx.fillText(isFr() ? "Sous-st." : "Substat.", 433, 185);

    // Wires (glow RED-HOT if voltage is 120 V!)
    var pts = [[112, 165], [140, 165], [198, 165], [255, 118], [345, 118], [404, 165], [462, 165], [492, 165]];
    ctx.strokeStyle = st.vInfo.hot ? "#ef4444" : (st.powered ? "#facc15" : "#64748b");
    ctx.lineWidth = st.vInfo.hot ? 5 : 3;
    ctx.beginPath();
    pts.forEach(function (pt, idx) { if (idx === 0) ctx.moveTo(pt[0], pt[1]); else ctx.lineTo(pt[0], pt[1]); });
    ctx.stroke();

    // Animated power pulses
    if (st.genMW > 0) {
      ctx.fillStyle = st.vInfo.hot ? "#fca5a5" : (st.co2Pct <= 25 ? "#38bdf8" : "#f97316");
      for (var p = 0; p < pts.length - 1; p++) {
        var frac = (pulseT * 1.4 + p * 0.25) % 1;
        var ex = pts[p][0] + (pts[p + 1][0] - pts[p][0]) * frac;
        var ey = pts[p][1] + (pts[p + 1][1] - pts[p][1]) * frac;
        ctx.beginPath(); ctx.arc(ex, ey, 4.5, 0, Math.PI * 2); ctx.fill();
      }
    }

    // 5. City Houses + Battery Bar
    [494, 532, 566].forEach(function (hx, hi) {
      var hh = 42 + (hi % 2) * 14;
      ctx.fillStyle = isNight ? "#334155" : "#64748b";
      ctx.fillRect(hx, 195 - hh, 28, hh);
      ctx.fillStyle = st.powered ? "#fde047" : "#0f172a";
      ctx.fillRect(hx + 5, 195 - hh + 8, 7, 9);
      ctx.fillRect(hx + 16, 195 - hh + 8, 7, 9);
      ctx.fillRect(hx + 5, 195 - hh + 23, 7, 9);
      ctx.fillRect(hx + 16, 195 - hh + 23, 7, 9);
    });

    // Battery visual bar under ground on right
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(486, 206, 102, 16);
    ctx.fillStyle = batteryPct > 25 ? "#22c55e" : "#ef4444";
    ctx.fillRect(488, 208, Math.round(batteryPct * 0.98), 12);
    ctx.fillStyle = "#fff";
    ctx.font = "bold 10px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("🔋 " + Math.round(batteryPct) + "%", 537, 218);

    // Top banner
    ctx.fillStyle = isNight ? "#f1f5f9" : "#0f172a";
    ctx.font = "bold 11px sans-serif";
    ctx.fillText(
      (isFr() ? EVENTS[eventIdx].fr : EVENTS[eventIdx].en) + " · " + (isFr() ? "Touche une station pour l'inspecter !" : "Tap any station to inspect how it works!"),
      cv.width / 2, 18
    );

    pulseT += 0.025;
    requestAnimationFrame(loop);
  }

  // Controls
  document.querySelectorAll("[data-grid-volt]").forEach(function (b) {
    b.addEventListener("click", function () {
      voltage = Number(b.dataset.gridVolt);
      document.querySelectorAll("[data-grid-volt]").forEach(function (x) { x.classList.toggle("active", x === b); });
    });
  });

  document.querySelectorAll("[data-grid-time]").forEach(function (b) {
    b.addEventListener("click", function () {
      running24h = false;
      if (playBtn) playBtn.textContent = isFr() ? "▶️ Lancer 24h" : "▶️ Run 24h Day";
      var t = b.dataset.gridTime;
      hour = t === "noon" ? 12.5 : (t === "evening" ? 18.5 : 23.0);
      document.querySelectorAll("[data-grid-time]").forEach(function (x) { x.classList.toggle("active", x === b); });
    });
  });

  if (playBtn) {
    playBtn.addEventListener("click", function () {
      running24h = !running24h;
      if (running24h) {
        finalResultMsg = "";
        hour = 6.0;
        hoursSurvived = 0;
        hadBlackout = false;
        co2Sum = 0;
        co2Samples = 0;
        batteryPct = 35;
        eventIdx = 0;
        playBtn.textContent = isFr() ? "⏸️ Pause 24h" : "⏸️ Pause 24h";
      } else {
        playBtn.textContent = isFr() ? "▶️ Lancer 24h" : "▶️ Run 24h Day";
      }
    });
  }

  if (eventBtn) {
    eventBtn.addEventListener("click", function () {
      eventIdx = (eventIdx + 1) % EVENTS.length;
    });
  }

  // Tap-to-inspect stations on canvas
  cv.addEventListener("click", function (e) {
    var rect = cv.getBoundingClientRect();
    var x = (e.clientX - rect.left) * (cv.width / rect.width);
    selectedStation = -1;
    for (var i = 0; i < STATIONS.length; i++) {
      if (x >= STATIONS[i].x1 && x <= STATIONS[i].x2) { selectedStation = i; break; }
    }
    if (inspectEl && selectedStation !== -1) {
      inspectEl.textContent = isFr() ? STATIONS[selectedStation].fr : STATIONS[selectedStation].en;
    }
  });

  document.addEventListener("hoddernet:langchange", function () {
    if (playBtn) playBtn.textContent = running24h ? (isFr() ? "⏸️ Pause 24h" : "⏸️ Pause 24h") : (isFr() ? "▶️ Lancer 24h" : "▶️ Run 24h Day");
    if (inspectEl && selectedStation !== -1) inspectEl.textContent = isFr() ? STATIONS[selectedStation].fr : STATIONS[selectedStation].en;
  });

  loop();
})();
