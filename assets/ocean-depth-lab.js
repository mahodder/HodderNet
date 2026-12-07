/* HodderNet Deep-Sea Submersible & Ocean Depth Explorer v2.0 (100% Offline, Bilingual EN / FR-CA) */
(function () {
  var canvas = document.getElementById("oce-canvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");

  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };

  /* Low-latency Web Audio for Sonar Ping & Hull Creak */
  var audioCtx = null;
  function getAudio() {
    if (window.HodderNet && window.HodderNet.soundEnabled === false) return null;
    try {
      if (!audioCtx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        audioCtx = new AC({ latencyHint: "interactive" });
      }
      if (audioCtx.state === "suspended") audioCtx.resume();
      return audioCtx;
    } catch (e) { return null; }
  }
  function playSonarSound() {
    var ac = getAudio();
    if (!ac) return;
    var now = ac.currentTime;
    /* Main ping + soft distant echo */
    [0, 0.38].forEach(function (delay, idx) {
      var osc = ac.createOscillator();
      var g = ac.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(idx === 0 ? 1320 : 1290, now + delay);
      g.gain.setValueAtTime(0.0001, now + delay);
      g.gain.exponentialRampToValueAtTime(idx === 0 ? 0.16 : 0.05, now + delay + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + delay + 0.45);
      osc.connect(g); g.connect(ac.destination);
      osc.start(now + delay); osc.stop(now + delay + 0.46);
    });
  }
  function playCreakSound() {
    var ac = getAudio();
    if (!ac) return;
    var now = ac.currentTime;
    var osc = ac.createOscillator();
    var g = ac.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(115, now);
    osc.frequency.linearRampToValueAtTime(78, now + 0.22);
    g.gain.setValueAtTime(0.08, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
    osc.connect(g); g.connect(ac.destination);
    osc.start(now); osc.stop(now + 0.25);
  }

  var HULLS = [
    { id: "alu", maxDepth: 500, need: 0, en: "🛡️ Mk I Aluminum (500 m)", fr: "🛡️ Mk I Aluminium (500 m)" },
    { id: "steel", maxDepth: 3500, need: 2, en: "⚙️ Mk II Steel (3,500 m)", fr: "⚙️ Mk II Acier (3 500 m)" },
    { id: "ti", maxDepth: 11000, need: 5, en: "💎 Mk III Titanium (11,000 m)", fr: "💎 Mk III Titane (11 000 m)" }
  ];

  var ZONES = [
    { id: "sun", min: 0, max: 200, en: "☀️ Sunlight Zone", fr: "☀️ Zone ensoleillée", colTop: "#38bdf8", colBot: "#0284c7" },
    { id: "twi", min: 200, max: 1000, en: "🌅 Twilight Zone", fr: "🌅 Zone crépusculaire", colTop: "#0369a1", colBot: "#1e3a8a" },
    { id: "mid", min: 1000, max: 4000, en: "🌑 Midnight Zone", fr: "🌑 Zone de minuit", colTop: "#172554", colBot: "#090d1f" },
    { id: "aby", min: 4000, max: 6000, en: "🌌 Abyssal Zone", fr: "🌌 Zone abyssale", colTop: "#090d1f", colBot: "#030712" },
    { id: "had", min: 6000, max: 11000, en: "🕳️ Hadal Trench", fr: "🕳️ Zone hadale", colTop: "#030712", colBot: "#000000" }
  ];

  var LANDMARKS = [
    { depth: 40, emo: "🤿", en: "Scuba Limit (40 m)", fr: "Limite plongée (40 m)" },
    { depth: 553, emo: "🗼", en: "CN Tower Height (553 m)", fr: "Hauteur Tour CN (553 m)" },
    { depth: 3800, emo: "🚢", en: "RMS Titanic Wreck (3,800 m)", fr: "Épave du Titanic (3 800 m)" },
    { depth: 8849, emo: "🏔️", en: "Mt. Everest Upside-Down (8,849 m)", fr: "Mont Everest inversé (8 849 m)" },
    { depth: 10935, emo: "⚓", en: "Challenger Deep (10,935 m)", fr: "Challenger Deep (10 935 m)" }
  ];

  var SAMPLES = [
    {
      id: "titanic", depth: 3800, tol: 500, emo: "🚢",
      en: { name: "Titanic Rusticle", msg: "🦾 Collected: RMS Titanic Iron-Eating Rusticle (3,800 m)! Microbes slowly turn the steel hull into icicle-like rust!" },
      fr: { name: "Stalactite du Titanic", msg: "🦾 Échantillon récolté : Stalactite de rouille du Titanic (3 800 m) ! Des microbes transforment lentement la coque !" }
    },
    {
      id: "vent", depth: 6800, tol: 650, emo: "💎",
      en: { name: "Vent Sulfide Crystal", msg: "🦾 Collected: Hydrothermal Vent Mineral Crystal (6,800 m)! Formed where 350°C volcanic water hits freezing 2°C ocean!" },
      fr: { name: "Cristal hydrothermal", msg: "🦾 Échantillon récolté : Cristal de cheminée hydrothermale (6 800 m) ! Formé quand l'eau à 350 °C touche l'océan glacé !" }
    },
    {
      id: "core", depth: 10850, tol: 450, emo: "🧪",
      en: { name: "Mariana Trench Core", msg: "🦾 Collected: Challenger Deep Sediment Core (10,935 m)! Packed with resilient deep-sea microbes under 1,080 atm!" },
      fr: { name: "Carotte des Mariannes", msg: "🦾 Échantillon récolté : Sédiment de Challenger Deep (10 935 m) ! Rempli de microbes survivant sous 1 080 atm !" }
    }
  ];

  var CREATURES = [
    {
      id: "dolphin", depth: 50, emo: "🐬", glow: false,
      en: { name: "Dolphin", fact: "🐬 Bottlenose Dolphin (50 m) — Uses echolocation sonar clicks to hunt fish and sleeps with half its brain awake!" },
      fr: { name: "Dauphin", fact: "🐬 Grand dauphin (50 m) — Utilise le sonar (écholocalisation) pour chasser et dort avec une moitié du cerveau !" }
    },
    {
      id: "turtle", depth: 150, emo: "🐢", glow: false,
      en: { name: "Sea Turtle", fact: "🐢 Green Sea Turtle (150 m) — Can hold its breath for hours and uses Earth's magnetic field like a built-in GPS!" },
      fr: { name: "Tortue", fact: "🐢 Tortue verte (150 m) — Retient son souffle des heures et utilise le champ magnétique terrestre comme un GPS !" }
    },
    {
      id: "shark", depth: 420, emo: "🦈", glow: false,
      en: { name: "Great White", fact: "🦈 Great White Shark (420 m) — Senses tiny electric pulses from other animals' heartbeats using special snout pores!" },
      fr: { name: "Requin blanc", fact: "🦈 Grand requin blanc (420 m) — Détecte les signaux électriques des battements de cœur grâce à son museau !" }
    },
    {
      id: "octopus", depth: 820, emo: "🐙", glow: false,
      en: { name: "Giant Octopus", fact: "🐙 Giant Pacific Octopus (820 m) — Has 3 hearts, blue copper-based blood, and 9 brains (one in each arm!)." },
      fr: { name: "Pieuvre", fact: "🐙 Pieuvre géante (820 m) — Possède 3 cœurs, du sang bleu au cuivre et 9 cerveaux (un dans chaque bras !)." }
    },
    {
      id: "squid", depth: 1600, emo: "🦑", glow: true,
      en: { name: "Giant Squid", fact: "🦑 Giant Squid (1,600 m) — Grows up to 13 m long with eyes the size of basketballs to spot faint bioluminescent flashes!" },
      fr: { name: "Calmar géant", fact: "🦑 Calmar géant (1 600 m) — Mesure jusqu'à 13 m avec des yeux gros comme des ballons de basket !" }
    },
    {
      id: "whale", depth: 2300, emo: "🐋", glow: false,
      en: { name: "Sperm Whale", fact: "🐋 Sperm Whale (2,300 m) — Deepest-diving mammal on Earth! Holds its breath for 90 minutes to hunt giant squid!" },
      fr: { name: "Cachalot", fact: "🐋 Cachalot (2 300 m) — Mammifère qui plonge le plus profond ! Retient son souffle 90 minutes pour chasser !" }
    },
    {
      id: "angler", depth: 3300, emo: "🐟", glow: true,
      en: { name: "Anglerfish", fact: "🐟 Deep-Sea Anglerfish (3,300 m) — Dangles a bioluminescent fishing-rod lure packed with glowing bacteria in pitch-black water!" },
      fr: { name: "Baudroie", fact: "🐟 Baudroie abyssale (3 300 m) — Agite une canne à pêche lumineuse remplie de bactéries bioluminescentes !" }
    },
    {
      id: "dumbo", depth: 4800, emo: "🐙", glow: true,
      en: { name: "Dumbo Octo", fact: "🐙 Dumbo Octopus (4,800 m) — Flaps cute ear-like fins to glide over the abyssal plain at 480× surface pressure!" },
      fr: { name: "Pieuvre Dumbo", fact: "🐙 Pieuvre Dumbo (4 800 m) — Bat ses nageoires en forme d'oreilles pour planer au-dessus des abysses !" }
    },
    {
      id: "vent", depth: 6800, emo: "🌋", glow: true,
      en: { name: "Vent Worms", fact: "🌋 Hydrothermal Vent Tube Worms (6,800 m) — Thrive near 350°C volcanic vents with ZERO sunlight using chemosynthesis!" },
      fr: { name: "Vers abyssaux", fact: "🌋 Vers hydrothermaux (6 800 m) — Vivent près de cheminées à 350 °C SANS soleil grâce à la chimiosynthèse !" }
    },
    {
      id: "snailfish", depth: 8300, emo: "🐟", glow: true,
      en: { name: "Snailfish", fact: "🐟 Mariana Snailfish (8,300 m) — Deepest fish ever filmed! Uses squishy gel bodies & TMAO molecules to survive crushing pressure!" },
      fr: { name: "Limace de mer", fact: "🐟 Limace de mer des Mariannes (8 300 m) — Le poisson filmé le plus profond ! Survit grâce à la molécule TMAO !" }
    }
  ];

  var TXT = {
    en: {
      depthLbl: "🔽 Depth:",
      lightOn: "🔦 Spotlight: ON",
      lightOff: "✨ Bioluminescence View",
      sonarBtn: "📡 Sonar Ping",
      clawBtn: "🦾 Collect Sample",
      upBtn: "⬆️ Up",
      downBtn: "⬇️ Dive",
      hud: "{zone} · {d} m · {p} atm · {t}°C · Species {n}/10 · Samples {s}/3",
      intro: "👆 Tap any sea creature swimming in the water to SCAN it! Scan 2 shallow species to unlock Mk II Steel Hull (3,500 m) and 5 for Titanium (11,000 m)!",
      tapScan: "👆 Tap to Scan!",
      hullWarn: "⚠️ HULL LIMIT ({max} m)! Your {hull} can't safely dive deeper! Scan {need} species total to unlock the next Hull upgrade!",
      hullUnlocked: "🛠️ NEW HULL UNLOCKED! Tap {hull} above to dive deeper!",
      sonarFound: "📡 SONAR PING! Undiscovered creature detected near {d} m!",
      sonarAll: "📡 SONAR PING! All 10 ocean species discovered!",
      clawNone: "🦾 No sample site here! Visit RMS Titanic (3,800 m), Hydrothermal Vents (6,800 m), or Challenger Deep (10,850 m)!",
      needLight: "🔦 That creature doesn't glow! Turn Spotlight ON to scan it (or turn Spotlight OFF for Bioluminescence View on glowing species!).",
      starWon: " 🏆 DEEP-SEA MASTER! ⭐ Star earned!",
      locked: "🔒 Need {n} species"
    },
    fr: {
      depthLbl: "🔽 Profondeur :",
      lightOn: "🔦 Projecteur : ON",
      lightOff: "✨ Mode Bioluminescence",
      sonarBtn: "📡 Sonar Ping",
      clawBtn: "🦾 Bras échantillon",
      upBtn: "⬆️ Monter",
      downBtn: "⬇️ Plonger",
      hud: "{zone} · {d} m · {p} atm · {t} °C · Espèces {n}/10 · Échantillons {s}/3",
      intro: "👆 Touche une créature qui nage dans l'eau pour la SCANNER ! Scanne 2 espèces pour débloquer la coque Acier (3 500 m) et 5 pour le Titane (11 000 m) !",
      tapScan: "👆 Scanner !",
      hullWarn: "⚠️ LIMITE DE COQUE ({max} m) ! Ta coque {hull} ne peut pas plonger plus bas ! Scanne {need} espèces au total pour débloquer la coque suivante !",
      hullUnlocked: "🛠️ NOUVELLE COQUE DÉBLOQUÉE ! Clique sur {hull} ci-dessus pour plonger plus profond !",
      sonarFound: "📡 SONAR PING ! Créature non découverte détectée près de {d} m !",
      sonarAll: "📡 SONAR PING ! Toutes les 10 espèces océaniques sont découvertes !",
      clawNone: "🦾 Aucun échantillon ici ! Visite le Titanic (3 800 m), les Cheminées (6 800 m) ou Challenger Deep (10 850 m) !",
      needLight: "🔦 Cette créature ne brille pas ! Allume le projecteur pour la scanner !",
      starWon: " 🏆 MAÎTRE DES ABYSSES ! ⭐ Étoile gagnée !",
      locked: "🔒 {n} espèces"
    }
  };
  var T = function () { return TXT[isFr() ? "fr" : "en"]; };

  var hullBar = document.getElementById("oce-hulls");
  var zoneBar = document.getElementById("oce-zones");
  var depthSl = document.getElementById("oce-depth");
  var depthLbl = document.getElementById("oce-depth-lbl");
  var depthVal = document.getElementById("oce-depth-v");
  var lightBtn = document.getElementById("oce-light");
  var sonarBtn = document.getElementById("oce-sonar");
  var clawBtn = document.getElementById("oce-claw");
  var upBtn = document.getElementById("oce-up");
  var downBtn = document.getElementById("oce-down");
  var hudEl = document.getElementById("oce-hud");
  var infoEl = document.getElementById("oce-info");
  var guideEl = document.getElementById("oce-guide");

  var state = {
    depth: 45,
    vel: 0,
    hullIdx: 0,
    light: true,
    scanned: {},
    samples: {},
    lastMsg: "",
    warnFlash: 0,
    sonarRings: [],
    sonarFlash: 0,
    clawAnim: 0,
    t: 0,
    keys: { up: false, down: false }
  };
  var visibleHitboxes = [];

  function getZone(d) {
    for (var i = 0; i < ZONES.length; i++) {
      if (d <= ZONES[i].max) return ZONES[i];
    }
    return ZONES[ZONES.length - 1];
  }

  function getTemp(d) {
    if (d < 200) return (24 - (d / 200) * 10).toFixed(1);
    if (d < 1000) return (14 - ((d - 200) / 800) * 10).toFixed(1);
    return Math.max(1.5, 4 - ((d - 1000) / 10000) * 2.5).toFixed(1);
  }

  function setDepthSafe(target) {
    var hull = HULLS[state.hullIdx];
    var clamped = Math.max(0, Math.min(11000, Math.round(target)));
    if (clamped > hull.maxDepth) {
      state.depth = hull.maxDepth;
      state.warnFlash = 28;
      playCreakSound();
      var nextHull = HULLS[Math.min(HULLS.length - 1, state.hullIdx + 1)];
      var lang = isFr() ? "fr" : "en";
      state.lastMsg = T().hullWarn
        .replace("{max}", hull.maxDepth)
        .replace("{hull}", hull[lang])
        .replace("{need}", nextHull.need);
    } else {
      state.depth = clamped;
    }
    updateUI();
  }

  function scanCreature(c) {
    var lang = isFr() ? "fr" : "en";
    if (state.depth > 1000 && !state.light && !c.glow) {
      state.lastMsg = T().needLight;
      updateUI();
      return;
    }
    var prevCnt = Object.keys(state.scanned).length;
    state.scanned[c.id] = true;
    var cnt = Object.keys(state.scanned).length;
    var extra = "";

    /* Auto-notify when a new Hull unlocks! */
    if (prevCnt < 2 && cnt >= 2) {
      state.hullIdx = Math.max(state.hullIdx, 1);
      extra = " · " + T().hullUnlocked.replace("{hull}", HULLS[1][lang]);
    } else if (prevCnt < 5 && cnt >= 5) {
      state.hullIdx = Math.max(state.hullIdx, 2);
      extra = " · " + T().hullUnlocked.replace("{hull}", HULLS[2][lang]);
    }

    var sampCnt = Object.keys(state.samples).length;
    if ((cnt >= 6 || (cnt >= 4 && sampCnt >= 3)) && window.HodderNet && window.HodderNet.markStar) {
      window.HodderNet.markStar("ocean-depth-lab");
      if (cnt === 6 && window.HodderNet.celebrate) window.HodderNet.celebrate();
      extra += T().starWon;
    }
    state.lastMsg = c[lang].fact + extra;
    updateUI();
  }

  function fireSonar() {
    playSonarSound();
    state.sonarRings.push({ r: 10, alpha: 0.95 });
    state.sonarFlash = 90;
    /* Find nearest UNDISCOVERED creature within current hull range (or overall) */
    var best = null, bestDiff = 99999;
    CREATURES.forEach(function (c) {
      if (state.scanned[c.id]) return;
      var diff = Math.abs(c.depth - state.depth);
      if (diff < bestDiff) { bestDiff = diff; best = c; }
    });
    if (best) {
      state.lastMsg = T().sonarFound.replace("{d}", best.depth);
    } else {
      state.lastMsg = T().sonarAll;
    }
    updateUI();
  }

  function useClaw() {
    state.clawAnim = 36;
    var lang = isFr() ? "fr" : "en";
    var found = null;
    for (var i = 0; i < SAMPLES.length; i++) {
      if (Math.abs(SAMPLES[i].depth - state.depth) <= SAMPLES[i].tol) {
        found = SAMPLES[i];
        break;
      }
    }
    if (!found) {
      state.lastMsg = T().clawNone;
    } else {
      state.samples[found.id] = true;
      var extra = "";
      var cnt = Object.keys(state.scanned).length;
      if (Object.keys(state.samples).length >= 3 && cnt >= 4 && window.HodderNet && window.HodderNet.markStar) {
        window.HodderNet.markStar("ocean-depth-lab");
        extra = T().starWon;
      }
      state.lastMsg = found[lang].msg + extra;
    }
    updateUI();
  }

  function updateUI() {
    var lang = isFr() ? "fr" : "en";
    var tr = T();
    var z = getZone(state.depth);
    var cnt = Object.keys(state.scanned).length;
    var sampCnt = Object.keys(state.samples).length;
    var press = (1 + state.depth / 10).toFixed(0);

    if (depthSl) depthSl.value = state.depth;
    if (depthLbl) depthLbl.textContent = tr.depthLbl;
    if (depthVal) depthVal.textContent = state.depth + " m";
    if (lightBtn) {
      lightBtn.textContent = state.light ? tr.lightOn : tr.lightOff;
      lightBtn.classList.toggle("active", state.light);
    }
    if (sonarBtn) sonarBtn.textContent = tr.sonarBtn;
    if (clawBtn) clawBtn.textContent = tr.clawBtn + " (" + sampCnt + "/3)";
    if (upBtn) upBtn.textContent = tr.upBtn;
    if (downBtn) downBtn.textContent = tr.downBtn;

    /* Hull selector buttons */
    if (hullBar) {
      hullBar.innerHTML = "";
      HULLS.forEach(function (h, idx) {
        var unlocked = cnt >= h.need;
        var b = document.createElement("button");
        b.type = "button";
        b.className = "game-pill" + (idx === state.hullIdx ? " active" : "");
        b.disabled = !unlocked;
        b.style.opacity = unlocked ? "1" : "0.55";
        b.textContent = unlocked ? h[lang] : (h[lang] + " · " + tr.locked.replace("{n}", h.need));
        b.addEventListener("click", function () {
          if (!unlocked) return;
          state.hullIdx = idx;
          if (state.depth > h.maxDepth) state.depth = h.maxDepth;
          updateUI();
        });
        hullBar.appendChild(b);
      });
    }

    /* Zone jump pills */
    if (zoneBar) {
      zoneBar.innerHTML = "";
      ZONES.forEach(function (zn) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "game-pill" + (zn.id === z.id ? " active" : "");
        b.textContent = zn[lang];
        b.addEventListener("click", function () {
          var dest = zn.min + Math.min(250, Math.round((zn.max - zn.min) * 0.25));
          if (zn.id === "had") dest = 8300;
          setDepthSafe(dest);
        });
        zoneBar.appendChild(b);
      });
    }

    /* Field Guide 10-species visual checklist */
    if (guideEl) {
      guideEl.innerHTML = "";
      CREATURES.forEach(function (c) {
        var found = !!state.scanned[c.id];
        var chip = document.createElement("button");
        chip.type = "button";
        chip.className = "game-pill" + (found ? " active" : "");
        chip.style.fontSize = "0.78rem";
        chip.style.padding = "4px 8px";
        chip.textContent = found ? (c.emo + " " + c[lang].name + " (" + c.depth + "m)") : ("❓ " + c.depth + "m");
        chip.addEventListener("click", function () {
          if (found) {
            state.lastMsg = c[lang].fact;
            updateUI();
          } else {
            setDepthSafe(c.depth);
          }
        });
        guideEl.appendChild(chip);
      });
    }

    if (hudEl) {
      hudEl.textContent = tr.hud
        .replace("{zone}", z[lang])
        .replace("{d}", state.depth)
        .replace("{p}", press)
        .replace("{t}", getTemp(state.depth))
        .replace("{n}", cnt)
        .replace("{s}", sampCnt);
    }
    if (infoEl) infoEl.textContent = state.lastMsg || tr.intro;
  }

  /* Controls */
  if (depthSl) depthSl.addEventListener("input", function () { setDepthSafe(Number(depthSl.value)); });
  if (upBtn) upBtn.addEventListener("click", function () { setDepthSafe(state.depth - 280); });
  if (downBtn) downBtn.addEventListener("click", function () { setDepthSafe(state.depth + 280); });
  if (lightBtn) lightBtn.addEventListener("click", function () { state.light = !state.light; updateUI(); });
  if (sonarBtn) sonarBtn.addEventListener("click", fireSonar);
  if (clawBtn) clawBtn.addEventListener("click", useClaw);

  /* Keyboard piloting (↑/↓ or W/S, Space = Sonar) */
  document.addEventListener("keydown", function (e) {
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
    if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") { state.keys.up = true; e.preventDefault(); }
    if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") { state.keys.down = true; e.preventDefault(); }
    if (e.key === " ") { fireSonar(); e.preventDefault(); }
  });
  document.addEventListener("keyup", function (e) {
    if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") state.keys.up = false;
    if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") state.keys.down = false;
  });

  /* Click creature on canvas to scan */
  canvas.addEventListener("click", function (e) {
    var rect = canvas.getBoundingClientRect();
    var mx = (e.clientX - rect.left) * (canvas.width / rect.width);
    var my = (e.clientY - rect.top) * (canvas.height / rect.height);
    for (var i = 0; i < visibleHitboxes.length; i++) {
      var hb = visibleHitboxes[i];
      var dx = mx - hb.x, dy = my - hb.y;
      if (dx * dx + dy * dy <= 52 * 52) {
        scanCreature(hb.creature);
        return;
      }
    }
  });
  window.addEventListener("hoddernet:langchange", updateUI);

  function draw() {
    state.t += 0.03;
    if (state.keys.up) setDepthSafe(state.depth - (state.depth > 1000 ? 45 : 12));
    if (state.keys.down) setDepthSafe(state.depth + (state.depth > 1000 ? 45 : 12));
    if (state.warnFlash > 0) state.warnFlash -= 1;
    if (state.sonarFlash > 0) state.sonarFlash -= 1;
    if (state.clawAnim > 0) state.clawAnim -= 1;

    var W = canvas.width, H = canvas.height;
    var z = getZone(state.depth);
    var lang = isFr() ? "fr" : "en";

    /* Ocean background */
    var grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, z.colTop);
    grad.addColorStop(1, z.colBot);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    /* Surface sunbeams */
    if (state.depth < 250) {
      ctx.fillStyle = "rgba(255,255,255,0.12)";
      for (var r = 0; r < 5; r++) {
        ctx.beginPath();
        ctx.moveTo(80 + r * 120, 0);
        ctx.lineTo(130 + r * 120, 0);
        ctx.lineTo(190 + r * 120 + Math.sin(state.t + r) * 18, H);
        ctx.lineTo(110 + r * 120 + Math.sin(state.t + r) * 18, H);
        ctx.closePath();
        ctx.fill();
      }
    }

    /* Bioluminescence Mode sparkles when Spotlight is OFF below 800 m! */
    var bioMode = (!state.light && state.depth >= 800);
    for (var p = 0; p < 34; p++) {
      var px = (p * 73 + Math.sin(state.t + p) * 14) % W;
      var py = ((p * 47 - state.t * 16) % H + H) % H;
      if (bioMode) {
        var pulse = 0.4 + 0.6 * Math.abs(Math.sin(state.t * 2 + p));
        ctx.fillStyle = p % 2 === 0 ? ("rgba(56, 189, 248, " + pulse + ")") : ("rgba(167, 139, 250, " + pulse + ")");
        ctx.beginPath(); ctx.arc(px, py, (p % 3 === 0 ? 3.2 : 1.8), 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.fillStyle = "rgba(255,255,255,0.24)";
        ctx.beginPath(); ctx.arc(px, py, (p % 3 === 0 ? 2 : 1.1), 0, Math.PI * 2); ctx.fill();
      }
    }

    /* RMS Titanic Wreck silhouette near 3,800 m */
    if (Math.abs(state.depth - 3800) < 550) {
      var ty = H / 2 + ((3800 - state.depth) / 550) * 130 + 35;
      ctx.fillStyle = state.light ? "rgba(120, 113, 108, 0.72)" : "rgba(51, 65, 85, 0.3)";
      ctx.beginPath();
      ctx.moveTo(350, ty);
      ctx.lineTo(545, ty - 14);
      ctx.lineTo(575, ty - 42);
      ctx.lineTo(390, ty - 34);
      ctx.closePath();
      ctx.fill();
      /* Smokestacks */
      ctx.fillRect(435, ty - 62, 16, 28);
      ctx.fillRect(475, ty - 66, 16, 30);
    }

    /* Trench seafloor near 10,400+ m */
    if (state.depth > 10000) {
      var floorY = H - ((state.depth - 10000) / 1000) * 85;
      ctx.fillStyle = "#1c1917";
      ctx.beginPath();
      ctx.moveTo(0, H); ctx.lineTo(0, floorY);
      ctx.quadraticCurveTo(W * 0.35, floorY - 16, W * 0.65, floorY + 8);
      ctx.quadraticCurveTo(W * 0.85, floorY - 12, W, floorY);
      ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
    }

    /* Submersible position + optional hull-warning shake */
    var shake = state.warnFlash > 0 ? (Math.random() - 0.5) * 6 : 0;
    var subX = 160 + shake, subY = H / 2 + Math.sin(state.t * 1.6) * 7 + shake;

    /* Spotlight beam */
    if (state.light) {
      var beam = ctx.createRadialGradient(subX + 44, subY, 10, subX + 270, subY, 310);
      beam.addColorStop(0, "rgba(254, 240, 138, 0.44)");
      beam.addColorStop(1, "rgba(254, 240, 138, 0)");
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(subX + 36, subY - 8);
      ctx.lineTo(W, subY - 145);
      ctx.lineTo(W, subY + 145);
      ctx.lineTo(subX + 36, subY + 8);
      ctx.closePath();
      ctx.fill();
    }

    /* Sonar expanding rings */
    for (var sr = state.sonarRings.length - 1; sr >= 0; sr--) {
      var ring = state.sonarRings[sr];
      ring.r += 7.5;
      ring.alpha *= 0.965;
      ctx.strokeStyle = "rgba(34, 211, 238, " + ring.alpha + ")";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(subX + 20, subY, ring.r, 0, Math.PI * 2);
      ctx.stroke();
      if (ring.alpha < 0.04) state.sonarRings.splice(sr, 1);
    }

    /* Draw creatures in range */
    visibleHitboxes = [];
    var viewSpan = state.depth < 1000 ? 280 : 1000;
    CREATURES.forEach(function (c, idx) {
      var diff = c.depth - state.depth;
      if (Math.abs(diff) > viewSpan) return;
      var cy = H / 2 + (diff / viewSpan) * (H * 0.42);
      var cx = 395 + Math.sin(state.t * 0.14 + idx * 1.9) * 85;
      var hiddenInDark = (state.depth > 1000 && !state.light && !c.glow && state.sonarFlash <= 0);
      if (hiddenInDark) return;

      visibleHitboxes.push({ x: cx, y: cy, creature: c });
      var isScanned = !!state.scanned[c.id];

      /* Pulsing target reticle around unscanned creatures so clicking is unmistakable */
      if (!isScanned) {
        var pulseR = 28 + Math.sin(state.t * 2.5 + idx) * 3.5;
        ctx.save();
        ctx.strokeStyle = "rgba(250, 204, 21, 0.85)";
        ctx.lineWidth = 2.2;
        ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.arc(cx, cy, pulseR, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }

      if (c.glow || state.sonarFlash > 0) {
        ctx.save();
        ctx.shadowColor = c.glow ? "#38bdf8" : "#22d3ee";
        ctx.shadowBlur = bioMode ? 26 : 16;
        ctx.fillStyle = c.glow ? "rgba(56,189,248,0.28)" : "rgba(34,211,238,0.22)";
        ctx.beginPath(); ctx.arc(cx, cy, 24, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      ctx.font = "32px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(c.emo, cx, cy);

      /* Clear clickable pill badge below creature */
      var badgeTxt = isScanned ? ("✅ " + c[lang].name) : (T().tapScan + " " + c[lang].name);
      ctx.font = "bold 11.5px system-ui, sans-serif";
      var bw = Math.max(92, ctx.measureText(badgeTxt).width + 16);
      ctx.fillStyle = isScanned ? "rgba(22, 101, 52, 0.82)" : "rgba(202, 138, 4, 0.92)";
      ctx.beginPath();
      ctx.roundRect(cx - bw / 2, cy + 20, bw, 20, 10);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.fillText(badgeTxt, cx, cy + 30);
    });

    /* Robotic Claw extension animation */
    if (state.clawAnim > 0) {
      var ext = Math.sin((state.clawAnim / 36) * Math.PI) * 54;
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(subX + 22, subY + 18);
      ctx.lineTo(subX + 42 + ext, subY + 34);
      ctx.stroke();
      ctx.font = "18px system-ui";
      ctx.fillText("🦾", subX + 52 + ext, subY + 36);
    }

    /* Submersible body (color changes by Hull tier!) */
    var hullColors = ["#facc15", "#94a3b8", "#38bdf8"];
    var hullBorders = ["#854d0e", "#334155", "#0284c7"];
    ctx.save();
    ctx.translate(subX, subY);
    if (state.keys.up) ctx.rotate(-0.14);
    else if (state.keys.down) ctx.rotate(0.14);
    ctx.fillStyle = hullBorders[state.hullIdx];
    ctx.fillRect(-52, -7, 16, 14);
    ctx.fillStyle = "#fef08a";
    ctx.fillRect(-56, -12 + Math.sin(state.t * 14) * 3, 5, 24);
    ctx.fillStyle = hullColors[state.hullIdx];
    ctx.strokeStyle = hullBorders[state.hullIdx];
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(0, 0, 42, 24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = hullColors[state.hullIdx];
    ctx.fillRect(-14, -34, 24, 14);
    ctx.fillStyle = "#bae6fd";
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(16, -2, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    /* Depth Landmark badges on right ruler */
    ctx.textAlign = "right";
    LANDMARKS.forEach(function (lm) {
      var diff = lm.depth - state.depth;
      if (Math.abs(diff) <= viewSpan) {
        var ly = H / 2 + (diff / viewSpan) * (H * 0.42);
        ctx.fillStyle = "rgba(15, 23, 42, 0.72)";
        ctx.fillRect(W - 196, ly - 11, 188, 22);
        ctx.fillStyle = "#fef08a";
        ctx.font = "bold 11px system-ui, sans-serif";
        ctx.fillText(lm.emo + " " + lm[lang], W - 12, ly + 4);
      }
    });

    /* Red hull warning border flash */
    if (state.warnFlash > 0) {
      ctx.strokeStyle = "rgba(239, 68, 68, " + (state.warnFlash / 28) + ")";
      ctx.lineWidth = 10;
      ctx.strokeRect(5, 5, W - 10, H - 10);
    }

    requestAnimationFrame(draw);
  }

  updateUI();
  requestAnimationFrame(draw);
})();
