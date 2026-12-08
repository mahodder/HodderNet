/* HodderNet Global Holidays & Celebrations Wheel (100% Offline, Bilingual EN / FR-CA) */
(function () {
  var canvas = document.getElementById("hol-canvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");

  var isFr = function () {
    return window.HodderNetI18n && window.HodderNetI18n.getLang() === "fr";
  };

  var HOLIDAYS = [
    { id: "lny", emo: "🏮", col: "#ef4444", en: { name: "Lunar New Year", when: "Jan/Feb", fact: "🏮 Lunar New Year — Celebrated across East & Southeast Asia with dragon dances, red lanterns, dumplings, and lucky red envelopes!" }, fr: { name: "Nouvel An lunaire", when: "Janv./Fév.", fact: "🏮 Nouvel An lunaire — Célébré en Asie avec des danses du dragon, des lanternes rouges et des enveloppes porte-bonheur !" } },
    { id: "holi", emo: "🎨", col: "#ec4899", en: { name: "Holi", when: "March", fact: "🎨 Holi (Festival of Colours) — Celebrated in India & worldwide to welcome spring by tossing joyful clouds of bright colored powder!" }, fr: { name: "Holi", when: "Mars", fact: "🎨 Holi (Fête des couleurs) — Célébrée en Inde et partout dans le monde pour accueillir le printemps avec des poudres colorées !" } },
    { id: "eid", emo: "🌙", col: "#14b8a6", en: { name: "Eid al-Fitr", when: "Lunar Calendar", fact: "🌙 Eid al-Fitr — Marks the end of Ramadan with festive morning prayers, sweet treats, gifts for kids, and sharing charity with neighbors!" }, fr: { name: "Aïd el-Fitr", when: "Calendrier lunaire", fact: "🌙 Aïd el-Fitr — Marque la fin du ramadan avec des repas festifs, des douceurs, des cadeaux et le partage avec les voisins !" } },
    { id: "indig", emo: "🪶", col: "#f97316", en: { name: "Indigenous Peoples Day", when: "June 21", fact: "🪶 National Indigenous Peoples Day (Canada, June 21) — Celebrates First Nations, Inuit, and Métis heritage, music, stories, and art on the summer solstice!" }, fr: { name: "Journée des peuples autochtones", when: "21 juin", fact: "🪶 Journée nationale des peuples autochtones (21 juin) — Célèbre les cultures, récits, musiques et arts des Premières Nations, Inuits et Métis !" } },
    { id: "diwali", emo: "🪔", col: "#f59e0b", en: { name: "Diwali", when: "Oct/Nov", fact: "🪔 Diwali (Festival of Lights) — Families light clay oil lamps (diyas), create colorful rangoli sand art, and celebrate light overcoming darkness!" }, fr: { name: "Diwali", when: "Oct./Nov.", fact: "🪔 Diwali (Fête des lumières) — Les familles allument des lampes diyas et dessinent de magnifiques rangolis colorés !" } },
    { id: "dia", emo: "🌼", col: "#a855f7", en: { name: "Día de los Muertos", when: "Nov 1–2", fact: "🌼 Día de los Muertos (Mexico) — A joyful, colorful celebration honoring loved ones with bright marigold flowers, music, and favorite foods!" }, fr: { name: "Día de los Muertos", when: "1–2 nov.", fact: "🌼 Día de los Muertos (Mexique) — Une fête joyeuse et colorée en hommage aux proches avec des fleurs de souci et de la musique !" } },
    { id: "hanukkah", emo: "🕎", col: "#3b82f6", en: { name: "Hanukkah", when: "Nov/Dec", fact: "🕎 Hanukkah — An 8-night Jewish Festival of Lights where families light the menorah, spin the dreidel, and enjoy crispy potato latkes!" }, fr: { name: "Hanoukka", when: "Nov./Déc.", fact: "🕎 Hanoukka — Fête juive des lumières de 8 nuits avec la ménorah, la toupie dreidel et les délicieux latkes !" } },
    { id: "xmas", emo: "🎄", col: "#22c55e", en: { name: "Christmas & Winter Solstice", when: "Dec 21–25", fact: "🎄 Winter Solstice & Christmas — Celebrates the return of longer daylight, evergreens, twinkling lights, generosity, and cozy family feasts!" }, fr: { name: "Solstice d'hiver et Noël", when: "21–25 déc.", fact: "🎄 Solstice d'hiver et Noël — Célèbre le retour des jours plus longs, les sapins, les lumières et la générosité en famille !" } },
    { id: "kwanzaa", emo: "🕯️", col: "#dc2626", en: { name: "Kwanzaa", when: "Dec 26–Jan 1", fact: "🕯️ Kwanzaa — A 7-day celebration of African heritage lighting 7 kinara candles for Unity, Creativity, Purpose, and Community!" }, fr: { name: "Kwanzaa", when: "26 déc.–1 janv.", fact: "🕯️ Kwanzaa — Fête de 7 jours célébrant l'héritage africain avec 7 bougies pour l'Unité, la Créativité et la Communauté !" } }
  ];

  var btnSpin = document.getElementById("hol-spin");
  var listBar = document.getElementById("hol-list");
  var infoEl = document.getElementById("hol-info");

  var state = {
    sel: 0,
    angle: 0,
    targetAngle: 0,
    seen: { lny: true },
    starred: false,
    sparks: []
  };

  function selectHoliday(idx) {
    state.sel = idx;
    var h = HOLIDAYS[idx];
    state.seen[h.id] = true;
    var step = (Math.PI * 2) / HOLIDAYS.length;
    state.targetAngle = -idx * step;

    for (var i = 0; i < 18; i++) {
      state.sparks.push({
        x: canvas.width / 2, y: canvas.height / 2,
        vx: (Math.random() - 0.5) * 6, vy: (Math.random() - 0.5) * 6,
        col: h.col, life: 1
      });
    }

    var cnt = Object.keys(state.seen).length;
    if (cnt >= 5 && !state.starred) {
      state.starred = true;
      if (window.HodderNet && window.HodderNet.markStar) {
        window.HodderNet.markStar("holidays");
        if (window.HodderNet.celebrate) window.HodderNet.celebrate();
      }
    }
    updateUI();
  }

  function updateUI() {
    var fr = isFr();
    var lang = fr ? "fr" : "en";
    var h = HOLIDAYS[state.sel];
    var cnt = Object.keys(state.seen).length;

    if (btnSpin) btnSpin.textContent = fr ? "🎡 Tourner la roue des fêtes !" : "🎡 Spin the Celebrations Wheel!";
    if (listBar) {
      listBar.innerHTML = "";
      HOLIDAYS.forEach(function (item, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "game-pill" + (i === state.sel ? " active" : "");
        b.textContent = item.emo + " " + item[lang].name;
        b.addEventListener("click", function () { selectHoliday(i); });
        listBar.appendChild(b);
      });
    }
    if (infoEl) {
      var extra = state.starred
        ? (fr ? " 🏆 EXPLORATEUR DES FÊTES ! ⭐ Étoile gagnée !" : " 🏆 WORLD CELEBRATIONS EXPLORER! ⭐ Star earned!")
        : (" (" + cnt + "/5 ⭐)");
      infoEl.textContent = h[lang].fact + " [" + h[lang].when + "]" + extra;
    }
  }

  if (btnSpin) {
    btnSpin.addEventListener("click", function () {
      var next = (state.sel + 1 + Math.floor(Math.random() * (HOLIDAYS.length - 1))) % HOLIDAYS.length;
      selectHoliday(next);
    });
  }
  window.addEventListener("hoddernet:langchange", updateUI);

  function draw() {
    state.angle += (state.targetAngle - state.angle) * 0.1;
    var W = canvas.width, H = canvas.height;
    var cx = W / 2, cy = H / 2, R = 112;

    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, W, H);

    var step = (Math.PI * 2) / HOLIDAYS.length;
    HOLIDAYS.forEach(function (h, i) {
      var a0 = state.angle + i * step - Math.PI / 2 - step / 2;
      var a1 = a0 + step;
      ctx.fillStyle = h.col;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, a0, a1); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#0f172a";
      ctx.lineWidth = 3;
      ctx.stroke();

      var mid = (a0 + a1) / 2;
      ctx.font = "24px system-ui";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(h.emo, cx + Math.cos(mid) * (R * 0.68), cy + Math.sin(mid) * (R * 0.68));
    });

    /* Center hub + top pointer */
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(cx, cy, 22, 0, Math.PI * 2); ctx.fill();
    ctx.font = "20px system-ui";
    ctx.fillText("🌍", cx, cy + 1);

    ctx.fillStyle = "#facc15";
    ctx.beginPath(); ctx.moveTo(cx, cy - R + 12); ctx.lineTo(cx - 12, cy - R - 12); ctx.lineTo(cx + 12, cy - R - 12); ctx.closePath(); ctx.fill();

    /* Festive sparks */
    for (var s = state.sparks.length - 1; s >= 0; s--) {
      var sp = state.sparks[s];
      sp.x += sp.vx; sp.y += sp.vy; sp.life -= 0.025;
      if (sp.life <= 0) { state.sparks.splice(s, 1); continue; }
      ctx.fillStyle = sp.col;
      ctx.globalAlpha = sp.life;
      ctx.beginPath(); ctx.arc(sp.x, sp.y, 4, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
    }

    requestAnimationFrame(draw);
  }

  updateUI();
  requestAnimationFrame(draw);
})();
