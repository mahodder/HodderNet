/* HodderNet Interactive Solar System Orrery v2.0 (100% Offline, Bilingual EN / FR-CA) */
(function () {
  var canvas = document.getElementById("orr-canvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");

  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };

  var PLANETS = [
    {
      id: "mercury", r: 34, sz: 5, col: "#cbd5e1", spd: 4.15, yearDays: 88, grav: 0.38,
      en: { name: "Mercury", info: "☿️ Mercury — Closest to the Sun! 1 year = 88 Earth days · 0 moons · Swings from -180°C to +430°C.", clue: "Which planet zooms around the Sun in just 88 Earth days?" },
      fr: { name: "Mercure", info: "☿️ Mercure — La plus proche du Soleil ! 1 an = 88 jours terrestres · 0 lune · De -180 °C à +430 °C.", clue: "Quelle planète fait le tour du Soleil en seulement 88 jours terrestres ?" }
    },
    {
      id: "venus", r: 54, sz: 7, col: "#fcd34d", spd: 1.62, yearDays: 225, grav: 0.91,
      en: { name: "Venus", info: "♀️ Venus — Hottest planet (465°C) due to thick CO₂ clouds! Spins backwards · 0 moons.", clue: "Which planet is the HOTTEST (465°C) and spins backwards?" },
      fr: { name: "Vénus", info: "♀️ Vénus — La planète la plus chaude (465 °C) sous d'épais nuages de CO₂ ! Tourne à l'envers · 0 lune.", clue: "Quelle planète est la PLUS CHAUDE (465 °C) et tourne à l'envers ?" }
    },
    {
      id: "earth", r: 76, sz: 7.5, col: "#38bdf8", spd: 1.0, yearDays: 365.25, grav: 1.0,
      en: { name: "Earth", info: "🌍 Earth — Our home! 1 year = 365.25 days · 1 Moon · Only known world with liquid oceans & life.", clue: "Which rocky planet has liquid oceans and 1 big Moon?" },
      fr: { name: "Terre", info: "🌍 Terre — Notre maison ! 1 an = 365,25 jours · 1 Lune · Seul monde connu avec des océans liquides et la vie.", clue: "Quelle planète rocheuse possède des océans liquides et 1 grande Lune ?" }
    },
    {
      id: "mars", r: 98, sz: 6, col: "#f87171", spd: 0.53, yearDays: 687, grav: 0.38,
      en: { name: "Mars", info: "🔴 Mars — The Red Planet (iron-oxide rust)! Home to Olympus Mons (tallest volcano) · 2 tiny moons.", clue: "Which Red Planet is home to Olympus Mons, the tallest volcano?" },
      fr: { name: "Mars", info: "🔴 Mars — La planète rouge (rouille de fer) ! Abrite Olympus Mons (plus haut volcan) · 2 petites lunes.", clue: "Quelle planète rouge abrite Olympus Mons, le plus haut volcan ?" }
    },
    {
      id: "jupiter", r: 128, sz: 13, col: "#fb923c", spd: 0.22, yearDays: 4333, grav: 2.34,
      en: { name: "Jupiter", info: "🪐 Jupiter — Biggest planet (1,300 Earths fit inside!) · 95+ moons · Famous Great Red Spot storm.", clue: "Which giant planet could fit 1,300 Earths inside and has the Great Red Spot?" },
      fr: { name: "Jupiter", info: "🪐 Jupiter — La plus grosse planète (1 300 Terres rentrent dedans !) · 95+ lunes · Grande Tache rouge.", clue: "Quelle planète géante pourrait contenir 1 300 Terres et a la Grande Tache rouge ?" }
    },
    {
      id: "saturn", r: 156, sz: 11, col: "#fde68a", spd: 0.14, yearDays: 10759, grav: 1.06,
      en: { name: "Saturn", info: "💍 Saturn — Dazzling ice-and-rock rings! Less dense than water · 146+ moons (including Titan!).", clue: "Which planet has giant icy rings and is less dense than water?" },
      fr: { name: "Saturne", info: "💍 Saturne — Des anneaux spectaculaires de glace et de roche ! Moins dense que l'eau · 146+ lunes.", clue: "Quelle planète a d'immenses anneaux de glace et est moins dense que l'eau ?" }
    },
    {
      id: "uranus", r: 176, sz: 8.5, col: "#67e8f9", spd: 0.09, yearDays: 30687, grav: 0.92,
      en: { name: "Uranus", info: "🧊 Uranus — Ice giant tilted 98° on its side (rolls like a bowling ball!) · 28 moons.", clue: "Which ice giant is tilted 98° on its side and rolls around the Sun?" },
      fr: { name: "Uranus", info: "🧊 Uranus — Géante de glace inclinée à 98° sur le côté (roule comme une boule !) · 28 lunes.", clue: "Quelle géante de glace est inclinée à 98° sur le côté ?" }
    },
    {
      id: "neptune", r: 192, sz: 8.5, col: "#60a5fa", spd: 0.06, yearDays: 60190, grav: 1.19,
      en: { name: "Neptune", info: "🌊 Neptune — Windiest planet (2,100 km/h winds!) · 1 year = 165 Earth years · 16 moons.", clue: "Which deep-blue planet has 2,100 km/h supersonic winds?" },
      fr: { name: "Neptune", info: "🌊 Neptune — La plus venteuse (vents à 2 100 km/h !) · 1 an = 165 ans terrestres · 16 lunes.", clue: "Quelle planète bleu profond a des vents supersoniques de 2 100 km/h ?" }
    }
  ];

  var TXT = {
    en: {
      speed: "⏱️ Time Warp:",
      pause: "⏸️ Pause",
      play: "▶️ Play",
      years: "Earth Years Elapsed:",
      calcTitle: "🧑‍🚀 Your Age & Weight on",
      ageLbl: "Your Earth Age:",
      wtLbl: "Your Weight (kg):",
      calcRes: "On {p}, you would be {age} {p}-years old and weigh {wt} kg (gravity {g}× Earth)!",
      quizBtn: "🔎 Planet Detective Challenge",
      quizDone: "🏆 Planet Detective Master! ({n}/3) ⭐ Star earned!",
      quizPrompt: "🔎 Detective ({n}/3): {clue} (Click the planet!)",
      quizWrong: "Not {p}! Try another planet for this clue!",
      quizRight: "✅ Spot on! That's {p}!"
    },
    fr: {
      speed: "⏱️ Vitesse :",
      pause: "⏸️ Pause",
      play: "▶️ Lecture",
      years: "Années terrestres écoulées :",
      calcTitle: "🧑‍🚀 Ton âge et ton poids sur",
      ageLbl: "Ton âge sur Terre :",
      wtLbl: "Ton poids (kg) :",
      calcRes: "Sur {p}, tu aurais {age} ans (en années de {p}) et tu pèserais {wt} kg (gravité {g}× la Terre) !",
      quizBtn: "🔎 Défi Détective des planètes",
      quizDone: "🏆 Maître Détective des planètes ! ({n}/3) ⭐ Étoile gagnée !",
      quizPrompt: "🔎 Détective ({n}/3) : {clue} (Clique sur la planète !)",
      quizWrong: "Pas {p} ! Essaie une autre planète pour cet indice !",
      quizRight: "✅ Bravo ! C'est bien {p} !"
    }
  };
  var T = function () { return TXT[isFr() ? "fr" : "en"]; };

  var bar = document.getElementById("orr-planets");
  var infoEl = document.getElementById("orr-info");
  var calcEl = document.getElementById("orr-calc");
  var spdEl = document.getElementById("orr-speed");
  var spdLbl = document.getElementById("orr-speed-lbl");
  var pauseBtn = document.getElementById("orr-pause");
  var yearEl = document.getElementById("orr-years");
  var ageIn = document.getElementById("orr-age");
  var wtIn = document.getElementById("orr-wt");
  var ageLbl = document.getElementById("orr-age-lbl");
  var wtLbl = document.getElementById("orr-wt-lbl");
  var quizBtn = document.getElementById("orr-quiz-btn");
  var quizBox = document.getElementById("orr-quiz-box");

  var sel = 2, t = 0, paused = false, seen = { 2: true };
  var quizActive = false, quizTarget = 4, quizScore = 0, quizFeedback = "";
  var planetPos = [];

  var stars = [];
  for (var s = 0; s < 80; s++) {
    stars.push({ x: (s * 89) % 640, y: (s * 53) % 410, r: (s % 3 === 0 ? 1.5 : 0.8) });
  }

  function pickQuizTarget() {
    var next = Math.floor(Math.random() * PLANETS.length);
    if (next === quizTarget) next = (next + 1) % PLANETS.length;
    quizTarget = next;
  }

  function updateUI() {
    var lang = isFr() ? "fr" : "en";
    var tr = T();
    var p = PLANETS[sel];
    var pName = p[lang].name;

    if (bar) {
      bar.innerHTML = "";
      PLANETS.forEach(function (pl, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "game-pill" + (i === sel ? " active" : "");
        b.textContent = pl[lang].name;
        b.addEventListener("click", function () { selectPlanet(i); });
        bar.appendChild(b);
      });
    }
    if (spdLbl) spdLbl.textContent = tr.speed;
    if (pauseBtn) pauseBtn.textContent = paused ? tr.play : tr.pause;
    if (ageLbl) ageLbl.textContent = tr.ageLbl;
    if (wtLbl) wtLbl.textContent = tr.wtLbl;
    if (quizBtn) quizBtn.textContent = tr.quizBtn;
    if (infoEl) infoEl.textContent = p[lang].info;

    var age = Math.max(1, Number(ageIn ? ageIn.value : 9) || 9);
    var wt = Math.max(5, Number(wtIn ? wtIn.value : 30) || 30);
    var pAge = (age * 365.25 / p.yearDays);
    var pAgeStr = pAge >= 10 ? pAge.toFixed(1) : pAge.toFixed(2);
    var pWtStr = (wt * p.grav).toFixed(1);
    if (calcEl) {
      calcEl.textContent = tr.calcRes
        .replace(/\{p\}/g, pName)
        .replace("{age}", pAgeStr)
        .replace("{wt}", pWtStr)
        .replace("{g}", p.grav);
    }

    if (quizBox) {
      if (!quizActive) {
        quizBox.style.display = "none";
      } else {
        quizBox.style.display = "";
        if (quizScore >= 3) {
          quizBox.textContent = tr.quizDone.replace("{n}", quizScore);
        } else {
          var clue = PLANETS[quizTarget][lang].clue;
          quizBox.textContent = (quizFeedback ? quizFeedback + " — " : "") + tr.quizPrompt.replace("{n}", quizScore).replace("{clue}", clue);
        }
      }
    }
  }

  function selectPlanet(i) {
    sel = i;
    seen[i] = true;
    var lang = isFr() ? "fr" : "en";
    if (quizActive && quizScore < 3) {
      if (i === quizTarget) {
        quizScore += 1;
        quizFeedback = T().quizRight.replace("{p}", PLANETS[i][lang].name);
        if (quizScore >= 3 && window.HodderNet && window.HodderNet.markStar) {
          window.HodderNet.markStar("solar-system");
          if (window.HodderNet.celebrate) window.HodderNet.celebrate();
        } else {
          pickQuizTarget();
        }
      } else {
        quizFeedback = T().quizWrong.replace("{p}", PLANETS[i][lang].name);
      }
    }
    if (Object.keys(seen).length >= 5 && window.HodderNet && window.HodderNet.markStar) {
      window.HodderNet.markStar("solar-system");
    }
    updateUI();
  }

  /* Click directly on canvas planets */
  canvas.addEventListener("click", function (e) {
    var rect = canvas.getBoundingClientRect();
    var mx = (e.clientX - rect.left) * (canvas.width / rect.width);
    var my = (e.clientY - rect.top) * (canvas.height / rect.height);
    var best = -1, bestD = 26;
    for (var i = 0; i < planetPos.length; i++) {
      var dx = mx - planetPos[i].x, dy = my - planetPos[i].y;
      var d = Math.sqrt(dx * dx + dy * dy);
      if (d < bestD) { bestD = d; best = i; }
    }
    if (best >= 0) selectPlanet(best);
  });

  if (pauseBtn) pauseBtn.addEventListener("click", function () { paused = !paused; updateUI(); });
  if (ageIn) ageIn.addEventListener("input", updateUI);
  if (wtIn) wtIn.addEventListener("input", updateUI);
  if (quizBtn) {
    quizBtn.addEventListener("click", function () {
      quizActive = !quizActive;
      if (quizActive) { quizScore = 0; quizFeedback = ""; pickQuizTarget(); }
      updateUI();
    });
  }
  window.addEventListener("hoddernet:langchange", updateUI);

  function draw() {
    var W = canvas.width, H = canvas.height;
    var cx = W / 2, cy = H / 2;
    ctx.fillStyle = "#070b1d";
    ctx.fillRect(0, 0, W, H);

    /* Stars */
    ctx.fillStyle = "rgba(255,255,255,0.65)";
    for (var s = 0; s < stars.length; s++) {
      ctx.beginPath(); ctx.arc(stars[s].x, stars[s].y, stars[s].r, 0, Math.PI * 2); ctx.fill();
    }

    /* Asteroid belt between Mars (98) and Jupiter (128) */
    ctx.fillStyle = "rgba(148,163,184,0.35)";
    for (var a = 0; a < 55; a++) {
      var aa = (a / 55) * Math.PI * 2 + t * 0.08;
      var ar = 112 + (a % 3) * 2.5;
      ctx.beginPath(); ctx.arc(cx + Math.cos(aa) * ar, cy + Math.sin(aa) * ar, 1.2, 0, Math.PI * 2); ctx.fill();
    }

    /* Glowing Sun */
    var sunG = ctx.createRadialGradient(cx, cy, 8, cx, cy, 28);
    sunG.addColorStop(0, "#fef08a");
    sunG.addColorStop(0.55, "#f59e0b");
    sunG.addColorStop(1, "rgba(245,158,11,0)");
    ctx.fillStyle = sunG;
    ctx.beginPath(); ctx.arc(cx, cy, 28, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fde047";
    ctx.beginPath(); ctx.arc(cx, cy, 15, 0, Math.PI * 2); ctx.fill();

    planetPos = [];
    var lang = isFr() ? "fr" : "en";
    PLANETS.forEach(function (p, i) {
      ctx.strokeStyle = i === sel ? "rgba(250,204,21,0.75)" : "rgba(148,163,184,0.22)";
      ctx.lineWidth = i === sel ? 2 : 1;
      ctx.beginPath(); ctx.arc(cx, cy, p.r, 0, Math.PI * 2); ctx.stroke();

      var ang = t * p.spd + i * 1.1;
      var px = cx + Math.cos(ang) * p.r;
      var py = cy + Math.sin(ang) * p.r;
      planetPos.push({ x: px, y: py });

      ctx.fillStyle = p.col;
      ctx.beginPath(); ctx.arc(px, py, p.sz, 0, Math.PI * 2); ctx.fill();

      /* Earth's Moon */
      if (p.id === "earth") {
        var ma = t * 12;
        ctx.fillStyle = "#e2e8f0";
        ctx.beginPath(); ctx.arc(px + Math.cos(ma) * 12, py + Math.sin(ma) * 12, 2.2, 0, Math.PI * 2); ctx.fill();
      }
      /* Saturn's Rings */
      if (p.id === "saturn") {
        ctx.strokeStyle = "#fde68a";
        ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.ellipse(px, py, p.sz + 7, p.sz * 0.42, 0.35, 0, Math.PI * 2); ctx.stroke();
      }
      if (i === sel) {
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(px, py, p.sz + 5, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 12px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(p[lang].name, px, py - p.sz - 9);
      }
    });

    if (!paused) {
      t += 0.012 * Number(spdEl ? spdEl.value : 2);
      if (yearEl) {
        yearEl.textContent = T().years + " " + (t / (Math.PI * 2)).toFixed(2);
      }
    }
    requestAnimationFrame(draw);
  }

  updateUI();
  requestAnimationFrame(draw);
})();
