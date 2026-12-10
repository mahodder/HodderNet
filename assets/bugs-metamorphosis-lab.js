/* Bugs & Insects — Butterfly Metamorphosis Explorer (100% offline, EN/FR-CA) */
(function () {
  var cvs = document.getElementById("bug-canvas");
  if (!cvs) return;
  var ctx = cvs.getContext("2d");
  var btnsEl = document.getElementById("bug-stages");
  var infoEl = document.getElementById("bug-info");
  var lang = function () { return document.documentElement.lang === "fr" ? "fr" : "en"; };

  var STAGES = [
    { id: "egg", em: "🥚", en: "1. Egg", fr: "1. Œuf",
      den: "A monarch butterfly lays a pinhead-sized egg on a milkweed leaf. It hatches in 4 days!",
      dfr: "Le monarque pond un œuf minuscule sur une feuille d'asclépiade. Il éclot en 4 jours !" },
    { id: "cat", em: "🐛", en: "2. Caterpillar", fr: "2. Chenille",
      den: "The hungry caterpillar eats leaves non-stop and grows 2,000× heavier in just 2 weeks!",
      dfr: "La chenille affamée mange sans arrêt et grossit 2 000 fois en seulement 2 semaines !" },
    { id: "chr", em: "🫛", en: "3. Chrysalis", fr: "3. Chrysalide",
      den: "Inside the emerald-and-gold chrysalis, its body completely rebuilds wings, legs, and antennae!",
      dfr: "Dans la chrysalide vert émeraude et or, son corps reconstruit ailes, pattes et antennes !" },
    { id: "but", em: "🦋", en: "4. Butterfly", fr: "4. Papillon",
      den: "An adult Monarch emerges, pumps fluid into its wings, and can migrate 4,000 km south!",
      dfr: "Un monarque adulte émerge, déplie ses ailes et peut migrer 4 000 km vers le sud !" }
  ];
  var cur = 0, seen = { egg: true }, t0 = 0, starred = false;

  function renderBtns() {
    var fr = lang() === "fr";
    btnsEl.innerHTML = STAGES.map(function (s, i) {
      return '<button class="game-pill' + (cur === i ? " active" : "") + '" type="button" data-i="' + i + '">' +
        s.em + " " + (fr ? s.fr : s.en) + (seen[s.id] ? " ✓" : "") + "</button>";
    }).join("");
    btnsEl.querySelectorAll("[data-i]").forEach(function (b) {
      b.addEventListener("click", function () {
        cur = +b.getAttribute("data-i");
        seen[STAGES[cur].id] = true;
        if (Object.keys(seen).length === 4 && !starred) {
          starred = true;
          if (window.HodderNet && window.HodderNet.markStar) window.HodderNet.markStar("bugs");
        }
        renderBtns();
        updateInfo();
      });
    });
    updateInfo();
  }

  function updateInfo() {
    var s = STAGES[cur], fr = lang() === "fr";
    infoEl.textContent = (fr ? s.dfr : s.den) + (starred ? " ⭐" : "");
  }

  function draw() {
    t0 += 0.05;
    var W = cvs.width, H = cvs.height;
    var dark = document.body.getAttribute("data-theme") === "space";
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = dark ? "#0f172a" : "#ecfdf5"; ctx.fillRect(0, 0, W, H);
    // Branch & leaf
    ctx.strokeStyle = "#78350f"; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(40, 150); ctx.quadraticCurveTo(280, 115, 520, 145); ctx.stroke();
    ctx.fillStyle = "#22c55e";
    ctx.beginPath(); ctx.ellipse(280, 128, 75, 28, -0.1, 0, Math.PI * 2); ctx.fill();

    if (cur === 0) {
      ctx.fillStyle = "#fef9c3"; ctx.strokeStyle = "#ca8a04"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(280, 114, 10, 14, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (cur === 1) {
      for (var k = 0; k < 6; k++) {
        ctx.fillStyle = k % 2 ? "#facc15" : "#1e293b";
        ctx.beginPath(); ctx.arc(235 + k * 18, 112 + Math.sin(t0 + k) * 4, 13, 0, Math.PI * 2); ctx.fill();
      }
    } else if (cur === 2) {
      var sw = Math.sin(t0 * 0.7) * 5;
      ctx.fillStyle = "#10b981"; ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(280 + sw, 168, 22, 34, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else {
      var flap = Math.abs(Math.sin(t0 * 2)) * 28 + 14;
      var by = 78 + Math.sin(t0) * 10;
      ctx.fillStyle = "#f97316"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(280 - flap, by, flap, 24, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(280 + flap, by, flap, 24, 0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#1e293b"; ctx.fillRect(276, by - 18, 8, 38);
    }
    requestAnimationFrame(draw);
  }

  document.addEventListener("hoddernet:langchange", renderBtns);
  window.addEventListener("hoddernet:langchange", renderBtns);
  renderBtns();
  draw();
})();
