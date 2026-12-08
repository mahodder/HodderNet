/* Time & Calendars — World Time Zones & Day/Night Lab (100% offline, EN/FR-CA) */
(function () {
  var slider = document.getElementById("tz-utc");
  var gridEl = document.getElementById("tz-grid");
  var infoEl = document.getElementById("tz-info");
  if (!slider || !gridEl) return;
  var lang = function () { return document.documentElement.lang === "fr" ? "fr" : "en"; };

  var CITIES = [
    { en: "Vancouver", fr: "Vancouver", off: -8 },
    { en: "Toronto", fr: "Toronto", off: -5 },
    { en: "London", fr: "Londres", off: 0 },
    { en: "Tokyo", fr: "Tokyo", off: 9 },
    { en: "Sydney", fr: "Sydney", off: 10 }
  ];
  var moves = 0, starred = false;

  function fmt(h) {
    var hh = ((h % 24) + 24) % 24;
    var icon = (hh >= 6 && hh < 18) ? "☀️" : "🌙";
    var bg = (hh >= 6 && hh < 18) ? "#fef3c7" : "#1e293b";
    var fg = (hh >= 6 && hh < 18) ? "#78350f" : "#f8fafc";
    return { txt: (hh < 10 ? "0" : "") + hh + ":00", icon: icon, bg: bg, fg: fg };
  }

  function render() {
    var fr = lang() === "fr", utc = +slider.value;
    gridEl.innerHTML = CITIES.map(function (c) {
      var f = fmt(utc + c.off);
      return '<div style="padding:10px;border-radius:12px;background:' + f.bg + ';color:' + f.fg + ';text-align:center;font-weight:800">' +
        '<div style="font-size:1.5rem">' + f.icon + "</div>" +
        '<div>' + (fr ? c.fr : c.en) + "</div>" +
        '<div style="font-size:1.15rem">' + f.txt + "</div></div>";
    }).join("");
    infoEl.textContent = fr
      ? ("🌍 Heure universelle (UTC) : " + fmt(utc).txt + " — La Terre tourne de 15° par heure (24 fuseaux) !" + (starred ? " ⭐" : ""))
      : ("🌍 Universal Time (UTC): " + fmt(utc).txt + " — Earth spins 15° every hour across 24 time zones!" + (starred ? " ⭐" : ""));
  }

  slider.addEventListener("input", function () {
    moves++;
    if (moves >= 4 && !starred) {
      starred = true;
      if (window.HodderNet && window.HodderNet.markStar) window.HodderNet.markStar("time-calendars");
    }
    render();
  });
  document.addEventListener("hoddernet:langchange", render);
  window.addEventListener("hoddernet:langchange", render);
  render();
})();
