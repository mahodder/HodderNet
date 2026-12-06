/* HodderNet City Power Grid & Energy Transmission Simulator (100% Offline, Bilingual EN + fr-CA) */
(function () {
  var cv = document.getElementById("grid-canvas");
  var hudEl = document.getElementById("grid-hud");
  var statusEl = document.getElementById("grid-status");
  var slSolar = document.getElementById("gr-solar");
  var slWind = document.getElementById("gr-wind");
  var slHydro = document.getElementById("gr-hydro");
  var slBatt = document.getElementById("gr-batt");
  var slFossil = document.getElementById("gr-fossil");
  if (!cv || !slSolar) return;
  var ctx = cv.getContext("2d");

  function isFr() { return window.HODDERNET_LANG === "fr"; }

  var SCENARIOS = {
    noon:    { nameEn: "Sunny Noon",   nameFr: "Midi ensoleillé", demand: 120, sun: 1.0,  wind: 0.65, sky: "#bae6fd" },
    evening: { nameEn: "Evening Rush", nameFr: "Pointe du soir",  demand: 165, sun: 0.15, wind: 0.75, sky: "#fed7aa" },
    night:   { nameEn: "Calm Night",   nameFr: "Nuit calme",      demand: 110, sun: 0.0,  wind: 0.25, sky: "#1e293b" }
  };

  var curKey = "noon";
  var passedScenarios = {};
  var pulseT = 0;

  function calcGrid() {
    var sc = SCENARIOS[curKey];
    var solarMW = Math.round(Number(slSolar.value) * sc.sun);
    var windMW = Math.round(Number(slWind.value) * sc.wind);
    var hydroMW = Math.round(Number(slHydro.value));
    var battMW = Math.round(Number(slBatt.value));
    var fossilMW = Math.round(Number(slFossil.value));
    var totalMW = solarMW + windMW + hydroMW + battMW + fossilMW;
    var cleanMW = solarMW + windMW + hydroMW + battMW;
    var co2Pct = totalMW > 0 ? Math.round((fossilMW / totalMW) * 100) : 0;
    var powered = totalMW >= sc.demand;
    var greenWin = powered && co2Pct <= 25;
    return {
      sc: sc, solarMW: solarMW, windMW: windMW, hydroMW: hydroMW,
      battMW: battMW, fossilMW: fossilMW, totalMW: totalMW, cleanMW: cleanMW,
      co2Pct: co2Pct, powered: powered, greenWin: greenWin
    };
  }

  function updateReadout(g) {
    var fr = isFr();
    var outMap = [
      ["gr-solar-v", g.solarMW + " MW"],
      ["gr-wind-v",  g.windMW + " MW"],
      ["gr-hydro-v", g.hydroMW + " MW"],
      ["gr-batt-v",  g.battMW + " MW"],
      ["gr-fossil-v",g.fossilMW + " MW"]
    ];
    outMap.forEach(function (pair) {
      var el = document.getElementById(pair[0]);
      if (el) el.textContent = pair[1];
    });

    if (g.greenWin && !passedScenarios[curKey]) {
      passedScenarios[curKey] = true;
      var cnt = Object.keys(passedScenarios).length;
      if (cnt >= 3 && window.HodderNet) {
        window.HodderNet.markStar("energy-power-grid");
        window.HodderNet.celebrate();
      }
    }

    var solvedCnt = Object.keys(passedScenarios).length;
    if (hudEl) {
      if (fr) {
        hudEl.textContent = "⚡ Production : " + g.totalMW + " MW / Demande : " + g.sc.demand + " MW · 🌿 Propre : " + (100 - g.co2Pct) + "% · 💨 CO₂ : " + g.co2Pct + "% · 🏆 Défis : " + solvedCnt + "/3";
      } else {
        hudEl.textContent = "⚡ Supply: " + g.totalMW + " MW / Demand: " + g.sc.demand + " MW · 🌿 Clean: " + (100 - g.co2Pct) + "% · 💨 CO₂: " + g.co2Pct + "% · 🏆 Challenges: " + solvedCnt + "/3";
      }
    }
    if (statusEl) {
      if (!g.powered) {
        statusEl.textContent = fr
          ? ("🌑 Panne de courant ! Il manque " + (g.sc.demand - g.totalMW) + " MW — augmente l'hydro, le vent, la batterie ou le gaz !")
          : ("🌑 Blackout! Need " + (g.sc.demand - g.totalMW) + " more MW — boost Hydro/Nuclear, Wind, Battery, or Backup!");
      } else if (!g.greenWin) {
        statusEl.textContent = fr
          ? ("⚠️ Ville allumée, mais trop de CO₂ (" + g.co2Pct + "%) ! Baisse les énergies fossiles sous 25% !")
          : ("⚠️ City powered, but CO₂ is high (" + g.co2Pct + "%)! Lower Fossil Fuels below 25% for a Green Grid!");
      } else {
        statusEl.textContent = fr
          ? ("🌟 Réseau vert stable ! " + (solvedCnt >= 3 ? "Tous les 3 moments réussis ! ⭐ Étoile gagnée !" : "Essaie maintenant Midi, Soir et Nuit (" + solvedCnt + "/3) !"))
          : ("🌟 Clean Green Grid! " + (solvedCnt >= 3 ? "All 3 times of day mastered! ⭐ Star earned!" : "Now master Sunny Noon, Evening Rush & Calm Night (" + solvedCnt + "/3)!"));
      }
    }
  }

  function draw() {
    var g = calcGrid();
    updateReadout(g);

    ctx.clearRect(0, 0, cv.width, cv.height);
    var isNight = (curKey === "night");

    // Sky & Ground
    ctx.fillStyle = g.sc.sky;
    ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = isNight ? "#14532d" : "#4ade80";
    ctx.fillRect(0, 195, cv.width, 65);

    // Sun or Moon
    ctx.beginPath();
    ctx.arc(54, 42, 18, 0, Math.PI * 2);
    ctx.fillStyle = isNight ? "#e2e8f0" : (curKey === "evening" ? "#f97316" : "#facc15");
    ctx.fill();

    // 1. Power Generation Station (Left)
    ctx.fillStyle = "#475569";
    ctx.fillRect(24, 130, 86, 65);
    ctx.fillStyle = "#facc15";
    ctx.font = "bold 11px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(isFr() ? "CENTRALES" : "PLANTS", 67, 150);
    ctx.fillStyle = "#ffffff";
    ctx.font = "15px sans-serif";
    var icons = (g.solarMW > 0 ? "☀️" : "") + (g.windMW > 0 ? "💨" : "") + (g.hydroMW > 0 ? "💧" : "") + (g.fossilMW > 0 ? "🔥" : "");
    ctx.fillText(icons || "⏸️", 67, 175);

    // Fossil smoke puffs if fossil > 0
    if (g.fossilMW > 0) {
      ctx.fillStyle = "rgba(100, 116, 139, 0.55)";
      for (var sm = 0; sm < 3; sm++) {
        var sy = 118 - ((pulseT * 18 + sm * 18) % 52);
        ctx.beginPath();
        ctx.arc(96 + sm * 6, sy, 7 + sm * 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 2. Step-Up Transformer (230,000 V)
    ctx.fillStyle = "#1d4ed8";
    ctx.fillRect(142, 154, 54, 41);
    ctx.fillStyle = "#fff";
    ctx.font = "bold 10px sans-serif";
    ctx.fillText("230 kV", 169, 172);
    ctx.fillText(isFr() ? "Élévateur" : "Step-Up", 169, 186);

    // 3. High-Voltage Transmission Towers
    [255, 345].forEach(function (tx) {
      ctx.strokeStyle = isNight ? "#94a3b8" : "#334155";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(tx - 14, 195); ctx.lineTo(tx, 96); ctx.lineTo(tx + 14, 195);
      ctx.moveTo(tx - 20, 118); ctx.lineTo(tx + 20, 118);
      ctx.stroke();
    });

    // 4. Substation Step-Down (120 V)
    ctx.fillStyle = "#0f766e";
    ctx.fillRect(404, 154, 56, 41);
    ctx.fillStyle = "#fff";
    ctx.font = "bold 10px sans-serif";
    ctx.fillText("120 V", 432, 172);
    ctx.fillText(isFr() ? "Sous-st." : "Substat.", 432, 186);

    // Transmission Wire Path
    var pts = [[110, 165], [142, 165], [196, 165], [255, 118], [345, 118], [404, 165], [460, 165], [492, 165]];
    ctx.strokeStyle = g.powered ? "#facc15" : "#64748b";
    ctx.lineWidth = 3;
    ctx.beginPath();
    pts.forEach(function (pt, idx) {
      if (idx === 0) ctx.moveTo(pt[0], pt[1]);
      else ctx.lineTo(pt[0], pt[1]);
    });
    ctx.stroke();

    // Animated flowing energy pulses along wire!
    if (g.totalMW > 0) {
      ctx.fillStyle = g.co2Pct <= 25 ? "#38bdf8" : "#f97316";
      for (var p = 0; p < pts.length - 1; p++) {
        var frac = (pulseT * 1.4 + p * 0.25) % 1;
        var ex = pts[p][0] + (pts[p + 1][0] - pts[p][0]) * frac;
        var ey = pts[p][1] + (pts[p + 1][1] - pts[p][1]) * frac;
        ctx.beginPath();
        ctx.arc(ex, ey, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 5. City Houses (Right)
    var houses = [494, 534, 568];
    houses.forEach(function (hx, hi) {
      var hh = 42 + (hi % 2) * 14;
      ctx.fillStyle = isNight ? "#334155" : "#64748b";
      ctx.fillRect(hx, 195 - hh, 30, hh);
      // Glowing windows if powered!
      ctx.fillStyle = g.powered ? "#fde047" : "#0f172a";
      ctx.fillRect(hx + 5, 195 - hh + 8, 8, 9);
      ctx.fillRect(hx + 17, 195 - hh + 8, 8, 9);
      ctx.fillRect(hx + 5, 195 - hh + 23, 8, 9);
      ctx.fillRect(hx + 17, 195 - hh + 23, 8, 9);
    });

    // Top voltage banner
    ctx.fillStyle = isNight ? "#f1f5f9" : "#0f172a";
    ctx.font = "bold 12px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(
      isFr()
        ? "Centrale → Élévateur (230 kV) → Lignes haute tension → Sous-station (120 V) → Maisons"
        : "Power Plant → Step-Up (230 kV) → High-Voltage Lines → Substation (120 V) → Homes",
      cv.width / 2, 22
    );

    pulseT += 0.025;
    requestAnimationFrame(draw);
  }

  document.querySelectorAll("[data-grid-time]").forEach(function (b) {
    b.addEventListener("click", function () {
      curKey = b.dataset.gridTime;
      document.querySelectorAll("[data-grid-time]").forEach(function (x) { x.classList.toggle("active", x === b); });
    });
  });

  draw();
})();
