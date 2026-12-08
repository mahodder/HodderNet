/* How Things Are Made — Mini Factory Assembly Line (100% offline, EN/FR-CA) */
(function () {
  var prodEl = document.getElementById("fac-prods");
  var stepEl = document.getElementById("fac-steps");
  var infoEl = document.getElementById("fac-info");
  if (!prodEl || !stepEl) return;
  var lang = function () { return document.documentElement.lang === "fr" ? "fr" : "en"; };

  var LINES = [
    { id: "choc", em: "🍫", en: "Chocolate Bar", fr: "Barre de chocolat",
      stepsEn: ["1. 🌰 Roast Cacao Beans", "2. ⚙️ Grind into Cocoa Paste", "3. 🥛 Mix Sugar & Milk", "4. ❄️ Cool in Bar Moulds"],
      stepsFr: ["1. 🌰 Torréfier le cacao", "2. ⚙️ Broyer en pâte", "3. 🥛 Mélanger sucre et lait", "4. ❄️ Refroidir en moules"] },
    { id: "pen", em: "✏️", en: "Wooden Pencil", fr: "Crayon de bois",
      stepsEn: ["1. 🪨 Mix Graphite & Clay", "2. 🪵 Carve Cedar Wood Grooves", "3. 🤝 Sandwich & Glue", "4. 🎨 Paint Yellow & Add Eraser"],
      stepsFr: ["1. 🪨 Mélanger graphite et argile", "2. 🪵 Rainurer le cèdre", "3. 🤝 Coller les deux moitiés", "4. 🎨 Peindre et poser la gomme"] },
    { id: "pap", em: "📄", en: "Recycled Paper", fr: "Papier recyclé",
      stepsEn: ["1. 🪵 Shred Wood/Paper Chips", "2. 💧 Blend into Wet Pulp", "3. 🧻 Press Flat on Mesh Screen", "4. 🔥 Dry on Giant Heated Rollers"],
      stepsFr: ["1. 🪵 Broyer en copeaux", "2. 💧 Mixer en pâte humide", "3. 🧻 Presser sur tamis", "4. 🔥 Sécher sur rouleaux chauds"] }
  ];
  var cur = 0, progress = 0, doneCount = 0, starred = false;

  function render() {
    var fr = lang() === "fr", line = LINES[cur];
    prodEl.innerHTML = LINES.map(function (l, i) {
      return '<button class="game-pill' + (cur === i ? " active" : "") + '" type="button" data-i="' + i + '">' + l.em + " " + (fr ? l.fr : l.en) + "</button>";
    }).join("");
    prodEl.querySelectorAll("[data-i]").forEach(function (b) {
      b.addEventListener("click", function () { cur = +b.getAttribute("data-i"); progress = 0; render(); });
    });
    var steps = fr ? line.stepsFr : line.stepsEn;
    stepEl.innerHTML = steps.map(function (st, i) {
      var cls = i < progress ? "game-pill active" : "game-pill";
      return '<button class="' + cls + '" type="button" data-s="' + i + '">' + (i < progress ? "✅ " : "") + st + "</button>";
    }).join("");
    stepEl.querySelectorAll("[data-s]").forEach(function (b) {
      b.addEventListener("click", function () {
        var s = +b.getAttribute("data-s");
        if (s === progress) {
          progress++;
          if (progress === steps.length) {
            doneCount++;
            if (doneCount >= 2 && !starred) {
              starred = true;
              if (window.HodderNet && window.HodderNet.markStar) window.HodderNet.markStar("how-things-made");
            }
            infoEl.textContent = fr
              ? ("🎉 " + line.em + " " + line.fr + " terminé sur la chaîne de montage ! (" + doneCount + "/2 ⭐)")
              : ("🎉 " + line.em + " " + line.en + " finished on the assembly line! (" + doneCount + "/2 ⭐)");
          } else {
            infoEl.textContent = fr ? "⚙️ Étape réussie ! Active la machine suivante." : "⚙️ Machine complete! Trigger the next station in order.";
          }
          render();
        } else if (s > progress) {
          infoEl.textContent = fr ? "⏳ Active d'abord l'étape #" + (progress + 1) + " !" : "⏳ Run Step #" + (progress + 1) + " first!";
        }
      });
    });
  }

  document.addEventListener("hoddernet:langchange", render);
  window.addEventListener("hoddernet:langchange", render);
  render();
  infoEl.textContent = lang() === "fr" ? "Active les 4 machines dans le bon ordre pour fabriquer 2 produits !" : "Trigger the 4 factory stations in order to manufacture 2 products!";
})();
