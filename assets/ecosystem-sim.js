/* HodderNet Ecosystem & Food Web Simulator (100% Offline, Bilingual EN / FR-CA) */
(function () {
  var canvas = document.getElementById("eco-canvas");
  var chartCanvas = document.getElementById("eco-chart");
  if (!canvas || !chartCanvas) return;
  var ctx = canvas.getContext("2d");
  var cctx = chartCanvas.getContext("2d");

  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };

  var TXT = {
    en: {
      seasons: ["🌸 Spring", "☀️ Summer", "🍂 Autumn", "❄️ Winter"],
      day: "Day",
      grass: "Grass",
      rabbits: "Rabbits",
      foxes: "Foxes",
      wolves: "Wolves",
      biodiv: "Biodiversity",
      runYear: "▶️ Run 4-Season Challenge",
      pause: "⏸️ Pause",
      resume: "▶️ Resume",
      reset: "↺ Reset Unbalanced Start",
      droughtBtn: "☀️ Drought",
      freezeBtn: "❄️ Freeze",
      rainBtn: "🌧️ Rain Boost",
      eventDrought: "☀️ SUMMER DROUGHT! Grass is drying up — watch out for overgrazing!",
      eventFreeze: "❄️ WINTER FREEZE! Food is scarce — keep predators & prey balanced!",
      eventRain: "🌧️ SPRING RAIN! Fresh grass is sprouting across the meadow!",
      eventNone: "🌿 Tip: Start has TOO MANY rabbits (58) and only 1 wolf! Lower rabbits, boost grass & add predators before hitting Run!",
      win: "🏆 4 SEASONS SURVIVED! Balanced ecosystem with {score}% biodiversity! ⭐ Star earned!",
      failExtinct: "⚠️ Ecosystem collapsed on Day {day}: {who} disappeared! Try adding wolves or adjusting populations.",
      failLowScore: "⏰ Year finished, but biodiversity was only {score}% (need ≥ 70% with all 4 species alive). Try again!",
      running: "🌍 Simulating Day {day}/120 — Keep Grass, Rabbits, Foxes & Wolves all alive!",
      inspectDefault: "🔍 Tap any species below to see its role in the Food Web!",
      roles: {
        grass: "🌿 PRODUCER (Plants): Uses sunlight, water & CO₂ to make food (photosynthesis). Every animal in the food web depends on producers!",
        rabbits: "🐇 PRIMARY CONSUMER (Herbivore): Eats grass and multiplies fast! Without predators, rabbits overgraze and crash the whole meadow.",
        foxes: "🦊 SECONDARY CONSUMER (Mesopredator): Hunts rabbits and keeps their population in check. Wolves help keep foxes from getting too crowded.",
        wolves: "🐺 APEX PREDATOR (Keystone Species): Hunts rabbits & foxes. Just like in Yellowstone Park, a few wolves create a 'trophic cascade' that saves the plants!"
      },
      intervention: "Conservation action applied!"
    },
    fr: {
      seasons: ["🌸 Printemps", "☀️ Été", "🍂 Automne", "❄️ Hiver"],
      day: "Jour",
      grass: "Herbe",
      rabbits: "Lapins",
      foxes: "Renards",
      wolves: "Loups",
      biodiv: "Biodiversité",
      runYear: "▶️ Lancer le défi 4 saisons",
      pause: "⏸️ Pause",
      resume: "▶️ Reprendre",
      reset: "↺ Réinitialiser (déséquilibré)",
      droughtBtn: "☀️ Sécheresse",
      freezeBtn: "❄️ Gel",
      rainBtn: "🌧️ Pluie",
      eventDrought: "☀️ SÉCHERESSE D'ÉTÉ! L'herbe sèche — attention au surpâturage!",
      eventFreeze: "❄️ GEL D'HIVER! La nourriture est rare — garde l'équilibre!",
      eventRain: "🌧️ PLUIE DE PRINTEMPS! L'herbe repousse partout dans la prairie!",
      eventNone: "🌿 Astuce : Il y a TROP de lapins (58) et un seul loup au départ! Réduis les lapins, ajoute de l'herbe et des prédateurs avant de lancer!",
      win: "🏆 4 SAISONS RÉUSSIES! Écosystème équilibré ({score}% biodiversité)! ⭐ Étoile gagnée!",
      failExtinct: "⚠️ Écosystème effondré au Jour {day} : {who} a disparu! Essaie d'ajouter des loups ou d'équilibrer les espèces.",
      failLowScore: "⏰ Année terminée, mais biodiversité à {score}% (objectif : ≥ 70% avec les 4 espèces vivantes). Réessaie!",
      running: "🌍 Simulation Jour {day}/120 — Garde Herbe, Lapins, Renards et Loups tous en vie!",
      inspectDefault: "🔍 Touche une espèce ci-dessous pour découvrir son rôle dans la chaîne alimentaire!",
      roles: {
        grass: "🌿 PRODUCTEUR (Plantes) : Utilise le soleil, l'eau et le CO₂ (photosynthèse). Toute la chaîne alimentaire dépend des plantes!",
        rabbits: "🐇 CONSOMMATEUR PRIMAIRE (Herbivore) : Mange l'herbe et se reproduit vite! Sans prédateurs, les lapins détruisent toute la prairie.",
        foxes: "🦊 CONSOMMATEUR SECONDAIRE (Mésoprédateur) : Chasse les lapins pour contrôler leur nombre. Les loups empêchent les renards d'être trop nombreux.",
        wolves: "🐺 PRÉDATEUR AU SOMMET (Espèce clé) : Chasse lapins et renards. Comme au parc Yellowstone, quelques loups créent une cascade trophique qui sauve les plantes!"
      },
      intervention: "Action de conservation appliquée!"
    }
  };
  var T = function () { return TXT[isFr() ? "fr" : "en"]; };

  /* DOM refs */
  var slGrass = document.getElementById("eco-sl-grass");
  var slRabbits = document.getElementById("eco-sl-rabbits");
  var slFoxes = document.getElementById("eco-sl-foxes");
  var slWolves = document.getElementById("eco-sl-wolves");
  var valGrass = document.getElementById("eco-val-grass");
  var valRabbits = document.getElementById("eco-val-rabbits");
  var valFoxes = document.getElementById("eco-val-foxes");
  var valWolves = document.getElementById("eco-val-wolves");
  var statDay = document.getElementById("eco-stat-day");
  var statSeason = document.getElementById("eco-stat-season");
  var statBiodiv = document.getElementById("eco-stat-biodiv");
  var banner = document.getElementById("eco-banner");
  var inspectBox = document.getElementById("eco-inspect");
  var btnRun = document.getElementById("eco-btn-run");
  var btnReset = document.getElementById("eco-btn-reset");
  var btnDrought = document.getElementById("eco-btn-drought");
  var btnFreeze = document.getElementById("eco-btn-freeze");
  var btnRain = document.getElementById("eco-btn-rain");

  /* Simulation state — intentionally unbalanced at start so defaults fail! */
  var state = {
    grass: 45,     // 0..100 (% meadow cover)
    rabbits: 58,   // 0..80 (way too many!)
    foxes: 2,      // 0..30
    wolves: 1,     // 0..15 (too few apex predators!)
    day: 0,        // 0..120 (30 days per season)
    running: false,
    finished: false,
    weather: "normal", // normal | drought | freeze | rain
    weatherTimer: 0,
    history: [],
    biodivSum: 0,
    biodivCount: 0,
    finalMsg: "",
    finalOk: false,
    tickAccum: 0,
    selectedRole: null
  };

  /* Visual critters for lively canvas */
  var critters = [];
  function syncCritters() {
    var want = {
      rabbit: Math.min(26, Math.round(state.rabbits / 2.2)),
      fox: Math.min(12, Math.round(state.foxes / 1.4)),
      wolf: Math.min(8, Math.round(state.wolves))
    };
    ["rabbit", "fox", "wolf"].forEach(function (type) {
      var cur = critters.filter(function (c) { return c.type === type; });
      while (cur.length < want[type]) {
        var obj = {
          type: type,
          x: 30 + Math.random() * (canvas.width - 60),
          y: 95 + Math.random() * (canvas.height - 125),
          vx: (Math.random() - 0.5) * (type === "rabbit" ? 1.4 : type === "fox" ? 1.1 : 0.9),
          vy: (Math.random() - 0.5) * 0.6,
          phase: Math.random() * Math.PI * 2
        };
        critters.push(obj);
        cur.push(obj);
      }
      while (cur.length > want[type]) {
        var rem = cur.pop();
        var idx = critters.indexOf(rem);
        if (idx >= 0) critters.splice(idx, 1);
      }
    });
  }

  function getSeasonIndex() {
    return Math.min(3, Math.floor(state.day / 30));
  }

  function calcBiodiversity() {
    if (state.grass < 1 || state.rabbits < 1 || state.foxes < 1 || state.wolves < 1) {
      var alive = (state.grass >= 1 ? 1 : 0) + (state.rabbits >= 1 ? 1 : 0) + (state.foxes >= 1 ? 1 : 0) + (state.wolves >= 1 ? 1 : 0);
      return Math.round(alive * 15);
    }
    /* Ideal ranges: grass 45-85, rabbits 14-36, foxes 5-14, wolves 2-6 */
    var gScore = 1 - Math.min(1, Math.abs(state.grass - 65) / 65);
    var rScore = 1 - Math.min(1, Math.abs(state.rabbits - 24) / 38);
    var fScore = 1 - Math.min(1, Math.abs(state.foxes - 9) / 16);
    var wScore = 1 - Math.min(1, Math.abs(state.wolves - 4) / 8);
    return Math.round(Math.max(10, Math.min(100, (gScore * 0.3 + rScore * 0.28 + fScore * 0.22 + wScore * 0.2) * 100)));
  }

  function stepDay() {
    if (!state.running || state.finished) return;
    state.day += 1;

    /* Scheduled seasonal stress events */
    if (state.day === 42) {
      state.weather = "drought";
      state.weatherTimer = 12;
    } else if (state.day === 96) {
      state.weather = "freeze";
      state.weatherTimer = 12;
    } else if (state.weatherTimer > 0) {
      state.weatherTimer -= 1;
      if (state.weatherTimer === 0) state.weather = "normal";
    }

    var season = getSeasonIndex();
    /* Seasonal grass growth factor */
    var growthBase = [0.22, 0.18, 0.14, 0.10][season];
    if (state.weather === "drought") growthBase *= 0.50;
    if (state.weather === "freeze") growthBase *= 0.55;
    if (state.weather === "rain") growthBase *= 1.65;

    var g = state.grass;
    var r = state.rabbits;
    var f = state.foxes;
    var w = state.wolves;

    /* Ecological dynamics (calibrated Lotka-Volterra for kid-readable waves) */
    var gGrowth = growthBase * Math.max(8, g) * (1 - g / 100);
    var gEaten = r * (state.weather === "freeze" ? 0.115 : 0.105);
    var dg = gGrowth - gEaten;

    var rBirth = r * 0.068 * Math.min(1.25, g / 45);
    var rStarve = r * (g < 18 ? 0.12 : g < 30 ? 0.035 : 0.012);
    var rHunted = r * (f * 0.0042 + w * 0.0052);
    var dr = rBirth - rStarve - rHunted;

    var fBirth = f * 0.044 * Math.min(1.3, r / 18);
    var fDeath = f * (r < 9 ? 0.085 : 0.026) + f * w * 0.0036;
    var df = fBirth - fDeath;

    var wFood = (r * 0.55 + f * 1.5);
    var wBirth = w * 0.028 * Math.min(1.25, wFood / 20);
    var wDeath = w * (wFood < 10 ? 0.07 : 0.022);
    var dw = wBirth - wDeath;

    state.grass = Math.max(0, Math.min(100, g + dg));
    state.rabbits = Math.max(0, Math.min(80, r + dr));
    state.foxes = Math.max(0, Math.min(30, f + df));
    state.wolves = Math.max(0, Math.min(15, w + dw));

    var bio = calcBiodiversity();
    state.biodivSum += bio;
    state.biodivCount += 1;
    state.history.push({
      g: state.grass,
      r: state.rabbits,
      f: state.foxes,
      w: state.wolves
    });
    if (state.history.length > 125) state.history.shift();

    /* Check collapse */
    var t = T();
    var extinct = null;
    if (state.grass < 1) extinct = t.grass;
    else if (state.rabbits < 0.8) extinct = t.rabbits;
    else if (state.foxes < 0.6) extinct = t.foxes;
    else if (state.wolves < 0.5) extinct = t.wolves;

    if (extinct) {
      state.running = false;
      state.finished = true;
      state.finalOk = false;
      state.finalMsg = t.failExtinct.replace("{day}", state.day).replace("{who}", extinct);
      syncSliders();
      updateUI();
      return;
    }

    /* Check 4-season completion (Day 120) */
    if (state.day >= 120) {
      state.running = false;
      state.finished = true;
      var avgScore = Math.round(state.biodivSum / Math.max(1, state.biodivCount));
      var allHealthy = state.grass >= 15 && state.rabbits >= 4 && state.foxes >= 1.5 && state.wolves >= 1;
      if (allHealthy && avgScore >= 70) {
        state.finalOk = true;
        state.finalMsg = t.win.replace("{score}", avgScore);
        if (window.HodderNet && window.HodderNet.markStar) {
          window.HodderNet.markStar("ecosystem-food-web");
        }
      } else {
        state.finalOk = false;
        state.finalMsg = t.failLowScore.replace("{score}", avgScore);
      }
    }

    syncSliders();
    syncCritters();
    updateUI();
  }

  function syncSliders() {
    if (slGrass) slGrass.value = Math.round(state.grass);
    if (slRabbits) slRabbits.value = Math.round(state.rabbits);
    if (slFoxes) slFoxes.value = Math.round(state.foxes);
    if (slWolves) slWolves.value = Math.round(state.wolves);
  }

  function updateUI() {
    var t = T();
    if (valGrass) valGrass.textContent = Math.round(state.grass) + "%";
    if (valRabbits) valRabbits.textContent = Math.round(state.rabbits);
    if (valFoxes) valFoxes.textContent = Math.round(state.foxes);
    if (valWolves) valWolves.textContent = Math.round(state.wolves);
    if (statDay) statDay.textContent = t.day + " " + state.day + "/120";
    if (statSeason) statSeason.textContent = t.seasons[getSeasonIndex()];
    var bio = calcBiodiversity();
    if (statBiodiv) {
      statBiodiv.textContent = t.biodiv + ": " + bio + "%";
      statBiodiv.style.color = bio >= 70 ? "#16a34a" : bio >= 45 ? "#d97706" : "#dc2626";
    }
    if (btnRun) {
      if (state.running) btnRun.textContent = t.pause;
      else if (state.day > 0 && !state.finished) btnRun.textContent = t.resume;
      else btnRun.textContent = t.runYear;
    }
    if (btnReset) btnReset.textContent = t.reset;
    if (btnDrought) btnDrought.textContent = t.droughtBtn;
    if (btnFreeze) btnFreeze.textContent = t.freezeBtn;
    if (btnRain) btnRain.textContent = t.rainBtn;

    if (banner) {
      if (state.finished && state.finalMsg) {
        banner.textContent = state.finalMsg;
        banner.style.background = state.finalOk ? "#dcfce7" : "#fee2e2";
        banner.style.color = state.finalOk ? "#166534" : "#991b1b";
      } else if (state.weather === "drought") {
        banner.textContent = t.eventDrought;
        banner.style.background = "#fef3c7";
        banner.style.color = "#92400e";
      } else if (state.weather === "freeze") {
        banner.textContent = t.eventFreeze;
        banner.style.background = "#e0f2fe";
        banner.style.color = "#075985";
      } else if (state.weather === "rain") {
        banner.textContent = t.eventRain;
        banner.style.background = "#dbeafe";
        banner.style.color = "#1e40af";
      } else if (state.running) {
        banner.textContent = t.running.replace("{day}", state.day);
        banner.style.background = "#f0fdf4";
        banner.style.color = "#166534";
      } else {
        banner.textContent = t.eventNone;
        banner.style.background = "#fef9c3";
        banner.style.color = "#854d0e";
      }
    }
    if (inspectBox) {
      inspectBox.textContent = state.selectedRole ? t.roles[state.selectedRole] : t.inspectDefault;
    }
  }

  function resetSim() {
    state.grass = 45;
    state.rabbits = 58;
    state.foxes = 2;
    state.wolves = 1;
    state.day = 0;
    state.running = false;
    state.finished = false;
    state.weather = "normal";
    state.weatherTimer = 0;
    state.history = [{ g: 45, r: 58, f: 2, w: 1 }];
    state.biodivSum = 0;
    state.biodivCount = 0;
    state.finalMsg = "";
    state.finalOk = false;
    syncSliders();
    syncCritters();
    updateUI();
  }

  /* Bind sliders */
  function bindSlider(el, key) {
    if (!el) return;
    el.addEventListener("input", function () {
      state[key] = parseFloat(el.value);
      if (state.finished) {
        state.finished = false;
        state.finalMsg = "";
        state.day = 0;
        state.biodivSum = 0;
        state.biodivCount = 0;
        state.history = [{ g: state.grass, r: state.rabbits, f: state.foxes, w: state.wolves }];
      }
      syncCritters();
      updateUI();
    });
  }
  bindSlider(slGrass, "grass");
  bindSlider(slRabbits, "rabbits");
  bindSlider(slFoxes, "foxes");
  bindSlider(slWolves, "wolves");

  if (btnRun) {
    btnRun.addEventListener("click", function () {
      if (state.finished) {
        state.day = 0;
        state.finished = false;
        state.finalMsg = "";
        state.biodivSum = 0;
        state.biodivCount = 0;
        state.weather = "normal";
        state.weatherTimer = 0;
        state.history = [{ g: state.grass, r: state.rabbits, f: state.foxes, w: state.wolves }];
      }
      state.running = !state.running;
      updateUI();
    });
  }
  if (btnReset) btnReset.addEventListener("click", resetSim);
  if (btnDrought) btnDrought.addEventListener("click", function () { state.weather = "drought"; state.weatherTimer = 14; updateUI(); });
  if (btnFreeze) btnFreeze.addEventListener("click", function () { state.weather = "freeze"; state.weatherTimer = 14; updateUI(); });
  if (btnRain) btnRain.addEventListener("click", function () { state.weather = "rain"; state.weatherTimer = 12; updateUI(); });

  document.querySelectorAll("[data-eco-role]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.selectedRole = btn.getAttribute("data-eco-role");
      updateUI();
    });
  });

  window.addEventListener("hoddernet:langchange", updateUI);

  /* Render Meadow Canvas + Population Chart */
  var frameT = 0;
  function drawScene() {
    frameT += 0.04;
    var W = canvas.width, H = canvas.height;
    var season = getSeasonIndex();

    /* Sky */
    var skyColors = [
      ["#7dd3fc", "#e0f2fe"],
      ["#38bdf8", "#fef9c3"],
      ["#fdba74", "#fef3c7"],
      ["#94a3b8", "#e2e8f0"]
    ][season];
    var grad = ctx.createLinearGradient(0, 0, 0, 82);
    grad.addColorStop(0, skyColors[0]);
    grad.addColorStop(1, skyColors[1]);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, 82);

    /* Sun / Snow Cloud */
    ctx.fillStyle = state.weather === "drought" ? "#f59e0b" : season === 3 ? "#cbd5e1" : "#fde047";
    ctx.beginPath();
    ctx.arc(W - 60, 34, state.weather === "drought" ? 22 : 16, 0, Math.PI * 2);
    ctx.fill();

    /* Meadow ground */
    var lush = state.grass / 100;
    var groundBase = season === 3 ? "#cbd5e1" : state.weather === "drought" ? "#d6b87c" : season === 2 ? "#c29b58" : "#86efac";
    ctx.fillStyle = groundBase;
    ctx.fillRect(0, 82, W, H - 82);

    /* Lush green tint overlay proportional to grass */
    if (lush > 0.05) {
      ctx.fillStyle = season === 3 ? "rgba(134, 239, 172, " + (lush * 0.25) + ")" : "rgba(34, 197, 94, " + (lush * 0.52) + ")";
      ctx.fillRect(0, 82, W, H - 82);
    }

    /* Swaying grass tufts */
    var tuftCount = Math.round(state.grass * 0.65);
    ctx.strokeStyle = season === 2 ? "#a16207" : season === 3 ? "#64748b" : "#15803d";
    ctx.lineWidth = 2;
    for (var i = 0; i < tuftCount; i++) {
      var gx = ((i * 73) % (W - 24)) + 12;
      var gy = 98 + ((i * 47) % (H - 112));
      var sway = Math.sin(frameT * 1.4 + i) * 3;
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.lineTo(gx - 4 + sway, gy - 11);
      ctx.moveTo(gx, gy);
      ctx.lineTo(gx + 3 + sway, gy - 13);
      ctx.stroke();
    }

    /* Move and draw critters */
    ctx.font = "20px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (var j = 0; j < critters.length; j++) {
      var c = critters[j];
      if (state.running) {
        c.x += c.vx;
        c.y += c.vy;
        if (c.x < 20 || c.x > W - 20) c.vx *= -1;
        if (c.y < 96 || c.y > H - 18) c.vy *= -1;
      }
      var hop = c.type === "rabbit" ? Math.abs(Math.sin(frameT * 3 + c.phase)) * 5 : 0;
      var emo = c.type === "rabbit" ? "🐇" : c.type === "fox" ? "🦊" : "🐺";
      ctx.fillText(emo, c.x, c.y - hop);
    }

    /* Weather particles */
    if (state.weather === "rain") {
      ctx.strokeStyle = "rgba(37, 99, 235, 0.55)";
      ctx.lineWidth = 1.5;
      for (var r = 0; r < 35; r++) {
        var rx = ((r * 53 + frameT * 90) % W);
        var ry = ((r * 37 + frameT * 160) % H);
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - 4, ry + 12);
        ctx.stroke();
      }
    } else if (state.weather === "freeze" || season === 3) {
      ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
      for (var s = 0; s < 30; s++) {
        var sx = ((s * 67 + Math.sin(frameT + s) * 18) % W + W) % W;
        var sy = ((s * 41 + frameT * 32) % H);
        ctx.beginPath();
        ctx.arc(sx, sy, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    /* Draw Population Wave Chart */
    var CW = chartCanvas.width, CH = chartCanvas.height;
    cctx.fillStyle = "#0f172a";
    cctx.fillRect(0, 0, CW, CH);

    /* Season divider lines */
    cctx.strokeStyle = "rgba(148,163,184,0.22)";
    cctx.lineWidth = 1;
    for (var q = 1; q <= 3; q++) {
      var qx = (q / 4) * CW;
      cctx.beginPath();
      cctx.moveTo(qx, 0);
      cctx.lineTo(qx, CH);
      cctx.stroke();
    }

    var hist = state.history;
    if (hist.length > 1) {
      var series = [
        { key: "g", max: 100, color: "#4ade80" },
        { key: "r", max: 80, color: "#fbbf24" },
        { key: "f", max: 30, color: "#fb923c" },
        { key: "w", max: 15, color: "#60a5fa" }
      ];
      series.forEach(function (sr) {
        cctx.strokeStyle = sr.color;
        cctx.lineWidth = 2.2;
        cctx.beginPath();
        for (var k = 0; k < hist.length; k++) {
          var x = (k / 120) * CW;
          var y = CH - 8 - (hist[k][sr.key] / sr.max) * (CH - 18);
          if (k === 0) cctx.moveTo(x, y);
          else cctx.lineTo(x, y);
        }
        cctx.stroke();
      });
    }
  }

  /* Loop: ~4 simulated days per second */
  var lastTime = 0;
  function loop(ts) {
    if (!lastTime) lastTime = ts;
    var dt = Math.min(0.1, (ts - lastTime) / 1000);
    lastTime = ts;
    if (state.running) {
      state.tickAccum += dt;
      if (state.tickAccum >= 0.22) {
        state.tickAccum -= 0.22;
        stepDay();
      }
    }
    drawScene();
    requestAnimationFrame(loop);
  }

  resetSim();
  requestAnimationFrame(loop);
})();
