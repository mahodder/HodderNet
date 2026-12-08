/* Silly Wordplay — Palindrome Mirror & Anagram Lab (100% offline, EN/FR-CA) */
(function () {
  var inp = document.getElementById("wrd-in");
  var btnsEl = document.getElementById("wrd-btns");
  var infoEl = document.getElementById("wrd-info");
  if (!inp || !btnsEl) return;
  var lang = function () { return document.documentElement.lang === "fr" ? "fr" : "en"; };

  var PRESETS = ["RACECAR", "KAYAK", "TACO CAT", "LAVAL", "RADAR", "NO LEMON NO MELON"];
  var found = 0, starred = false;

  function check() {
    var fr = lang() === "fr";
    var raw = (inp.value || "").trim();
    var clean = raw.toUpperCase().replace(/[^A-Z0-9]/g, "");
    var rev = clean.split("").reverse().join("");
    if (!clean) {
      infoEl.textContent = fr ? "Tape un mot pour vérifier s'il se lit pareil à l'envers !" : "Type a word or phrase to check if it reads the same backwards!";
      return;
    }
    var isPal = clean.length >= 2 && clean === rev;
    if (isPal) {
      found++;
      if (found >= 2 && !starred) {
        starred = true;
        if (window.HodderNet && window.HodderNet.markStar) window.HodderNet.markStar("wordplay");
      }
      infoEl.textContent = fr
        ? ("🪞 PALINDROME ! « " + clean + " » à l'envers = « " + rev + " » !" + (starred ? " ⭐" : ""))
        : ("🪞 PALINDROME! \"" + clean + "\" backwards = \"" + rev + "\"!" + (starred ? " ⭐" : ""));
    } else {
      infoEl.textContent = fr
        ? ("🔄 À l'envers : « " + rev + " » — pas un palindrome, mais un mot rigolo !")
        : ("🔄 Backwards: \"" + rev + "\" — not a palindrome yet! Try KAYAK or RACECAR!");
    }
  }

  function render() {
    btnsEl.innerHTML = PRESETS.map(function (w) {
      return '<button class="game-pill" type="button" data-w="' + w + '">' + w + "</button>";
    }).join("");
    btnsEl.querySelectorAll("[data-w]").forEach(function (b) {
      b.addEventListener("click", function () { inp.value = b.getAttribute("data-w"); check(); });
    });
    check();
  }

  inp.addEventListener("input", check);
  document.addEventListener("hoddernet:langchange", render);
  window.addEventListener("hoddernet:langchange", render);
  render();
})();
