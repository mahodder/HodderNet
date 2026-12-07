/* HodderNet Colors, Light & Optical Prism Lab v2.0 (100% Offline, Bilingual EN / FR-CA) */
(function () {
  var canvas = document.getElementById("clr-canvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");

  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };

  var TXT = {
    en: {
      mLight: "🔦 RGB Light (Additive)",
      mPaint: "🎨 CMY Paint (Subtractive)",
      mPrism: "🔺 Glass Prism Spectrum",
      l1Light: "🔴 Red Light:",
      l2Light: "🟢 Green Light:",
      l3Light: "🔵 Blue Light:",
      l1Paint: "🩵 Cyan Paint:",
      l2Paint: "🩷 Magenta Paint:",
      l3Paint: "💛 Yellow Paint:",
      lPrism: "📐 Beam Angle:",
      infoLight: "🔦 ADDITIVE LIGHT: Screens & spotlights ADD light together! Red + Green = Yellow, and all 3 at 100% make PURE WHITE!",
      infoPaint: "🎨 SUBTRACTIVE PAINT: Pigments ABSORB light! Cyan + Yellow = Green, and mixing all 3 pigments absorbs everything into DARK BLACK!",
      infoPrism: "🔺 REFRACTION PRISM: White sunlight contains ALL rainbow wavelengths! Glass bends violet light MORE than red light, fanning out ROYGBIV!",
      starWon: " 🏆 OPTICS EXPLORER! All 3 modes tested! ⭐ Star earned!"
    },
    fr: {
      mLight: "🔦 Lumière RVB (Additive)",
      mPaint: "🎨 Peinture CMJ (Soustractive)",
      mPrism: "🔺 Prisme arc-en-ciel",
      l1Light: "🔴 Lumière rouge :",
      l2Light: "🟢 Lumière verte :",
      l3Light: "🔵 Lumière bleue :",
      l1Paint: "🩵 Peinture cyan :",
      l2Paint: "🩷 Peinture magenta :",
      l3Paint: "💛 Peinture jaune :",
      lPrism: "📐 Angle du rayon :",
      infoLight: "🔦 LUMIÈRE ADDITIVE : Les écrans ADDITIONNENT la lumière ! Rouge + Vert = Jaune, et les 3 à 100 % donnent du BLANC PUR !",
      infoPaint: "🎨 PEINTURE SOUSTRACTIVE : Les pigments ABSORBENT la lumière ! Cyan + Jaune = Vert, et les 3 ensemble donnent du NOIR !",
      infoPrism: "🔺 PRISME DE RÉFRACTION : La lumière blanche contient TOUTES les couleurs ! Le verre dévie le violet PLUS que le rouge !",
      starWon: " 🏆 EXPLORATEUR D'OPTIQUE ! Les 3 modes testés ! ⭐ Étoile gagnée !"
    }
  };
  var T = function () { return TXT[isFr() ? "fr" : "en"]; };

  var bLight = document.getElementById("clr-m-light");
  var bPaint = document.getElementById("clr-m-paint");
  var bPrism = document.getElementById("clr-m-prism");
  var sl1 = document.getElementById("clr-s1");
  var sl2 = document.getElementById("clr-s2");
  var sl3 = document.getElementById("clr-s3");
  var l1 = document.getElementById("clr-l1");
  var l2 = document.getElementById("clr-l2");
  var l3 = document.getElementById("clr-l3");
  var v1 = document.getElementById("clr-v1");
  var v2 = document.getElementById("clr-v2");
  var v3 = document.getElementById("clr-v3");
  var row2 = document.getElementById("clr-r2");
  var row3 = document.getElementById("clr-r3");
  var infoEl = document.getElementById("clr-info");

  var state = {
    mode: "light", // light | paint | prism
    s1: 255, s2: 255, s3: 255,
    seen: { light: true }
  };

  function setMode(m) {
    state.mode = m;
    state.seen[m] = true;
    if (Object.keys(state.seen).length >= 3 && window.HodderNet && window.HodderNet.markStar) {
      window.HodderNet.markStar("colors-light");
      if (window.HodderNet.celebrate) window.HodderNet.celebrate();
    }
    if (m === "prism") {
      sl1.min = -25; sl1.max = 25; sl1.value = 0; state.s1 = 0;
    } else {
      sl1.min = 0; sl1.max = 255; sl1.value = 255; state.s1 = 255;
      sl2.value = 255; state.s2 = 255;
      sl3.value = 255; state.s3 = 255;
    }
    updateUI();
  }

  function updateUI() {
    var tr = T();
    if (bLight) { bLight.textContent = tr.mLight; bLight.classList.toggle("active", state.mode === "light"); }
    if (bPaint) { bPaint.textContent = tr.mPaint; bPaint.classList.toggle("active", state.mode === "paint"); }
    if (bPrism) { bPrism.textContent = tr.mPrism; bPrism.classList.toggle("active", state.mode === "prism"); }

    var isP = state.mode === "prism";
    if (row2) row2.style.display = isP ? "none" : "";
    if (row3) row3.style.display = isP ? "none" : "";

    if (state.mode === "light") {
      if (l1) l1.textContent = tr.l1Light;
      if (l2) l2.textContent = tr.l2Light;
      if (l3) l3.textContent = tr.l3Light;
      if (v1) v1.textContent = Math.round((state.s1 / 255) * 100) + "%";
      if (v2) v2.textContent = Math.round((state.s2 / 255) * 100) + "%";
      if (v3) v3.textContent = Math.round((state.s3 / 255) * 100) + "%";
    } else if (state.mode === "paint") {
      if (l1) l1.textContent = tr.l1Paint;
      if (l2) l2.textContent = tr.l2Paint;
      if (l3) l3.textContent = tr.l3Paint;
      if (v1) v1.textContent = Math.round((state.s1 / 255) * 100) + "%";
      if (v2) v2.textContent = Math.round((state.s2 / 255) * 100) + "%";
      if (v3) v3.textContent = Math.round((state.s3 / 255) * 100) + "%";
    } else {
      if (l1) l1.textContent = tr.lPrism;
      if (v1) v1.textContent = state.s1 + "°";
    }

    var cnt = Object.keys(state.seen).length;
    var extra = cnt >= 3 ? tr.starWon : (" (" + cnt + "/3)");
    if (infoEl) {
      infoEl.textContent = (state.mode === "light" ? tr.infoLight : state.mode === "paint" ? tr.infoPaint : tr.infoPrism) + extra;
    }
    draw();
  }

  function draw() {
    var W = canvas.width, H = canvas.height;
    var cx = W / 2, cy = H / 2;

    if (state.mode === "light") {
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#060b18";
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      /* Red, Green, Blue overlapping spotlights */
      ctx.fillStyle = "rgb(" + state.s1 + ", 0, 0)";
      ctx.beginPath(); ctx.arc(cx - 52, cy - 28, 86, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgb(0, " + state.s2 + ", 0)";
      ctx.beginPath(); ctx.arc(cx + 52, cy - 28, 86, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgb(0, 0, " + state.s3 + ")";
      ctx.beginPath(); ctx.arc(cx, cy + 48, 86, 0, Math.PI * 2); ctx.fill();
      ctx.globalCompositeOperation = "source-over";
    } else if (state.mode === "paint") {
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#f8fafc";
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = "multiply";
      /* Cyan, Magenta, Yellow subtractive circles */
      ctx.fillStyle = "rgb(" + (255 - state.s1) + ", 255, 255)";
      ctx.beginPath(); ctx.arc(cx - 52, cy - 28, 86, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgb(255, " + (255 - state.s2) + ", 255)";
      ctx.beginPath(); ctx.arc(cx + 52, cy - 28, 86, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgb(255, 255, " + (255 - state.s3) + ")";
      ctx.beginPath(); ctx.arc(cx, cy + 48, 86, 0, Math.PI * 2); ctx.fill();
      ctx.globalCompositeOperation = "source-over";
    } else {
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#060b18";
      ctx.fillRect(0, 0, W, H);

      var tilt = state.s1 * 2.2;
      /* Incoming White Beam */
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(20, cy + 25 + tilt);
      ctx.lineTo(cx - 46, cy - 4);
      ctx.stroke();

      /* Rainbow Spectrum fanning out right */
      var spec = ["#ef4444", "#f97316", "#facc15", "#22c55e", "#38bdf8", "#6366f1", "#a855f7"];
      spec.forEach(function (col, i) {
        ctx.strokeStyle = col;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(cx - 46, cy - 4);
        ctx.lineTo(cx + 42, cy - 12 + i * 5);
        ctx.lineTo(W - 20, cy - 48 + i * 24 - tilt * 0.6);
        ctx.stroke();
      });

      /* Glass Prism Triangle */
      ctx.fillStyle = "rgba(186, 230, 253, 0.24)";
      ctx.strokeStyle = "#bae6fd";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 92);
      ctx.lineTo(cx + 92, cy + 78);
      ctx.lineTo(cx - 92, cy + 78);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  }

  if (bLight) bLight.addEventListener("click", function () { setMode("light"); });
  if (bPaint) bPaint.addEventListener("click", function () { setMode("paint"); });
  if (bPrism) bPrism.addEventListener("click", function () { setMode("prism"); });
  if (sl1) sl1.addEventListener("input", function () { state.s1 = Number(sl1.value); updateUI(); });
  if (sl2) sl2.addEventListener("input", function () { state.s2 = Number(sl2.value); updateUI(); });
  if (sl3) sl3.addEventListener("input", function () { state.s3 = Number(sl3.value); updateUI(); });
  window.addEventListener("hoddernet:langchange", updateUI);

  updateUI();
})();
