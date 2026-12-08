/* HodderNet Minecraft vs Real Science Mythbuster Lab (100% Offline, Bilingual EN / FR-CA) */
(function () {
  var canvas = document.getElementById("mcs-canvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");

  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };

  var BLOCKS = [
    {
      id: "obsidian", col: "#312e81",
      en: { name: "🟪 Obsidian", game: "Game: Blast-proof! Takes 9.4 sec to mine with Diamond.", real: "Real World: Volcanic glass! Sharper than steel, but BRITTLE — drops & shatters like glass!", scratch: "5.5 (Scratched by steel!)", heat: "Melts at ~1,000°C", drop: "💥 SHATTERS into sharp glass!" },
      fr: { name: "🟪 Obsidienne", game: "Jeu : Résiste aux explosions ! Super dure à miner.", real: "Vrai monde : Verre volcanique ! Plus coupant que l'acier, mais CASSANT comme du verre !", scratch: "5,5 (Rayée par l'acier !)", heat: "Fond vers 1 000 °C", drop: "💥 ÉCLATE en morceaux !" }
    },
    {
      id: "diamond", col: "#38bdf8",
      en: { name: "💎 Diamond", game: "Game: Super tough armor & unbreakable swords!", real: "Real World: Hardest mineral (10 Mohs — scratches anything!), YET brittle if struck with a hammer!", scratch: "10 (UNSCRATCHABLE!)", heat: "Burns in oxygen at 850°C!", drop: "⚠️ Can chip/cleave on a hard hit!" },
      fr: { name: "💎 Diamant", game: "Jeu : Armure et épées super résistantes !", real: "Vrai monde : Minéral le plus dur (10 Mohs — raye tout !), MAIS cassant sous un coup de marteau !", scratch: "10 (INRAYABLE !)", heat: "Brûle dans l'oxygène à 850 °C !", drop: "⚠️ Peut se fendre sur un choc !" }
    },
    {
      id: "gold", col: "#facc15",
      en: { name: "🟨 Gold", game: "Game: Fast tools that break super quickly!", real: "Real World: Accurate! Real gold is super soft (2.5 Mohs) & heavy — great for electronics, terrible for pickaxes!", scratch: "2.5 (Super soft!)", heat: "Melts at 1,064°C", drop: "🔨 Bends & dents easily!" },
      fr: { name: "🟨 Or", game: "Jeu : Outils rapides qui cassent très vite !", real: "Vrai monde : Exact ! L'or pur est très mou (2,5 Mohs) et lourd — parfait en électronique, nul en pioche !", scratch: "2,5 (Très mou !)", heat: "Fond à 1 064 °C", drop: "🔨 Se plie et se bosse facilement !" }
    },
    {
      id: "iron", col: "#cbd5e1",
      en: { name: "⬜ Iron / Steel", game: "Game: Reliable mid-tier armor & tools.", real: "Real World: Mixing iron + carbon makes STEEL — tough, flexible, and the true champion of bridges & tools!", scratch: "4.5–6.5 (Tough!)", heat: "Melts at 1,538°C", drop: "🛡️ Absorbs impact without shattering!" },
      fr: { name: "⬜ Fer / Acier", game: "Jeu : Armure et outils solides de milieu de gamme.", real: "Vrai monde : Fer + carbone = ACIER — flexible, résistant et vrai champion des ponts et outils !", scratch: "4,5–6,5 (Solide !)", heat: "Fond à 1 538 °C", drop: "🛡️ Encaisse le choc sans éclater !" }
    },
    {
      id: "redstone", col: "#ef4444",
      en: { name: "🔴 Redstone (Copper)", game: "Game: Glowing dust that carries signals 15 blocks!", real: "Real World: Acts just like COPPER wires + silicon transistors carrying binary 1s & 0s in real computers!", scratch: "3.0 (Copper wire)", heat: "Conducts electricity!", drop: "⚡ Lights up circuits cleanly!" },
      fr: { name: "🔴 Redstone (Cuivre)", game: "Jeu : Poudre brillante qui transmet des signaux sur 15 blocs !", real: "Vrai monde : Fonctionne comme les fils de CUIVRE et transistors qui transportent des 1 et des 0 !", scratch: "3,0 (Fil de cuivre)", heat: "Conduit l'électricité !", drop: "⚡ Allume les circuits !" }
    }
  ];

  var blockBar = document.getElementById("mcs-blocks");
  var testBar = document.getElementById("mcs-tests");
  var infoEl = document.getElementById("mcs-info");

  var state = { bIdx: 0, test: "drop", anim: 0, tested: {}, starred: false };

  function runTest(t) {
    state.test = t;
    state.anim = 1.0;
    state.tested[BLOCKS[state.bIdx].id + ":" + t] = true;
    var cnt = Object.keys(state.tested).length;
    if (cnt >= 4 && !state.starred) {
      state.starred = true;
      if (window.HodderNet && window.HodderNet.markStar) {
        window.HodderNet.markStar("minecraft-science");
        if (window.HodderNet.celebrate) window.HodderNet.celebrate();
      }
    }
    updateUI();
  }

  function updateUI() {
    var fr = isFr();
    var lang = fr ? "fr" : "en";
    var b = BLOCKS[state.bIdx];

    if (blockBar) {
      blockBar.innerHTML = "";
      BLOCKS.forEach(function (item, i) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "game-pill" + (i === state.bIdx ? " active" : "");
        btn.textContent = item[lang].name;
        btn.addEventListener("click", function () { state.bIdx = i; state.anim = 0.6; updateUI(); });
        blockBar.appendChild(btn);
      });
    }
    if (testBar) {
      testBar.innerHTML = "";
      [
        ["drop", fr ? "🔨 Test de choc" : "🔨 Hammer / Drop Test"],
        ["scratch", fr ? "💎 Test de rayure (Mohs)" : "💎 Scratch Test (Mohs)"],
        ["heat", fr ? "🔥 Test de chaleur" : "🔥 Furnace Heat Test"]
      ].forEach(function (pair) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "surprise-btn";
        btn.textContent = pair[1];
        btn.addEventListener("click", function () { runTest(pair[0]); });
        testBar.appendChild(btn);
      });
    }
    if (infoEl) {
      var res = b[lang][state.test];
      var extra = state.starred
        ? (fr ? " 🏆 MYTHBUSTER SCIENTIFIQUE ! ⭐ Étoile gagnée !" : " 🏆 SCIENCE MYTHBUSTER! ⭐ Star earned!")
        : (" (" + Object.keys(state.tested).length + "/4 ⭐)");
      infoEl.textContent = b[lang].game + " | " + b[lang].real + " → " + res + extra;
    }
  }

  window.addEventListener("hoddernet:langchange", updateUI);

  function draw() {
    if (state.anim > 0) state.anim = Math.max(0, state.anim - 0.025);
    var W = canvas.width, H = canvas.height;
    var b = BLOCKS[state.bIdx];
    var lang = isFr() ? "fr" : "en";

    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, W, H);

    /* Lab bench floor */
    ctx.fillStyle = "#334155";
    ctx.fillRect(0, H - 44, W, 44);

    /* Block cube in center */
    var shake = state.anim > 0.3 ? (Math.random() - 0.5) * 10 : 0;
    var bx = W / 2 - 48 + shake, by = H - 140;
    ctx.fillStyle = b.col;
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 3;
    ctx.fillRect(bx, by, 96, 96);
    ctx.strokeRect(bx, by, 96, 96);

    /* Pixel block texture squares */
    ctx.fillStyle = "rgba(255,255,255,0.14)";
    ctx.fillRect(bx + 12, by + 12, 24, 24);
    ctx.fillRect(bx + 54, by + 54, 28, 28);

    /* Active test visual effect */
    if (state.anim > 0) {
      ctx.font = "34px system-ui";
      ctx.textAlign = "center";
      if (state.test === "drop") ctx.fillText("🔨", W / 2, by - 14 - state.anim * 35);
      else if (state.test === "scratch") ctx.fillText("💎", W / 2 + Math.sin(state.anim * 16) * 35, by + 20);
      else ctx.fillText("🔥", W / 2, by + 106);
    }

    ctx.fillStyle = "#fef08a";
    ctx.font = "bold 14px system-ui";
    ctx.textAlign = "center";
    ctx.fillText(b[lang][state.test], W / 2, 32);

    requestAnimationFrame(draw);
  }

  updateUI();
  requestAnimationFrame(draw);
})();
