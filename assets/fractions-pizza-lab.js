/* HodderNet Visual Fractions & Pizza Math Lab (100% Offline, Bilingual EN / FR-CA) */
(function () {
  var canvas = document.getElementById("frc-canvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");

  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };

  var TXT = {
    en: {
      lA: "🍕 Pizza A:",
      lB: "🍕 Pizza B:",
      slices: "Slices",
      total: "Cut into",
      checkBtn: "✅ Serve Order!",
      eqMsg: "✨ EQUIVALENT FRACTIONS! {a} = {b} ({pct}%)",
      cmpMsg: "Pizza A ({a} = {pa}%) {sym} Pizza B ({b} = {pb}%)",
      orderPrompt: "👨‍🍳 Order ({n}/4): {desc}",
      orderRight: "✅ Delicious! Exact fraction match!",
      orderWrong: "❌ Not quite that fraction yet — check the slices and try again!",
      orderWin: "🏆 MASTER FRACTION CHEF! 4/4 orders served! ⭐ Star earned!",
      orders: [
        { desc: "Make Pizza A and Pizza B EQUIVALENT to 1/2, using DIFFERENT slice counts (like 1/2 and 3/6)!", check: function (s) { return s.an * 2 === s.ad && s.bn * 2 === s.bd && s.ad !== s.bd; } },
        { desc: "Make Pizza A equal 3/4 (75%)!", check: function (s) { return s.an * 4 === s.ad * 3; } },
        { desc: "Make Pizza A and Pizza B EQUIVALENT to 1/3 using DIFFERENT denominators (like 1/3 and 2/6)!", check: function (s) { return s.an * 3 === s.ad && s.bn * 3 === s.bd && s.ad !== s.bd; } },
        { desc: "Make Pizza A + Pizza B add up to EXACTLY 1 WHOLE pizza (100%)!", check: function (s) { return s.an > 0 && s.bn > 0 && Math.abs((s.an / s.ad) + (s.bn / s.bd) - 1) < 0.001; } }
      ]
    },
    fr: {
      lA: "🍕 Pizza A :",
      lB: "🍕 Pizza B :",
      slices: "Pointes",
      total: "Coupée en",
      checkBtn: "✅ Servir la commande !",
      eqMsg: "✨ FRACTIONS ÉQUIVALENTES ! {a} = {b} ({pct} %)",
      cmpMsg: "Pizza A ({a} = {pa} %) {sym} Pizza B ({b} = {pb} %)",
      orderPrompt: "👨‍🍳 Commande ({n}/4) : {desc}",
      orderRight: "✅ Délicieux ! Fraction exacte !",
      orderWrong: "❌ Pas encore tout à fait — vérifie les pointes et réessaie !",
      orderWin: "🏆 MAÎTRE CHEF DES FRACTIONS ! 4/4 commandes réussies ! ⭐ Étoile gagnée !",
      orders: [
        { desc: "Rends Pizza A et Pizza B ÉQUIVALENTES à 1/2 avec des dénominateurs DIFFÉRENTS (ex. 1/2 et 3/6) !", check: function (s) { return s.an * 2 === s.ad && s.bn * 2 === s.bd && s.ad !== s.bd; } },
        { desc: "Fais en sorte que Pizza A vaille 3/4 (75 %) !", check: function (s) { return s.an * 4 === s.ad * 3; } },
        { desc: "Rends Pizza A et Pizza B ÉQUIVALENTES à 1/3 avec des dénominateurs DIFFÉRENTS (ex. 1/3 et 2/6) !", check: function (s) { return s.an * 3 === s.ad && s.bn * 3 === s.bd && s.ad !== s.bd; } },
        { desc: "Fais en sorte que Pizza A + Pizza B forment EXACTEMENT 1 pizza ENTIÈRE (100 %) !", check: function (s) { return s.an > 0 && s.bn > 0 && Math.abs((s.an / s.ad) + (s.bn / s.bd) - 1) < 0.001; } }
      ]
    }
  };
  var T = function () { return TXT[isFr() ? "fr" : "en"]; };

  var slAN = document.getElementById("frc-an");
  var slAD = document.getElementById("frc-ad");
  var slBN = document.getElementById("frc-bn");
  var slBD = document.getElementById("frc-bd");
  var vA = document.getElementById("frc-va");
  var vB = document.getElementById("frc-vb");
  var btnCheck = document.getElementById("frc-check");
  var hudEl = document.getElementById("frc-hud");
  var infoEl = document.getElementById("frc-info");

  var state = {
    an: 1, ad: 2,
    bn: 2, bd: 4,
    orderIdx: 0,
    score: 0,
    fb: ""
  };

  function drawPizza(cx, cy, r, num, den, label) {
    /* Crust */
    ctx.fillStyle = "#d97706";
    ctx.beginPath(); ctx.arc(cx, cy, r + 9, 0, Math.PI * 2); ctx.fill();
    /* Empty pan background */
    ctx.fillStyle = "#1e293b";
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();

    var step = (Math.PI * 2) / den;
    for (var i = 0; i < den; i++) {
      var a0 = -Math.PI / 2 + i * step;
      var a1 = a0 + step;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, a0, a1);
      ctx.closePath();
      if (i < num) {
        ctx.fillStyle = "#facc15";
        ctx.fill();
        /* Cute pepperoni dot */
        var mid = (a0 + a1) / 2;
        ctx.fillStyle = "#dc2626";
        ctx.beginPath();
        ctx.arc(cx + Math.cos(mid) * (r * 0.56), cy + Math.sin(mid) * (r * 0.56), Math.max(4, 11 - den * 0.5), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = "#0f172a";
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 16px system-ui";
    ctx.textAlign = "center";
    ctx.fillText(label + "  " + num + "/" + den + " (" + Math.round((num / den) * 100) + "%)", cx, cy + r + 32);
  }

  function updateUI() {
    if (state.an > state.ad) state.an = state.ad;
    if (state.bn > state.bd) state.bn = state.bd;
    if (slAN) { slAN.max = state.ad; slAN.value = state.an; }
    if (slBN) { slBN.max = state.bd; slBN.value = state.bn; }
    if (vA) vA.textContent = state.an + " / " + state.ad;
    if (vB) vB.textContent = state.bn + " / " + state.bd;

    var tr = T();
    var va = state.an / state.ad, vb = state.bn / state.bd;
    var eq = Math.abs(va - vb) < 0.0001;
    var sym = eq ? "=" : (va > vb ? ">" : "<");
    if (btnCheck) btnCheck.textContent = tr.checkBtn;
    if (hudEl) {
      if (eq) {
        hudEl.textContent = tr.eqMsg.replace("{a}", state.an + "/" + state.ad).replace("{b}", state.bn + "/" + state.bd).replace("{pct}", Math.round(va * 100));
        hudEl.style.color = "#16a34a";
      } else {
        hudEl.textContent = tr.cmpMsg
          .replace("{a}", state.an + "/" + state.ad).replace("{pa}", Math.round(va * 100))
          .replace("{sym}", sym)
          .replace("{b}", state.bn + "/" + state.bd).replace("{pb}", Math.round(vb * 100));
        hudEl.style.color = "";
      }
    }
    if (infoEl) {
      if (state.score >= 4) infoEl.textContent = tr.orderWin;
      else infoEl.textContent = (state.fb ? state.fb + " — " : "") + tr.orderPrompt.replace("{n}", state.score).replace("{desc}", tr.orders[state.orderIdx].desc);
    }

    /* Draw canvas */
    var W = canvas.width, H = canvas.height;
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, W, H);
    drawPizza(170, 126, 86, state.an, state.ad, "A:");
    drawPizza(470, 126, 86, state.bn, state.bd, "B:");

    /* Center comparison badge */
    ctx.fillStyle = eq ? "#16a34a" : "#334155";
    ctx.beginPath(); ctx.arc(320, 126, 28, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 28px system-ui";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(sym, 320, 128);
    ctx.textBaseline = "alphabetic";
  }

  function bind(el, key) {
    if (!el) return;
    el.addEventListener("input", function () { state[key] = Number(el.value); state.fb = ""; updateUI(); });
  }
  bind(slAN, "an"); bind(slAD, "ad"); bind(slBN, "bn"); bind(slBD, "bd");

  if (btnCheck) {
    btnCheck.addEventListener("click", function () {
      if (state.score >= 4) return;
      var tr = T();
      if (tr.orders[state.orderIdx].check(state)) {
        state.score += 1;
        state.orderIdx = Math.min(3, state.orderIdx + 1);
        state.fb = tr.orderRight;
        if (state.score >= 4 && window.HodderNet && window.HodderNet.markStar) {
          window.HodderNet.markStar("fractions-pizza-lab");
          if (window.HodderNet.celebrate) window.HodderNet.celebrate();
        }
      } else {
        state.fb = tr.orderWrong;
      }
      updateUI();
    });
  }
  window.addEventListener("hoddernet:langchange", updateUI);

  updateUI();
})();
