/* Mythical Creatures — Legendary Mashup Creator (100% offline, EN/FR-CA) */
(function () {
  var previewEl = document.getElementById("leg-preview");
  var ctrlEl = document.getElementById("leg-ctrls");
  var infoEl = document.getElementById("leg-info");
  if (!previewEl || !ctrlEl) return;
  var lang = function () { return document.documentElement.lang === "fr" ? "fr" : "en"; };

  var HEADS = [["🐉","Pyro","Pyro"],["🦅","Aero","Aéro"],["🦁","Solar","Solaire"],["🦄","Star","Étoile"]];
  var BODIES = [["🐴","griffin","griffon"],["🐍","serpent","serpent"],["🐻","titan","titan"],["🐋","leviathan","léviathan"]];
  var POWERS = [
    ["🔥","Fire Breath","Souffle de feu"],
    ["⚡","Lightning Wings","Ailes d'éclair"],
    ["🌊","Tidal Wave","Vague géante"],
    ["✨","Invisibility","Invisibilité"]
  ];
  var h = 0, b = 0, p = 0, made = 0, starred = false;

  function render() {
    var fr = lang() === "fr";
    var name = (fr ? HEADS[h][2] : HEADS[h][1]) + "-" + (fr ? BODIES[b][2] : BODIES[b][1]);
    var pow = fr ? POWERS[p][2] : POWERS[p][1];
    previewEl.innerHTML = '<div style="font-size:2.4rem">' + HEADS[h][0] + " + " + BODIES[b][0] + " + " + POWERS[p][0] + "</div>" +
      '<div style="font-weight:900;font-size:1.25rem;margin-top:4px">' + name + "</div>" +
      '<div style="opacity:.85">' + (fr ? "Superpouvoir : " : "Superpower: ") + pow + "</div>";
    ctrlEl.innerHTML =
      '<button class="game-pill" type="button" id="leg-h">' + (fr ? "🎭 Changer tête" : "🎭 Swap Head") + "</button>" +
      '<button class="game-pill" type="button" id="leg-b">' + (fr ? "🐾 Changer corps" : "🐾 Swap Body") + "</button>" +
      '<button class="game-pill" type="button" id="leg-p">' + (fr ? "✨ Changer pouvoir" : "✨ Swap Power") + "</button>" +
      '<button class="game-pill active" type="button" id="leg-r">' + (fr ? "🎲 Créature au hasard" : "🎲 Random Myth") + "</button>";
    function bump() {
      made++;
      if (made >= 3 && !starred) {
        starred = true;
        if (window.HodderNet && window.HodderNet.markStar) window.HodderNet.markStar("legends");
      }
      render();
    }
    document.getElementById("leg-h").addEventListener("click", function () { h = (h + 1) % HEADS.length; bump(); });
    document.getElementById("leg-b").addEventListener("click", function () { b = (b + 1) % BODIES.length; bump(); });
    document.getElementById("leg-p").addEventListener("click", function () { p = (p + 1) % POWERS.length; bump(); });
    document.getElementById("leg-r").addEventListener("click", function () {
      h = Math.floor(Math.random() * HEADS.length);
      b = Math.floor(Math.random() * BODIES.length);
      p = Math.floor(Math.random() * POWERS.length);
      bump();
    });
    infoEl.textContent = fr
      ? ("🐉 Tout comme le Griffon (aigle + lion) ou Pégase, invente 3 créatures mythiques !" + (starred ? " ⭐" : ""))
      : ("🐉 Just like the Griffin (eagle + lion) or Minotaur, invent 3 mythical creatures!" + (starred ? " ⭐" : ""));
  }

  document.addEventListener("hoddernet:langchange", render);
  window.addEventListener("hoddernet:langchange", render);
  render();
})();
