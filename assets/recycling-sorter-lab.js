/* HodderNet Recycling & Compost Conveyor Sorter Lab (100% Offline, Bilingual EN / FR-CA) */
(function () {
  var canvas = document.getElementById("rec-canvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");

  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };

  var ITEMS = [
    { emo: "🍌", bin: "compost", en: { name: "Banana Peel", why: "Food scraps break down into rich garden soil in Compost!" }, fr: { name: "Pelure de banane", why: "Les restes alimentaires deviennent un terreau riche au Compost !" } },
    { emo: "🥫", bin: "recycle", en: { name: "Aluminum Can", why: "Aluminum cans can be recycled infinitely using 95% less energy!" }, fr: { name: "Canette en aluminium", why: "L'aluminium se recycle à l'infini avec 95 % moins d'énergie !" } },
    { emo: "🔋", bin: "ewaste", en: { name: "AA Battery", why: "Batteries contain metals & chemicals — ALWAYS take them to E-Waste drop-off!" }, fr: { name: "Pile AA", why: "Les piles contiennent des métaux — toujours au dépôt Électronique / Écocentre !" } },
    { emo: "🍕", bin: "compost", en: { name: "Greasy Pizza Box", why: "Tricky one! Oil & cheese ruin paper recycling — greasy cardboard goes in Compost!" }, fr: { name: "Boîte à pizza grasse", why: "Piège ! L'huile abîme le recyclage du papier — le carton gras va au Compost !" } },
    { emo: "🍾", bin: "recycle", en: { name: "Glass Jar", why: "Clean glass jars melt down into brand-new bottles in Blue Recycling!" }, fr: { name: "Bocal en verre", why: "Le verre propre fond pour créer de nouvelles bouteilles au Recyclage !" } },
    { emo: "🍎", bin: "compost", en: { name: "Apple Core", why: "Fruit cores feed worms and compost microbes to grow new plants!" }, fr: { name: "Trognon de pomme", why: "Les restes de fruits nourrissent le compost pour les nouvelles plantes !" } },
    { emo: "📰", bin: "recycle", en: { name: "Clean Newspaper", why: "Clean paper & cardboard get pulped into new paper in Recycling!" }, fr: { name: "Journal propre", why: "Le papier propre est transformé en nouveau papier au Recyclage !" } },
    { emo: "📱", bin: "ewaste", en: { name: "Old Broken Phone", why: "Old electronics hold gold, copper & lithium batteries — bring to E-Waste!" }, fr: { name: "Vieux téléphone brisé", why: "Les appareils contiennent de l'or et des piles — dépôt Électronique !" } },
    { emo: "🥤", bin: "garbage", en: { name: "Foil Chip Bag", why: "Multi-layer foil + plastic chip bags can't be separated, so they go in Garbage!" }, fr: { name: "Sac de croustilles", why: "Les sacs plastifiés brillants ne se séparent pas — ils vont aux Déchets !" } },
    { emo: "🧴", bin: "recycle", en: { name: "Plastic Bottle", why: "Rinsed plastic bottles can be spun into fleece jackets or new bottles!" }, fr: { name: "Bouteille plastique", why: "Les bouteilles rincées deviennent de nouveaux objets au Recyclage !" } },
    { emo: "🍂", bin: "compost", en: { name: "Autumn Leaves", why: "Leaves & yard clippings make awesome organic mulch in Compost!" }, fr: { name: "Feuilles d'automne", why: "Les feuilles mortes font un super engrais naturel au Compost !" } },
    { emo: "🩹", bin: "garbage", en: { name: "Used Bandage", why: "Sanitary items like used bandages belong safely in Garbage!" }, fr: { name: "Pansement usagé", why: "Les articles sanitaires vont de façon sécuritaire aux Déchets !" } }
  ];

  var TXT = {
    en: {
      bins: { recycle: "♻️ Recycling", compost: "🌿 Compost", garbage: "🗑️ Garbage", ewaste: "🔋 E-Waste" },
      hud: "Sorted Correctly: {s} / 8 (Sort 8 for a ⭐ Star!) · Streak: {st} 🔥",
      ok: "✅ SPOT ON! {name} → {bin}! {why}",
      no: "🤔 Oops! {name} belongs in {bin}! {why}",
      starWon: " 🏆 ECO-HERO! ⭐ Star earned!"
    },
    fr: {
      bins: { recycle: "♻️ Recyclage", compost: "🌿 Compost", garbage: "🗑️ Déchets", ewaste: "🔋 Électronique" },
      hud: "Bien triés : {s} / 8 (Trie 8 objets pour une ⭐ étoile !) · Série : {st} 🔥",
      ok: "✅ BRAVO ! {name} → {bin} ! {why}",
      no: "🤔 Oups ! {name} va dans {bin} ! {why}",
      starWon: " 🏆 ÉCO-HÉROS ! ⭐ Étoile gagnée !"
    }
  };
  var T = function () { return TXT[isFr() ? "fr" : "en"]; };

  var binBar = document.getElementById("rec-bins");
  var hudEl = document.getElementById("rec-hud");
  var infoEl = document.getElementById("rec-info");

  var state = {
    idx: 0,
    score: 0,
    streak: 0,
    beltX: 0,
    itemX: 110,
    msg: "",
    starred: false
  };

  function nextItem() {
    state.idx = (state.idx + 1) % ITEMS.length;
    state.itemX = 70;
  }

  function sortInto(binKey) {
    var lang = isFr() ? "fr" : "en";
    var tr = T();
    var it = ITEMS[state.idx];
    var rightBin = tr.bins[it.bin];
    if (binKey === it.bin) {
      state.score += 1;
      state.streak += 1;
      state.msg = tr.ok.replace("{name}", it[lang].name).replace("{bin}", rightBin).replace("{why}", it[lang].why);
      if (state.score >= 8 && !state.starred) {
        state.starred = true;
        if (window.HodderNet && window.HodderNet.markStar) {
          window.HodderNet.markStar("recycling");
          if (window.HodderNet.celebrate) window.HodderNet.celebrate();
        }
      }
      nextItem();
    } else {
      state.streak = 0;
      state.msg = tr.no.replace("{name}", it[lang].name).replace("{bin}", rightBin).replace("{why}", it[lang].why);
    }
    updateUI();
  }

  function updateUI() {
    var tr = T();
    if (binBar) {
      binBar.innerHTML = "";
      ["recycle", "compost", "garbage", "ewaste"].forEach(function (k) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "game-pill active";
        b.textContent = tr.bins[k];
        b.addEventListener("click", function () { sortInto(k); });
        binBar.appendChild(b);
      });
    }
    if (hudEl) {
      hudEl.textContent = tr.hud.replace("{s}", state.score).replace("{st}", state.streak) + (state.starred ? tr.starWon : "");
    }
    if (infoEl) infoEl.textContent = state.msg || (isFr() ? "♻️ Clique sur le bon bac pour trier l'objet sur le tapis roulant !" : "♻️ Tap the right bin below to sort the item rolling along the conveyor belt!");
  }

  window.addEventListener("hoddernet:langchange", updateUI);

  function draw() {
    state.beltX = (state.beltX + 1.5) % 40;
    state.itemX += (300 - state.itemX) * 0.08;

    var W = canvas.width, H = canvas.height;
    var lang = isFr() ? "fr" : "en";
    var it = ITEMS[state.idx];

    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, W, H);

    /* Conveyor belt */
    ctx.fillStyle = "#334155";
    ctx.fillRect(20, H - 58, W - 40, 26);
    ctx.strokeStyle = "#64748b";
    ctx.lineWidth = 3;
    for (var x = 20 + state.beltX; x < W - 20; x += 40) {
      ctx.beginPath(); ctx.moveTo(x, H - 58); ctx.lineTo(x, H - 32); ctx.stroke();
    }
    /* Rollers */
    [45, W / 2, W - 45].forEach(function (rx) {
      ctx.fillStyle = "#94a3b8";
      ctx.beginPath(); ctx.arc(rx, H - 24, 10, 0, Math.PI * 2); ctx.fill();
    });

    /* Current item crate */
    ctx.fillStyle = "#1e293b";
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(state.itemX - 65, H - 152, 130, 90, 14);
    ctx.fill(); ctx.stroke();

    ctx.font = "44px system-ui";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(it.emo, state.itemX, H - 118);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 13px system-ui";
    ctx.fillText(it[lang].name, state.itemX, H - 78);

    requestAnimationFrame(draw);
  }

  updateUI();
  requestAnimationFrame(draw);
})();
