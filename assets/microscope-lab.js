/* HodderNet Virtual Microscope Zoom Lab (100% Offline, Bilingual EN / FR-CA) */
(function () {
  var canvas = document.getElementById("mic-canvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");

  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };

  var SLIDES = [
    { id: "tardi", zoomNeed: 2, en: { name: "🐻 Pond Tardigrade", fact: "🐻 TARDIGRADE ('Water Bear', ~0.4 mm) — 8 tiny legs! Survives boiling heat, freezing ice, and even outer space!" }, fr: { name: "🐻 Tardigrade", fact: "🐻 TARDIGRADE (« Ourson d'eau », ~0,4 mm) — 8 petites pattes ! Survit à la glace, à la chaleur et même à l'espace !" } },
    { id: "leaf", zoomNeed: 2, en: { name: "🍃 Leaf Stomata", fact: "🍃 LEAF STOMATA — Microscopic 'mouths' on the underside of leaves that open to breathe in CO₂ and release O₂!" }, fr: { name: "🍃 Stomates de feuille", fact: "🍃 STOMATES — Minuscules « bouches » sous les feuilles qui s'ouvrent pour respirer du CO₂ et libérer de l'O₂ !" } },
    { id: "yogurt", zoomNeed: 3, en: { name: "🥛 Yogurt Bacteria", fact: "🥛 LACTOBACILLUS BACTERIA — Friendly helpful microbes that turn milk into creamy yogurt and help your tummy!" }, fr: { name: "🥛 Bactéries du yogourt", fact: "🥛 LACTOBACILLES — Bactéries amies qui transforment le lait en yogourt crémeux et aident ta digestion !" } },
    { id: "blood", zoomNeed: 3, en: { name: "🩸 Red Blood Cells", fact: "🩸 RED BLOOD CELLS (~7 micrometers) — Donut-shaped oxygen couriers zooming through your veins!" }, fr: { name: "🩸 Globules rouges", fact: "🩸 GLOBULES ROUGES (~7 micromètres) — Petits beignes rouges qui livrent l'oxygène partout dans ton corps !" } }
  ];

  var ZOOMS = ["10×", "100×", "400×", "1,000×"];

  var slideBar = document.getElementById("mic-slides");
  var slZoom = document.getElementById("mic-zoom");
  var slFocus = document.getElementById("mic-focus");
  var lZoom = document.getElementById("mic-zoom-l");
  var lFocus = document.getElementById("mic-focus-l");
  var vZoom = document.getElementById("mic-zoom-v");
  var infoEl = document.getElementById("mic-info");

  var state = { sIdx: 0, zoom: 0, focus: 30, targetFocus: 68, seen: {}, starred: false, t: 0 };

  function updateUI() {
    var fr = isFr();
    var lang = fr ? "fr" : "en";
    var sl = SLIDES[state.sIdx];

    if (lZoom) lZoom.textContent = fr ? "🔍 Grossissement :" : "🔍 Magnification:";
    if (lFocus) lFocus.textContent = fr ? "🎯 Mise au point :" : "🎯 Focus Knob:";
    if (vZoom) vZoom.textContent = ZOOMS[state.zoom];

    if (slideBar) {
      slideBar.innerHTML = "";
      SLIDES.forEach(function (item, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "game-pill" + (i === state.sIdx ? " active" : "");
        b.textContent = item[lang].name;
        b.addEventListener("click", function () {
          state.sIdx = i;
          state.targetFocus = 35 + ((i * 23) % 50);
          updateUI();
        });
        slideBar.appendChild(b);
      });
    }

    var sharp = Math.abs(state.focus - state.targetFocus) <= 10;
    var enoughZoom = state.zoom >= sl.zoomNeed;
    if (sharp && enoughZoom) {
      state.seen[sl.id] = true;
      if (Object.keys(state.seen).length >= 3 && !state.starred) {
        state.starred = true;
        if (window.HodderNet && window.HodderNet.markStar) {
          window.HodderNet.markStar("microbes-worlds");
          if (window.HodderNet.celebrate) window.HodderNet.celebrate();
        }
      }
    }

    if (infoEl) {
      var extra = state.starred
        ? (fr ? " 🏆 MAÎTRE MICROSCOPISTE ! ⭐ Étoile gagnée !" : " 🏆 MASTER MICROSCOPIST! ⭐ Star earned!")
        : (" (" + Object.keys(state.seen).length + "/3 ⭐)");
      if (!enoughZoom) {
        infoEl.textContent = (fr ? "🔍 Zoome davantage (" + ZOOMS[sl.zoomNeed] + "+) pour observer cet échantillon !" : "🔍 Zoom in higher (" + ZOOMS[sl.zoomNeed] + "+) to see this specimen clearly!") + extra;
      } else if (!sharp) {
        infoEl.textContent = (fr ? "🎯 Image floue ! Tourne la molette de mise au point jusqu'à ce qu'elle soit nette !" : "🎯 Blurry view! Turn the Focus Knob until the specimen snaps into crisp focus!") + extra;
      } else {
        infoEl.textContent = "✅ " + sl[lang].fact + extra;
      }
    }
  }

  if (slZoom) slZoom.addEventListener("input", function () { state.zoom = Number(slZoom.value); updateUI(); });
  if (slFocus) slFocus.addEventListener("input", function () { state.focus = Number(slFocus.value); updateUI(); });
  window.addEventListener("hoddernet:langchange", updateUI);

  function draw() {
    state.t += 0.03;
    var W = canvas.width, H = canvas.height;
    var cx = W / 2, cy = H / 2, R = 115;
    var sl = SLIDES[state.sIdx];

    ctx.fillStyle = "#060b18";
    ctx.fillRect(0, 0, W, H);

    /* Circular microscope lens clip */
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();

    ctx.fillStyle = "#ecfeff";
    ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

    var blurPx = Math.min(12, Math.abs(state.focus - state.targetFocus) * 0.22);
    ctx.filter = blurPx > 1.5 ? ("blur(" + blurPx.toFixed(1) + "px)") : "none";
    var sc = 0.45 + state.zoom * 0.32;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(sc, sc);

    if (sl.id === "tardi") {
      var wiggle = Math.sin(state.t * 2) * 8;
      ctx.fillStyle = "#94a3b8";
      ctx.beginPath(); ctx.ellipse(wiggle, 0, 48, 26, 0, 0, Math.PI * 2); ctx.fill();
      /* 8 stubby legs */
      ctx.strokeStyle = "#475569";
      ctx.lineWidth = 6;
      [-28, -10, 10, 28].forEach(function (lx) {
        ctx.beginPath(); ctx.moveTo(lx + wiggle, 20); ctx.lineTo(lx + wiggle, 38); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(lx + wiggle, -20); ctx.lineTo(lx + wiggle, -36); ctx.stroke();
      });
    } else if (sl.id === "leaf") {
      ctx.fillStyle = "#86efac";
      ctx.fillRect(-140, -140, 280, 280);
      [-55, 0, 55].forEach(function (sx) {
        [-40, 40].forEach(function (sy) {
          ctx.fillStyle = "#15803d";
          ctx.beginPath(); ctx.ellipse(sx, sy, 22, 12, 0.2, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#052e16";
          ctx.beginPath(); ctx.ellipse(sx, sy, 10, 4 + Math.sin(state.t) * 2, 0.2, 0, Math.PI * 2); ctx.fill();
        });
      });
    } else if (sl.id === "yogurt") {
      ctx.fillStyle = "#a855f7";
      for (var i = 0; i < 14; i++) {
        var bx = Math.sin(i * 2.1 + state.t * 0.4) * 75;
        var by = Math.cos(i * 1.7 + state.t * 0.3) * 65;
        ctx.beginPath(); ctx.roundRect(bx - 14, by - 5, 28, 10, 5); ctx.fill();
      }
    } else {
      for (var j = 0; j < 10; j++) {
        var rx = Math.sin(j * 1.9 + state.t * 0.5) * 70;
        var ry = Math.cos(j * 2.3 + state.t * 0.4) * 60;
        ctx.fillStyle = "#ef4444";
        ctx.beginPath(); ctx.arc(rx, ry, 18, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#b91c1c";
        ctx.beginPath(); ctx.arc(rx, ry, 8, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.restore();
    ctx.filter = "none";
    ctx.restore();

    /* Lens rim */
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();

    requestAnimationFrame(draw);
  }

  updateUI();
  requestAnimationFrame(draw);
})();
