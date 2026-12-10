/* Knights & Castles v3.0 — Castle Catapult Physics (5 Challenges + 3 Ammo + Wind) & Shield Studio (100% offline, EN/FR-CA) */
(function () {
  var cvs = document.getElementById("knt-canvas");
  if (!cvs) return;
  var ctx = cvs.getContext("2d");
  var ctrlEl = document.getElementById("knt-ctrls");
  var infoEl = document.getElementById("knt-info");
  var lang = function () { return document.documentElement.lang === "fr" ? "fr" : "en"; };
  var isMuted = function () {
    try { return localStorage.getItem("hoddernet-sfx") === "off"; } catch (e) { return false; }
  };
  var reducedMotion = function () {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  };

  /* Shield Designer State */
  var COLORS = ["#dc2626", "#2563eb", "#16a34a", "#eab308", "#7c3aed", "#1e293b"];
  var PATS = ["solid", "half", "quarter", "stripe"];
  var EMBLEMS = ["🦁", "🐉", "🦅", "⚔️", "🏰", "⭐"];
  var mode = "catapult";
  var c1 = 0, c2 = 3, pat = 2, emb = 0, edits = 0, starred = false;

  /* Catapult Physics Constants & State */
  var W = cvs.width, H = cvs.height, GROUND_Y = H - 32;
  var LAUNCH_X = 86, LAUNCH_Y = GROUND_Y - 42;
  var START_ANGLE = 25, START_POWER = 38;
  var angle = START_ANGLE, power = START_POWER, armSwing = 0, frameCount = 0;
  var ammo = "stone"; // "stone" | "fire" | "iron"
  var aimAssist = true;
  var levelIdx = 0; // 0..4 challenges, 5 = sandbox
  var sandboxWind = 0;
  var clearedLevels = {};
  var shots = 0, levelWon = false, shake = 0;
  var ball = null, curTrail = [], lastTrail = [];
  var blocks = [], particles = [], popups = [], ac = null;

  var AMMO = {
    stone: { en: "🪨 Stone", fr: "🪨 Pierre", grav: 0.21, minSpd: 4.4, maxAdd: 7.2, r: 9, color: "#cbd5e1", stroke: "#475569", pierce: false, blast: 0, dmg: 1 },
    fire:  { en: "🔥 Firepot", fr: "🔥 Pot de feu", grav: 0.17, minSpd: 4.8, maxAdd: 7.4, r: 9, color: "#f97316", stroke: "#fef08a", pierce: false, blast: 66, dmg: 1 },
    iron:  { en: "💣 Iron Ball", fr: "💣 Boulet fer", grav: 0.27, minSpd: 4.1, maxAdd: 6.9, r: 10, color: "#334155", stroke: "#94a3b8", pierce: true, blast: 0, dmg: 2 }
  };

  /* 5 Progressive Physics Challenges + Free Play Sandbox */
  var LEVELS = [
    {
      id: 0, wind: 0, par: 3,
      en: "1. Gatehouse Tower", fr: "1. Tour de garde",
      goalEn: "Knock down the 👑 Crown (or smash the tower)!",
      goalFr: "Fais tomber la 👑 Couronne (ou détruis la tour) !",
      build: function () {
        var g = GROUND_Y;
        return [
          mkBlock(430, g - 26, 36, 26, "stone"),
          mkBlock(470, g - 26, 36, 26, "stone"),
          mkBlock(430, g - 52, 36, 26, "wood"),
          mkBlock(470, g - 52, 36, 26, "wood"),
          mkBlock(450, g - 78, 36, 26, "wood"),
          mkBlock(454, g - 104, 28, 26, "crown")
        ];
      }
    },
    {
      id: 1, wind: 0, par: 3,
      en: "2. The High Wall", fr: "2. Le grand mur",
      goalEn: "Lob HIGH (60°–72°) over the giant stone wall to hit the keep!",
      goalFr: "Tire HAUT (60°–72°) par-dessus le grand mur de pierre !",
      build: function () {
        var g = GROUND_Y;
        return [
          // Tall 6-block front shield wall (blocks flat/45° shots!)
          mkBlock(290, g - 28, 28, 28, "stone"),
          mkBlock(290, g - 56, 28, 28, "stone"),
          mkBlock(290, g - 84, 28, 28, "stone"),
          mkBlock(290, g - 112, 28, 28, "stone"),
          mkBlock(290, g - 140, 28, 28, "stone"),
          mkBlock(290, g - 168, 28, 28, "stone"),
          // Keep tucked behind the wall
          mkBlock(426, g - 26, 38, 26, "wood"),
          mkBlock(468, g - 26, 38, 26, "wood"),
          mkBlock(446, g - 52, 38, 26, "wood"),
          mkBlock(451, g - 78, 28, 26, "crown")
        ];
      }
    },
    {
      id: 2, wind: -3, par: 4,
      en: "3. Windy Ridge", fr: "3. Crête venteuse",
      goalEn: "Strong headwind! Boost Power or use 💣 Iron Ball to punch through.",
      goalFr: "Vent de face ! Augmente la puissance ou utilise le 💣 Boulet.",
      build: function () {
        var g = GROUND_Y;
        return [
          // Raised stone hill base
          mkBlock(420, g - 28, 42, 28, "stone"),
          mkBlock(464, g - 28, 42, 28, "stone"),
          mkBlock(420, g - 56, 42, 28, "stone"),
          mkBlock(464, g - 56, 42, 28, "stone"),
          // Upper wood tower
          mkBlock(434, g - 82, 30, 26, "wood"),
          mkBlock(466, g - 82, 30, 26, "wood"),
          mkBlock(450, g - 108, 30, 26, "wood"),
          mkBlock(451, g - 134, 28, 26, "crown")
        ];
      }
    },
    {
      id: 3, wind: 1, par: 3,
      en: "4. Powder Keg Keep", fr: "4. Fortin à poudre",
      goalEn: "Use 💣 Iron Ball or 🔥 Firepot to trigger the 🛢️ Powder Keg inside!",
      goalFr: "Utilise 💣 Boulet ou 🔥 Pot de feu pour faire sauter le 🛢️ Baril !",
      build: function () {
        var g = GROUND_Y;
        return [
          // Armored stone front wall + stone roof protecting the keg
          mkBlock(384, g - 26, 32, 26, "stone"),
          mkBlock(384, g - 52, 32, 26, "stone"),
          mkBlock(384, g - 78, 32, 26, "stone"),
          mkBlock(420, g - 26, 30, 26, "keg"),
          mkBlock(454, g - 26, 32, 26, "stone"),
          mkBlock(420, g - 52, 30, 26, "stone"),
          mkBlock(454, g - 52, 32, 26, "stone"),
          mkBlock(420, g - 78, 36, 26, "stone"),
          mkBlock(424, g - 104, 28, 26, "crown")
        ];
      }
    },
    {
      id: 4, wind: 2, par: 5,
      en: "5. Dragon's Keep", fr: "5. Donjon du dragon",
      goalEn: "Boss Siege! Tailwind pushes shots farther — topple the 👑 Crown!",
      goalFr: "Siège final ! Le vent pousse tes tirs — abats la 👑 Couronne !",
      build: function () {
        var g = GROUND_Y;
        return [
          // Outer guard tower + keg
          mkBlock(338, g - 26, 30, 26, "stone"),
          mkBlock(338, g - 52, 30, 26, "stone"),
          mkBlock(338, g - 78, 30, 26, "keg"),
          mkBlock(338, g - 104, 30, 26, "wood"),
          // Main keep
          mkBlock(430, g - 26, 36, 26, "stone"),
          mkBlock(470, g - 26, 36, 26, "stone"),
          mkBlock(430, g - 52, 36, 26, "stone"),
          mkBlock(470, g - 52, 36, 26, "keg"),
          mkBlock(430, g - 78, 36, 26, "wood"),
          mkBlock(470, g - 78, 36, 26, "wood"),
          mkBlock(450, g - 104, 36, 26, "stone"),
          mkBlock(454, g - 130, 28, 26, "crown")
        ];
      }
    },
    {
      id: 5, wind: 0, par: 99,
      en: "✨ Sandbox", fr: "✨ Libre",
      goalEn: "Free Play! Adjust Wind, switch Ammo, and test real trajectories.",
      goalFr: "Mode libre ! Ajuste le vent, change de munition et expérimente !",
      build: function () {
        var g = GROUND_Y;
        return [
          mkBlock(366, g - 26, 32, 26, "wood"),
          mkBlock(366, g - 52, 32, 26, "keg"),
          mkBlock(422, g - 26, 36, 26, "stone"),
          mkBlock(462, g - 26, 36, 26, "stone"),
          mkBlock(422, g - 52, 36, 26, "wood"),
          mkBlock(462, g - 52, 36, 26, "wood"),
          mkBlock(442, g - 78, 36, 26, "keg"),
          mkBlock(446, g - 104, 28, 26, "crown")
        ];
      }
    }
  ];

  function mkBlock(x, y, w, h, kind) {
    var hp = kind === "stone" ? 2 : 1;
    return { x: x, y: y, w: w, h: h, kind: kind, hp: hp, maxHp: hp, vx: 0, vy: 0, rot: 0, vrot: 0, hit: false };
  }

  function currentWind() {
    return levelIdx === 5 ? sandboxWind : LEVELS[levelIdx].wind;
  }

  function playSfx(type) {
    if (isMuted()) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === "suspended") ac.resume();
      var now = ac.currentTime;
      var o = ac.createOscillator(), g = ac.createGain();
      if (type === "launch") {
        o.type = "triangle";
        o.frequency.setValueAtTime(160, now);
        o.frequency.exponentialRampToValueAtTime(380, now + 0.14);
        g.gain.setValueAtTime(0.08, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      } else if (type === "boom") {
        o.type = "sawtooth";
        o.frequency.setValueAtTime(130, now);
        o.frequency.exponentialRampToValueAtTime(32, now + 0.34);
        g.gain.setValueAtTime(0.14, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
      } else if (type === "win") {
        [523, 659, 784, 1046].forEach(function (f, idx) {
          var o2 = ac.createOscillator(), g2 = ac.createGain();
          o2.type = "triangle";
          o2.frequency.setValueAtTime(f, now + idx * 0.08);
          g2.gain.setValueAtTime(0.08, now + idx * 0.08);
          g2.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.2);
          o2.connect(g2); g2.connect(ac.destination);
          o2.start(now + idx * 0.08); o2.stop(now + idx * 0.08 + 0.22);
        });
        return;
      } else {
        o.type = "sawtooth";
        o.frequency.setValueAtTime(type === "wood" ? 230 : 150, now);
        o.frequency.exponentialRampToValueAtTime(55, now + 0.14);
        g.gain.setValueAtTime(0.08, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      }
      o.connect(g); g.connect(ac.destination);
      o.start(now); o.stop(now + 0.38);
    } catch (e) {}
  }

  function spawnParticles(x, y, color, count, speed) {
    if (reducedMotion()) count = Math.min(count, 4);
    for (var i = 0; i < count; i++) {
      var a = Math.random() * Math.PI * 2;
      var s = (0.5 + Math.random()) * (speed || 3.5);
      particles.push({
        x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 1.5,
        life: 24 + Math.random() * 18, maxLife: 42, color: color, r: 2 + Math.random() * 3
      });
    }
  }

  function spawnPopup(x, y, text, color) {
    popups.push({ x: x, y: y, text: text, color: color || "#fef08a", life: 42 });
  }

  function loadLevel(idx, keepTrail) {
    levelIdx = idx;
    ball = null;
    curTrail = [];
    if (!keepTrail) {
      lastTrail = [];
      angle = START_ANGLE;
      power = START_POWER;
    }
    shots = 0;
    levelWon = false;
    armSwing = 0;
    particles = [];
    popups = [];
    blocks = LEVELS[levelIdx].build();
    render();
  }

  function destroyBlock(b, fromBlast) {
    if (b.hit) return;
    b.hit = true;
    b.vx = (fromBlast ? (Math.random() - 0.3) * 6 : 2.2 + Math.random() * 3.2);
    b.vy = -2.8 - Math.random() * 3.0;
    b.vrot = (Math.random() - 0.5) * 0.25;
    var cx = b.x + b.w / 2, cy = b.y + b.h / 2;

    if (b.kind === "keg") {
      playSfx("boom");
      if (!reducedMotion()) shake = 10;
      spawnParticles(cx, cy, "#f97316", 22, 5.5);
      spawnParticles(cx, cy, "#facc15", 14, 4.2);
      spawnPopup(cx, cy - 10, "💥 BOOM!", "#fde047");
      blocks.forEach(function (other) {
        if (!other.hit) {
          var ox = other.x + other.w / 2, oy = other.y + other.h / 2;
          if (Math.hypot(ox - cx, oy - cy) <= 84) destroyBlock(other, true);
        }
      });
    } else if (b.kind === "crown") {
      spawnParticles(cx, cy, "#facc15", 18, 4.5);
      spawnPopup(cx, cy - 12, "👑 HIT!", "#fef08a");
    } else if (b.kind === "wood") {
      playSfx("wood");
      spawnParticles(cx, cy, "#b45309", 9, 3.2);
    } else {
      playSfx("stone");
      spawnParticles(cx, cy, "#94a3b8", 10, 3.0);
    }
    checkWin();
  }

  function checkWin() {
    if (levelWon || levelIdx === 5) return;
    var crown = null, hitCount = 0;
    blocks.forEach(function (b) {
      if (b.kind === "crown") crown = b;
      if (b.hit) hitCount++;
    });
    var won = (crown && (crown.hit || crown.y + crown.h >= GROUND_Y - 2)) || (hitCount >= Math.ceil(blocks.length * 0.75));
    if (won) {
      levelWon = true;
      clearedLevels[levelIdx] = true;
      playSfx("win");
      if (!starred) {
        starred = true;
        if (window.HodderNet && window.HodderNet.markStar) window.HodderNet.markStar("knights-castles");
      }
      render();
    }
  }

  function launchBoulder() {
    if (ball) return; // gentle anti-mashing guard while boulder is in flight
    var cfg = AMMO[ammo];
    var rad = (angle * Math.PI) / 180;
    var spd = cfg.minSpd + (power / 100) * cfg.maxAdd;
    ball = {
      x: LAUNCH_X, y: LAUNCH_Y,
      vx: Math.cos(rad) * spd, vy: -Math.sin(rad) * spd,
      ammo: ammo, ticks: 0
    };
    curTrail = [{ x: LAUNCH_X, y: LAUNCH_Y }];
    armSwing = 1.0;
    shots++;
    playSfx("launch");
    updateInfo();
  }

  function drawShield() {
    var cx = W / 2;
    var dark = document.body.getAttribute("data-theme") === "space" || document.body.getAttribute("data-theme") === "arcade";
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = dark ? "#0f172a" : "#f1f5f9";
    ctx.fillRect(0, 0, W, H);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx - 88, 28); ctx.lineTo(cx + 88, 28);
    ctx.lineTo(cx + 88, 144); ctx.quadraticCurveTo(cx + 82, 224, cx, 252);
    ctx.quadraticCurveTo(cx - 82, 224, cx - 88, 144);
    ctx.closePath();
    ctx.clip();
    ctx.fillStyle = COLORS[c1]; ctx.fillRect(cx - 94, 22, 188, 236);
    ctx.fillStyle = COLORS[c2];
    if (pat === 1) { ctx.fillRect(cx, 22, 94, 236); }
    else if (pat === 2) { ctx.fillRect(cx, 22, 94, 114); ctx.fillRect(cx - 94, 136, 94, 122); }
    else if (pat === 3) { ctx.fillRect(cx - 94, 114, 188, 42); }
    ctx.restore();
    ctx.strokeStyle = "#b45309"; ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(cx - 88, 28); ctx.lineTo(cx + 88, 28);
    ctx.lineTo(cx + 88, 144); ctx.quadraticCurveTo(cx + 82, 224, cx, 252);
    ctx.quadraticCurveTo(cx - 82, 224, cx - 88, 144);
    ctx.closePath(); ctx.stroke();
    ctx.font = "64px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(EMBLEMS[emb], cx, 138);
  }

  function drawCatapult() {
    frameCount++;
    var wVal = currentWind();
    var cfg = AMMO[ammo];

    ctx.save();
    if (shake > 0.4) {
      ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
      shake *= 0.84;
    } else {
      shake = 0;
    }

    // Dusk castle sky gradient
    var sky = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
    sky.addColorStop(0, "#0f172a");
    sky.addColorStop(0.65, "#1e293b");
    sky.addColorStop(1, "#334155");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    // Subtle distant hills & stars
    ctx.fillStyle = "rgba(248, 250, 252, 0.35)";
    for (var st = 0; st < 16; st++) {
      ctx.fillRect((st * 73 + 21) % W, (st * 37 + 12) % 100, 2, 2);
    }
    ctx.fillStyle = "#1e3a2f";
    ctx.beginPath();
    ctx.moveTo(0, GROUND_Y);
    ctx.quadraticCurveTo(150, GROUND_Y - 40, 310, GROUND_Y);
    ctx.quadraticCurveTo(450, GROUND_Y - 30, W, GROUND_Y);
    ctx.fill();

    // Ground & grass lip
    ctx.fillStyle = "#14532d"; ctx.fillRect(0, GROUND_Y, W, H - GROUND_Y);
    ctx.fillStyle = "#22c55e"; ctx.fillRect(0, GROUND_Y, W, 4);

    // Wind Flag on hilltop mast (left-center)
    var mastX = 210, mastTop = GROUND_Y - 56;
    ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(mastX, GROUND_Y); ctx.lineTo(mastX, mastTop); ctx.stroke();
    var flagDir = wVal === 0 ? 1 : (wVal > 0 ? 1 : -1);
    var flagLen = wVal === 0 ? 14 : 18 + Math.abs(wVal) * 6;
    var wave = Math.sin(frameCount * (0.08 + Math.abs(wVal) * 0.04)) * (wVal === 0 ? 2 : 5);
    ctx.fillStyle = wVal === 0 ? "#94a3b8" : (wVal < 0 ? "#38bdf8" : "#f59e0b");
    ctx.beginPath();
    ctx.moveTo(mastX, mastTop + 2);
    ctx.lineTo(mastX + flagDir * flagLen, mastTop + 8 + wave);
    ctx.lineTo(mastX, mastTop + 16);
    ctx.closePath();
    ctx.fill();

    // HUD Badges (top-left level + top-right wind/shots)
    var fr = lang() === "fr";
    ctx.font = "bold 12px sans-serif"; ctx.textBaseline = "middle";
    ctx.fillStyle = "rgba(15, 23, 42, 0.72)";
    ctx.fillRect(10, 10, 178, 24);
    ctx.fillStyle = "#f8fafc"; ctx.textAlign = "left";
    ctx.fillText(fr ? LEVELS[levelIdx].fr : LEVELS[levelIdx].en, 18, 22);

    var windTxt = wVal === 0
      ? (fr ? "💨 Vent: Calme" : "💨 Wind: Calm")
      : (fr ? "💨 Vent: " : "💨 Wind: ") + (wVal > 0 ? "+" + wVal + " →" : wVal + " ←");
    ctx.fillStyle = "rgba(15, 23, 42, 0.72)";
    ctx.fillRect(W - 210, 10, 200, 24);
    ctx.fillStyle = wVal === 0 ? "#cbd5e1" : (wVal < 0 ? "#7dd3fc" : "#fcd34d");
    ctx.textAlign = "right";
    ctx.fillText(windTxt + "  •  " + (fr ? "Tirs: " : "Shots: ") + shots, W - 18, 22);

    // Previous Shot Ghost Trail (helps kids iterate scientifically!)
    if (lastTrail.length > 2) {
      ctx.fillStyle = "rgba(56, 189, 248, 0.35)";
      for (var t = 0; t < lastTrail.length; t++) {
        ctx.beginPath();
        ctx.arc(lastTrail[t].x, lastTrail[t].y, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Live Aim Trajectory Preview Dots (when Aim Assist is On)
    if (aimAssist && !ball) {
      var rad = (angle * Math.PI) / 180;
      var spd = cfg.minSpd + (power / 100) * cfg.maxAdd;
      var pvx = Math.cos(rad) * spd, pvy = -Math.sin(rad) * spd;
      var px = LAUNCH_X, py = LAUNCH_Y;
      ctx.fillStyle = "rgba(250, 204, 21, 0.72)";
      for (var s = 1; s <= 24; s++) {
        px += pvx; py += pvy;
        pvx += wVal * 0.008;
        pvy += cfg.grav;
        if (s % 3 === 0 && py < GROUND_Y) {
          ctx.beginPath(); ctx.arc(px, py, 2.7, 0, Math.PI * 2); ctx.fill();
        }
      }
    }

    // Wooden Catapult Base, Wheels, Custom Shield Banner & Throwing Arm
    ctx.fillStyle = "#78350f"; ctx.fillRect(52, GROUND_Y - 18, 66, 14);
    ctx.fillStyle = COLORS[c1]; ctx.fillRect(68, GROUND_Y - 16, 20, 12);
    ctx.font = "11px sans-serif"; ctx.textAlign = "center";
    ctx.fillText(EMBLEMS[emb], 78, GROUND_Y - 10);
    // Wheels
    ctx.fillStyle = "#451a03"; ctx.strokeStyle = "#d97706"; ctx.lineWidth = 2;
    [62, 108].forEach(function (wx) {
      ctx.beginPath(); ctx.arc(wx, GROUND_Y - 4, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    // Arm
    armSwing *= 0.9;
    var armAng = -2.35 + armSwing * 1.5;
    ctx.strokeStyle = "#d97706"; ctx.lineWidth = 6; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(86, GROUND_Y - 16);
    ctx.lineTo(86 + Math.cos(armAng) * 44, GROUND_Y - 16 + Math.sin(armAng) * 44);
    ctx.stroke();

    // Vertical settling for unhit blocks if their support beneath was knocked out
    blocks.forEach(function (b) {
      if (b.hit) return;
      if (b.y + b.h < GROUND_Y) {
        var supported = false;
        for (var j = 0; j < blocks.length; j++) {
          var o = blocks[j];
          if (o === b || o.hit) continue;
          if (b.x + b.w - 4 > o.x && b.x + 4 < o.x + o.w && Math.abs((b.y + b.h) - o.y) <= 4) {
            supported = true; break;
          }
        }
        if (!supported) {
          b.y = Math.min(GROUND_Y - b.h, b.y + 4);
          if (b.kind === "crown" && b.y + b.h >= GROUND_Y - 2) {
            checkWin();
          }
        }
      }
    });

    // Update & Draw Blocks
    blocks.forEach(function (b) {
      if (b.hit) {
        b.x += b.vx; b.y += b.vy; b.vy += 0.34; b.rot += b.vrot;
        if (b.y + b.h > GROUND_Y) { b.y = GROUND_Y - b.h; b.vy *= -0.25; b.vx *= 0.72; b.vrot *= 0.7; }
      }
      ctx.save();
      ctx.translate(b.x + b.w / 2, b.y + b.h / 2);
      ctx.rotate(b.rot);
      if (b.kind === "stone") {
        ctx.fillStyle = b.hit ? "#475569" : (b.hp === 1 ? "#64748b" : "#94a3b8");
        ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 2;
        ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h);
        ctx.strokeRect(-b.w / 2, -b.h / 2, b.w, b.h);
        if (!b.hit && b.hp === 1) {
          ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.moveTo(-6, -b.h / 2); ctx.lineTo(2, 0); ctx.lineTo(-4, b.h / 2); ctx.stroke();
        }
      } else if (b.kind === "wood") {
        ctx.fillStyle = b.hit ? "#78350f" : "#b45309";
        ctx.strokeStyle = "#fde68a"; ctx.lineWidth = 1.5;
        ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h);
        ctx.strokeRect(-b.w / 2, -b.h / 2, b.w, b.h);
      } else if (b.kind === "keg") {
        ctx.fillStyle = "#b91c1c"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2;
        ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h);
        ctx.strokeRect(-b.w / 2, -b.h / 2, b.w, b.h);
        ctx.font = "16px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText("🛢️", 0, 1);
      } else if (b.kind === "crown") {
        ctx.fillStyle = b.hit ? "#a16207" : "#eab308";
        ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 2;
        ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h);
        ctx.strokeRect(-b.w / 2, -b.h / 2, b.w, b.h);
        ctx.font = "17px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText("👑", 0, 1);
      }
      ctx.restore();
    });

    // Update & Draw Flying Projectile
    if (ball) {
      var bCfg = AMMO[ball.ammo];
      ball.x += ball.vx;
      ball.y += ball.vy;
      ball.vx += wVal * 0.008;
      ball.vy += bCfg.grav;
      ball.ticks++;
      if (ball.ticks % 3 === 0) curTrail.push({ x: ball.x, y: ball.y });

      if (ball.ammo === "fire" && ball.ticks % 2 === 0) {
        spawnParticles(ball.x, ball.y, "#fb923c", 1, 1.2);
      }

      ctx.fillStyle = bCfg.color; ctx.strokeStyle = bCfg.stroke; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(ball.x, ball.y, bCfg.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      var stopped = false;
      for (var bi = 0; bi < blocks.length; bi++) {
        var bk = blocks[bi];
        if (!bk.hit && ball.x + bCfg.r > bk.x && ball.x - bCfg.r < bk.x + bk.w && ball.y + bCfg.r > bk.y && ball.y - bCfg.r < bk.y + bk.h) {
          bk.hp -= bCfg.dmg;
          if (bk.hp <= 0) {
            destroyBlock(bk, false);
          } else {
            playSfx("stone");
            spawnParticles(ball.x, ball.y, "#cbd5e1", 6, 2.5);
            spawnPopup(bk.x + bk.w / 2, bk.y - 6, fr ? "Fissuré !" : "Cracked!", "#e2e8f0");
          }
          // Firepot splash damage to wood & kegs
          if (bCfg.blast > 0) {
            spawnParticles(ball.x, ball.y, "#f97316", 14, 4.0);
            blocks.forEach(function (nb) {
              if (!nb.hit && (nb.kind === "wood" || nb.kind === "keg" || nb.kind === "crown")) {
                var dx = (nb.x + nb.w / 2) - ball.x, dy = (nb.y + nb.h / 2) - ball.y;
                if (Math.hypot(dx, dy) <= bCfg.blast) destroyBlock(nb, true);
              }
            });
            stopped = true; break;
          }
          if (!bCfg.pierce) {
            ball.vx *= 0.45; ball.vy *= -0.25;
            stopped = true; break;
          } else {
            ball.vx *= 0.82; // Iron Ball punches through!
          }
        }
      }
      if (stopped || ball.y > GROUND_Y || ball.x > W + 24 || ball.x < -24) {
        if (ball.y > GROUND_Y) spawnParticles(ball.x, GROUND_Y, "#86efac", 6, 2.2);
        lastTrail = curTrail.slice();
        ball = null;
      }
    }

    // Update & Draw Particles
    for (var pi = particles.length - 1; pi >= 0; pi--) {
      var p = particles[pi];
      p.x += p.vx; p.y += p.vy; p.vy += 0.14; p.life--;
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      if (p.life <= 0) particles.splice(pi, 1);
    }
    ctx.globalAlpha = 1;

    // Floating Popups
    for (var fi = popups.length - 1; fi >= 0; fi--) {
      var fp = popups[fi];
      fp.y -= 0.7; fp.life--;
      ctx.globalAlpha = Math.max(0, fp.life / 42);
      ctx.font = "bold 14px sans-serif"; ctx.textAlign = "center"; ctx.fillStyle = fp.color;
      ctx.fillText(fp.text, fp.x, fp.y);
      if (fp.life <= 0) popups.splice(fi, 1);
    }
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  function clearedCount() {
    var n = 0;
    for (var i = 0; i < 5; i++) if (clearedLevels[i]) n++;
    return n;
  }

  function updateInfo() {
    var fr = lang() === "fr";
    if (mode === "catapult") {
      var lv = LEVELS[levelIdx];
      var done = clearedCount();
      if (levelWon) {
        var parTxt = shots <= lv.par
          ? (fr ? " — 🏆 Tir de maître !" : " — 🏆 Master Engineer!")
          : "";
        infoEl.textContent = (fr
          ? "🎉 Niveau réussi en " + shots + " tir(s) !" + parTxt + " (" + done + "/5 défis réussis)"
          : "🎉 Level Cleared in " + shots + " shot(s)!" + parTxt + " (" + done + "/5 challenges cleared)") + (starred ? " ⭐" : "");
      } else {
        infoEl.textContent = (fr ? lv.goalFr : lv.goalEn) + " (" + done + "/5" + (starred ? " ⭐" : "") + ")";
      }
      var angLbl = document.getElementById("knt-ang-val");
      var powLbl = document.getElementById("knt-pow-val");
      if (angLbl) angLbl.textContent = angle + "°";
      if (powLbl) powLbl.textContent = power + "%";
    } else {
      infoEl.textContent = fr
        ? ("🛡️ Personnalise ton blason (il apparaît aussi sur ta catapulte !) et enregistre-le en PNG." + (starred ? " ⭐" : ""))
        : ("🛡️ Customize your Coat of Arms (it also flies on your catapult!) and tap Save PNG." + (starred ? " ⭐" : ""));
    }
  }

  function bumpShield() {
    edits++;
    if (edits >= 3 && !starred) {
      starred = true;
      if (window.HodderNet && window.HodderNet.markStar) window.HodderNet.markStar("knights-castles");
    }
    render();
  }

  function render() {
    var fr = lang() === "fr";
    var tabs =
      '<div style="width:100%;display:flex;justify-content:center;gap:6px;margin-bottom:6px;flex-wrap:wrap">' +
        '<button class="game-pill' + (mode === "catapult" ? " active" : "") + '" type="button" id="knt-m-cat">' + (fr ? "☄️ Catapulte physique" : "☄️ Castle Catapult") + "</button>" +
        '<button class="game-pill' + (mode === "shield" ? " active" : "") + '" type="button" id="knt-m-shd">' + (fr ? "🛡️ Studio de blason" : "🛡️ Shield Designer") + "</button>" +
      "</div>";

    if (mode === "catapult") {
      // Level selector strip
      var lvBar = '<div style="width:100%;display:flex;justify-content:center;gap:5px;margin-bottom:6px;flex-wrap:wrap">';
      LEVELS.forEach(function (lv, idx) {
        var check = clearedLevels[idx] ? " ✓" : "";
        var label = idx === 5 ? (fr ? "✨ Libre" : "✨ Sandbox") : ((fr ? "Défi " : "Lvl ") + (idx + 1) + check);
        lvBar += '<button class="game-pill' + (levelIdx === idx ? " active" : "") + '" type="button" data-lv="' + idx + '">' + label + "</button>";
      });
      lvBar += "</div>";

      // Ammo & Options strip
      var optBar = '<div style="width:100%;display:flex;justify-content:center;gap:6px;margin-bottom:8px;flex-wrap:wrap">';
      ["stone", "fire", "iron"].forEach(function (k) {
        optBar += '<button class="game-pill' + (ammo === k ? " active" : "") + '" type="button" data-ammo="' + k + '">' + (fr ? AMMO[k].fr : AMMO[k].en) + "</button>";
      });
      optBar += '<button class="game-pill' + (aimAssist ? " active" : "") + '" type="button" id="knt-aim">' +
        (aimAssist ? (fr ? "🎯 Visée : Oui" : "🎯 Aim: On") : (fr ? "🎯 Visée : Pro" : "🎯 Aim: Pro")) + "</button>";
      optBar += "</div>";

      // Sliders (Angle, Power, + Wind in Sandbox)
      var cols = levelIdx === 5 ? "1fr 1fr 1fr" : "1fr 1fr";
      var sliders = '<div style="width:100%;max-width:520px;display:grid;grid-template-columns:' + cols + ';gap:8px;margin-bottom:8px">' +
        '<label style="font-weight:700;font-size:0.86rem">' + (fr ? "📐 Angle : " : "📐 Angle: ") + '<span id="knt-ang-val">' + angle + '°</span><input id="knt-ang" type="range" min="15" max="80" value="' + angle + '" style="width:100%"></label>' +
        '<label style="font-weight:700;font-size:0.86rem">' + (fr ? "⚖️ Puissance : " : "⚖️ Power: ") + '<span id="knt-pow-val">' + power + '%</span><input id="knt-pow" type="range" min="30" max="100" value="' + power + '" style="width:100%"></label>';
      if (levelIdx === 5) {
        sliders += '<label style="font-weight:700;font-size:0.86rem">' + (fr ? "💨 Vent : " : "💨 Wind: ") + '<span id="knt-wnd-val">' + sandboxWind + '</span><input id="knt-wnd" type="range" min="-4" max="4" value="' + sandboxWind + '" style="width:100%"></label>';
      }
      sliders += "</div>";

      // Action buttons
      var actions = '<div style="width:100%;display:flex;justify-content:center;gap:8px;flex-wrap:wrap">' +
        '<button class="surprise-btn" type="button" id="knt-fire">' + (fr ? "🔥 LANCER !" : "🔥 LAUNCH!") + "</button>" +
        '<button class="mini-btn" type="button" id="knt-rst">' + (fr ? "🔄 Reconstruire" : "🔄 Rebuild") + "</button>";
      if (levelWon && levelIdx < 4) {
        actions += '<button class="surprise-btn" type="button" id="knt-next">' + (fr ? "⏭️ Défi suivant !" : "⏭️ Next Challenge!") + "</button>";
      }
      actions += "</div>";

      ctrlEl.innerHTML = tabs + lvBar + optBar + sliders + actions;

      ctrlEl.querySelectorAll("[data-lv]").forEach(function (b) {
        b.addEventListener("click", function () { loadLevel(+b.getAttribute("data-lv"), false); });
      });
      ctrlEl.querySelectorAll("[data-ammo]").forEach(function (b) {
        b.addEventListener("click", function () { ammo = b.getAttribute("data-ammo"); render(); });
      });
      document.getElementById("knt-aim").addEventListener("click", function () { aimAssist = !aimAssist; render(); });
      document.getElementById("knt-ang").addEventListener("input", function (e) { angle = +e.target.value; updateInfo(); });
      document.getElementById("knt-pow").addEventListener("input", function (e) { power = +e.target.value; updateInfo(); });
      var wndEl = document.getElementById("knt-wnd");
      if (wndEl) {
        wndEl.addEventListener("input", function (e) {
          sandboxWind = +e.target.value;
          var lbl = document.getElementById("knt-wnd-val");
          if (lbl) lbl.textContent = sandboxWind;
        });
      }
      document.getElementById("knt-fire").addEventListener("click", launchBoulder);
      document.getElementById("knt-rst").addEventListener("click", function () { loadLevel(levelIdx, true); });
      var nxt = document.getElementById("knt-next");
      if (nxt) nxt.addEventListener("click", function () { loadLevel(levelIdx + 1, false); });
    } else {
      var h = tabs +
        '<button class="game-pill" type="button" id="knt-c1">' + (fr ? "🎨 Couleur 1" : "🎨 Color 1") + "</button>" +
        '<button class="game-pill" type="button" id="knt-c2">' + (fr ? "🖌️ Couleur 2" : "🖌️ Color 2") + "</button>" +
        '<button class="game-pill" type="button" id="knt-pat">' + (fr ? "🛡️ Motif" : "🛡️ Pattern") + "</button>";
      EMBLEMS.forEach(function (e, i) {
        h += '<button class="game-pill' + (emb === i ? " active" : "") + '" type="button" data-e="' + i + '">' + e + "</button>";
      });
      h += '<button class="game-pill active" type="button" id="knt-save">' + (fr ? "📸 Enregistrer PNG" : "📸 Save PNG") + "</button>";
      ctrlEl.innerHTML = h;
      document.getElementById("knt-c1").addEventListener("click", function () { c1 = (c1 + 1) % COLORS.length; bumpShield(); });
      document.getElementById("knt-c2").addEventListener("click", function () { c2 = (c2 + 1) % COLORS.length; bumpShield(); });
      document.getElementById("knt-pat").addEventListener("click", function () { pat = (pat + 1) % PATS.length; bumpShield(); });
      ctrlEl.querySelectorAll("[data-e]").forEach(function (b) {
        b.addEventListener("click", function () { emb = +b.getAttribute("data-e"); bumpShield(); });
      });
      var sv = document.getElementById("knt-save");
      if (sv) sv.addEventListener("click", function () {
        try {
          var a = document.createElement("a");
          a.download = "hoddernet-coat-of-arms.png";
          a.href = cvs.toDataURL("image/png");
          a.click();
        } catch (e) {}
      });
    }
    document.getElementById("knt-m-cat").addEventListener("click", function () { mode = "catapult"; render(); });
    document.getElementById("knt-m-shd").addEventListener("click", function () { mode = "shield"; render(); });
    updateInfo();
  }

  function loop() {
    if (mode === "catapult") drawCatapult();
    else drawShield();
    requestAnimationFrame(loop);
  }

  document.addEventListener("hoddernet:langchange", render);
  window.addEventListener("hoddernet:langchange", render);
  loadLevel(0, false);
  loop();
})();
