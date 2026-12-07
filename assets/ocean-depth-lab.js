/* HodderNet Ocean Depth & Deep-Sea Explorer Lab (100% Offline, Bilingual EN / FR-CA) */
(function () {
  var canvas = document.getElementById("oce-canvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");

  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };

  var ZONES = [
    { id: "sun", min: 0, max: 200, en: "☀️ Sunlight Zone (Epipelagic)", fr: "☀️ Zone ensoleillée (Épipélagique)", colTop: "#38bdf8", colBot: "#0284c7" },
    { id: "twi", min: 200, max: 1000, en: "🌅 Twilight Zone (Mesopelagic)", fr: "🌅 Zone crépusculaire (Mésopélagique)", colTop: "#0369a1", colBot: "#1e3a8a" },
    { id: "mid", min: 1000, max: 4000, en: "🌑 Midnight Zone (Bathypelagic)", fr: "🌑 Zone de minuit (Bathypélagique)", colTop: "#172554", colBot: "#090d1f" },
    { id: "aby", min: 4000, max: 6000, en: "🌌 Abyssal Zone (Abyssopelagic)", fr: "🌌 Zone abyssale (Abyssopélagique)", colTop: "#090d1f", colBot: "#030712" },
    { id: "had", min: 6000, max: 11000, en: "🕳️ Hadal Trench (Mariana Trench)", fr: "🕳️ Zone hadale (Fosse des Mariannes)", colTop: "#030712", colBot: "#000000" }
  ];

  var CREATURES = [
    {
      id: "dolphin", depth: 50, emo: "🐬", glow: false,
      en: { name: "Bottlenose Dolphin", fact: "🐬 Bottlenose Dolphin (50 m) — Uses echolocation sonar clicks to hunt fish and sleeps with half its brain awake!" },
      fr: { name: "Grand dauphin", fact: "🐬 Grand dauphin (50 m) — Utilise l'écholocalisation (sonar) pour chasser et dort avec une seule moitié du cerveau !" }
    },
    {
      id: "turtle", depth: 140, emo: "🐢", glow: false,
      en: { name: "Green Sea Turtle", fact: "🐢 Green Sea Turtle (140 m) — Can hold its breath for hours and uses Earth's magnetic field like a built-in GPS!" },
      fr: { name: "Tortue verte", fact: "🐢 Tortue verte (140 m) — Retient son souffle des heures et utilise le champ magnétique terrestre comme un GPS !" }
    },
    {
      id: "shark", depth: 420, emo: "🦈", glow: false,
      en: { name: "Great White Shark", fact: "🦈 Great White Shark (420 m) — Senses tiny electric pulses from other animals' heartbeats using special snout pores!" },
      fr: { name: "Grand requin blanc", fact: "🦈 Grand requin blanc (420 m) — Détecte les minuscules signaux électriques des battements de cœur grâce à son museau !" }
    },
    {
      id: "octopus", depth: 820, emo: "🐙", glow: false,
      en: { name: "Giant Pacific Octopus", fact: "🐙 Giant Pacific Octopus (820 m) — Has 3 hearts, blue copper-based blood, and 9 brains (one in each arm!)." },
      fr: { name: "Pieuvre géante du Pacifique", fact: "🐙 Pieuvre géante (820 m) — Possède 3 cœurs, du sang bleu au cuivre et 9 cerveaux (un dans chaque bras !)." }
    },
    {
      id: "squid", depth: 1600, emo: "🦑", glow: true,
      en: { name: "Giant Squid", fact: "🦑 Giant Squid (1,600 m) — Grows up to 13 m long with eyes the size of basketballs to spot faint bioluminescent flashes!" },
      fr: { name: "Calmar géant", fact: "🦑 Calmar géant (1 600 m) — Mesure jusqu'à 13 m avec des yeux gros comme des ballons de basket pour voir dans le noir !" }
    },
    {
      id: "whale", depth: 2300, emo: "🐋", glow: false,
      en: { name: "Sperm Whale", fact: "🐋 Sperm Whale (2,300 m) — Deepest-diving mammal on Earth! Holds its breath for 90 minutes to hunt giant squid!" },
      fr: { name: "Cachalot", fact: "🐋 Cachalot (2 300 m) — Mammifère qui plonge le plus profond ! Retient son souffle 90 minutes pour chasser le calmar géant !" }
    },
    {
      id: "angler", depth: 3300, emo: "🐟", glow: true,
      en: { name: "Deep-Sea Anglerfish", fact: "🐟 Deep-Sea Anglerfish (3,300 m) — Dangles a bioluminescent fishing-rod lure packed with glowing bacteria in pitch-black water!" },
      fr: { name: "Baudroie abyssale", fact: "🐟 Baudroie abyssale (3 300 m) — Agite une canne à pêche lumineuse remplie de bactéries bioluminescentes dans le noir total !" }
    },
    {
      id: "dumbo", depth: 4800, emo: "🐙", glow: true,
      en: { name: "Dumbo Octopus", fact: "🐙 Dumbo Octopus (4,800 m) — Flaps cute ear-like fins to glide gently over the muddy abyssal plain at 480× surface pressure!" },
      fr: { name: "Pieuvre Dumbo", fact: "🐙 Pieuvre Dumbo (4 800 m) — Bat ses nageoires en forme d'oreilles pour planer au-dessus des abysses sous 480× la pression !" }
    },
    {
      id: "vent", depth: 6800, emo: "🌋", glow: true,
      en: { name: "Hydrothermal Vent Worms", fact: "🌋 Hydrothermal Vent Tube Worms (6,800 m) — Live near 350°C superheated volcanic vents with ZERO sunlight using chemosynthesis!" },
      fr: { name: "Vers des cheminées hydrothermales", fact: "🌋 Vers hydrothermaux (6 800 m) — Vivent près de cheminées volcaniques à 350 °C SANS soleil grâce à la chimiosynthèse !" }
    },
    {
      id: "snailfish", depth: 8300, emo: "🐟", glow: true,
      en: { name: "Mariana Snailfish", fact: "🐟 Mariana Snailfish (8,300 m) — Deepest fish ever filmed! Uses squishy gel bodies & special molecules (TMAO) to survive crushing pressure!" },
      fr: { name: "Limace de mer des Mariannes", fact: "🐟 Limace de mer des Mariannes (8 300 m) — Le poisson filmé le plus profond ! Survit à une pression écrasante grâce à la molécule TMAO !" }
    }
  ];

  var TXT = {
    en: {
      depthLbl: "🔽 Depth:",
      lightOn: "🔦 Spotlight: ON",
      lightOff: "🔦 Spotlight: OFF",
      scanBtn: "📡 Scan Creature Here",
      upBtn: "⬆️ Up",
      downBtn: "⬇️ Dive",
      hud: "Depth: {d} m | Pressure: {p} atm | Temp: {t}°C | Scanned: {n}/10",
      intro: "🌊 Dive down using the slider or zone buttons! Turn ON your Spotlight in deep zones and tap a creature (or hit Scan) — discover 6 species for a ⭐ Star!",
      noneNear: "📡 No species right at {d} m — dive slightly up or down until you spot a creature!",
      needLight: "🔦 Too dark down here! Turn ON your Spotlight to scan deep-sea creatures!",
      starWon: " 🏆 DEEP-SEA EXPLORER! ⭐ Star earned!",
      trenchFloor: "⚓ Challenger Deep Floor (~10,935 m) — Deepest point on Earth! Pressure is over 1,080× sea level — like 50 jumbo jets stacked on your thumb!"
    },
    fr: {
      depthLbl: "🔽 Profondeur :",
      lightOn: "🔦 Projecteur : ALLUMÉ",
      lightOff: "🔦 Projecteur : ÉTEINT",
      scanBtn: "📡 Scanner une espèce",
      upBtn: "⬆️ Monter",
      downBtn: "⬇️ Plonger",
      hud: "Profondeur : {d} m | Pression : {p} atm | Temp : {t} °C | Scannées : {n}/10",
      intro: "🌊 Plonge avec le curseur ou les zones ! Allume ton projecteur dans les profondeurs et touche une créature (ou Scanner) — découvre 6 espèces pour une ⭐ étoile !",
      noneNear: "📡 Aucune espèce tout près de {d} m — monte ou descends un peu pour en apercevoir une !",
      needLight: "🔦 Il fait trop noir ici ! Allume ton projecteur pour scanner les créatures abyssales !",
      starWon: " 🏆 EXPLORATEUR DES ABYSSES ! ⭐ Étoile gagnée !",
      trenchFloor: "⚓ Fond de Challenger Deep (~10 935 m) — Point le plus profond de la Terre ! Pression > 1 080× le niveau de la mer !"
    }
  };
  var T = function () { return TXT[isFr() ? "fr" : "en"]; };

  var depthSl = document.getElementById("oce-depth");
  var depthLbl = document.getElementById("oce-depth-lbl");
  var depthVal = document.getElementById("oce-depth-v");
  var lightBtn = document.getElementById("oce-light");
  var scanBtn = document.getElementById("oce-scan");
  var upBtn = document.getElementById("oce-up");
  var downBtn = document.getElementById("oce-down");
  var zoneBar = document.getElementById("oce-zones");
  var hudEl = document.getElementById("oce-hud");
  var infoEl = document.getElementById("oce-info");

  var state = {
    depth: 40,
    light: true,
    scanned: {},
    lastFact: "",
    t: 0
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

  function scanCreature(c) {
    var lang = isFr() ? "fr" : "en";
    if (state.depth > 1000 && !state.light) {
      state.lastFact = T().needLight;
      updateUI();
      return;
    }
    state.scanned[c.id] = true;
    var count = Object.keys(state.scanned).length;
    var extra = "";
    if (count >= 6 && window.HodderNet && window.HodderNet.markStar) {
      window.HodderNet.markStar("ocean-depth-lab");
      if (count === 6 && window.HodderNet.celebrate) window.HodderNet.celebrate();
      extra = T().starWon;
    }
    state.lastFact = c[lang].fact + extra;
    updateUI();
  }

  function updateUI() {
    var lang = isFr() ? "fr" : "en";
    var tr = T();
    var z = getZone(state.depth);
    var press = (1 + state.depth / 10).toFixed(0);
    var cnt = Object.keys(state.scanned).length;

    if (depthSl) depthSl.value = state.depth;
    if (depthLbl) depthLbl.textContent = tr.depthLbl;
    if (depthVal) depthVal.textContent = state.depth + " m";
    if (lightBtn) {
      lightBtn.textContent = state.light ? tr.lightOn : tr.lightOff;
      lightBtn.classList.toggle("active", state.light);
    }
    if (scanBtn) scanBtn.textContent = tr.scanBtn;
    if (upBtn) upBtn.textContent = tr.upBtn;
    if (downBtn) downBtn.textContent = tr.downBtn;

    if (zoneBar) {
      zoneBar.innerHTML = "";
      ZONES.forEach(function (zn) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "game-pill" + (zn.id === z.id ? " active" : "");
        b.textContent = zn[lang].split(" (")[0];
        b.addEventListener("click", function () {
          state.depth = zn.min + Math.min(250, Math.round((zn.max - zn.min) * 0.25));
          if (zn.id === "had") state.depth = 8300;
          updateUI();
        });
        zoneBar.appendChild(b);
      });
    }

    if (hudEl) {
      hudEl.textContent = z[lang] + " · " + tr.hud
        .replace("{d}", state.depth)
        .replace("{p}", press)
        .replace("{t}", getTemp(state.depth))
        .replace("{n}", cnt);
    }
    if (infoEl) {
      if (state.depth >= 10700) infoEl.textContent = tr.trenchFloor;
      else infoEl.textContent = state.lastFact || tr.intro;
    }
  }

  if (depthSl) depthSl.addEventListener("input", function () { state.depth = Number(depthSl.value); updateUI(); });
  if (upBtn) upBtn.addEventListener("click", function () { state.depth = Math.max(0, state.depth - 350); updateUI(); });
  if (downBtn) downBtn.addEventListener("click", function () { state.depth = Math.min(11000, state.depth + 350); updateUI(); });
  if (lightBtn) lightBtn.addEventListener("click", function () { state.light = !state.light; updateUI(); });
  if (scanBtn) {
    scanBtn.addEventListener("click", function () {
      var best = null, bestDiff = 99999;
      CREATURES.forEach(function (c) {
        var diff = Math.abs(c.depth - state.depth);
        if (diff < bestDiff) { bestDiff = diff; best = c; }
      });
      var range = state.depth < 1000 ? 220 : 800;
      if (best && bestDiff <= range) scanCreature(best);
      else {
        state.lastFact = T().noneNear.replace("{d}", state.depth);
        updateUI();
      }
    });
  }

  canvas.addEventListener("click", function (e) {
    var rect = canvas.getBoundingClientRect();
    var mx = (e.clientX - rect.left) * (canvas.width / rect.width);
    var my = (e.clientY - rect.top) * (canvas.height / rect.height);
    for (var i = 0; i < visibleHitboxes.length; i++) {
      var hb = visibleHitboxes[i];
      var dx = mx - hb.x, dy = my - hb.y;
      if (dx * dx + dy * dy <= 34 * 34) {
        scanCreature(hb.creature);
        return;
      }
    }
  });
  window.addEventListener("hoddernet:langchange", updateUI);

  function draw() {
    state.t += 0.03;
    var W = canvas.width, H = canvas.height;
    var z = getZone(state.depth);

    /* Ocean gradient */
    var grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, z.colTop);
    grad.addColorStop(1, z.colBot);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    /* Surface sunbeams in Sunlight zone */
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

    /* Marine snow / bubbles */
    ctx.fillStyle = "rgba(255,255,255,0.28)";
    for (var p = 0; p < 28; p++) {
      var px = (p * 73 + Math.sin(state.t + p) * 12) % W;
      var py = ((p * 47 - state.t * 18) % H + H) % H;
      ctx.beginPath();
      ctx.arc(px, py, (p % 3 === 0 ? 2 : 1.1), 0, Math.PI * 2);
      ctx.fill();
    }

    /* Trench seafloor near 10,500+ m */
    if (state.depth > 9800) {
      var floorY = H - ((state.depth - 9800) / 1200) * 90;
      ctx.fillStyle = "#1c1917";
      ctx.beginPath();
      ctx.moveTo(0, H);
      ctx.lineTo(0, floorY);
      ctx.quadraticCurveTo(W * 0.3, floorY - 18, W * 0.6, floorY + 6);
      ctx.quadraticCurveTo(W * 0.85, floorY - 12, W, floorY);
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fill();
    }

    /* Spotlight beam from sub */
    var subX = 165, subY = H / 2 + Math.sin(state.t * 1.6) * 8;
    if (state.light) {
      var beam = ctx.createRadialGradient(subX + 44, subY, 10, subX + 260, subY, 290);
      beam.addColorStop(0, "rgba(254, 240, 138, 0.42)");
      beam.addColorStop(1, "rgba(254, 240, 138, 0)");
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(subX + 36, subY - 8);
      ctx.lineTo(W, subY - 135);
      ctx.lineTo(W, subY + 135);
      ctx.lineTo(subX + 36, subY + 8);
      ctx.closePath();
      ctx.fill();
    }

    /* Draw creatures near current depth */
    visibleHitboxes = [];
    var lang = isFr() ? "fr" : "en";
    var viewSpan = state.depth < 1000 ? 260 : 950;
    CREATURES.forEach(function (c, idx) {
      var diff = c.depth - state.depth;
      if (Math.abs(diff) > viewSpan) return;
      var cy = H / 2 + (diff / viewSpan) * (H * 0.42);
      var cx = 360 + Math.sin(state.t * 0.7 + idx * 1.9) * 170;
      var darkHidden = (state.depth > 1000 && !state.light && !c.glow);
      if (darkHidden) return;

      visibleHitboxes.push({ x: cx, y: cy, creature: c });

      if (c.glow) {
        ctx.save();
        ctx.shadowColor = "#38bdf8";
        ctx.shadowBlur = 18;
        ctx.fillStyle = "rgba(56,189,248,0.22)";
        ctx.beginPath(); ctx.arc(cx, cy, 24, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      ctx.font = "30px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(c.emo, cx, cy);

      /* Name & scanned badge */
      ctx.font = "bold 12px system-ui, sans-serif";
      ctx.fillStyle = state.scanned[c.id] ? "#86efac" : "#fef08a";
      ctx.fillText((state.scanned[c.id] ? "✅ " : "📡 ") + c[lang].name, cx, cy + 26);
    });

    /* Submersible body */
    ctx.save();
    ctx.translate(subX, subY);
    /* Tail & prop */
    ctx.fillStyle = "#ca8a04";
    ctx.fillRect(-52, -7, 16, 14);
    ctx.fillStyle = "#fef08a";
    ctx.fillRect(-56, -12 + Math.sin(state.t * 14) * 3, 5, 24);
    /* Hull */
    ctx.fillStyle = "#facc15";
    ctx.strokeStyle = "#854d0e";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(0, 0, 42, 24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    /* Top hatch */
    ctx.fillStyle = "#eab308";
    ctx.fillRect(-14, -34, 24, 14);
    /* Viewport window */
    ctx.fillStyle = "#38bdf8";
    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(16, -2, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    /* Depth ruler on right edge */
    ctx.fillStyle = "rgba(255,255,255,0.65)";
    ctx.font = "bold 11px system-ui, sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(state.depth + " m", W - 12, 22);

    requestAnimationFrame(draw);
  }

  updateUI();
  requestAnimationFrame(draw);
})();
