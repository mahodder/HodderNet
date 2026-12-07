/* HodderNet Chemistry Molecule Maker v2.0 (100% Offline, Bilingual EN / FR-CA) */
(function () {
  var canvas = document.getElementById("mol-canvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");

  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };

  var ATOMS = {
    H: { col: "#f8fafc", stroke: "#64748b", r: 16, en: "H (Hydrogen)", fr: "H (Hydrogène)" },
    O: { col: "#ef4444", stroke: "#991b1b", r: 22, en: "O (Oxygen)", fr: "O (Oxygène)" },
    C: { col: "#334155", stroke: "#0f172a", r: 23, en: "C (Carbon)", fr: "C (Carbone)" },
    N: { col: "#3b82f6", stroke: "#1d4ed8", r: 21, en: "N (Nitrogen)", fr: "N (Azote)" },
    Na: { col: "#a855f7", stroke: "#6b21a8", r: 24, en: "Na (Sodium)", fr: "Na (Sodium)" },
    Cl: { col: "#22c55e", stroke: "#15803d", r: 23, en: "Cl (Chlorine)", fr: "Cl (Chlore)" }
  };

  /* Real 2D molecular layouts (relative to canvas center) */
  var RECIPES = [
    {
      key: "H2O", formula: "H₂O",
      en: { name: "Water", desc: "💧 Water (H₂O) — Bent V-shape covalent molecule! Essential for all life on Earth!" },
      fr: { name: "Eau", desc: "💧 Eau (H₂O) — Molécule coudée en V ! Indispensable à toute vie sur Terre !" },
      nodes: [{ el: "O", x: 0, y: -12 }, { el: "H", x: -58, y: 34 }, { el: "H", x: 58, y: 34 }],
      bonds: [[0, 1, 1], [0, 2, 1]]
    },
    {
      key: "CO2", formula: "CO₂",
      en: { name: "Carbon Dioxide", desc: "🫧 Carbon Dioxide (CO₂) — Straight linear molecule with DOUBLE covalent bonds! Plants breathe it in!" },
      fr: { name: "Dioxyde de carbone", desc: "🫧 Dioxyde de carbone (CO₂) — Molécule linéaire avec DOUBLES liaisons ! Les plantes l'absorbent !" },
      nodes: [{ el: "C", x: 0, y: 0 }, { el: "O", x: -82, y: 0 }, { el: "O", x: 82, y: 0 }],
      bonds: [[0, 1, 2], [0, 2, 2]]
    },
    {
      key: "CH4", formula: "CH₄",
      en: { name: "Methane", desc: "🔥 Methane (CH₄) — 1 Carbon bonded to 4 Hydrogens! Found in natural gas and on Saturn's moon Titan!" },
      fr: { name: "Méthane", desc: "🔥 Méthane (CH₄) — 1 Carbone lié à 4 Hydrogènes ! Présent dans le gaz naturel et sur Titan !" },
      nodes: [{ el: "C", x: 0, y: 0 }, { el: "H", x: 0, y: -68 }, { el: "H", x: 0, y: 68 }, { el: "H", x: -68, y: 0 }, { el: "H", x: 68, y: 0 }],
      bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]]
    },
    {
      key: "ClNa", formula: "NaCl",
      en: { name: "Table Salt", desc: "🧂 Table Salt (NaCl) — Ionic bond! Explosive Sodium + toxic Chlorine combine into safe yummy salt crystals!" },
      fr: { name: "Sel de table", desc: "🧂 Sel de table (NaCl) — Liaison ionique ! Le sodium et le chlore forment des cristaux de sel !" },
      nodes: [{ el: "Na", x: -46, y: 0 }, { el: "Cl", x: 46, y: 0 }],
      bonds: [[0, 1, 1]]
    },
    {
      key: "H3N", formula: "NH₃",
      en: { name: "Ammonia", desc: "🧪 Ammonia (NH₃) — Pyramid-shaped molecule used to make plant fertilizers that help feed the world!" },
      fr: { name: "Ammoniac", desc: "🧪 Ammoniac (NH₃) — Molécule pyramidale utilisée pour fabriquer des engrais agricoles !" },
      nodes: [{ el: "N", x: 0, y: -22 }, { el: "H", x: -62, y: 36 }, { el: "H", x: 0, y: 48 }, { el: "H", x: 62, y: 36 }],
      bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1]]
    },
    {
      key: "O2", formula: "O₂",
      en: { name: "Oxygen Gas", desc: "🌬️ Oxygen Gas (O₂) — Double-bonded pair of oxygen atoms making up 21% of the air you breathe!" },
      fr: { name: "Dioxygène", desc: "🌬️ Dioxygène (O₂) — Deux atomes d'oxygène à double liaison composant 21 % de l'air !" },
      nodes: [{ el: "O", x: -46, y: 0 }, { el: "O", x: 46, y: 0 }],
      bonds: [[0, 1, 2]]
    },
    {
      key: "O3", formula: "O₃",
      en: { name: "Ozone", desc: "🛡️ Ozone (O₃) — Three oxygens high in the stratosphere shielding Earth from harmful UV rays!" },
      fr: { name: "Ozone", desc: "🛡️ Ozone (O₃) — Trois oxygènes dans la stratosphère qui protègent la Terre des rayons UV !" },
      nodes: [{ el: "O", x: 0, y: -22 }, { el: "O", x: -64, y: 26 }, { el: "O", x: 64, y: 26 }],
      bonds: [[0, 1, 2], [0, 2, 1]]
    },
    {
      key: "H2O2", formula: "H₂O₂",
      en: { name: "Hydrogen Peroxide", desc: "🫧 Hydrogen Peroxide (H₂O₂) — Water with an extra oxygen atom! Fizzes into O₂ bubbles in Elephant Toothpaste!" },
      fr: { name: "Peroxyde d'hydrogène", desc: "🫧 Peroxyde d'hydrogène (H₂O₂) — De l'eau avec un oxygène en plus ! Mousse dans le dentifrice d'éléphant !" },
      nodes: [{ el: "O", x: -34, y: 0 }, { el: "O", x: 34, y: 0 }, { el: "H", x: -82, y: -34 }, { el: "H", x: 82, y: 34 }],
      bonds: [[0, 1, 1], [0, 2, 1], [1, 3, 1]]
    }
  ];

  var TXT = {
    en: {
      react: "⚗️ React & Bond!",
      clear: "🧹 Clear Chamber",
      empty: "🧪 Tap atoms above (like H + H + O for Water!) then hit ⚗️ React & Bond! Discover 5 molecules for a ⭐ Star!",
      noMatch: "🤔 Those atoms ({mix}) didn't form one of our 8 target molecules — try H+H+O, C+O+O, Na+Cl, or C+H+H+H+H!",
      inChamber: "Atoms in chamber: {mix} — Hit ⚗️ React & Bond!",
      starWon: " 🏆 MASTER CHEMIST! ⭐ Star earned!"
    },
    fr: {
      react: "⚗️ Réagir et lier !",
      clear: "🧹 Vider la chambre",
      empty: "🧪 Clique sur des atomes ci-dessus (ex. H + H + O pour l'Eau !) puis clique sur ⚗️ Réagir ! Découvre 5 molécules pour une ⭐ étoile !",
      noMatch: "🤔 Ces atomes ({mix}) ne forment pas une de nos 8 molécules — essaie H+H+O, C+O+O, Na+Cl ou C+H+H+H+H !",
      inChamber: "Atomes dans la chambre : {mix} — Clique sur ⚗️ Réagir !",
      starWon: " 🏆 MAÎTRE CHIMISTE ! ⭐ Étoile gagnée !"
    }
  };
  var T = function () { return TXT[isFr() ? "fr" : "en"]; };

  var atomBar = document.getElementById("mol-atoms");
  var shelfBar = document.getElementById("mol-shelf");
  var btnReact = document.getElementById("mol-react");
  var btnClear = document.getElementById("mol-clear");
  var infoEl = document.getElementById("mol-info");

  var state = {
    items: [],      // { el, x, y, vx, vy, tx, ty }
    bonded: null,   // matched recipe
    found: {},
    sparks: [],
    msg: ""
  };

  function makeKey(items) {
    var counts = {};
    items.forEach(function (it) { counts[it.el] = (counts[it.el] || 0) + 1; });
    return Object.keys(counts).sort().map(function (k) { return k + (counts[k] > 1 ? counts[k] : ""); }).join("");
  }

  function addAtom(el) {
    if (state.items.length >= 6) return;
    if (state.bonded) {
      state.items = [];
      state.bonded = null;
    }
    state.items.push({
      el: el,
      x: 160 + Math.random() * 300,
      y: 70 + Math.random() * 130,
      vx: (Math.random() - 0.5) * 1.6,
      vy: (Math.random() - 0.5) * 1.6
    });
    state.msg = T().inChamber.replace("{mix}", state.items.map(function (x) { return x.el; }).join(" + "));
    updateUI();
  }

  function react() {
    if (!state.items.length) return;
    var key = makeKey(state.items);
    var match = null;
    for (var i = 0; i < RECIPES.length; i++) {
      if (RECIPES[i].key === key) { match = RECIPES[i]; break; }
    }
    var lang = isFr() ? "fr" : "en";
    if (!match) {
      state.bonded = null;
      state.msg = T().noMatch.replace("{mix}", state.items.map(function (x) { return x.el; }).join(" + "));
      updateUI();
      return;
    }

    state.bonded = match;
    state.found[match.key] = true;
    /* Assign each node target position */
    var cx = canvas.width / 2, cy = canvas.height / 2;
    state.items = match.nodes.map(function (n) {
      return {
        el: n.el,
        x: cx + (Math.random() - 0.5) * 200,
        y: cy + (Math.random() - 0.5) * 120,
        tx: cx + n.x,
        ty: cy + n.y
      };
    });
    /* Celebration bubbles */
    for (var s = 0; s < 22; s++) {
      state.sparks.push({
        x: cx, y: cy,
        vx: (Math.random() - 0.5) * 6,
        vy: (Math.random() - 0.5) * 6,
        life: 1
      });
    }

    var cnt = Object.keys(state.found).length;
    var extra = "";
    if (cnt >= 5 && window.HodderNet && window.HodderNet.markStar) {
      window.HodderNet.markStar("chemistry-lab");
      if (cnt === 5 && window.HodderNet.celebrate) window.HodderNet.celebrate();
      extra = T().starWon;
    }
    state.msg = match[lang].desc + " (" + cnt + "/8)" + extra;
    updateUI();
  }

  function clearChamber() {
    state.items = [];
    state.bonded = null;
    state.msg = "";
    updateUI();
  }

  function updateUI() {
    var lang = isFr() ? "fr" : "en";
    var tr = T();
    if (atomBar) {
      atomBar.innerHTML = "";
      Object.keys(ATOMS).forEach(function (el) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "game-pill";
        b.textContent = "+ " + ATOMS[el][lang];
        b.addEventListener("click", function () { addAtom(el); });
        atomBar.appendChild(b);
      });
    }
    if (shelfBar) {
      shelfBar.innerHTML = "";
      RECIPES.forEach(function (rec) {
        var sp = document.createElement("span");
        sp.className = "game-pill" + (state.found[rec.key] ? " active" : "");
        sp.style.fontSize = "0.78rem";
        sp.style.padding = "4px 8px";
        sp.textContent = state.found[rec.key] ? ("✅ " + rec.formula + " " + rec[lang].name) : ("❓ " + rec.formula);
        shelfBar.appendChild(sp);
      });
    }
    if (btnReact) btnReact.textContent = tr.react;
    if (btnClear) btnClear.textContent = tr.clear;
    if (infoEl) infoEl.textContent = state.msg || tr.empty;
  }

  if (btnReact) btnReact.addEventListener("click", react);
  if (btnClear) btnClear.addEventListener("click", clearChamber);
  window.addEventListener("hoddernet:langchange", updateUI);

  function draw() {
    var W = canvas.width, H = canvas.height;
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, W, H);

    /* Subtle beaker glass outline */
    ctx.strokeStyle = "rgba(148,163,184,0.22)";
    ctx.lineWidth = 3;
    ctx.strokeRect(24, 18, W - 48, H - 36);

    /* Move atoms (either snap to bonded positions or drift gently) */
    state.items.forEach(function (it) {
      if (state.bonded) {
        it.x += (it.tx - it.x) * 0.14;
        it.y += (it.ty - it.y) * 0.14;
      } else {
        it.x += it.vx; it.y += it.vy;
        if (it.x < 54 || it.x > W - 54) it.vx *= -1;
        if (it.y < 46 || it.y > H - 46) it.vy *= -1;
      }
    });

    /* Draw bonds if bonded */
    if (state.bonded) {
      state.bonded.bonds.forEach(function (bd) {
        var a = state.items[bd[0]], b = state.items[bd[1]], order = bd[2];
        if (!a || !b) return;
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 4;
        if (order === 1) {
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        } else {
          var dx = b.x - a.x, dy = b.y - a.y, len = Math.sqrt(dx * dx + dy * dy) || 1;
          var nx = (-dy / len) * 5, ny = (dx / len) * 5;
          ctx.beginPath(); ctx.moveTo(a.x + nx, a.y + ny); ctx.lineTo(b.x + nx, b.y + ny); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(a.x - nx, a.y - ny); ctx.lineTo(b.x - nx, b.y - ny); ctx.stroke();
        }
      });
    }

    /* Draw atoms */
    state.items.forEach(function (it) {
      var spec = ATOMS[it.el];
      ctx.fillStyle = spec.col;
      ctx.strokeStyle = spec.stroke;
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(it.x, it.y, spec.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = it.el === "H" ? "#0f172a" : "#ffffff";
      ctx.font = "bold 15px system-ui";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(it.el, it.x, it.y);
    });

    /* Celebration sparks */
    for (var s = state.sparks.length - 1; s >= 0; s--) {
      var sp = state.sparks[s];
      sp.x += sp.vx; sp.y += sp.vy; sp.life -= 0.025;
      if (sp.life <= 0) { state.sparks.splice(s, 1); continue; }
      ctx.fillStyle = "rgba(56, 189, 248, " + sp.life + ")";
      ctx.beginPath(); ctx.arc(sp.x, sp.y, 4, 0, Math.PI * 2); ctx.fill();
    }

    requestAnimationFrame(draw);
  }

  updateUI();
  requestAnimationFrame(draw);
})();
