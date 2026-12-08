/* HodderNet Photosynthesis & Plant Growth Simulator (100% Offline, Bilingual EN / FR-CA) */
(function () {
  var canvas = document.getElementById("plt-canvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");

  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };

  var slSun = document.getElementById("plt-sun");
  var slWat = document.getElementById("plt-wat");
  var slCo2 = document.getElementById("plt-co2");
  var vSun = document.getElementById("plt-sun-v");
  var vWat = document.getElementById("plt-wat-v");
  var vCo2 = document.getElementById("plt-co2-v");
  var lSun = document.getElementById("plt-sun-l");
  var lWat = document.getElementById("plt-wat-l");
  var lCo2 = document.getElementById("plt-co2-l");
  var btnReset = document.getElementById("plt-reset");
  var infoEl = document.getElementById("plt-info");

  var state = {
    sun: 75, wat: 70, co2: 70,
    growth: 0, // 0..100
    bubbles: [],
    starred: false
  };

  function updateUI() {
    var fr = isFr();
    if (lSun) lSun.textContent = fr ? "☀️ Soleil :" : "☀️ Sunlight:";
    if (lWat) lWat.textContent = fr ? "💧 Eau :" : "💧 Water:";
    if (lCo2) lCo2.textContent = fr ? "🫧 CO₂ (Air) :" : "🫧 CO₂ (Air):";
    if (vSun) vSun.textContent = state.sun + "%";
    if (vWat) vWat.textContent = state.wat + "%";
    if (vCo2) vCo2.textContent = state.co2 + "%";
    if (btnReset) btnReset.textContent = fr ? "🌱 Replanter la graine" : "🌱 Replant Seed";

    if (infoEl) {
      var rate = Math.min(state.sun, state.wat, state.co2);
      if (state.growth >= 100) {
        infoEl.textContent = fr
          ? "🌻 FLEUR ÉPANOUÏE ! Photosynthèse réussie (Soleil + Eau + CO₂ → Sucre + Oxygène O₂) ! ⭐ Étoile gagnée !"
          : "🌻 FULL BLOOM! Photosynthesis complete (Sunlight + Water + CO₂ → Glucose + Oxygen O₂)! ⭐ Star earned!";
      } else if (rate < 25) {
        infoEl.textContent = fr
          ? "⚠️ Croissance bloquée ! Une plante a besoin des TROIS ingrédients (Soleil, Eau ET CO₂) pour la photosynthèse !"
          : "⚠️ Growth stalled! Plants need ALL THREE ingredients (Sunlight, Water, AND CO₂) to run photosynthesis!";
      } else {
        infoEl.textContent = (fr ? "🌱 Croissance : " : "🌱 Plant Growth: ") + Math.round(state.growth) + "% · " +
          (fr ? "Libère des bulles d'oxygène O₂ !" : "Releasing fresh Oxygen (O₂) bubbles!");
      }
    }
  }

  if (slSun) slSun.addEventListener("input", function () { state.sun = Number(slSun.value); updateUI(); });
  if (slWat) slWat.addEventListener("input", function () { state.wat = Number(slWat.value); updateUI(); });
  if (slCo2) slCo2.addEventListener("input", function () { state.co2 = Number(slCo2.value); updateUI(); });
  if (btnReset) btnReset.addEventListener("click", function () { state.growth = 0; state.bubbles = []; updateUI(); });
  window.addEventListener("hoddernet:langchange", updateUI);

  function draw() {
    var rate = Math.min(state.sun, state.wat, state.co2);
    if (rate >= 25 && state.growth < 100) {
      state.growth = Math.min(100, state.growth + (rate / 100) * 0.28);
      if (Math.random() < 0.08) {
        state.bubbles.push({ x: 300 + (Math.random() - 0.5) * 60, y: 180 - state.growth * 0.9, life: 1 });
      }
      if (state.growth >= 100 && !state.starred) {
        state.starred = true;
        if (window.HodderNet && window.HodderNet.markStar) {
          window.HodderNet.markStar("plants");
          if (window.HodderNet.celebrate) window.HodderNet.celebrate();
        }
        updateUI();
      } else if (Math.round(state.growth) % 5 === 0) {
        updateUI();
      }
    }

    var W = canvas.width, H = canvas.height;
    var cx = W / 2, soilY = H - 64;

    /* Sky brightness follows sunlight */
    ctx.fillStyle = state.sun > 40 ? "#7dd3fc" : "#334155";
    ctx.fillRect(0, 0, W, soilY);
    /* Sun */
    ctx.fillStyle = "rgba(253, 224, 71, " + (0.2 + state.sun / 120) + ")";
    ctx.beginPath(); ctx.arc(W - 65, 48, 26, 0, Math.PI * 2); ctx.fill();

    /* Rich brown soil */
    ctx.fillStyle = state.wat > 30 ? "#713f12" : "#a16207";
    ctx.fillRect(0, soilY, W, H - soilY);

    /* Roots growing underground */
    var rootLen = Math.min(44, state.growth * 0.6);
    ctx.strokeStyle = "#fde68a";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, soilY + 8); ctx.lineTo(cx - rootLen * 0.6, soilY + 8 + rootLen);
    ctx.moveTo(cx, soilY + 8); ctx.lineTo(cx + rootLen * 0.6, soilY + 8 + rootLen);
    ctx.stroke();

    /* Seed */
    ctx.fillStyle = "#ca8a04";
    ctx.beginPath(); ctx.ellipse(cx, soilY + 8, 9, 6, 0, 0, Math.PI * 2); ctx.fill();

    /* Green Stem & Leaves */
    var stemH = state.growth * 1.35;
    if (stemH > 4) {
      ctx.strokeStyle = "#16a34a";
      ctx.lineWidth = 7;
      ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(cx, soilY + 2); ctx.lineTo(cx, soilY - stemH); ctx.stroke();
    }
    if (state.growth > 30) {
      ctx.fillStyle = "#22c55e";
      ctx.beginPath(); ctx.ellipse(cx - 22, soilY - stemH * 0.55, 22, 10, -0.4, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx + 22, soilY - stemH * 0.7, 22, 10, 0.4, 0, Math.PI * 2); ctx.fill();
    }
    /* Blooming Sunflower at 85%+ */
    if (state.growth >= 85) {
      var topY = soilY - stemH;
      var fScale = (state.growth - 85) / 15;
      ctx.fillStyle = "#facc15";
      for (var p = 0; p < 10; p++) {
        var a = (p / 10) * Math.PI * 2;
        ctx.beginPath();
        ctx.ellipse(cx + Math.cos(a) * 20 * fScale, topY + Math.sin(a) * 20 * fScale, 12 * fScale, 6 * fScale, a, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = "#78350f";
      ctx.beginPath(); ctx.arc(cx, topY, 13 * fScale, 0, Math.PI * 2); ctx.fill();
    }

    /* Rising O2 bubbles */
    for (var i = state.bubbles.length - 1; i >= 0; i--) {
      var b = state.bubbles[i];
      b.y -= 1.2; b.life -= 0.015;
      if (b.life <= 0) { state.bubbles.splice(i, 1); continue; }
      ctx.fillStyle = "rgba(255,255,255," + b.life + ")";
      ctx.font = "bold 12px system-ui";
      ctx.textAlign = "center";
      ctx.fillText("O₂", b.x, b.y);
    }

    requestAnimationFrame(draw);
  }

  updateUI();
  requestAnimationFrame(draw);
})();
