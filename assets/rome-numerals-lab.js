/* Ancient Rome — Roman Numeral Converter & Builder (100% offline, EN/FR-CA) */
(function () {
  var numInp = document.getElementById("rom-num");
  var outEl = document.getElementById("rom-out");
  var btnsEl = document.getElementById("rom-btns");
  var infoEl = document.getElementById("rom-info");
  if (!numInp || !outEl) return;
  var lang = function () { return document.documentElement.lang === "fr" ? "fr" : "en"; };

  function toRoman(n) {
    n = Math.max(1, Math.min(3999, Math.floor(n || 1)));
    var pairs = [[1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]];
    var r = "";
    pairs.forEach(function (p) { while (n >= p[0]) { r += p[1]; n -= p[0]; } });
    return r;
  }

  var PRESETS = [4, 9, 24, 49, 99, 476, 1969, 2026];
  var tries = 0, starred = false;

  function render() {
    var fr = lang() === "fr";
    var v = Math.max(1, Math.min(3999, parseInt(numInp.value, 10) || 1));
    outEl.textContent = v + "  =  " + toRoman(v);
    btnsEl.innerHTML = PRESETS.map(function (p) {
      return '<button class="game-pill" type="button" data-p="' + p + '">' + p + " → " + toRoman(p) + "</button>";
    }).join("");
    btnsEl.querySelectorAll("[data-p]").forEach(function (b) {
      b.addEventListener("click", function () {
        numInp.value = b.getAttribute("data-p");
        tries++;
        if (tries >= 3 && !starred) {
          starred = true;
          if (window.HodderNet && window.HodderNet.markStar) window.HodderNet.markStar("ancient-rome");
        }
        render();
      });
    });
    infoEl.textContent = fr
      ? ("🏛️ I=1, V=5, X=10, L=50, C=100, D=500, M=1000. Essaie 3 nombres !" + (starred ? " ⭐" : ""))
      : ("🏛️ I=1, V=5, X=10, L=50, C=100, D=500, M=1000. Try 3 numbers to earn a star!" + (starred ? " ⭐" : ""));
  }

  numInp.addEventListener("input", function () {
    tries++;
    if (tries >= 3 && !starred) {
      starred = true;
      if (window.HodderNet && window.HodderNet.markStar) window.HodderNet.markStar("ancient-rome");
    }
    render();
  });
  document.addEventListener("hoddernet:langchange", render);
  window.addEventListener("hoddernet:langchange", render);
  render();
})();
