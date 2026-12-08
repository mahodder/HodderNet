/* Farm Animals — Farmyard Care & Web-Audio Soundboard (100% offline, EN/FR-CA) */
(function () {
  var gridEl = document.getElementById("frm-grid");
  var infoEl = document.getElementById("frm-info");
  if (!gridEl) return;
  var lang = function () { return document.documentElement.lang === "fr" ? "fr" : "en"; };
  var ac = null;

  var ANIMALS = [
    { id: "cow", em: "🐄", en: "Cow", fr: "Vache", f1: 150, f2: 110, type: "sawtooth",
      den: "Mooo! Cows have 4 stomach compartments and make milk for cheese, yogurt, and butter!",
      dfr: "Meuh ! Les vaches ont 4 compartiments dans l'estomac et donnent du lait pour le fromage et le yogourt !" },
    { id: "pig", em: "🐷", en: "Pig", fr: "Cochon", f1: 280, f2: 190, type: "square",
      den: "Oink! Pigs are super smart — they roll in mud to stay cool and protect their skin from sunburn!",
      dfr: "Groin ! Les cochons sont très intelligents — ils se roulent dans la boue pour se rafraîchir !" },
    { id: "shp", em: "🐑", en: "Sheep", fr: "Mouton", f1: 360, f2: 320, type: "triangle",
      den: "Baaa! Sheep can recognize 50 different faces and grow cozy wool coats sheared each spring!",
      dfr: "Bêê ! Les moutons reconnaissent 50 visages et font pousser une laine chaude tondue au printemps !" },
    { id: "chk", em: "🐓", en: "Rooster", fr: "Coq", f1: 720, f2: 980, type: "triangle",
      den: "Cock-a-doodle-doo! Chickens talk to their chicks even before the eggs hatch!",
      dfr: "Cocorico ! Les poules parlent à leurs poussins avant même que les œufs n'éclosent !" },
    { id: "duk", em: "🦆", en: "Duck", fr: "Canard", f1: 420, f2: 350, type: "sawtooth",
      den: "Quack! Ducks have waterproof feathers coated with natural oil so water rolls right off!",
      dfr: "Coin-coin ! Les canards ont des plumes imperméables recouvertes d'huile naturelle !" },
    { id: "hrs", em: "🐴", en: "Horse", fr: "Cheval", f1: 520, f2: 260, type: "sine",
      den: "Neigh! Horses can sleep standing up thanks to a special 'stay apparatus' lock in their legs!",
      dfr: "Hiiii ! Les chevaux peuvent dormir debout grâce à un verrou naturel dans leurs jambes !" }
  ];
  var visited = {}, starred = false;

  function beep(a) {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      var o = ac.createOscillator(), g = ac.createGain();
      o.type = a.type;
      o.frequency.setValueAtTime(a.f1, ac.currentTime);
      o.frequency.linearRampToValueAtTime(a.f2, ac.currentTime + 0.35);
      g.gain.setValueAtTime(0.14, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.38);
      o.connect(g); g.connect(ac.destination);
      o.start(); o.stop(ac.currentTime + 0.4);
    } catch (e) {}
  }

  function render() {
    var fr = lang() === "fr";
    gridEl.innerHTML = ANIMALS.map(function (a, i) {
      return '<button class="game-pill' + (visited[a.id] ? " active" : "") + '" type="button" data-i="' + i + '" style="font-size:1.05rem;padding:12px 16px">' +
        a.em + " " + (fr ? a.fr : a.en) + (visited[a.id] ? " 💚" : "") + "</button>";
    }).join("");
    gridEl.querySelectorAll("[data-i]").forEach(function (b) {
      b.addEventListener("click", function () {
        var a = ANIMALS[+b.getAttribute("data-i")];
        beep(a);
        visited[a.id] = true;
        var cnt = Object.keys(visited).length;
        infoEl.textContent = a.em + " " + (fr ? a.dfr : a.den) + " (" + cnt + "/4 ⭐)";
        if (cnt >= 4 && !starred) {
          starred = true;
          if (window.HodderNet && window.HodderNet.markStar) window.HodderNet.markStar("farm-animals");
        }
        render();
      });
    });
  }

  document.addEventListener("hoddernet:langchange", render);
  window.addEventListener("hoddernet:langchange", render);
  render();
  infoEl.textContent = lang() === "fr" ? "Touche 4 animaux de la ferme pour écouter leur son et apprendre comment en prendre soin !" : "Tap 4 farm animals to hear their sound and learn how they help on the farm!";
})();
