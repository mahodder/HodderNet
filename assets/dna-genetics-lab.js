/* HodderNet DNA & Creature Genetics Lab (100% Offline, Bilingual EN / FR-CA) */
(function () {
  var canvas = document.getElementById("dna-canvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");

  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };

  var TXT = {
    en: {
      hatch: "🥚 Hatch Baby Creature!",
      p1: "Parent 1 DNA:",
      p2: "Parent 2 DNA:",
      punnett: "Color Punnett Square",
      babyLbl: "Hatched Baby:",
      mGold: "✨ Hatch Gold (bb)",
      mWing: "🪽 Hatch Winged (W)",
      mRare: "👑 Hatch Gold + Wings",
      domNote: "🧬 Capital letters (B, W, H) are DOMINANT! Lowercase (b, w, h) are RECESSIVE — you need TWO lowercase alleles (bb) to hatch a Golden creature!",
      starWon: " 🏆 GENETICS SCIENTIST! ⭐ Star earned!",
      blue: "Blue", gold: "Gold", wings: "Wings", noWings: "No Wings", horns: "Horns", noHorns: "Smooth"
    },
    fr: {
      hatch: "🥚 Faire éclore un bébé !",
      p1: "ADN Parent 1 :",
      p2: "ADN Parent 2 :",
      punnett: "Échiquier de Punnett (Couleur)",
      babyLbl: "Bébé éclos :",
      mGold: "✨ Bébé Doré (bb)",
      mWing: "🪽 Bébé Ailé (W)",
      mRare: "👑 Doré + Ailes",
      domNote: "🧬 Les MAJUSCULES (B, W, H) sont DOMINANTES ! Les minuscules (b, w, h) sont RÉCESSIVES — il faut DEUX minuscules (bb) pour un bébé Doré !",
      starWon: " 🏆 GÉNÉTICIEN EN HERBE ! ⭐ Étoile gagnée !",
      blue: "Bleu", gold: "Doré", wings: "Ailes", noWings: "Sans ailes", horns: "Cornes", noHorns: "Lisse"
    }
  };
  var T = function () { return TXT[isFr() ? "fr" : "en"]; };

  var p1Bar = document.getElementById("dna-p1");
  var p2Bar = document.getElementById("dna-p2");
  var lP1 = document.getElementById("dna-p1-l");
  var lP2 = document.getElementById("dna-p2-l");
  var btnHatch = document.getElementById("dna-hatch");
  var mBar = document.getElementById("dna-missions");
  var infoEl = document.getElementById("dna-info");

  var state = {
    p1: { c: "Bb", w: "Ww", h: "Hh" },
    p2: { c: "Bb", w: "ww", h: "hh" },
    baby: { c: "Bb", w: "Ww", h: "hh" },
    hatched: 0,
    done: { gold: false, wing: false, rare: false },
    t: 0,
    pop: 0
  };

  function normPair(a, b) {
    return a === a.toUpperCase() ? a + b : b + a;
  }

  function pickOne(pair) {
    return pair[Math.random() < 0.5 ? 0 : 1];
  }

  function hatch() {
    var c = normPair(pickOne(state.p1.c), pickOne(state.p2.c));
    var w = normPair(pickOne(state.p1.w), pickOne(state.p2.w));
    var h = normPair(pickOne(state.p1.h), pickOne(state.p2.h));
    state.baby = { c: c, w: w, h: h };
    state.hatched += 1;
    state.pop = 1.0;

    var isGold = (c === "bb");
    var hasWings = (w.indexOf("W") !== -1);
    if (isGold) state.done.gold = true;
    if (hasWings) state.done.wing = true;
    if (isGold && hasWings) state.done.rare = true;

    var goals = (state.done.gold ? 1 : 0) + (state.done.wing ? 1 : 0) + (state.done.rare ? 1 : 0);
    if ((goals >= 2 || state.hatched >= 5) && window.HodderNet && window.HodderNet.markStar) {
      window.HodderNet.markStar("dna-genetics-lab");
      if (goals === 2 && window.HodderNet.celebrate) window.HodderNet.celebrate();
    }
    updateUI();
  }

  function cycleGene(parentObj, key, opts) {
    var idx = opts.indexOf(parentObj[key]);
    parentObj[key] = opts[(idx + 1) % opts.length];
    updateUI();
  }

  function renderParentBar(container, parentObj) {
    if (!container) return;
    container.innerHTML = "";
    var defs = [
      { key: "c", emo: "🎨", opts: ["BB", "Bb", "bb"] },
      { key: "w", emo: "🪽", opts: ["WW", "Ww", "ww"] },
      { key: "h", emo: "👑", opts: ["HH", "Hh", "hh"] }
    ];
    defs.forEach(function (d) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "game-pill active";
      b.textContent = d.emo + " " + parentObj[d.key];
      b.addEventListener("click", function () { cycleGene(parentObj, d.key, d.opts); });
      container.appendChild(b);
    });
  }

  function updateUI() {
    var tr = T();
    if (lP1) lP1.textContent = tr.p1;
    if (lP2) lP2.textContent = tr.p2;
    renderParentBar(p1Bar, state.p1);
    renderParentBar(p2Bar, state.p2);
    if (btnHatch) btnHatch.textContent = tr.hatch;

    if (mBar) {
      mBar.innerHTML = "";
      [
        [state.done.gold, tr.mGold],
        [state.done.wing, tr.mWing],
        [state.done.rare, tr.mRare]
      ].forEach(function (m) {
        var sp = document.createElement("span");
        sp.className = "game-pill" + (m[0] ? " active" : "");
        sp.textContent = (m[0] ? "✅ " : "⬜ ") + m[1];
        mBar.appendChild(sp);
      });
    }

    var goals = (state.done.gold ? 1 : 0) + (state.done.wing ? 1 : 0) + (state.done.rare ? 1 : 0);
    if (infoEl) {
      infoEl.textContent = tr.domNote + (goals >= 2 || state.hatched >= 5 ? tr.starWon : "");
    }
  }

  if (btnHatch) btnHatch.addEventListener("click", hatch);
  window.addEventListener("hoddernet:langchange", updateUI);

  function draw() {
    state.t += 0.05;
    if (state.pop > 0) state.pop = Math.max(0, state.pop - 0.05);
    var W = canvas.width, H = canvas.height;
    var tr = T();

    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, W, H);

    /* Left: 2x2 Color Punnett Square */
    var px = 56, py = 74, cs = 78;
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "bold 13px system-ui";
    ctx.textAlign = "center";
    ctx.fillText(tr.punnett, px + cs, 34);

    /* Parent allele headers */
    ctx.font = "bold 16px system-ui";
    ctx.fillStyle = "#38bdf8";
    ctx.fillText(state.p1.c[0], px + cs * 0.5, py - 10);
    ctx.fillText(state.p1.c[1], px + cs * 1.5, py - 10);
    ctx.fillStyle = "#f472b6";
    ctx.fillText(state.p2.c[0], px - 18, py + cs * 0.5 + 5);
    ctx.fillText(state.p2.c[1], px - 18, py + cs * 1.5 + 5);

    for (var r = 0; r < 2; r++) {
      for (var c = 0; c < 2; c++) {
        var pair = normPair(state.p1.c[c], state.p2.c[r]);
        var isGold = (pair === "bb");
        var cx = px + c * cs, cy = py + r * cs;
        ctx.fillStyle = isGold ? "#eab308" : "#2563eb";
        ctx.strokeStyle = pair === state.baby.c ? "#ffffff" : "#475569";
        ctx.lineWidth = pair === state.baby.c ? 3.5 : 1.5;
        ctx.fillRect(cx + 2, cy + 2, cs - 4, cs - 4);
        ctx.strokeRect(cx + 2, cy + 2, cs - 4, cs - 4);
        ctx.fillStyle = isGold ? "#0f172a" : "#ffffff";
        ctx.font = "bold 18px system-ui";
        ctx.fillText(pair, cx + cs / 2, cy + cs / 2 + 2);
        ctx.font = "11px system-ui";
        ctx.fillText(isGold ? tr.gold : tr.blue, cx + cs / 2, cy + cs / 2 + 20);
      }
    }

    /* Right: Hatched Baby Creature */
    var bx = 455, by = 152 - Math.abs(Math.sin(state.t * 1.4)) * 12;
    var sc = 1 + state.pop * 0.25;
    var bGold = state.baby.c === "bb";
    var bWings = state.baby.w.indexOf("W") !== -1;
    var bHorns = state.baby.h.indexOf("H") !== -1;

    ctx.save();
    ctx.translate(bx, by);
    ctx.scale(sc, sc);

    /* Wings */
    if (bWings) {
      var flap = Math.sin(state.t * 3.5) * 14;
      ctx.fillStyle = bGold ? "#fef08a" : "#7dd3fc";
      ctx.beginPath();
      ctx.moveTo(-36, -6); ctx.quadraticCurveTo(-92, -46 + flap, -76, 16); ctx.closePath(); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(36, -6); ctx.quadraticCurveTo(92, -46 + flap, 76, 16); ctx.closePath(); ctx.fill();
    }

    /* Horns */
    if (bHorns) {
      ctx.fillStyle = "#f472b6";
      ctx.beginPath(); ctx.moveTo(-22, -42); ctx.lineTo(-34, -76); ctx.lineTo(-8, -48); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(22, -42); ctx.lineTo(34, -76); ctx.lineTo(8, -48); ctx.closePath(); ctx.fill();
    }

    /* Cute round body */
    ctx.fillStyle = bGold ? "#facc15" : "#3b82f6";
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(0, 0, 48, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    /* Eyes & Smile */
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(-16, -10, 10, 0, Math.PI * 2); ctx.arc(16, -10, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#0f172a";
    ctx.beginPath(); ctx.arc(-15, -10, 5, 0, Math.PI * 2); ctx.arc(17, -10, 5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(0, 4, 14, 0.2, Math.PI - 0.2); ctx.stroke();
    ctx.restore();

    /* Baby Genotype Readout */
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 14px system-ui";
    ctx.textAlign = "center";
    ctx.fillText(tr.babyLbl + " " + state.baby.c + " · " + state.baby.w + " · " + state.baby.h, bx, 248);
    ctx.fillStyle = "#94a3b8";
    ctx.font = "12px system-ui";
    ctx.fillText((bGold ? tr.gold : tr.blue) + " · " + (bWings ? tr.wings : tr.noWings) + " · " + (bHorns ? tr.horns : tr.noHorns), bx, 268);

    requestAnimationFrame(draw);
  }

  updateUI();
  requestAnimationFrame(draw);
})();
