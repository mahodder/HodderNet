/* ============ HodderNet shared site engine (themes, favorites, quizzes, progress, nav) ============ */
(function () {
  /* ---------- Background-Tab Battery Saver (pauses rAF loops while tab is hidden) ---------- */
  (function initRafBatterySaver() {
    var nativeRaf = window.requestAnimationFrame;
    if (!nativeRaf || nativeRaf._hodderGuarded) return;
    var pending = [];
    function guardedRaf(cb) {
      if (document.hidden) {
        pending.push(cb);
        return -pending.length;
      }
      return nativeRaf.call(window, cb);
    }
    guardedRaf._hodderGuarded = true;
    window.requestAnimationFrame = guardedRaf;
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden && pending.length) {
        var q = pending.slice();
        pending = [];
        q.forEach(function (fn) { nativeRaf.call(window, fn); });
      }
    });
  })();

  var PROGRESS_KEY = "hoddernet-progress";
  var THEME_KEY = "hoddernet-theme";
  var FAV_KEY = "hoddernet-favorites";
  var SFX_KEY = "hoddernet-sfx";
  var COMFORT_KEY = "hoddernet-comfort";

  /* ---------- Mini-Site Display Drawer Toggle ---------- */
  document.querySelectorAll("[data-site-display]").forEach(function (btn) {
    var drawer = document.getElementById("site-display-drawer");
    if (!drawer) return;
    btn.addEventListener("click", function () {
      var open = drawer.hidden;
      drawer.hidden = !open;
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  /* ---------- Reading Comfort Mode (Large text & wide spacing) ---------- */
  function applyComfort(on) {
    if (on) document.body.setAttribute("data-comfort", "1");
    else document.body.removeAttribute("data-comfort");
    document.querySelectorAll("[data-read-comfort]").forEach(function (b) {
      b.classList.toggle("active", !!on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    try { localStorage.setItem(COMFORT_KEY, on ? "1" : "0"); } catch (e) { /* ignore */ }
  }
  try { applyComfort(localStorage.getItem(COMFORT_KEY) === "1"); } catch (e) { /* ignore */ }
  document.querySelectorAll("[data-read-comfort]").forEach(function (b) {
    b.addEventListener("click", function () {
      applyComfort(document.body.getAttribute("data-comfort") !== "1");
    });
  });

  /* ---------- Sound Effects (Web Audio API, 100% offline) ---------- */
  var sfxOn = true;
  try {
    var savedSfx = localStorage.getItem(SFX_KEY);
    if (savedSfx === "off") sfxOn = false;
  } catch (e) { /* ignore */ }

  /* Global Web Audio mute guard: tracks all lab AudioContexts so 🔇 silences every lab synth */
  var _audioContexts = [];
  (function wrapAudioContext() {
    var NativeAC = window.AudioContext || window.webkitAudioContext;
    if (!NativeAC || NativeAC._hodderWrapped) return;
    function WrappedAC() {
      var inst = arguments.length ? new NativeAC(arguments[0]) : new NativeAC();
      _audioContexts.push(inst);
      if (!sfxOn && inst.suspend) { try { inst.suspend(); } catch (e) {} }
      return inst;
    }
    WrappedAC.prototype = NativeAC.prototype;
    WrappedAC._hodderWrapped = true;
    try { window.AudioContext = WrappedAC; } catch (e) {}
    try { if (window.webkitAudioContext) window.webkitAudioContext = WrappedAC; } catch (e) {}
  })();

  function syncAudioMute() {
    _audioContexts.forEach(function (ctx) {
      try {
        if (!sfxOn && ctx.state === "running") ctx.suspend();
        else if (sfxOn && ctx.state === "suspended") ctx.resume();
      } catch (e) {}
    });
  }

  var sfxCtx = null;
  function getSfxCtx() {
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!sfxCtx) {
      try { sfxCtx = new Ctx({ latencyHint: "interactive" }); } catch (e) { sfxCtx = new Ctx(); }
    }
    if (sfxOn && sfxCtx.state === "suspended") sfxCtx.resume();
    return sfxCtx;
  }
  document.addEventListener("pointerdown", function () {
    var c = getSfxCtx();
    if (!c) return;
    try {
      var buf = c.createBuffer(1, 1, 22050);
      var src = c.createBufferSource();
      src.buffer = buf;
      src.connect(c.destination);
      src.start(0);
    } catch (e) { /* ignore */ }
  }, { once: true, passive: true });

  function playChime(freqs, dur) {
    if (!sfxOn) return;
    try {
      var c = getSfxCtx();
      if (!c) return;
      freqs.forEach(function (f, i) {
        var osc = c.createOscillator(), g = c.createGain();
        osc.type = "triangle";
        osc.frequency.value = f;
        g.gain.setValueAtTime(0.11, c.currentTime + i * 0.09);
        g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + i * 0.09 + (dur || 0.22));
        osc.connect(g); g.connect(c.destination);
        osc.start(c.currentTime + i * 0.09);
        osc.stop(c.currentTime + i * 0.09 + (dur || 0.22) + 0.02);
      });
    } catch (e) { /* ignore */ }
  }

  function isFr() { return window.HODDERNET_LANG === "fr"; }

  var sfxBtns = Array.prototype.slice.call(document.querySelectorAll("[data-sfx-toggle]"));
  function renderAllSfx() {
    sfxBtns.forEach(function (btn) {
      btn.setAttribute("aria-pressed", sfxOn ? "true" : "false");
      if (isFr()) btn.textContent = sfxOn ? "🔊 Sons" : "🔇 Sons";
      else btn.textContent = sfxOn ? "🔊 SFX" : "🔇 SFX";
    });
  }
  sfxBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      sfxOn = !sfxOn;
      try { localStorage.setItem(SFX_KEY, sfxOn ? "on" : "off"); } catch (e) { /* ignore */ }
      syncAudioMute();
      renderAllSfx();
      if (sfxOn) playChime([523, 659], 0.14);
    });
  });
  document.addEventListener("hoddernet:langchange", renderAllSfx);
  renderAllSfx();

  /* ---------- Theme persistence ---------- */
  function applyTheme(name) {
    var theme = (name === "space" || name === "calm" || name === "arcade") ? name : "pastel";
    if (theme === "pastel") document.body.removeAttribute("data-theme");
    else document.body.setAttribute("data-theme", theme);
    document.querySelectorAll("[data-theme-set]").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.themeSet === theme);
    });
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) { /* ignore */ }
  }
  function updateArcadeUnlock() {
    var starsCnt = loadProgress().stars.length;
    document.querySelectorAll('[data-theme-set="arcade"]').forEach(function (btn) {
      var locked = starsCnt < 15;
      btn.disabled = locked;
      btn.style.opacity = locked ? "0.55" : "";
      btn.textContent = locked ? "🔒 🕹️ Arcade (15⭐)" : "🕹️ Arcade";
    });
  }
  try { applyTheme(localStorage.getItem(THEME_KEY) || "pastel"); } catch (e) { applyTheme("pastel"); }
  updateArcadeUnlock();
  document.querySelectorAll("[data-theme-set]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (btn.disabled) return;
      applyTheme(btn.dataset.themeSet);
    });
  });

  /* ---------- Progress helpers ---------- */
  function loadProgress() {
    try {
      var raw = JSON.parse(localStorage.getItem(PROGRESS_KEY));
      if (raw && typeof raw === "object") {
        return {
          visited: Array.isArray(raw.visited) ? raw.visited : [],
          stars: Array.isArray(raw.stars) ? raw.stars : []
        };
      }
    } catch (e) { /* ignore */ }
    return { visited: [], stars: [] };
  }

  function saveProgress(data) {
    try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(data)); } catch (e) { /* ignore */ }
  }

  function markVisited(slug) {
    if (!slug) return;
    var p = loadProgress();
    if (p.visited.indexOf(slug) === -1) {
      p.visited.push(slug);
      saveProgress(p);
    }
    try {
      var entry = {
        slug: slug,
        emoji: document.body.dataset.emoji || "✨",
        title: document.body.dataset.title || slug
      };
      localStorage.setItem("hoddernet-last-site", JSON.stringify(entry));
      var rec = JSON.parse(localStorage.getItem("hoddernet-recent") || "[]");
      if (!Array.isArray(rec)) rec = [];
      rec = rec.filter(function (r) { return r && r.slug !== slug; });
      rec.unshift(entry);
      localStorage.setItem("hoddernet-recent", JSON.stringify(rec.slice(0, 3)));
    } catch (e) { /* ignore */ }
  }

  var starToastTimer = null;
  function showStarToast(totalStars) {
    var existing = document.getElementById("hoddernet-star-toast");
    if (existing && existing.parentNode) existing.parentNode.removeChild(existing);
    var fr = isFr();
    var totalSites = (window.HODDERNET_SITES && window.HODDERNET_SITES.length) || 90;
    var nextLink = document.querySelector("#sec-related a.related-link");
    var nextHtml = "";
    if (nextLink) {
      nextHtml = '<a href="' + nextLink.getAttribute("href") + '">' +
        (fr ? "✨ Essayer ensuite : " : "✨ Try Next: ") + nextLink.textContent + " →</a>";
    }
    var toast = document.createElement("div");
    toast.id = "hoddernet-star-toast";
    toast.className = "star-toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    toast.innerHTML =
      '<span>⭐ ' + (fr ? "Étoile gagnée !" : "Star Earned!") + " (" + totalStars + " / " + totalSites + ")</span>" +
      nextHtml +
      '<button type="button" aria-label="Close">✖</button>';
    toast.querySelector("button").addEventListener("click", function () {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    });
    document.body.appendChild(toast);
    if (starToastTimer) clearTimeout(starToastTimer);
    starToastTimer = setTimeout(function () {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 9000);
  }

  function markStar(slug) {
    if (!slug) return;
    var p = loadProgress();
    var isNew = p.stars.indexOf(slug) === -1;
    if (p.visited.indexOf(slug) === -1) p.visited.push(slug);
    if (isNew) p.stars.push(slug);
    saveProgress(p);
    if (isNew) {
      celebrate();
      showStarToast(p.stars.length);
    }
  }

  function celebrate() {
    playChime([523.25, 659.25, 783.99, 1046.5], 0.28);
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var colors = ["#ff8fab", "#ffd43b", "#74c0fc", "#8ce99a", "#b197fc", "#ffa94d"];
    for (var i = 0; i < 28; i++) {
      var el = document.createElement("span");
      el.className = "confetti-piece";
      el.style.left = Math.random() * 100 + "vw";
      el.style.background = colors[i % colors.length];
      el.style.animationDelay = (Math.random() * 0.45) + "s";
      document.body.appendChild(el);
      (function (node) {
        setTimeout(function () { if (node.parentNode) node.parentNode.removeChild(node); }, 2100);
      })(el);
    }
  }

  function wrongPause(choicesEl, promptEl, ms) {
    var wait = ms || 1350;
    if (promptEl) {
      promptEl.classList.remove("clue-pulse");
      void promptEl.offsetWidth;
      promptEl.classList.add("clue-pulse");
    }
    if (choicesEl) {
      var btns = choicesEl.querySelectorAll("button");
      btns.forEach(function (b) { b.disabled = true; b.style.opacity = "0.6"; });
      setTimeout(function () {
        btns.forEach(function (b) { b.disabled = false; b.style.opacity = ""; });
      }, wait);
    }
  }

  window.HodderNet = {
    loadProgress: loadProgress,
    markVisited: markVisited,
    markStar: markStar,
    celebrate: celebrate,
    playChime: playChime,
    wrongPause: wrongPause
  };

  var slug = document.body.dataset.slug || "";
  if (slug) markVisited(slug);

  /* ---------- Favorites toggle ---------- */
  function loadFavs() {
    try {
      var raw = JSON.parse(localStorage.getItem(FAV_KEY));
      return Array.isArray(raw) ? raw : [];
    } catch (e) { return []; }
  }
  function saveFavs(list) {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(list)); } catch (e) { /* ignore */ }
  }
  document.querySelectorAll("[data-fav-toggle]").forEach(function (btn) {
    function renderFav() {
      var isFav = loadFavs().indexOf(slug) !== -1;
      btn.classList.toggle("active", isFav);
      btn.setAttribute("aria-pressed", isFav ? "true" : "false");
      if (isFr()) btn.textContent = isFav ? "❤️ Favori !" : "🤍 Favori";
      else btn.textContent = isFav ? "❤️ Favorited" : "🤍 Favorite";
    }
    btn.addEventListener("click", function () {
      if (!slug) return;
      var favs = loadFavs();
      var i = favs.indexOf(slug);
      if (i === -1) favs.push(slug);
      else favs.splice(i, 1);
      saveFavs(favs);
      renderFav();
    });
    document.addEventListener("hoddernet:langchange", renderFav);
    renderFav();
  });

  /* ---------- Shuffle helper ---------- */
  function shuffleChildren(parent) {
    var nodes = Array.prototype.slice.call(parent.children);
    for (var i = nodes.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = nodes[i];
      nodes[i] = nodes[j];
      nodes[j] = tmp;
    }
    nodes.forEach(function (n) { parent.appendChild(n); });
  }

  /* ---------- Quiz engine ---------- */
  document.querySelectorAll("[data-quiz]").forEach(function (quiz) {
    var card = quiz.closest(".card") || quiz.parentElement;
    var scoreEl = card.querySelector("[data-score]");
    var retryBtn = card.querySelector("[data-retry]");
    var items = Array.prototype.slice.call(quiz.querySelectorAll(".quiz-item"));
    var total = items.length;
    var answered = 0;
    var correct = 0;

    function updateScore() {
      if (!scoreEl) return;
      var fr = isFr();
      if (answered === total && total > 0) {
        var msg = fr
          ? ("Tu as obtenu " + correct + " sur " + total + " ! ")
          : ("You got " + correct + " out of " + total + "! ");
        if (correct === total) {
          msg += fr ? "🌟 Score parfait ! 🌟" : "🌟 Perfect score! 🌟";
          markStar(slug);
          celebrate();
        } else if (correct >= total - 1) {
          msg += fr ? "Bravo, super travail ! 🎉" : "Great job! 🎉";
        } else {
          msg += fr ? "Essaie encore une fois !" : "Have another go — try again!";
        }
        scoreEl.textContent = msg;
        if (retryBtn) retryBtn.hidden = false;
      } else {
        scoreEl.textContent = (fr ? "Score jusqu'ici : " : "Score so far: ") + correct + " / " + total;
      }
    }

    function resetQuiz() {
      answered = 0;
      correct = 0;
      if (retryBtn) retryBtn.hidden = true;
      items.forEach(function (item) {
        delete item.dataset.done;
        var optsWrap = item.querySelector(".quiz-opts");
        if (optsWrap) shuffleChildren(optsWrap);
        item.querySelectorAll(".quiz-opt").forEach(function (btn) {
          btn.disabled = false;
          btn.classList.remove("correct", "wrong");
        });
      });
      updateScore();
    }

    items.forEach(function (item) {
      var optsWrap = item.querySelector(".quiz-opts");
      if (optsWrap) shuffleChildren(optsWrap);
      var opts = item.querySelectorAll(".quiz-opt");
      opts.forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (item.dataset.done === "1") return;
          item.dataset.done = "1";
          answered++;
          opts.forEach(function (o) { o.disabled = true; });
          if (btn.hasAttribute("data-correct")) {
            btn.classList.add("correct");
            playChime([587, 880], 0.16);
            correct++;
          } else {
            btn.classList.add("wrong");
            playChime([220], 0.18);
            opts.forEach(function (o) {
              if (o.hasAttribute("data-correct")) o.classList.add("correct");
            });
          }
          updateScore();
        });
      });
    });

    if (retryBtn) retryBtn.addEventListener("click", resetQuiz);
    document.addEventListener("hoddernet:langchange", updateScore);
    updateScore();
  });

  /* ---------- Reveal All / Hide All ---------- */
  document.querySelectorAll("[data-toggle-reveals]").forEach(function (btn) {
    var card = btn.closest(".card");
    if (!card) return;
    btn.addEventListener("click", function () {
      var list = card.querySelectorAll("details.reveal");
      var allOpen = true;
      list.forEach(function (d) { if (!d.open) allOpen = false; });
      list.forEach(function (d) { d.open = !allOpen; });
      if (isFr()) btn.textContent = allOpen ? "👀 Tout révéler" : "🙈 Tout cacher";
      else btn.textContent = allOpen ? "👀 Reveal All" : "🙈 Hide All";
    });
  });

  /* ---------- Read Aloud (browser speechSynthesis, 100% offline, EN & fr-CA) ---------- */
  document.querySelectorAll("[data-read-aloud]").forEach(function (btn) {
    if (!("speechSynthesis" in window)) {
      btn.hidden = true;
      return;
    }
    var speaking = false;
    function idleLabel() { return isFr() ? "🗣️ Lire à voix haute" : "🗣️ Read Aloud"; }
    btn.addEventListener("click", function () {
      if (speaking) {
        window.speechSynthesis.cancel();
        speaking = false;
        btn.textContent = idleLabel();
        return;
      }
      var card = btn.closest(".card");
      if (!card) return;
      var texts = [];
      card.querySelectorAll(".fact").forEach(function (f) { texts.push(f.textContent); });
      if (!texts.length) return;
      window.speechSynthesis.cancel();
      var utter = new SpeechSynthesisUtterance(texts.join(". "));
      utter.lang = isFr() ? "fr-CA" : "en-US";
      utter.rate = 0.96;
      utter.onend = function () { speaking = false; btn.textContent = idleLabel(); };
      utter.onerror = function () { speaking = false; btn.textContent = idleLabel(); };
      speaking = true;
      btn.textContent = isFr() ? "⏹️ Arrêter la lecture" : "⏹️ Stop Reading";
      window.speechSynthesis.speak(utter);
    });
  });

  /* ---------- Random Site button ---------- */
  document.querySelectorAll("[data-random-site]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var sites = window.HODDERNET_SITES || [];
      var choices = sites.filter(function (s) { return s.slug !== slug; });
      if (!choices.length) return;
      var pick = choices[Math.floor(Math.random() * choices.length)];
      window.location.href = "../" + pick.slug + "/index.html";
    });
  });

  /* ---------- 1. Bite-Sized Fact Deck + 2. Clue Hunter Bonus ---------- */
  (function initFactDeckAndClues() {
    var secFacts = document.getElementById("sec-facts");
    if (!secFacts) return;
    var grid = secFacts.querySelector(".factgrid");
    if (!grid) return;
    var facts = Array.prototype.slice.call(grid.querySelectorAll(".fact"));
    if (facts.length < 2) return;

    var curIdx = 0;
    var showAll = false;
    var cluesSeen = { "fact-0": true };
    var maxTarget = Math.max(2, facts.length);
    var clueTarget = 2 + Math.floor(Math.random() * (maxTarget - 1));
    var clueUnlocked = false;
    try {
      var savedClues = JSON.parse(localStorage.getItem("hoddernet-clues") || "{}");
      if (slug && savedClues[slug]) clueUnlocked = true;
    } catch (e) {}

    grid.classList.add("deck-mode");

    var bar = document.createElement("div");
    bar.className = "fact-deck-bar";
    bar.innerHTML =
      '<div class="fact-deck-nav">' +
        '<button class="mini-btn" type="button" id="fd-prev">⬅️ Prev</button>' +
        '<span class="fact-deck-count" id="fd-count">1 / ' + facts.length + '</span>' +
        '<button class="mini-btn" type="button" id="fd-next">Next ➡️</button>' +
        '<button class="mini-btn" type="button" id="fd-hear">🗣️ Hear Card</button>' +
        '<button class="mini-btn" type="button" id="fd-save">📓 Save Fact</button>' +
        '<button class="mini-btn" type="button" id="fd-all">📋 Show All</button>' +
      '</div>' +
      '<span class="clue-pill' + (clueUnlocked ? " unlocked" : "") + '" id="fd-clue"></span>';
    grid.parentNode.insertBefore(bar, grid);

    var prevBtn = bar.querySelector("#fd-prev");
    var nextBtn = bar.querySelector("#fd-next");
    var countEl = bar.querySelector("#fd-count");
    var hearBtn = bar.querySelector("#fd-hear");
    var saveFactBtn = bar.querySelector("#fd-save");
    var allBtn = bar.querySelector("#fd-all");
    var clueEl = bar.querySelector("#fd-clue");

    var dotsWrap = document.createElement("div");
    dotsWrap.className = "fact-dots";
    dotsWrap.setAttribute("aria-label", "Fact card progress");
    grid.insertAdjacentElement("afterend", dotsWrap);

    if (!("speechSynthesis" in window) && hearBtn) hearBtn.hidden = true;

    function recordClue(key) {
      cluesSeen[key] = true;
      var cnt = Object.keys(cluesSeen).length;
      if (cnt >= clueTarget && !clueUnlocked) {
        clueUnlocked = true;
        try {
          var sc = JSON.parse(localStorage.getItem("hoddernet-clues") || "{}");
          if (slug) sc[slug] = true;
          localStorage.setItem("hoddernet-clues", JSON.stringify(sc));
        } catch (e) {}
        playChime([523, 659, 784], 0.2);
        document.dispatchEvent(new CustomEvent("hoddernet:clueunlocked"));
      }
      renderDeck();
    }

    function renderDeck() {
      var fr = isFr();
      facts.forEach(function (f, i) {
        f.classList.toggle("fact-hidden", !showAll && i !== curIdx);
      });
      prevBtn.hidden = showAll;
      nextBtn.hidden = showAll;
      countEl.hidden = showAll;
      if (hearBtn && ("speechSynthesis" in window)) hearBtn.hidden = showAll;
      prevBtn.textContent = fr ? "⬅️ Préc." : "⬅️ Prev";
      nextBtn.textContent = fr ? "Suiv. ➡️" : "Next ➡️";
      countEl.textContent = (fr ? "Fait " : "Fact ") + (curIdx + 1) + " / " + facts.length;
      if (hearBtn) hearBtn.textContent = fr ? "🗣️ Écouter" : "🗣️ Hear Card";
      if (saveFactBtn) { saveFactBtn.hidden = showAll; saveFactBtn.textContent = fr ? "📓 Garder" : "📓 Save Fact"; }
      allBtn.textContent = showAll
        ? (fr ? "🃏 Mode carte" : "🃏 Card Mode")
        : (fr ? "📋 Tout voir" : "📋 Show All");
      var cnt = Object.keys(cluesSeen).length;
      clueEl.classList.toggle("unlocked", clueUnlocked);
      if (clueUnlocked) {
        clueEl.textContent = fr ? "🔍 Chasseur d'indices ! 💡 Astuce débloquée" : "🔍 Clue Hunter! 💡 Lab Tip Unlocked";
      } else {
        clueEl.textContent = fr
          ? ("🔍 Indices : " + cnt + " · Trouve l'astuce cachée !")
          : ("🔍 Clues: " + cnt + " · Find the hidden tip!");
      }
      dotsWrap.hidden = showAll;
      dotsWrap.innerHTML = "";
      facts.forEach(function (_, di) {
        var dot = document.createElement("button");
        dot.type = "button";
        dot.className = "fact-dot" + (di === curIdx ? " active" : "");
        dot.setAttribute("aria-label", (fr ? "Fait " : "Fact ") + (di + 1));
        dot.addEventListener("click", function () { curIdx = di; recordClue("fact-" + curIdx); });
        dotsWrap.appendChild(dot);
      });
    }

    function goFact(delta) {
      curIdx = (curIdx + delta + facts.length) % facts.length;
      recordClue("fact-" + curIdx);
    }

    prevBtn.addEventListener("click", function () { goFact(-1); });
    nextBtn.addEventListener("click", function () { goFact(1); });

    // Touch swipe left/right on Fact Deck cards
    var swipeX = null;
    grid.addEventListener("touchstart", function (e) {
      if (showAll || !e.touches || !e.touches[0]) return;
      swipeX = e.touches[0].clientX;
    }, { passive: true });
    grid.addEventListener("touchend", function (e) {
      if (showAll || swipeX === null || !e.changedTouches || !e.changedTouches[0]) return;
      var dx = e.changedTouches[0].clientX - swipeX;
      swipeX = null;
      if (Math.abs(dx) > 42) goFact(dx < 0 ? 1 : -1);
    }, { passive: true });

    // Keyboard ArrowLeft / ArrowRight when not typing in an input
    document.addEventListener("keydown", function (e) {
      if (showAll || e.metaKey || e.ctrlKey || e.altKey) return;
      var tag = e.target && e.target.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "ArrowRight") goFact(1);
      else if (e.key === "ArrowLeft") goFact(-1);
    });

    // Expose hook so Read-To-Me bar can auto-advance & highlight the active fact card!
    window._hodderFactDeck = {
      showIndex: function (i, reading) {
        if (i < 0 || i >= facts.length) return;
        curIdx = i;
        facts.forEach(function (f, fi) { f.classList.toggle("fact-reading", !!reading && fi === i); });
        recordClue("fact-" + i);
      },
      clearReading: function () {
        facts.forEach(function (f) { f.classList.remove("fact-reading"); });
      }
    };

    allBtn.addEventListener("click", function () {
      showAll = !showAll;
      grid.classList.toggle("deck-mode", !showAll);
      renderDeck();
    });
    if (saveFactBtn) {
      saveFactBtn.addEventListener("click", function () {
        var txt = facts[curIdx] ? facts[curIdx].textContent.trim() : "";
        if (!txt) return;
        try {
          var arr = JSON.parse(localStorage.getItem("hoddernet-notebook") || "[]");
          if (!Array.isArray(arr)) arr = [];
          var siteTitle = (document.body.dataset.emoji || "✨") + " " + (document.body.dataset.title || slug);
          arr.push({ title: siteTitle, body: txt, when: new Date().toLocaleDateString() });
          localStorage.setItem("hoddernet-notebook", JSON.stringify(arr));
        } catch (e) {}
        playChime([523, 659], 0.14);
        saveFactBtn.textContent = isFr() ? "✅ Dans le carnet !" : "✅ Saved!";
        setTimeout(function () {
          saveFactBtn.textContent = isFr() ? "📓 Garder" : "📓 Save Fact";
        }, 1600);
        recordClue("save-" + curIdx);
      });
    }
    if (hearBtn) {
      hearBtn.addEventListener("click", function () {
        if (!("speechSynthesis" in window)) return;
        window.speechSynthesis.cancel();
        facts.forEach(function (f, fi) { f.classList.toggle("fact-reading", fi === curIdx); });
        var u = new SpeechSynthesisUtterance(facts[curIdx].textContent);
        u.lang = isFr() ? "fr-CA" : "en-US";
        u.rate = 0.96;
        u.onend = function () { facts.forEach(function (f) { f.classList.remove("fact-reading"); }); };
        u.onerror = function () { facts.forEach(function (f) { f.classList.remove("fact-reading"); }); };
        window.speechSynthesis.speak(u);
        recordClue("hear-" + curIdx);
      });
    }

    // Opening any Reveal also counts as a Clue!
    document.querySelectorAll("#sec-reveals details.reveal").forEach(function (det, i) {
      det.addEventListener("toggle", function () {
        if (det.open) recordClue("rev-" + i);
      });
    });

    document.addEventListener("hoddernet:langchange", renderDeck);
    renderDeck();
  })();

  /* ---------- 3. Sticky "Read To Me" + Lab Hint Bar & 4. Global Gentle Pace Guard ---------- */
  (function initLabVoiceAndPaceGuard() {
    var secLab = document.getElementById("sec-lab");
    if (!secLab) return;
    var h2 = secLab.querySelector("h2");
    if (!h2) return;

    var bar = document.createElement("div");
    bar.className = "lab-voice-bar";
    bar.innerHTML =
      '<button class="mini-btn" type="button" id="lab-read-me">🗣️ Read Mission &amp; Facts to Me</button>' +
      '<button class="mini-btn" type="button" id="lab-hint-btn">💡 Lab Hint</button>';
    var hintBox = document.createElement("div");
    hintBox.className = "lab-hint-box";
    hintBox.hidden = true;

    h2.insertAdjacentElement("afterend", hintBox);
    h2.insertAdjacentElement("afterend", bar);

    var readBtn = bar.querySelector("#lab-read-me");
    var hintBtn = bar.querySelector("#lab-hint-btn");
    var speaking = false;
    var hintOrder = [];
    var hintPos = 0;

    if (!("speechSynthesis" in window)) readBtn.hidden = true;

    function updateBarLabels() {
      var fr = isFr();
      if (!speaking) readBtn.textContent = fr ? "🗣️ Lis-moi la mission et les faits" : "🗣️ Read Mission & Facts to Me";
      else readBtn.textContent = fr ? "⏹️ Arrêter la lecture" : "⏹️ Stop Reading";
      hintBtn.textContent = fr ? "💡 Indice du labo" : "💡 Lab Hint";
    }

    readBtn.addEventListener("click", function () {
      if (!("speechSynthesis" in window)) return;
      if (speaking) {
        window.speechSynthesis.cancel();
        speaking = false;
        if (window._hodderFactDeck) window._hodderFactDeck.clearReading();
        updateBarLabels();
        return;
      }
      var fNodes = Array.prototype.slice.call(document.querySelectorAll("#sec-facts .fact"));
      var queue = [{ text: h2.textContent, idx: -1 }];
      for (var i = 0; i < Math.min(3, fNodes.length); i++) {
        queue.push({ text: fNodes[i].textContent, idx: i });
      }
      window.speechSynthesis.cancel();
      speaking = true;
      updateBarLabels();
      var step = 0;
      function speakNext() {
        if (!speaking || step >= queue.length) {
          speaking = false;
          if (window._hodderFactDeck) window._hodderFactDeck.clearReading();
          updateBarLabels();
          return;
        }
        var item = queue[step++];
        if (item.idx >= 0 && window._hodderFactDeck) {
          window._hodderFactDeck.showIndex(item.idx, true);
        }
        var u = new SpeechSynthesisUtterance(item.text);
        u.lang = isFr() ? "fr-CA" : "en-US";
        u.rate = 0.96;
        u.onend = speakNext;
        u.onerror = function () {
          speaking = false;
          if (window._hodderFactDeck) window._hodderFactDeck.clearReading();
          updateBarLabels();
        };
        window.speechSynthesis.speak(u);
      }
      speakNext();
    });

    function buildHintOrder(n) {
      var arr = [];
      for (var i = 0; i < n; i++) arr.push(i);
      for (var j = arr.length - 1; j > 0; j--) {
        var r = Math.floor(Math.random() * (j + 1));
        var tmp = arr[j]; arr[j] = arr[r]; arr[r] = tmp;
      }
      return arr;
    }

    function showHint(keepSame) {
      var revs = document.querySelectorAll("#sec-reveals details.reveal");
      if (!revs.length) { hintBox.hidden = true; return; }
      if (hintOrder.length !== revs.length) {
        hintOrder = buildHintOrder(revs.length);
        hintPos = 0;
      }
      var idx = hintOrder[(keepSame ? Math.max(0, hintPos - 1) : hintPos) % hintOrder.length];
      if (!keepSame) hintPos++;
      var det = revs[idx];
      var q = det.querySelector("summary") ? det.querySelector("summary").textContent : "";
      var a = det.querySelector("p") ? det.querySelector("p").textContent : "";
      hintBox.innerHTML = "<strong>💡 " + q + "</strong><br>" + a;
      hintBox.hidden = false;
    }

    hintBtn.addEventListener("click", function () {
      if (!hintBox.hidden && hintPos > 0) {
        hintBox.hidden = true;
      } else {
        showHint(false);
      }
    });

    document.addEventListener("hoddernet:clueunlocked", function () {
      showHint(false);
    });
    document.addEventListener("hoddernet:langchange", function () {
      updateBarLabels();
      if (!hintBox.hidden) showHint(true);
    });
    updateBarLabels();

    // Gentle Anti-Mash Pace Guard: detects 5+ rapid button clicks inside #sec-lab within 1.5s
    var clickTimes = [];
    var toast = document.createElement("div");
    toast.className = "pace-toast";
    toast.hidden = true;
    toast.setAttribute("aria-live", "polite");
    secLab.appendChild(toast);
    var toastTimer = null;

    secLab.addEventListener("click", function (e) {
      var b = e.target && e.target.closest("button.game-pill");
      if (!b) return;
      var now = Date.now();
      clickTimes.push(now);
      clickTimes = clickTimes.filter(function (t) { return now - t < 1500; });
      if (clickTimes.length >= 5) {
        clickTimes = [];
        toast.textContent = isFr()
          ? "🐢 Prends une petite seconde — observe ce qui a changé à l'écran !"
          : "🐢 Take a quick breath — look closely at what just changed!";
        toast.hidden = false;
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { toast.hidden = true; }, 2600);
      }
    }, true);

    // 2-Tap Impulsive-Click Safe Clear Guard for creative sandboxes (zero browser popups!)
    var SAFE_CLEAR_IDS = { "art-clear": 1, "px-clear": 1, "chip-clear": 1, "br-clear": 1, "tur-clear": 1, "ocn-clr": 1 };
    secLab.addEventListener("click", function (e) {
      var cb = e.target && e.target.closest("button");
      if (!cb) return;
      if (!SAFE_CLEAR_IDS[cb.id] && !cb.hasAttribute("data-clr")) return;
      if (cb.dataset.clearArmed === "1") {
        cb.dataset.clearArmed = "0";
        if (cb.dataset.origLabel) cb.textContent = cb.dataset.origLabel;
        return; // Allow the second deliberate tap through!
      }
      e.preventDefault();
      e.stopImmediatePropagation();
      cb.dataset.origLabel = cb.textContent;
      cb.dataset.clearArmed = "1";
      cb.textContent = isFr() ? "⚠️ Retouche pour effacer !" : "⚠️ Tap again to clear!";
      setTimeout(function () {
        if (cb.dataset.clearArmed === "1") {
          cb.dataset.clearArmed = "0";
          if (cb.dataset.origLabel) cb.textContent = cb.dataset.origLabel;
        }
      }, 3200);
    }, true);
  })();
})();
