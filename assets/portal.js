/* ============ HodderNet portal: themes, search, favorites, progress and 7 tools ============ */
(function () {
  var THEME_KEY = "hoddernet-theme";
  var FAV_KEY = "hoddernet-favorites";
  var PROGRESS_KEY = "hoddernet-progress";
  var SFX_KEY = "hoddernet-sfx";
  var FACTS_COUNT_KEY = "hoddernet-facts-seen";
  var COMFORT_KEY = "hoddernet-comfort";
  var HUNT_KEY = "hoddernet-hunt";

  /* ---------- Register Offline PWA Service Worker (HTTP/HTTPS only) ---------- */
  if ("serviceWorker" in navigator && (window.location.protocol === "http:" || window.location.protocol === "https:")) {
    navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(function (reg) {
      reg.update().catch(function () { /* ignore */ });
    }).catch(function () { /* ignore */ });
  }

  /* ---------- Reading Comfort Mode ---------- */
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

  function isFr() { return window.HODDERNET_LANG === "fr"; }
  function frUi() { return (window.HODDERNET_FR && window.HODDERNET_FR.ui) || {}; }

  /* ---------- Global SFX Toggle ---------- */
  var sfxOn = true;
  try { if (localStorage.getItem(SFX_KEY) === "off") sfxOn = false; } catch (e) { /* ignore */ }
  var sfxBtns = Array.prototype.slice.call(document.querySelectorAll("[data-sfx-toggle]"));
  function renderAllPortalSfx() {
    sfxBtns.forEach(function (btn) {
      btn.setAttribute("aria-pressed", sfxOn ? "true" : "false");
      if (isFr()) btn.textContent = sfxOn ? (frUi().sfx_on || "🔊 Sons : OUI") : (frUi().sfx_off || "🔇 Sons : NON");
      else btn.textContent = sfxOn ? "🔊 SFX: ON" : "🔇 SFX: OFF";
    });
  }
  sfxBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      sfxOn = !sfxOn;
      try { localStorage.setItem(SFX_KEY, sfxOn ? "on" : "off"); } catch (e) { /* ignore */ }
      renderAllPortalSfx();
    });
  });
  document.addEventListener("hoddernet:langchange", renderAllPortalSfx);
  renderAllPortalSfx();

  /* ---------- Theme Switcher ---------- */
  function applyTheme(name) {
    var theme = (name === "space" || name === "calm" || name === "arcade") ? name : "pastel";
    if (theme === "pastel") document.body.removeAttribute("data-theme");
    else document.body.setAttribute("data-theme", theme);
    document.querySelectorAll("[data-theme-set]").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.themeSet === theme);
    });
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) { /* ignore */ }
  }
  function updatePortalArcadeUnlock() {
    var starsCnt = 0;
    try {
      var pr = JSON.parse(localStorage.getItem(PROGRESS_KEY));
      if (pr && Array.isArray(pr.stars)) starsCnt = pr.stars.length;
    } catch (e) {}
    document.querySelectorAll('[data-theme-set="arcade"]').forEach(function (btn) {
      var locked = starsCnt < 15;
      btn.disabled = locked;
      btn.style.opacity = locked ? "0.55" : "";
      btn.textContent = locked ? "🔒 🕹️ Arcade (15⭐)" : "🕹️ Arcade";
    });
  }
  try { applyTheme(localStorage.getItem(THEME_KEY) || "pastel"); } catch (e) { applyTheme("pastel"); }
  updatePortalArcadeUnlock();
  document.querySelectorAll("[data-theme-set]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (btn.disabled) return;
      applyTheme(btn.dataset.themeSet);
    });
  });

  /* ---------- Favorites helpers ---------- */
  function loadFavs() {
    try {
      var raw = JSON.parse(localStorage.getItem(FAV_KEY));
      return Array.isArray(raw) ? raw : [];
    } catch (e) { return []; }
  }

  var tiles = Array.prototype.slice.call(document.querySelectorAll(".tile"));
  var labels = Array.prototype.slice.call(document.querySelectorAll(".section-label[data-catlabel]"));
  var searchbox = document.getElementById("searchbox");
  var searchClear = document.getElementById("search-clear");
  var filterbar = document.getElementById("filterbar");
  var favFilterBtn = document.getElementById("fav-filter-btn");
  var emptyState = document.getElementById("empty-state");
  var resetSearchBtn = document.getElementById("reset-search");
  var surpriseBtn = document.getElementById("surprise-btn");

  function renderFavorites() {
    var favs = loadFavs();
    if (favFilterBtn) {
      favFilterBtn.textContent = "❤️ Favorites (" + favs.length + ")";
      favFilterBtn.hidden = favs.length === 0;
    }
    tiles.forEach(function (t) {
      var slot = t.querySelector(".tile-fav");
      if (!slot) return;
      var isFav = favs.indexOf(t.dataset.slug) !== -1;
      slot.textContent = isFav ? "❤️" : "";
      slot.title = isFav ? "Favorited!" : "";
    });
  }
  renderFavorites();

  /* ---------- Mood Picker ("What are you in the mood for?") ---------- */
  (function initMoodBar() {
    var bar = document.getElementById("mood-bar");
    if (!bar) return;
    var POOLS = {
      create: ["pixel-art-studio", "art", "turtle-fractals", "chiptune-synth", "music", "shapes-patterns", "ancient-egypt", "knights-castles"],
      physics: ["black-holes-quantum", "electricity-magnets", "ocean-depth-lab", "bridge-builder", "rocket-launch-sim", "volcanoes", "weather", "sound-waves-lab", "equation-balancer"],
      puzzle: ["robot-maze", "redstone-logic", "riddles", "logic-minesweeper", "game-2048", "tower-of-hanoi", "world-war-codebreakers", "laser-optics", "dna-genetics-lab"]
    };
    bar.querySelectorAll("[data-mood]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var list = POOLS[btn.dataset.mood] || [];
        if (!list.length) return;
        var pick = list[Math.floor(Math.random() * list.length)];
        window.location.href = "sites/" + pick + "/index.html";
      });
    });
  })();

  /* ---------- Recently Played ("Jump Back In") Strip ---------- */
  (function initRecentStrip() {
    var strip = document.getElementById("recent-strip");
    if (!strip) return;
    function renderRecent() {
      var list = [];
      try {
        var raw = JSON.parse(localStorage.getItem("hoddernet-recent") || "[]");
        if (Array.isArray(raw)) list = raw.slice(0, 3);
      } catch (e) {}
      if (!list.length) { strip.hidden = true; return; }
      var fr = isFr();
      var frTitles = (window.HODDERNET_FR && window.HODDERNET_FR.siteTitles) || {};
      var lbl = fr ? "🕒 Reprendre :" : "🕒 Jump Back In:";
      strip.innerHTML = '<span class="recent-strip-label">' + lbl + "</span>" +
        list.map(function (it) {
          var t = (fr && frTitles[it.slug]) ? frTitles[it.slug] : (it.title || it.slug);
          return '<a class="recent-pill" href="sites/' + it.slug + '/index.html">' + (it.emoji || "✨") + " " + t + "</a>";
        }).join("");
      strip.hidden = false;
    }
    document.addEventListener("hoddernet:langchange", renderRecent);
    window.addEventListener("focus", renderRecent);
    renderRecent();
  })();

  /* ---------- Search & Category Filter ---------- */
  function applyFilter() {
    var q = (searchbox.value || "").toLowerCase().trim();
    if (searchClear) searchClear.hidden = !q;
    var activeBtn = filterbar.querySelector(".filterbtn.active");
    var cat = activeBtn ? activeBtn.dataset.cat : "all";
    var favs = loadFavs();
    var starsArr = [];
    try {
      var pr = JSON.parse(localStorage.getItem(PROGRESS_KEY));
      if (pr && Array.isArray(pr.stars)) starsArr = pr.stars;
    } catch (e) {}
    var visibleCount = 0;

    tiles.forEach(function (t) {
      var matchCat = cat === "all"
        || (cat === "unstarred" ? starsArr.indexOf(t.dataset.slug) === -1
        : (cat === "favorites" ? favs.indexOf(t.dataset.slug) !== -1 : t.dataset.cat === cat));
      var tags = (t.dataset.tags || "").toLowerCase();
      var matchQ = !q || t.textContent.toLowerCase().indexOf(q) !== -1 || tags.indexOf(q) !== -1;
      var show = matchCat && matchQ;
      t.classList.toggle("hidden", !show);
      if (show) visibleCount++;
    });

    labels.forEach(function (l) {
      var any = false;
      var grid = l.nextElementSibling;
      grid.querySelectorAll(".tile").forEach(function (t) {
        if (!t.classList.contains("hidden")) any = true;
      });
      l.style.display = any ? "" : "none";
      grid.style.display = any ? "" : "none";
    });

    if (emptyState) emptyState.hidden = visibleCount > 0;
  }

  searchbox.addEventListener("input", applyFilter);
  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey) {
      var tag = e.target && e.target.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      e.preventDefault();
      searchbox.focus();
      searchbox.select();
    }
  });
  if (searchClear) {
    searchClear.addEventListener("click", function () {
      searchbox.value = "";
      searchbox.focus();
      applyFilter();
    });
  }
  if (resetSearchBtn) {
    resetSearchBtn.addEventListener("click", function () {
      searchbox.value = "";
      filterbar.querySelectorAll(".filterbtn").forEach(function (b) {
        var isAll = b.dataset.cat === "all";
        b.classList.toggle("active", isAll);
        b.setAttribute("aria-pressed", isAll ? "true" : "false");
      });
      applyFilter();
    });
  }
  filterbar.addEventListener("click", function (e) {
    var btn = e.target.closest(".filterbtn");
    if (!btn) return;
    filterbar.querySelectorAll(".filterbtn").forEach(function (b) {
      b.classList.remove("active");
      b.setAttribute("aria-pressed", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-pressed", "true");
    applyFilter();
  });

  if (surpriseBtn) {
    surpriseBtn.addEventListener("click", function () {
      var visible = tiles.filter(function (t) { return !t.classList.contains("hidden"); });
      var pool = visible.length ? visible : tiles;
      if (!pool.length) return;
      var pick = pool[Math.floor(Math.random() * pool.length)];
      window.location.href = pick.getAttribute("href");
    });
  }

  /* ---------- Explorer Progress & Badges ---------- */
  (function () {
    var banner = document.getElementById("progress-banner");
    function renderProgress() {
      var data = { visited: [], stars: [] };
      try {
        var parsed = JSON.parse(localStorage.getItem(PROGRESS_KEY));
        if (parsed && typeof parsed === "object") {
          data.visited = Array.isArray(parsed.visited) ? parsed.visited : [];
          data.stars = Array.isArray(parsed.stars) ? parsed.stars : [];
        }
      } catch (e) { /* ignore */ }

      tiles.forEach(function (t) {
        var slug = t.dataset.slug;
        var badge = t.querySelector(".tile-badge");
        if (!badge || !slug) return;
        if (data.stars.indexOf(slug) !== -1) {
          badge.textContent = "⭐";
          badge.title = "Quiz or game starred!";
        } else if (data.visited.indexOf(slug) !== -1) {
          badge.textContent = "✓";
          badge.title = "Explored!";
        } else {
          badge.textContent = "";
          badge.title = "";
        }
      });

      if (!banner) return;
      var total = tiles.length;
      var visited = data.visited.length;
      var stars = data.stars.length;
      var unstarredBtn = document.getElementById("unstarred-filter-btn");
      if (unstarredBtn) {
        var rem = Math.max(0, total - stars);
        var uLbl = isFr() ? "⭐ À explorer" : "⭐ To Explore";
        unstarredBtn.textContent = uLbl + " (" + rem + ")";
        unstarredBtn.dataset.enText = "⭐ To Explore (" + rem + ")";
        unstarredBtn.hidden = rem === 0;
      }
      var factsSeen = 0;
      try { factsSeen = Number(localStorage.getItem(FACTS_COUNT_KEY) || "0"); } catch (e) { /* ignore */ }

      var fr = isFr();
      var ui = frUi();
      var rMap = (fr && ui.ranks) || {};
      var rank = rMap.explorer || "🌱 Curious Explorer";
      if (stars >= 15 || visited >= 35) rank = rMap.legend || "🚀 HodderNet Legend";
      else if (stars >= 8 || visited >= 20) rank = rMap.polymath || "🧠 Polymath";
      else if (stars >= 4 || visited >= 10) rank = rMap.scientist || "🔬 Junior Scientist";
      else if (stars >= 1 || visited >= 3) rank = rMap.trailblazer || "🧭 Trailblazer";

      var huntSolved = {};
      try { huntSolved = JSON.parse(localStorage.getItem(HUNT_KEY)) || {}; } catch (e) { huntSolved = {}; }
      var huntDone = Object.keys(huntSolved).filter(function (k) { return huntSolved[k]; }).length >= 10;

      var tLabels = (fr && Array.isArray(ui.trophies)) ? ui.trophies : [
        "🧪 Chemist", "🔐 Codebreaker", "🧱 Builder", "🌌 Space Ace",
        "🤖 Maze Coder", "🦠 Life Architect", "🎹 Chiptune DJ", "🌉 Bridge Engineer",
        "💛 Brain Explorer", "🌍 World Navigator", "🎲 Fact Hunter", "👑 Master Detective"
      ];
      var tHintsEn = [
        "Earn a ⭐ in Chemistry Lab or explore Extreme Elements!",
        "Earn a ⭐ in Secret Codes & History (Codebreaker Academy)!",
        "Explore LEGO & Engineering or Minecraft & Real Science!",
        "Earn a ⭐ in The Solar System or explore Black Holes & Quantum!",
        "Explore or earn a ⭐ in Robot Maze Coding Lab!",
        "Explore or earn a ⭐ in Conway's Game of Life!",
        "Explore or earn a ⭐ in 8-Bit Chiptune Sequencer!",
        "Explore or earn a ⭐ in Bridge Builder Physics Lab!",
        "Explore Amazing Brains, Sensory Lab, or Friendship Decoder!",
        "Explore Interactive World Map or earn a ⭐ in World Flags!",
        "Discover at least 10 facts in the Wild Fact Machine!",
        "Solve all 10 clues in the Great Scavenger Hunt!"
      ];
      var tHintsFr = [
        "Gagne une ⭐ au Labo de chimie ou explore Éléments extrêmes !",
        "Gagne une ⭐ dans Codes secrets et histoire !",
        "Explore LEGO et ingénierie ou Minecraft et vraie science !",
        "Gagne une ⭐ dans Le système solaire ou explore Trous noirs et quantique !",
        "Explore ou gagne une ⭐ dans le Labyrinthe robot codeur !",
        "Explore ou gagne une ⭐ dans le Jeu de la vie de Conway !",
        "Explore ou gagne une ⭐ dans le Séquenceur 8 bits !",
        "Explore ou gagne une ⭐ dans le Labo de physique des ponts !",
        "Explore Cerveaux extraordinaires, Labo sensoriel ou Décodeur d'amitié !",
        "Explore la Carte du monde interactive ou gagne une ⭐ aux Drapeaux !",
        "Découvre au moins 10 faits dans la Machine à faits !",
        "Résous les 10 indices de la Grande chasse au trésor !"
      ];
      var trophies = [
        { label: tLabels[0], ok: data.stars.indexOf("chemistry-lab") !== -1 || data.visited.indexOf("periodic-elements") !== -1, hint: fr ? tHintsFr[0] : tHintsEn[0] },
        { label: tLabels[1], ok: data.stars.indexOf("world-war-codebreakers") !== -1, hint: fr ? tHintsFr[1] : tHintsEn[1] },
        { label: tLabels[2], ok: data.visited.indexOf("lego-engineering") !== -1 || data.visited.indexOf("minecraft-science") !== -1, hint: fr ? tHintsFr[2] : tHintsEn[2] },
        { label: tLabels[3], ok: data.stars.indexOf("solar-system") !== -1 || data.visited.indexOf("black-holes-quantum") !== -1, hint: fr ? tHintsFr[3] : tHintsEn[3] },
        { label: tLabels[4], ok: data.stars.indexOf("robot-maze") !== -1 || data.visited.indexOf("robot-maze") !== -1, hint: fr ? tHintsFr[4] : tHintsEn[4] },
        { label: tLabels[5], ok: data.stars.indexOf("game-of-life") !== -1 || data.visited.indexOf("game-of-life") !== -1, hint: fr ? tHintsFr[5] : tHintsEn[5] },
        { label: tLabels[6], ok: data.stars.indexOf("chiptune-synth") !== -1 || data.visited.indexOf("chiptune-synth") !== -1, hint: fr ? tHintsFr[6] : tHintsEn[6] },
        { label: tLabels[7], ok: data.stars.indexOf("bridge-builder") !== -1 || data.visited.indexOf("bridge-builder") !== -1, hint: fr ? tHintsFr[7] : tHintsEn[7] },
        { label: tLabels[8], ok: data.visited.indexOf("amazing-brains") !== -1 || data.visited.indexOf("sensory-superpowers") !== -1 || data.visited.indexOf("friendship-decoder") !== -1, hint: fr ? tHintsFr[8] : tHintsEn[8] },
        { label: tLabels[9], ok: data.visited.indexOf("world-explorer") !== -1 || data.stars.indexOf("world-flags") !== -1, hint: fr ? tHintsFr[9] : tHintsEn[9] },
        { label: tLabels[10], ok: factsSeen >= 10, hint: fr ? tHintsFr[10] : tHintsEn[10] },
        { label: tLabels[11], ok: huntDone, hint: fr ? tHintsFr[11] : tHintsEn[11] }
      ];

      var pct = Math.min(100, Math.round((visited / Math.max(1, total)) * 100));
      var unlockedCount = trophies.filter(function (tr) { return tr.ok; }).length;
      window.HODDERNET_TROPHIES_UNLOCKED = unlockedCount;
      var shelf = trophies.map(function (tr, idx) {
        return '<button type="button" class="trophy-pill' + (tr.ok ? '' : ' locked') + '" data-trophy-idx="' + idx + '" title="' + tr.hint + '" style="cursor:pointer">' +
          (tr.ok ? '✅ ' : '🔒 ') + tr.label + '</button>';
      }).join("");

      banner.innerHTML =
        '<button type="button" class="status-pill" id="open-trophies-btn" title="' + rank + '">' +
          (fr ? '🏆 Trophées ' : '🏆 Trophies ') + unlockedCount + '/' + trophies.length + ' · ⭐ ' + stars + ' · ' + visited + '/' + total +
        '</button>';
      var openTrophiesBtn = document.getElementById("open-trophies-btn");
      if (openTrophiesBtn) {
        openTrophiesBtn.addEventListener("click", function () {
          var pm = document.getElementById("modal-profile");
          if (pm) {
            pm.classList.add("open");
            var cb = pm.querySelector(".modal-close");
            if (cb) cb.focus();
          }
        });
      }

      var trophySlot = document.getElementById("profile-trophies-slot");
      if (trophySlot) {
        // Per-category mastery breakdown
        var catOrder = ["builders", "science", "history", "math", "animals", "fun", "people"];
        var catEn = { builders: "🧱 Build & Code", science: "🔬 Science", history: "🏛️ History", math: "🔢 Math", animals: "🦁 Nature", fun: "🎨 Fun", people: "💛 Feelings" };
        var catFr = (window.HODDERNET_FR && window.HODDERNET_FR.catsShort) || {};
        var masteryRows = catOrder.map(function (cid) {
          var catTiles = tiles.filter(function (t) { return t.dataset.cat === cid; });
          var doneCnt = catTiles.filter(function (t) { return data.visited.indexOf(t.dataset.slug) !== -1; }).length;
          var mpct = Math.round((doneCnt / Math.max(1, catTiles.length)) * 100);
          var lbl = (fr && catFr[cid]) ? catFr[cid] : catEn[cid];
          return '<div class="mastery-row"><span>' + lbl + '</span><div class="mastery-bar"><div class="mastery-fill" style="width:' + mpct + '%"></div></div><span>' + doneCnt + '/' + catTiles.length + '</span></div>';
        }).join("");

        trophySlot.innerHTML =
          '<div class="progress-top">' +
            '<span>' + rank + ' · ' + (fr ? 'Explorés ' : 'Explored ') + visited + ' / ' + total + ' · ⭐ ' + stars + (fr ? ' étoiles' : ' stars') + '</span>' +
            '<span>🏆 ' + unlockedCount + ' / ' + trophies.length + (fr ? ' Trophées' : ' Trophies') + '</span>' +
          '</div>' +
          '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
          '<div class="trophy-shelf">' + shelf + '</div>' +
          '<div id="trophy-clue-box" style="margin-top:8px;font-size:0.84rem;color:var(--ink);text-align:center;font-weight:normal">' +
            (fr ? '💡 Touche n\'importe quel trophée ci-dessus pour voir comment le débloquer !' : '💡 Tap any trophy above to see how to unlock it!') +
          '</div>' +
          '<details class="mastery-details"><summary>' + (fr ? '📊 Maîtrise par catégorie' : '📊 Category Mastery Breakdown') + '</summary><div class="mastery-grid">' + masteryRows + '</div></details>';
        trophySlot.querySelectorAll("[data-trophy-idx]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            var t = trophies[Number(btn.dataset.trophyIdx)];
            var box = document.getElementById("trophy-clue-box");
            if (box && t) {
              box.innerHTML = (t.ok ? "✅ <strong>" : "🔒 <strong>") + t.label + ":</strong> " + t.hint;
            }
          });
        });
      }
    }

    /* ---------- Zero-Database Save Engine: Magic Code, Transfer Link, Smart Merge & Last Backup ---------- */
    var BACKUP_KEY = "hoddernet-last-backup";
    var PROFILES_KEY = "hoddernet-profiles-v1";
    var saveStatusEl = document.getElementById("save-status-msg");
    var lastBackupEl = document.getElementById("save-last-backup");

    function setSaveMsg(msg) {
      if (!saveStatusEl) return;
      saveStatusEl.textContent = msg;
      setTimeout(function () { if (saveStatusEl.textContent === msg) saveStatusEl.textContent = ""; }, 4000);
    }

    function markBackedUp() {
      try { localStorage.setItem(BACKUP_KEY, String(Date.now())); } catch (e) { /* ignore */ }
      renderLastBackup();
    }

    function renderLastBackup() {
      if (!lastBackupEl) return;
      var ts = 0;
      try { ts = Number(localStorage.getItem(BACKUP_KEY) || "0"); } catch (e) { /* ignore */ }
      var fr = isFr();
      if (!ts) {
        lastBackupEl.textContent = fr ? "Dernière sauvegarde : jamais sauvegardé" : "Last backup: Not backed up yet";
        return;
      }
      var days = Math.floor((Date.now() - ts) / 86400000);
      if (days <= 0) lastBackupEl.textContent = fr ? "Dernière sauvegarde : Aujourd'hui ✅" : "Last backup: Today ✅";
      else if (days === 1) lastBackupEl.textContent = fr ? "Dernière sauvegarde : Il y a 1 jour" : "Last backup: 1 day ago";
      else lastBackupEl.textContent = fr ? ("Dernière sauvegarde : Il y a " + days + " jours") : ("Last backup: " + days + " days ago");
    }
    document.addEventListener("hoddernet:langchange", renderLastBackup);
    renderLastBackup();

    function collectSaveDump() {
      var dump = {};
      try {
        for (var i = 0; i < localStorage.length; i++) {
          var k = localStorage.key(i);
          if (k && k.indexOf("hoddernet-") === 0 && k !== PROFILES_KEY) {
            dump[k] = localStorage.getItem(k);
          }
        }
      } catch (e) { /* ignore */ }
      return dump;
    }

    function encodeSaveCode(dump) {
      var json = JSON.stringify(dump);
      var b64 = btoa(unescape(encodeURIComponent(json)))
        .replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
      return "HN1:" + b64;
    }

    function decodeSaveCode(raw) {
      var s = String(raw || "").trim();
      var hashIdx = s.indexOf("#save=");
      if (hashIdx !== -1) s = s.slice(hashIdx + 6);
      if (s.indexOf("HN1:") === 0) s = s.slice(4);
      s = s.replace(/-/g, "+").replace(/_/g, "/");
      while (s.length % 4) s += "=";
      var json = decodeURIComponent(escape(atob(s)));
      var parsed = JSON.parse(json);
      if (!parsed || typeof parsed !== "object") throw new Error("Invalid save");
      return parsed;
    }

    function copyTextFallback(text, okMsg) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          markBackedUp();
          setSaveMsg(okMsg);
        }).catch(function () {
          window.prompt(isFr() ? "Copie ce code :" : "Copy this code:", text);
          markBackedUp();
        });
      } else {
        window.prompt(isFr() ? "Copie ce code :" : "Copy this code:", text);
        markBackedUp();
      }
    }

    var pendingImportData = null;
    var importModal = document.getElementById("modal-import-confirm");
    var importSummary = document.getElementById("import-confirm-summary");
    var mergeBtn = document.getElementById("import-btn-merge");
    var replaceBtn = document.getElementById("import-btn-replace");

    function openImportConfirm(parsed) {
      pendingImportData = parsed;
      var pObj = { visited: [], stars: [] };
      var profObj = {};
      try { if (parsed[PROGRESS_KEY]) pObj = JSON.parse(parsed[PROGRESS_KEY]); } catch (e) { /* ignore */ }
      try { if (parsed["hoddernet-profile"]) profObj = JSON.parse(parsed["hoddernet-profile"]); } catch (e) { /* ignore */ }
      var vCnt = Array.isArray(pObj.visited) ? pObj.visited.length : 0;
      var sCnt = Array.isArray(pObj.stars) ? pObj.stars.length : 0;
      var who = (profObj.avatar || "🧑‍🚀") + " " + (profObj.name || (isFr() ? "Explorateur" : "Explorer"));
      if (importSummary) {
        importSummary.innerHTML = isFr()
          ? ("<strong>" + who.replace(/</g, "&lt;") + "</strong><br>🧭 " + vCnt + " sites explorés · ⭐ " + sCnt + " étoiles")
          : ("<strong>" + who.replace(/</g, "&lt;") + "</strong><br>🧭 " + vCnt + " sites explored · ⭐ " + sCnt + " stars");
      }
      if (importModal) {
        importModal.classList.add("open");
        var cb = importModal.querySelector(".modal-close");
        if (cb) cb.focus();
      }
    }

    function unionArr(a, b) {
      var out = Array.isArray(a) ? a.slice() : [];
      (Array.isArray(b) ? b : []).forEach(function (x) { if (out.indexOf(x) === -1) out.push(x); });
      return out;
    }

    function applySaveData(parsed, mode) {
      try {
        if (mode === "replace") {
          var toDel = [];
          for (var i = 0; i < localStorage.length; i++) {
            var k = localStorage.key(i);
            if (k && k.indexOf("hoddernet-") === 0 && k !== PROFILES_KEY) toDel.push(k);
          }
          toDel.forEach(function (k) { localStorage.removeItem(k); });
          Object.keys(parsed).forEach(function (k) {
            if (k.indexOf("hoddernet-") === 0 && k !== PROFILES_KEY) localStorage.setItem(k, parsed[k]);
          });
        } else {
          // Smart Merge
          Object.keys(parsed).forEach(function (k) {
            if (k.indexOf("hoddernet-") !== 0 || k === PROFILES_KEY) return;
            var curRaw = localStorage.getItem(k);
            if (!curRaw) { localStorage.setItem(k, parsed[k]); return; }
            if (k === PROGRESS_KEY) {
              var cP = JSON.parse(curRaw), nP = JSON.parse(parsed[k]);
              localStorage.setItem(k, JSON.stringify({
                visited: unionArr(cP.visited, nP.visited),
                stars: unionArr(cP.stars, nP.stars)
              }));
            } else if (k === FAV_KEY || k === "hoddernet-fav-facts") {
              localStorage.setItem(k, JSON.stringify(unionArr(JSON.parse(curRaw), JSON.parse(parsed[k]))));
            } else if (k === HUNT_KEY) {
              var cH = JSON.parse(curRaw), nH = JSON.parse(parsed[k]);
              Object.keys(nH).forEach(function (hk) { if (nH[hk]) cH[hk] = true; });
              localStorage.setItem(k, JSON.stringify(cH));
            } else if (k === FACTS_COUNT_KEY || k === "hoddernet-trivia-best") {
              localStorage.setItem(k, String(Math.max(Number(curRaw) || 0, Number(parsed[k]) || 0)));
            }
          });
        }
      } catch (e) { /* ignore */ }
      window.location.reload();
    }

    if (mergeBtn) mergeBtn.addEventListener("click", function () { if (pendingImportData) applySaveData(pendingImportData, "merge"); });
    if (replaceBtn) replaceBtn.addEventListener("click", function () { if (pendingImportData) applySaveData(pendingImportData, "replace"); });

    // Check for #save=... Magic Transfer Link in URL hash!
    try {
      if (window.location.hash && window.location.hash.indexOf("#save=") === 0) {
        var decoded = decodeSaveCode(window.location.hash);
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, "", window.location.pathname + window.location.search);
        }
        setTimeout(function () { openImportConfirm(decoded); }, 180);
      }
    } catch (e) { /* ignore invalid hash */ }

    var copyLinkBtn = document.getElementById("progress-copy-link");
    if (copyLinkBtn) {
      copyLinkBtn.addEventListener("click", function () {
        var code = encodeSaveCode(collectSaveDump());
        var base = window.location.href.split("#")[0];
        var link = base + "#save=" + code;
        copyTextFallback(link, isFr() ? "✅ Lien magique copié ! Ouvre-le sur un autre appareil." : "✅ Transfer link copied! Open it on another device.");
      });
    }
    var copyCodeBtn = document.getElementById("progress-copy-code");
    if (copyCodeBtn) {
      copyCodeBtn.addEventListener("click", function () {
        var code = encodeSaveCode(collectSaveDump());
        copyTextFallback(code, isFr() ? "✅ Code de sauvegarde copié !" : "✅ Save code copied!");
      });
    }
    var pasteCodeBtn = document.getElementById("progress-paste-code");
    if (pasteCodeBtn) {
      pasteCodeBtn.addEventListener("click", function () {
        var raw = window.prompt(isFr() ? "Colle ton code de sauvegarde (HN1:...) ou ton lien magique ici :" : "Paste your Save Code (HN1:...) or Transfer Link here:");
        if (!raw) return;
        try {
          var parsed = decodeSaveCode(raw);
          openImportConfirm(parsed);
        } catch (err) {
          window.alert(isFr() ? "Impossible de lire ce code — vérifie que tu l'as copié au complet !" : "Could not read that save code — make sure you copied the whole thing!");
        }
      });
    }

    var exportBtn = document.getElementById("progress-export");
    if (exportBtn) {
      exportBtn.addEventListener("click", function () {
        var dump = collectSaveDump();
        var blob = new Blob([JSON.stringify(dump, null, 2)], { type: "application/json" });
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "hoddernet-save.json";
        a.click();
        markBackedUp();
        setSaveMsg(isFr() ? "✅ Fichier hoddernet-save.json téléchargé !" : "✅ Downloaded hoddernet-save.json!");
      });
    }
    var importBtn = document.getElementById("progress-import");
    if (importBtn) {
      importBtn.addEventListener("click", function () {
        var inp = document.createElement("input");
        inp.type = "file";
        inp.accept = "application/json,.json";
        inp.addEventListener("change", function () {
          var file = inp.files && inp.files[0];
          if (!file) return;
          var reader = new FileReader();
          reader.onload = function () {
            try {
              var parsed = JSON.parse(String(reader.result || "{}"));
              openImportConfirm(parsed);
            } catch (err) {
              window.alert(isFr() ? "Impossible de lire ce fichier — assure-toi qu'il s'agit d'un fichier hoddernet-save.json valide !" : "Could not read that save file — make sure it's a valid hoddernet-save.json!");
            }
          };
          reader.readAsText(file);
        });
        inp.click();
      });
    }
    var resetBtn = document.getElementById("progress-reset");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        if (!window.confirm("Reset your explored badges and stars?")) return;
        try { localStorage.removeItem(PROGRESS_KEY); } catch (e) { /* ignore */ }
        document.addEventListener("hoddernet:langchange", renderProgress);
    renderProgress();
      });
    }
    document.addEventListener("hoddernet:langchange", renderProgress);
    renderProgress();

    /* ---------- 1-Click Recently Visited Quick-Resume ---------- */
    function renderResume() {
      var resumeBtn = document.getElementById("resume-last-btn");
      if (!resumeBtn) return;
      try {
        var last = JSON.parse(localStorage.getItem("hoddernet-last-site") || "null");
        if (last && last.slug) {
          var exists = tiles.some(function (t) { return t.dataset.slug === last.slug; });
          if (exists) {
            var frTitle = isFr() && window.HODDERNET_FR && window.HODDERNET_FR.siteTitles && window.HODDERNET_FR.siteTitles[last.slug];
            var fullTitle = String(frTitle || last.title || last.slug);
            var shortTitle = fullTitle.length > 20 ? fullTitle.slice(0, 19) + "…" : fullTitle;
            resumeBtn.href = "sites/" + last.slug + "/index.html";
            resumeBtn.textContent = "⏪ " + (last.emoji || "✨") + " " + shortTitle;
            resumeBtn.title = (isFr() ? "Reprendre là où tu t'étais arrêté : " : "Pick up where you left off: ") + fullTitle;
            resumeBtn.hidden = false;
          }
        }
      } catch (e) { /* ignore */ }
    }
    document.addEventListener("hoddernet:langchange", renderResume);
    renderResume();
  })();

  /* ---------- Daily 3-Mission Quest Card (collapsible 1-line bar) ---------- */
  (function () {
    var card = document.getElementById("daily-quest-card");
    var drawer = document.getElementById("quest-drawer");
    if (!card || !drawer) return;
    var today = new Date();
    var dayKey = today.getFullYear() + "-" + (today.getMonth() + 1) + "-" + today.getDate();
    var storageKey = "hoddernet-daily-" + dayKey;
    var seed = today.getFullYear() * 372 + (today.getMonth() + 1) * 31 + today.getDate();
    var pool = [
      "🧪 Explore 1 Science or Chemistry site",
      "🔐 Crack 2 missions in Codebreaker Academy",
      "🎲 Discover 5 facts in the Wild Fact Machine",
      "🧱 Build something cool in Brick Builder",
      "🏛️ Visit 1 History site & read its Deep Dive",
      "🧩 Solve 2 levels in Pattern Sequence Cracker",
      "📡 Transmit your name in Morse Code",
      "⚛️ Play 1 Mystery Element round in Periodic Table",
      "⚒️ Craft 2 recipes in the 3×3 Crafting Lab",
      "⏳ Play a 5-streak in History Timeline Detective"
    ];
    var picks = [];
    for (var i = 0; i < 3; i++) {
      picks.push(pool[(seed + i * 3) % pool.length]);
    }
    var done = {};
    try { done = JSON.parse(localStorage.getItem(storageKey)) || {}; } catch (e) { done = {}; }
    var open = false;

    function renderQuests() {
      var fr = isFr();
      var frPool = (fr && Array.isArray(frUi().daily_quests)) ? frUi().daily_quests : null;
      var doneCount = Object.keys(done).filter(function (k) { return done[k]; }).length;
      card.innerHTML =
        '<button type="button" class="status-pill status-quest" id="quest-toggle-btn" aria-expanded="' + (open ? 'true' : 'false') + '">' +
          (fr ? '🎯 Quêtes : ' : '🎯 Quests: ') + doneCount + '/3 ' + (open ? '▴' : '▾') +
        '</button>';
      var toggleBtn = document.getElementById("quest-toggle-btn");
      if (toggleBtn) {
        toggleBtn.addEventListener("click", function () {
          open = !open;
          drawer.hidden = !open;
          renderQuests();
        });
      }
      drawer.hidden = !open;
      drawer.innerHTML = '<div class="quest-list" id="quest-list"></div>';
      var list = document.getElementById("quest-list");
      picks.forEach(function (label, idx) {
        var displayLabel = frPool ? (frPool[(seed + idx * 3) % frPool.length] || label) : label;
        var b = document.createElement("button");
        b.type = "button";
        b.className = "quest-item" + (done[idx] ? " done" : "");
        b.textContent = (done[idx] ? "✅ " : "⬜ ") + displayLabel;
        b.addEventListener("click", function () {
          done[idx] = !done[idx];
          try { localStorage.setItem(storageKey, JSON.stringify(done)); } catch (e) { /* ignore */ }
          renderQuests();
        });
        list.appendChild(b);
      });
    }
    document.addEventListener("hoddernet:langchange", renderQuests);
    renderQuests();
  })();

  /* ---------- What's New Board (unread badge, expand toggle, tool quick-jump) ---------- */
  (function () {
    var SEEN_KEY = "hoddernet-last-seen-update";
    var card = document.getElementById("whats-new-card");
    if (!card) return;
    var latestId = card.dataset.latestId || "";
    var pill = document.getElementById("wn-new-pill");
    var toggleBtn = document.getElementById("wn-toggle");
    var expanded = false;

    function markSeen() {
      if (pill) pill.hidden = true;
      try { if (latestId) localStorage.setItem(SEEN_KEY, latestId); } catch (e) { /* ignore */ }
    }
    try {
      if (latestId && localStorage.getItem(SEEN_KEY) !== latestId && pill) pill.hidden = false;
    } catch (e) { /* ignore */ }

    if (toggleBtn) {
      var totalCount = card.querySelectorAll(".wn-item").length;
      toggleBtn.addEventListener("click", function () {
        expanded = !expanded;
        toggleBtn.dataset.expanded = expanded ? "1" : "0";
        card.querySelectorAll(".wn-extra").forEach(function (el) { el.hidden = !expanded; });
        if (isFr()) {
          toggleBtn.textContent = expanded ? (frUi().wn_latest || "🔼 Afficher les 3 dernières") : (frUi().wn_all || "📜 Toutes les nouveautés ({n})").replace("{n}", totalCount);
        } else {
          toggleBtn.textContent = expanded ? "🔼 Show Latest 3" : "📜 All Updates (" + totalCount + ")";
        }
        markSeen();
      });
    }

    card.addEventListener("click", function (e) {
      var toolBtn = e.target.closest("[data-open-tool]");
      if (toolBtn) {
        markSeen();
        var target = document.getElementById(toolBtn.dataset.openTool);
        if (target) target.click();
      } else if (e.target.closest("a.wn-link")) {
        markSeen();
      }
    });
  })();

  /* ---------- Collapsible Tool Bar ---------- */
  (function () {
    var toggle = document.getElementById("tool-more-toggle");
    if (!toggle) return;
    var extras = Array.prototype.slice.call(document.querySelectorAll(".tool-extra"));
    var open = false;
    function renderToggleLabel() {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      if (isFr()) {
        toggle.textContent = open
          ? (frUi().fewer_tools || "🔼 Moins d'outils")
          : (frUi().more_tools || "➕ Plus d'outils ({n})").replace("{n}", extras.length);
      } else {
        toggle.textContent = open ? "🔼 Fewer Tools" : "➕ More Tools (" + extras.length + ")";
      }
    }
    toggle.addEventListener("click", function () {
      open = !open;
      extras.forEach(function (b) { b.hidden = !open; });
      renderToggleLabel();
    });
    document.addEventListener("hoddernet:langchange", renderToggleLabel);
  })();

  /* ---------- Modals ---------- */
  [
    ["tool-display", "modal-display"],
    ["tool-calm", "modal-calm"],
    ["tool-periodic", "modal-periodic"],
    ["tool-blocks", "modal-blocks"],
    ["tool-fact", "modal-fact"],
    ["tool-trivia", "modal-trivia"],
    ["tool-hunt", "modal-hunt"],
    ["tool-notebook", "modal-notebook"],
    ["tool-morse", "modal-morse"],
    ["tool-timer", "modal-timer"],
    ["tool-calc", "modal-calc"],
    ["tool-msg", "modal-msg"],
    ["tool-draw", "modal-draw"],
    ["tool-profile", "modal-profile"]
  ].forEach(function (pair) {
    var trigger = document.getElementById(pair[0]);
    var modal = document.getElementById(pair[1]);
    if (!trigger || !modal) return;
    trigger.addEventListener("click", function () {
      modal.classList.add("open");
      var closeBtn = modal.querySelector(".modal-close");
      if (closeBtn) closeBtn.focus();
    });
  });
  document.querySelectorAll(".modal").forEach(function (m) {
    m.addEventListener("click", function (e) { if (e.target === m) m.classList.remove("open"); });
    m.querySelector(".modal-close").addEventListener("click", function () { m.classList.remove("open"); });
  });

  /* ---------- TOOL 0: One-Click Calm Corner (Instant Box Breathing + Reset) ---------- */
  (function () {
    var cv = document.getElementById("calm-canvas");
    var btn = document.getElementById("calm-breathe-btn");
    var tipEl = document.getElementById("calm-tip");
    var modal = document.getElementById("modal-calm");
    if (!cv || !btn) return;
    var ctx = cv.getContext("2d");
    var running = false, startMs = 0;
    var phases = [
      { name: "Breathe IN...", col: "#38bdf8", from: 34, to: 72 },
      { name: "HOLD gently...", col: "#a78bfa", from: 72, to: 72 },
      { name: "Breathe OUT...", col: "#34d399", from: 72, to: 34 },
      { name: "HOLD empty...", col: "#fbbf24", from: 34, to: 34 }
    ];
    function drawC(r, col, lbl, sec) {
      ctx.clearRect(0, 0, cv.width, cv.height);
      var cx = cv.width / 2, cy = cv.height / 2;
      ctx.fillStyle = col; ctx.globalAlpha = 0.25;
      ctx.beginPath(); ctx.arc(cx, cy, r + 10, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 0.92;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#0f172a"; ctx.font = "bold 14px Trebuchet MS, sans-serif"; ctx.textAlign = "center";
      ctx.fillText(lbl, cx, cy - 3);
      if (sec) ctx.fillText(sec, cx, cy + 16);
    }
    function loop() {
      if (!running || (modal && !modal.classList.contains("open"))) {
        running = false;
        btn.textContent = "▶️ Start 4·4·4·4 Breathing";
        return;
      }
      var el = (Date.now() - startMs) / 1000;
      var p = phases[Math.floor(el / 4) % 4];
      var frac = (el % 4) / 4;
      drawC(p.from + (p.to - p.from) * frac, p.col, p.name, String(Math.ceil(4 - (el % 4))));
      requestAnimationFrame(loop);
    }
    btn.addEventListener("click", function () {
      running = !running;
      if (running) { startMs = Date.now(); btn.textContent = "⏸️ Pause"; loop(); }
      else { btn.textContent = "▶️ Start 4·4·4·4 Breathing"; drawC(48, "#8ce99a", "Calm Corner", "Tap Start"); }
    });
    var picks = document.getElementById("calm-quick-picks");
    if (picks && tipEl) {
      picks.addEventListener("click", function (e) {
        var b = e.target.closest("[data-cq]"); if (!b) return;
        picks.querySelectorAll(".game-pill").forEach(function (x) { x.classList.remove("active"); });
        b.classList.add("active");
        tipEl.textContent = b.dataset.cq;
      });
    }
    drawC(48, "#8ce99a", "Calm Corner", "4 · 4 · 4 · 4");
  })();

  /* ---------- TOOL 1: Full 118-Element Periodic Table + Interactive Atom Builder ---------- */
  (function () {
    var grid = document.getElementById("periodic-grid");
    var detail = document.getElementById("periodic-detail");
    var search = document.getElementById("periodic-search");
    var quizBtn = document.getElementById("periodic-quiz-btn");
    var tabs = document.getElementById("periodic-tabs");
    var tabTable = document.getElementById("ptab-table");
    var tabAtom = document.getElementById("ptab-atom");
    if (!grid) return;

    var elements = Array.isArray(window.HODDERNET_ELEMENTS) ? window.HODDERNET_ELEMENTS : [];
    var layoutBtn = document.getElementById("periodic-layout-btn");
    var trueLayout = false;
    var quizTarget = null;

    function iupacPos(z) {
      if (z === 1) return [1, 1];
      if (z === 2) return [1, 18];
      if (z <= 4) return [2, z - 2];
      if (z <= 10) return [2, z + 8];
      if (z <= 12) return [3, z - 10];
      if (z <= 18) return [3, z];
      if (z <= 36) return [4, z - 18];
      if (z <= 54) return [5, z - 36];
      if (z <= 56) return [6, z - 54];
      if (z <= 71) return [8, z - 53];
      if (z <= 86) return [6, z - 68];
      if (z <= 88) return [7, z - 86];
      if (z <= 103) return [9, z - 85];
      return [7, z - 100];
    }

    if (tabs) {
      tabs.addEventListener("click", function (e) {
        var b = e.target.closest("[data-ptab]");
        if (!b) return;
        tabs.querySelectorAll("[data-ptab]").forEach(function (x) { x.classList.remove("active"); });
        b.classList.add("active");
        var isTable = b.dataset.ptab === "table";
        tabTable.hidden = !isTable;
        tabAtom.hidden = isTable;
      });
    }

    function locEl(el) {
      if (isFr() && window.HODDERNET_FR && window.HODDERNET_FR.elements && window.HODDERNET_FR.elements[el[0]]) {
        var f = window.HODDERNET_FR.elements[el[0]];
        return { name: f[0], cat: f[1], state: f[2], fact: f[3] };
      }
      return { name: el[2], cat: el[4], state: el[5], fact: el[6] };
    }

    function showDetail(el) {
      var le = locEl(el);
      if (isFr()) {
        detail.innerHTML =
          "<strong>#" + el[0] + " " + le.name + " (" + el[1] + ")</strong> · Masse atomique : " + el[3] +
          " · État : " + le.state + "<br>" + le.fact;
      } else {
        detail.innerHTML =
          "<strong>#" + el[0] + " " + le.name + " (" + el[1] + ")</strong> · Atomic mass: " + el[3] +
          " · State: " + le.state + "<br>" + le.fact;
      }
    }

    function render(filterText) {
      var q = (filterText || "").toLowerCase().trim();
      var useTable = trueLayout && !q;
      grid.classList.toggle("true-table", useTable);
      grid.innerHTML = "";
      elements.forEach(function (el) {
        var le = locEl(el);
        var hay = ("#" + el[0] + " " + el[1] + " " + el[2] + " " + le.name + " " + el[4] + " " + le.cat + " " + le.state + " " + le.fact).toLowerCase();
        if (q && hay.indexOf(q) === -1) return;
        var b = document.createElement("button");
        b.type = "button";
        b.className = "el-tile fam-" + el[4];
        if (useTable) {
          var pos = iupacPos(el[0]);
          b.style.gridRow = String(pos[0]);
          b.style.gridColumn = String(pos[1]);
        }
        b.innerHTML =
          '<span class="el-num">' + el[0] + '</span>' +
          '<span class="el-sym">' + el[1] + '</span>' +
          '<span class="el-name">' + le.name + '</span>';
        b.addEventListener("click", function () {
          if (quizTarget) {
            var qle = locEl(quizTarget);
            if (el[0] === quizTarget[0]) {
              detail.innerHTML = (isFr() ? "🎉 <strong>OUI ! C'est " : "🎉 <strong>YES! It's ") + le.name + " (" + el[1] + ", #" + el[0] + ") !</strong> " + le.fact;
              quizTarget = null;
            } else {
              detail.innerHTML = (isFr() ? "😅 Ça, c'est " : "😅 That's ") + le.name + " (" + el[1] + "). " + (isFr() ? "Continue de chercher ! <strong>Indice :</strong> " : "Keep looking! <strong>Clue:</strong> ") + qle.fact;
            }
            return;
          }
          grid.querySelectorAll(".el-tile").forEach(function (x) { x.classList.remove("selected"); });
          b.classList.add("selected");
          showDetail(el);
        });
        grid.appendChild(b);
      });
    }
    document.addEventListener("hoddernet:langchange", function () { render(search.value); });

    if (layoutBtn) {
      layoutBtn.addEventListener("click", function () {
        trueLayout = !trueLayout;
        layoutBtn.textContent = trueLayout ? "📋 Compact Grid" : "🗺️ 18-Col View";
        if (trueLayout) search.value = "";
        render(search.value);
      });
    }

    search.addEventListener("input", function () { quizTarget = null; render(search.value); });
    quizBtn.addEventListener("click", function () {
      search.value = "";
      render("");
      quizTarget = elements[Math.floor(Math.random() * elements.length)];
      detail.innerHTML = "🎯 <strong>MYSTERY ELEMENT:</strong> Click the element that matches this clue:<br><em>\"" + quizTarget[6] + "\"</em>";
    });
    render("");

    /* Atom Builder (Protons 1..18, Neutrons 0..22, Electrons 0..18) */
    var acv = document.getElementById("atom-canvas");
    var aread = document.getElementById("atom-readout");
    if (acv && aread) {
      var actx = acv.getContext("2d");
      var p = 6, n = 6, eCnt = 6, orbit = 0;

      function updateAtomReadout() {
        var el = elements[p - 1] || [p, "?", "Unknown", "", "", "", ""];
        var charge = p - eCnt;
        var chargeTxt = charge === 0 ? "⚖️ Neutral Atom" : (charge > 0 ? "➕ Positive Ion (+" + charge + ")" : "➖ Negative Ion (" + charge + ")");
        var s1 = Math.min(2, eCnt);
        var s2 = Math.min(8, Math.max(0, eCnt - 2));
        var s3 = Math.max(0, eCnt - 10);
        aread.innerHTML =
          "<strong>#" + p + " " + el[2] + " (" + el[1] + ")</strong> · Mass Number: <strong>" + (p + n) + "</strong> · " + chargeTxt +
          "<br>Protons: " + p + " · Neutrons: " + n + " · Electrons: " + eCnt + " (Shells: " + s1 + (s2 ? " · " + s2 : "") + (s3 ? " · " + s3 : "") + ")";
      }

      function drawAtom() {
        actx.clearRect(0, 0, acv.width, acv.height);
        var cx = acv.width / 2, cy = acv.height / 2;
        var shells = [
          { r: 48, count: Math.min(2, eCnt) },
          { r: 78, count: Math.min(8, Math.max(0, eCnt - 2)) },
          { r: 106, count: Math.max(0, eCnt - 10) }
        ];
        shells.forEach(function (sh, si) {
          if (!sh.count) return;
          actx.strokeStyle = "rgba(116,192,252,0.55)";
          actx.lineWidth = 2;
          actx.beginPath(); actx.arc(cx, cy, sh.r, 0, Math.PI * 2); actx.stroke();
          for (var i = 0; i < sh.count; i++) {
            var ang = orbit * (1 - si * 0.25) + (Math.PI * 2 * i) / sh.count;
            actx.fillStyle = "#339af0";
            actx.beginPath();
            actx.arc(cx + Math.cos(ang) * sh.r, cy + Math.sin(ang) * sh.r, 6, 0, Math.PI * 2);
            actx.fill();
          }
        });
        /* Nucleus cluster */
        var totalNuc = p + n;
        for (var k = 0; k < totalNuc; k++) {
          var a2 = k * 2.39996;
          var rad = Math.min(24, Math.sqrt(k) * 4.5);
          actx.fillStyle = k < p ? "#e03131" : "#adb5bd";
          actx.beginPath();
          actx.arc(cx + Math.cos(a2) * rad, cy + Math.sin(a2) * rad, 5, 0, Math.PI * 2);
          actx.fill();
        }
        orbit += 0.02;
        requestAnimationFrame(drawAtom);
      }

      document.querySelectorAll("[data-atom]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var op = btn.dataset.atom;
          if (op === "p+" && p < 18) p++;
          else if (op === "p-" && p > 1) p--;
          else if (op === "n+" && n < 22) n++;
          else if (op === "n-" && n > 0) n--;
          else if (op === "e+" && eCnt < 18) eCnt++;
          else if (op === "e-" && eCnt > 0) eCnt--;
          updateAtomReadout();
        });
      });
      document.querySelectorAll("[data-preset]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var parts = btn.dataset.preset.split(",").map(Number);
          p = parts[0]; n = parts[1]; eCnt = parts[2];
          updateAtomReadout();
        });
      });
      updateAtomReadout();
      drawAtom();
    }
  })();

  /* ---------- TOOL 2: Brick & Block Builder (Minecraft + LEGO grid) ---------- */
  (function () {
    var canvas = document.getElementById("blockcanvas");
    var palette = document.getElementById("block-palette");
    if (!canvas || !palette) return;
    var ctx = canvas.getContext("2d");
    var COLS = 16, ROWS = 11, CELL = 40;
    var showGrid = true;
    var board = [];
    for (var r = 0; r < ROWS; r++) {
      board[r] = [];
      for (var c = 0; c < COLS; c++) board[r][c] = null;
    }

    var blocks = [
      { id: "grass", label: "🌿 Grass", bg: "#5aa03c", top: "#6cc349", style: "mc" },
      { id: "dirt", label: "🟫 Dirt", bg: "#8b5a2b", dot: "#6b421f", style: "mc" },
      { id: "stone", label: "🪨 Stone", bg: "#868e96", dot: "#6c757d", style: "mc" },
      { id: "wood", label: "🪵 Oak", bg: "#b07d4f", dot: "#8c5e34", style: "mc" },
      { id: "water", label: "💧 Water", bg: "#339af0", top: "#74c0fc", style: "mc" },
      { id: "lava", label: "🌋 Lava", bg: "#f76707", dot: "#ffd43b", style: "mc" },
      { id: "diamond", label: "💎 Diamond", bg: "#868e96", ore: "#22d3ee", style: "ore" },
      { id: "redstone", label: "⚡ Redstone", bg: "#868e96", ore: "#ef4444", style: "ore" },
      { id: "gold", label: "🪙 Gold", bg: "#868e96", ore: "#facc15", style: "ore" },
      { id: "obsidian", label: "🖤 Obsidian", bg: "#1e1b4b", dot: "#4c1d95", style: "mc" },
      { id: "tnt", label: "🧨 TNT", bg: "#e03131", style: "tnt" },
      { id: "lego-red", label: "🧱 Red", bg: "#e03131", style: "lego" },
      { id: "lego-blue", label: "🧱 Blue", bg: "#1971c2", style: "lego" },
      { id: "lego-yellow", label: "🧱 Yellow", bg: "#f59f00", style: "lego", light: true },
      { id: "lego-white", label: "🧱 White", bg: "#f1f3f5", style: "lego", light: true },
      { id: "erase", label: "🧽 Erase", bg: "#dee2e6", style: "erase", light: true }
    ];
    var current = blocks[0];
    var painting = false;
    var erasing = false;
    var undoStack = [];
    var skies = [
      { label: "☀️ Sky: Day", bg: "#dff4ff" },
      { label: "🌌 Sky: Night", bg: "#1e1b4b" },
      { label: "🔥 Sky: Nether", bg: "#450a0a" }
    ];
    var skyIdx = 0;

    function snapshotBoard() {
      undoStack.push(board.map(function (row) { return row.slice(); }));
      if (undoStack.length > 20) undoStack.shift();
    }

    function drawBoard() {
      ctx.fillStyle = skies[skyIdx].bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      for (var r = 0; r < ROWS; r++) {
        for (var c = 0; c < COLS; c++) {
          var b = board[r][c];
          var x = c * CELL, y = r * CELL;
          if (b) {
            ctx.fillStyle = b.bg;
            ctx.fillRect(x, y, CELL, CELL);
            if (b.top) {
              ctx.fillStyle = b.top;
              ctx.fillRect(x, y, CELL, 11);
            }
            if (b.dot) {
              ctx.fillStyle = b.dot;
              ctx.fillRect(x + 6, y + 8, 7, 7);
              ctx.fillRect(x + 24, y + 22, 8, 8);
              ctx.fillRect(x + 12, y + 26, 6, 6);
            }
            if (b.style === "ore") {
              ctx.fillStyle = b.ore;
              ctx.fillRect(x + 7, y + 9, 8, 8);
              ctx.fillRect(x + 23, y + 14, 9, 7);
              ctx.fillRect(x + 13, y + 25, 8, 7);
            }
            if (b.style === "tnt") {
              ctx.fillStyle = "#fff";
              ctx.fillRect(x, y + 13, CELL, 14);
              ctx.fillStyle = "#111";
              ctx.font = "bold 12px monospace";
              ctx.textAlign = "center";
              ctx.fillText("TNT", x + CELL / 2, y + 24);
            }
            if (b.style === "lego") {
              ctx.fillStyle = "rgba(255,255,255,0.35)";
              ctx.beginPath(); ctx.arc(x + 12, y + 12, 6, 0, Math.PI * 2); ctx.fill();
              ctx.beginPath(); ctx.arc(x + 28, y + 12, 6, 0, Math.PI * 2); ctx.fill();
              ctx.beginPath(); ctx.arc(x + 12, y + 28, 6, 0, Math.PI * 2); ctx.fill();
              ctx.beginPath(); ctx.arc(x + 28, y + 28, 6, 0, Math.PI * 2); ctx.fill();
            }
            ctx.strokeStyle = "rgba(0,0,0,0.22)";
            ctx.strokeRect(x + 0.5, y + 0.5, CELL - 1, CELL - 1);
          } else if (showGrid) {
            ctx.strokeStyle = "rgba(25,113,194,0.16)";
            ctx.strokeRect(x + 0.5, y + 0.5, CELL - 1, CELL - 1);
          }
        }
      }
    }

    blocks.forEach(function (b, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "block-swatch" + (b.light ? " light-text" : "") + (idx === 0 ? " active" : "");
      btn.style.background = b.bg;
      btn.textContent = b.label;
      btn.addEventListener("click", function () {
        current = b;
        palette.querySelectorAll(".block-swatch").forEach(function (x) { x.classList.remove("active"); });
        btn.classList.add("active");
      });
      palette.appendChild(btn);
    });

    function paintAt(e, forceErase) {
      var rect = canvas.getBoundingClientRect();
      var src = e.touches ? e.touches[0] : e;
      var col = Math.floor(((src.clientX - rect.left) * (canvas.width / rect.width)) / CELL);
      var row = Math.floor(((src.clientY - rect.top) * (canvas.height / rect.height)) / CELL);
      if (row < 0 || row >= ROWS || col < 0 || col >= COLS) return;
      board[row][col] = (forceErase || current.id === "erase") ? null : current;
      drawBoard();
    }

    canvas.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    canvas.addEventListener("mousedown", function (e) {
      snapshotBoard();
      painting = true;
      erasing = e.button === 2;
      paintAt(e, erasing);
    });
    canvas.addEventListener("mousemove", function (e) { if (painting) paintAt(e, erasing); });
    window.addEventListener("mouseup", function () { painting = false; erasing = false; });
    canvas.addEventListener("touchstart", function (e) { snapshotBoard(); painting = true; paintAt(e, false); if (e.cancelable) e.preventDefault(); }, { passive: false });
    canvas.addEventListener("touchmove", function (e) { if (painting) paintAt(e, false); if (e.cancelable) e.preventDefault(); }, { passive: false });
    canvas.addEventListener("touchend", function () { painting = false; });

    var undoBtnB = document.getElementById("blocks-undo");
    if (undoBtnB) {
      undoBtnB.addEventListener("click", function () {
        if (!undoStack.length) return;
        board = undoStack.pop();
        drawBoard();
      });
    }
    var skyBtnB = document.getElementById("blocks-sky");
    if (skyBtnB) {
      skyBtnB.addEventListener("click", function () {
        skyIdx = (skyIdx + 1) % skies.length;
        skyBtnB.textContent = skies[skyIdx].label;
        drawBoard();
      });
    }
    function setBlock(r, c, id) {
      if (r >= 0 && r < ROWS && c >= 0 && c < COLS && blockById[id]) board[r][c] = blockById[id];
    }
    var treeBtn = document.getElementById("blocks-stamp-tree");
    if (treeBtn) {
      treeBtn.addEventListener("click", function () {
        snapshotBoard();
        var col = Math.floor(Math.random() * 12) + 2;
        setBlock(10, col, "grass"); setBlock(9, col, "wood"); setBlock(8, col, "wood"); setBlock(7, col, "wood");
        setBlock(6, col - 1, "grass"); setBlock(6, col, "grass"); setBlock(6, col + 1, "grass");
        setBlock(5, col, "grass");
        drawBoard();
      });
    }
    var houseBtn = document.getElementById("blocks-stamp-house");
    if (houseBtn) {
      houseBtn.addEventListener("click", function () {
        snapshotBoard();
        var col = 5;
        for (var c = col; c < col + 6; c++) setBlock(10, c, "stone");
        for (var r = 7; r <= 9; r++) { setBlock(r, col, "wood"); setBlock(r, col + 5, "wood"); }
        for (var c2 = col - 1; c2 <= col + 6; c2++) setBlock(6, c2, "lego-red");
        for (var c3 = col; c3 <= col + 5; c3++) setBlock(5, c3, "lego-red");
        setBlock(8, col + 2, "water"); setBlock(8, col + 3, "water");
        drawBoard();
      });
    }

    document.getElementById("blocks-grid-toggle").addEventListener("click", function () { showGrid = !showGrid; drawBoard(); });
    document.getElementById("blocks-clear").addEventListener("click", function () {
      snapshotBoard();
      for (var r = 0; r < ROWS; r++) for (var c = 0; c < COLS; c++) board[r][c] = null;
      drawBoard();
    });
    document.getElementById("blocks-save").addEventListener("click", function () {
      var a = document.createElement("a");
      a.download = "my-hoddernet-build.png";
      a.href = canvas.toDataURL("image/png");
      a.click();
    });

    /* Save / Load localStorage build slots */
    var slotSel = document.getElementById("blocks-slot");
    var slotMsg = document.getElementById("blocks-slot-msg");
    var blockById = {};
    blocks.forEach(function (b) { blockById[b.id] = b; });

    document.getElementById("blocks-slot-save").addEventListener("click", function () {
      var slot = slotSel ? slotSel.value : "1";
      var compact = board.map(function (row) { return row.map(function (cell) { return cell ? cell.id : ""; }); });
      try {
        localStorage.setItem("hoddernet-brick-slot-" + slot, JSON.stringify(compact));
        if (slotMsg) slotMsg.textContent = "✅ Saved build to Slot " + slot + "!";
      } catch (e) {
        if (slotMsg) slotMsg.textContent = "⚠️ Could not save slot in this browser mode.";
      }
    });
    document.getElementById("blocks-slot-load").addEventListener("click", function () {
      var slot = slotSel ? slotSel.value : "1";
      try {
        var raw = JSON.parse(localStorage.getItem("hoddernet-brick-slot-" + slot));
        if (!Array.isArray(raw)) {
          if (slotMsg) slotMsg.textContent = "📭 Slot " + slot + " is empty — build something and save it first!";
          return;
        }
        for (var r = 0; r < ROWS; r++) {
          for (var c = 0; c < COLS; c++) {
            var id = raw[r] && raw[r][c];
            board[r][c] = id && blockById[id] ? blockById[id] : null;
          }
        }
        drawBoard();
        if (slotMsg) slotMsg.textContent = "📤 Loaded build from Slot " + slot + "!";
      } catch (e) {
        if (slotMsg) slotMsg.textContent = "⚠️ Could not load Slot " + slot + ".";
      }
    });
    drawBoard();
  })();

  /* ---------- TOOL 3: Wild Fact Machine (powered by assets/facts-data.js + category filter + search) ---------- */
  (function () {
    var box = document.getElementById("fact-machine-box");
    var nextBtn = document.getElementById("fact-next-btn");
    var favBtn = document.getElementById("fact-fav-btn");
    var catBar = document.getElementById("fact-cat-bar");
    var counterEl = document.getElementById("fact-counter");
    var searchEl = document.getElementById("fact-search");
    if (!box || !nextBtn) return;

    var FAV_FACTS_KEY = "hoddernet-fav-facts";
    var facts = Array.isArray(window.HODDERNET_FACTS) ? window.HODDERNET_FACTS : [];
    var activeCat = "All";
    var deck = [];
    var deckPos = 0;
    var currentItem = null;

    function loadFavFacts() {
      try {
        var r = JSON.parse(localStorage.getItem(FAV_FACTS_KEY));
        return Array.isArray(r) ? r : [];
      } catch (e) { return []; }
    }
    function saveFavFacts(list) {
      try { localStorage.setItem(FAV_FACTS_KEY, JSON.stringify(list)); } catch (e) { /* ignore */ }
    }

    function shuffle(arr) {
      var a = arr.slice();
      for (var i = a.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = a[i]; a[i] = a[j]; a[j] = t;
      }
      return a;
    }

    function updateFavPillLabel() {
      var savedPill = catBar && catBar.querySelector('[data-fcat="Saved"]');
      if (savedPill) savedPill.textContent = "❤️ Saved (" + loadFavFacts().length + ")";
    }

    function updateFavBtn() {
      if (!favBtn || !currentItem) return;
      var saved = loadFavFacts().indexOf(currentItem[1]) !== -1;
      favBtn.textContent = saved ? "❤️ Saved!" : "🤍 Save Fact";
    }

    function buildDeck() {
      var q = searchEl ? searchEl.value.toLowerCase().trim() : "";
      var savedList = activeCat === "Saved" ? loadFavFacts() : null;
      var pool = facts.filter(function (f) {
        var matchCat = activeCat === "All"
          || (activeCat === "Saved" ? savedList.indexOf(f[1]) !== -1 : f[0] === activeCat);
        var matchQ = !q || f[1].toLowerCase().indexOf(q) !== -1 || f[0].toLowerCase().indexOf(q) !== -1;
        return matchCat && matchQ;
      });
      deck = shuffle(pool);
      deckPos = 0;
    }

    function showNext() {
      if (!deck.length) {
        currentItem = null;
        box.innerHTML = '<span class="fact-cat-tag">🔍 No matches</span><div>' +
          (activeCat === "Saved" ? "No saved facts yet — click 🤍 Save Fact on any fact you love!" : "No facts matched that search — try another keyword or pick All!") +
          '</div>';
        if (counterEl) counterEl.textContent = "0 matches (" + facts.length + " total)";
        return;
      }
      if (deckPos >= deck.length) buildDeck();
      currentItem = deck[deckPos++];
      box.innerHTML = '<span class="fact-cat-tag">' + currentItem[0] + '</span><div>' + currentItem[1] + '</div>';
      if (counterEl) counterEl.textContent = "Fact " + deckPos + " of " + deck.length + " (" + facts.length + " total!)";
      updateFavBtn();
    }

    if (favBtn) {
      favBtn.addEventListener("click", function () {
        if (!currentItem) return;
        var list = loadFavFacts();
        var i = list.indexOf(currentItem[1]);
        if (i === -1) list.push(currentItem[1]);
        else list.splice(i, 1);
        saveFavFacts(list);
        updateFavBtn();
        updateFavPillLabel();
      });
    }

    if (catBar) {
      var cats = ["All", "Saved", "⚛️ Chemistry", "⛏️ Minecraft", "🧱 LEGO", "🏛️ History", "🌌 Space", "⚡ Tech & Codes", "🦕 Science"];
      cats.forEach(function (c) {
        var b = document.createElement("button");
        b.type = "button";
        b.dataset.fcat = c;
        b.className = "game-pill" + (c === "All" ? " active" : "");
        b.textContent = c === "All" ? "✨ All (" + facts.length + ")" : (c === "Saved" ? "❤️ Saved (" + loadFavFacts().length + ")" : c);
        b.addEventListener("click", function () {
          activeCat = c;
          catBar.querySelectorAll(".game-pill").forEach(function (x) { x.classList.remove("active"); });
          b.classList.add("active");
          buildDeck();
          showNext();
        });
        catBar.appendChild(b);
      });
    }

    if (searchEl) {
      searchEl.addEventListener("input", function () {
        buildDeck();
        showNext();
      });
    }

    nextBtn.addEventListener("click", function () {
      try {
        var c = Number(localStorage.getItem(FACTS_COUNT_KEY) || "0") + 1;
        localStorage.setItem(FACTS_COUNT_KEY, String(c));
      } catch (e) { /* ignore */ }
      showNext();
    });
    buildDeck();
    showNext();
  })();

  /* ---------- TOOL 3A: HodderNet Trivia Boss Battle ---------- */
  (function () {
    var hud = document.getElementById("trivia-hud");
    var qEl = document.getElementById("trivia-q");
    var optsEl = document.getElementById("trivia-opts");
    var stEl = document.getElementById("trivia-status");
    var restartBtn = document.getElementById("trivia-restart");
    if (!hud || !qEl) return;

    function getBank() {
      if (isFr() && Array.isArray(window.HODDERNET_QUIZZES_FR) && window.HODDERNET_QUIZZES_FR.length) {
        return window.HODDERNET_QUIZZES_FR;
      }
      return Array.isArray(window.HODDERNET_QUIZZES) ? window.HODDERNET_QUIZZES : [];
    }
    var BEST_KEY = "hoddernet-trivia-best";
    var best = 0;
    try { best = Number(localStorage.getItem(BEST_KEY) || "0"); } catch (e) { /* ignore */ }
    var hearts = 3, streak = 0, busy = false, lastIdx = -1;

    function updateHud() {
      var h = "";
      for (var i = 0; i < 3; i++) h += i < hearts ? "❤️" : "🖤";
      hud.textContent = isFr()
        ? (h + "   ·   🔥 Série : " + streak + "   ·   🏆 Record : " + best)
        : (h + "   ·   🔥 Streak: " + streak + "   ·   🏆 Best: " + best);
    }

    function nextQ() {
      var bank = getBank();
      if (!bank.length) return;
      busy = false;
      var idx;
      do { idx = Math.floor(Math.random() * bank.length); } while (idx === lastIdx && bank.length > 1);
      lastIdx = idx;
      var item = bank[idx];
      qEl.innerHTML = '<span class="fact-cat-tag" style="margin-bottom:6px">' + item.site + '</span><div>' + item.q + '</div>';
      optsEl.innerHTML = "";
      var order = item.opts.map(function (t, i) { return { t: t, ok: i === item.ans }; });
      order.sort(function () { return Math.random() - 0.5; });
      order.forEach(function (o) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "quiz-opt";
        b.textContent = o.t;
        b.addEventListener("click", function () {
          if (busy) return;
          busy = true;
          optsEl.querySelectorAll(".quiz-opt").forEach(function (x) { x.disabled = true; });
          if (o.ok) {
            b.classList.add("correct");
            streak++;
            if (streak > best) {
              best = streak;
              try { localStorage.setItem(BEST_KEY, String(best)); } catch (e) { /* ignore */ }
            }
            stEl.textContent = isFr()
              ? ("⭐ Bravo ! Série : " + streak + (streak % 5 === 0 ? " 🔥 COMBO DE BOSS !" : ""))
              : ("⭐ Correct! Streak: " + streak + (streak % 5 === 0 ? " 🔥 BOSS COMBO!" : ""));
            updateHud();
            setTimeout(nextQ, 900);
          } else {
            b.classList.add("wrong");
            hearts--;
            stEl.textContent = (isFr() ? "😅 La réponse était : " : "😅 Answer was: ") + item.opts[item.ans];
            updateHud();
            if (hearts <= 0) {
              stEl.textContent = isFr()
                ? ("💥 Partie terminée ! Série finale : " + streak + " (Record : " + best + "). Réponse : " + item.opts[item.ans])
                : ("💥 Game Over! Final Streak: " + streak + " (Best: " + best + "). Answer was: " + item.opts[item.ans]);
              restartBtn.hidden = false;
            } else {
              setTimeout(nextQ, 1300);
            }
          }
        });
        optsEl.appendChild(b);
      });
      updateHud();
    }

    restartBtn.addEventListener("click", function () {
      hearts = 3; streak = 0; restartBtn.hidden = true; stEl.textContent = "";
      nextQ();
    });
    document.addEventListener("hoddernet:langchange", function () { updateHud(); nextQ(); });
    nextQ();
  })();

  /* ---------- TOOL 3C: The Great HodderNet Scavenger Hunt (10 Clues) ---------- */
  (function () {
    var listEl = document.getElementById("hunt-list");
    var progEl = document.getElementById("hunt-progress");
    if (!listEl || !progEl) return;

    var clues = [
      { id: 1, clue: "Which metal melts right in the palm of your hand at 29.8°C? (Type its name or symbol!)", clueFr: "Quel métal fond directement dans la paume de ta main à 29,8 °C ? (Écris son nom ou son symbole !)", site: "sites/periodic-elements/index.html", siteLabel: "⚛️ Extreme Elements", siteLabelFr: "⚛️ Éléments extrêmes", accept: ["GALLIUM", "GA"] },
      { id: 2, clue: "In Ancient Egypt's Deep Dive, which queen lived closer to the iPhone than to the Great Pyramid?", clueFr: "Dans la Plongée géniale de l'Égypte ancienne, quelle reine a vécu plus près du iPhone que de la Grande Pyramide ?", site: "sites/ancient-egypt/index.html", siteLabel: "🐫 Ancient Egypt", siteLabelFr: "🐫 Égypte ancienne", accept: ["CLEOPATRA", "CLEOPATRE", "CLÉOPÂTRE"] },
      { id: 3, clue: "Which NASA spacecraft carried three aluminium LEGO minifigures all the way to Jupiter?", clueFr: "Quelle sonde spatiale de la NASA a transporté trois figurines LEGO en aluminium jusqu'à Jupiter ?", site: "sites/lego-engineering/index.html", siteLabel: "🧱 LEGO & Engineering", siteLabelFr: "🧱 LEGO et ingénierie", accept: ["JUNO"] },
      { id: 4, clue: "Which volcanic igneous rock is so packed with gas bubbles that it FLOATS on water?", clueFr: "Quelle roche volcanique est tellement remplie de bulles de gaz qu'elle FLOTTE sur l'eau ?", site: "sites/rocks-minerals/index.html", siteLabel: "💎 Rocks & Minerals", siteLabelFr: "💎 Roches et minéraux", accept: ["PUMICE", "PONCE", "PIERRE PONCE"] },
      { id: 5, clue: "What power of 2 is the max item stack size in Minecraft (2⁶)?", clueFr: "Quelle puissance de 2 est la taille maximale d'une pile d'objets dans Minecraft (2⁶) ?", site: "sites/number-sequences/index.html", siteLabel: "🧩 Pattern Cracker", siteLabelFr: "🧩 Suites logiques", accept: ["64"] },
      { id: 6, clue: "What is the name of the volcanic island that rose out of the sea near Iceland in 1963?", clueFr: "Quel est le nom de l'île volcanique qui a surgi de la mer près de l'Islande en 1963 ?", site: "sites/volcanoes/index.html", siteLabel: "🌋 Volcanoes", siteLabelFr: "🌋 Volcans", accept: ["SURTSEY"] },
      { id: 7, clue: "Which amazing Australian bird on the 10-cent coin can mimic chainsaws and cameras?", clueFr: "Quel oiseau australien incroyable sur la pièce de 10 cents peut imiter des tronçonneuses et des caméras ?", site: "sites/australia/index.html", siteLabel: "🦘 Australia", siteLabelFr: "🦘 Australie", accept: ["LYREBIRD", "SUPERB LYREBIRD", "OISEAU-LYRE", "OISEAU LYRE"] },
      { id: 8, clue: "Which Greek librarian measured Earth's circumference in 240 BCE using two sticks and shadows?", clueFr: "Quel bibliothécaire grec a mesuré la circonférence de la Terre en 240 av. J.-C. avec deux bâtons et des ombres ?", site: "sites/ancient-greece/index.html", siteLabel: "🏺 Ancient Greece", siteLabelFr: "🏺 Grèce antique", accept: ["ERATOSTHENES", "ERATOSTHENE", "ÉRATOSTHÈNE"] },
      { id: 9, clue: "Which universal logic gate can be used alone to build EVERY other computer logic gate?", clueFr: "Quelle porte logique universelle peut à elle seule bâtir TOUTES les autres portes d'un ordinateur ?", site: "sites/redstone-logic/index.html", siteLabel: "⚡ Logic Gates", siteLabelFr: "⚡ Portes logiques", accept: ["NAND", "NAND GATE", "NON-ET", "NON ET"] },
      { id: 10, clue: "What World War II cipher machine had over 158 quintillion settings?", clueFr: "Quelle machine de chiffrement de la Seconde Guerre mondiale avait plus de 158 trillions de réglages ?", site: "sites/world-war-codebreakers/index.html", siteLabel: "🔐 Secret Codes", siteLabelFr: "🔐 Codes secrets", accept: ["ENIGMA", "ENIGMA MACHINE"] }
    ];

    var solved = {};
    try { solved = JSON.parse(localStorage.getItem(HUNT_KEY)) || {}; } catch (e) { solved = {}; }

    function renderHunt() {
      var fr = isFr();
      var cnt = clues.filter(function (c) { return solved[c.id]; }).length;
      progEl.textContent = cnt === clues.length
        ? (fr ? "👑 MAÎTRE DÉTECTIVE ! Les 10 / 10 indices de la chasse au trésor sont résolus !" : "👑 MASTER DETECTIVE! All 10 / 10 Scavenger Hunt Clues Cracked!")
        : (fr ? "🔍 Indices résolus : " : "🔍 Clues Solved: ") + cnt + " / " + clues.length;
      listEl.innerHTML = "";
      clues.forEach(function (c) {
        var row = document.createElement("div");
        row.className = "fact";
        var isDone = !!solved[c.id];
        var lbl = fr ? c.siteLabelFr : c.siteLabel;
        row.innerHTML =
          "<strong>" + (fr ? "Indice #" : "Clue #") + c.id + (isDone ? (fr ? " ✅ RÉSOLU !" : " ✅ SOLVED!") : "") + "</strong> — " + (fr ? c.clueFr : c.clue) +
          ' <a href="' + c.site + '" style="font-weight:bold;color:var(--blue-dark)">(' + lbl + ')</a>';
        if (!isDone) {
          var form = document.createElement("form");
          form.style.cssText = "display:flex;gap:6px;margin-top:8px;flex-wrap:wrap";
          var inp = document.createElement("input");
          inp.type = "text";
          inp.placeholder = fr ? "Écris ta réponse..." : "Type answer...";
          inp.className = "mini-select";
          inp.style.flex = "1";
          var btn = document.createElement("button");
          btn.type = "submit";
          btn.className = "mini-btn";
          btn.textContent = fr ? "🔎 Vérifier" : "🔎 Check";
          var msg = document.createElement("span");
          msg.style.cssText = "font-size:0.85rem;font-weight:bold;align-self:center;color:var(--red)";
          form.addEventListener("submit", function (e) {
            e.preventDefault();
            var val = inp.value.trim().toUpperCase();
            if (c.accept.indexOf(val) !== -1) {
              solved[c.id] = true;
              try { localStorage.setItem(HUNT_KEY, JSON.stringify(solved)); } catch (err) { /* ignore */ }
              renderHunt();
            } else {
              msg.textContent = fr ? ("Pas tout à fait — visite " + lbl + " pour trouver l'indice !") : ("Not quite — visit " + lbl + " to find the clue!");
            }
          });
          form.appendChild(inp); form.appendChild(btn); form.appendChild(msg);
          row.appendChild(form);
        }
        listEl.appendChild(row);
      });
    }
    document.addEventListener("hoddernet:langchange", renderHunt);
    renderHunt();
  })();

  /* ---------- TOOL 3D: My Discovery Notebook (localStorage) ---------- */
  (function () {
    var NB_KEY = "hoddernet-notebook";
    var form = document.getElementById("nb-form");
    var list = document.getElementById("nb-list");
    if (!form || !list) return;

    function readNotes() {
      try { return JSON.parse(localStorage.getItem(NB_KEY)) || []; } catch (e) { return []; }
    }
    function writeNotes(arr) {
      try { localStorage.setItem(NB_KEY, JSON.stringify(arr)); } catch (e) { /* ignore */ }
    }
    function render() {
      var notes = readNotes();
      list.innerHTML = "";
      if (!notes.length) {
        list.innerHTML = '<div class="msg"><i>No discoveries logged yet — write your first science note or LEGO idea above! 📓</i></div>';
        return;
      }
      notes.slice().reverse().forEach(function (n, rIdx) {
        var origIdx = notes.length - 1 - rIdx;
        var d = document.createElement("div");
        d.className = "msg";
        var head = document.createElement("div");
        head.className = "msg-head";
        var left = document.createElement("div");
        var t = document.createElement("span"); t.className = "who"; t.textContent = n.title;
        var w = document.createElement("span"); w.className = "when"; w.textContent = " · " + n.when;
        left.appendChild(t); left.appendChild(w);
        var del = document.createElement("button");
        del.type = "button"; del.className = "msg-del"; del.textContent = "🗑️";
        del.setAttribute("aria-label", "Delete note");
        del.addEventListener("click", function () {
          var arr = readNotes(); arr.splice(origIdx, 1); writeNotes(arr); render();
        });
        head.appendChild(left); head.appendChild(del);
        var body = document.createElement("div");
        body.style.whiteSpace = "pre-wrap";
        body.textContent = n.body;
        d.appendChild(head); d.appendChild(body);
        list.appendChild(d);
      });
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var title = document.getElementById("nb-title").value.trim();
      var body = document.getElementById("nb-body").value.trim();
      if (!title || !body) return;
      var notes = readNotes();
      notes.push({ title: title, body: body, when: new Date().toLocaleDateString() });
      writeNotes(notes);
      document.getElementById("nb-title").value = "";
      document.getElementById("nb-body").value = "";
      render();
    });
    render();
  })();

  /* ---------- TOOL 3B: Morse Code Translator & Beeper ---------- */
  (function () {
    var inp = document.getElementById("morse-input");
    var out = document.getElementById("morse-output");
    var playBtn = document.getElementById("morse-play");
    var stopBtn = document.getElementById("morse-stop");
    var lamp = document.getElementById("morse-lamp");
    if (!inp || !out) return;

    var MAP = {
      A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.", G: "--.", H: "....",
      I: "..", J: ".---", K: "-.-", L: ".-..", M: "--", N: "-.", O: "---", P: ".--.",
      Q: "--.-", R: ".-.", S: "...", T: "-", U: "..-", V: "...-", W: ".--", X: "-..-",
      Y: "-.--", Z: "--..",
      "0": "-----", "1": ".----", "2": "..---", "3": "...--", "4": "....-",
      "5": ".....", "6": "-....", "7": "--...", "8": "---..", "9": "----."
    };

    var timers = [];
    var audioCtx = null;

    function stopPlayback() {
      timers.forEach(function (id) { clearTimeout(id); });
      timers = [];
      lamp.classList.remove("lit");
      lamp.textContent = "⚫ Signal Off";
    }

    function translate(text) {
      return text.toUpperCase().split("").map(function (ch) {
        if (ch === " ") return "/";
        return MAP[ch] ? MAP[ch].replace(/\./g, "·").replace(/-/g, "−") : "";
      }).filter(Boolean).join(" ");
    }

    function beep(durationMs) {
      try {
        var Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        if (!audioCtx) {
          try { audioCtx = new Ctx({ latencyHint: "interactive" }); } catch (e) { audioCtx = new Ctx(); }
        }
        if (audioCtx.state === "suspended") audioCtx.resume();
        var osc = audioCtx.createOscillator();
        var gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.value = 680;
        gain.gain.setValueAtTime(0.14, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + durationMs / 1000);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + durationMs / 1000 + 0.02);
      } catch (e) { /* ignore */ }
    }

    function update() {
      out.textContent = translate(inp.value) || "Type letters or numbers above!";
    }

    inp.addEventListener("input", update);
    stopBtn.addEventListener("click", stopPlayback);
    playBtn.addEventListener("click", function () {
      stopPlayback();
      var code = translate(inp.value);
      var unit = 95;
      var t = 0;
      for (var i = 0; i < code.length; i++) {
        var sym = code[i];
        if (sym === "·" || sym === "−") {
          var dur = sym === "·" ? unit : unit * 3;
          (function (startAt, d, label) {
            timers.push(setTimeout(function () {
              lamp.classList.add("lit");
              lamp.textContent = label;
              beep(d);
            }, startAt));
            timers.push(setTimeout(function () {
              lamp.classList.remove("lit");
              lamp.textContent = "⚫ Signal Off";
            }, startAt + d));
          })(t, dur, sym === "·" ? "💡 DOT (·)" : "💡 DASH (−)");
          t += dur + unit;
        } else if (sym === " ") {
          t += unit * 2;
        } else if (sym === "/") {
          t += unit * 4;
        }
      }
    });
    update();
  })();

  /* ---------- TOOL 4: Quest Focus Timer ---------- */
  (function () {
    var readout = document.getElementById("timer-readout");
    var bar = document.getElementById("timer-bar");
    var startBtn = document.getElementById("timer-start");
    var resetBtn = document.getElementById("timer-reset");
    var soundBtn = document.getElementById("timer-sound");
    var statusEl = document.getElementById("timer-status");
    var presets = document.getElementById("timer-presets");
    var questInput = document.getElementById("timer-quest");
    if (!readout) return;

    var totalSec = 600, remainSec = 600, running = false, intervalId = null, soundOn = true;

    var timerAudioCtx = null;
    function chime() {
      if (!soundOn) return;
      try {
        var Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        if (!timerAudioCtx) {
          try { timerAudioCtx = new Ctx({ latencyHint: "interactive" }); } catch (e) { timerAudioCtx = new Ctx(); }
        }
        if (timerAudioCtx.state === "suspended") timerAudioCtx.resume();
        var ctx = timerAudioCtx;
        [523.25, 659.25, 783.99].forEach(function (freq, i) {
          var osc = ctx.createOscillator();
          var gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.value = freq;
          gain.gain.setValueAtTime(0.12, ctx.currentTime + i * 0.16);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.16 + 0.4);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(ctx.currentTime + i * 0.16);
          osc.stop(ctx.currentTime + i * 0.16 + 0.42);
        });
      } catch (e) { /* ignore */ }
    }

    function render() {
      var m = Math.floor(remainSec / 60);
      var s = remainSec % 60;
      readout.textContent = (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
      bar.style.width = Math.max(0, Math.round((remainSec / Math.max(1, totalSec)) * 100)) + "%";
    }

    function stop() {
      running = false;
      if (intervalId) { clearInterval(intervalId); intervalId = null; }
      startBtn.textContent = "▶️ Start Quest";
    }

    startBtn.addEventListener("click", function () {
      if (running) {
        stop();
        statusEl.textContent = "⏸️ Paused — ready whenever you are!";
        return;
      }
      if (remainSec <= 0) remainSec = totalSec;
      running = true;
      startBtn.textContent = "⏸️ Pause";
      var q = questInput.value.trim();
      statusEl.textContent = q ? "🚀 Quest active: " + q : "🚀 Quest in progress!";
      intervalId = setInterval(function () {
        remainSec--;
        render();
        if (remainSec <= 0) {
          stop();
          chime();
          var doneQ = questInput.value.trim();
          statusEl.textContent = "🏆 Quest complete" + (doneQ ? ": " + doneQ : "") + "! Awesome focus!";
        }
      }, 1000);
    });

    resetBtn.addEventListener("click", function () {
      stop();
      remainSec = totalSec;
      statusEl.textContent = "";
      render();
    });

    soundBtn.addEventListener("click", function () {
      soundOn = !soundOn;
      soundBtn.setAttribute("aria-pressed", soundOn ? "true" : "false");
      soundBtn.textContent = soundOn ? "🔔 Chime: ON" : "🔕 Chime: OFF";
    });

    presets.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-mins]");
      if (!btn) return;
      stop();
      presets.querySelectorAll("[data-mins]").forEach(function (x) { x.classList.remove("active"); });
      btn.classList.add("active");
      totalSec = Number(btn.dataset.mins) * 60;
      remainSec = totalSec;
      statusEl.textContent = "";
      render();
    });
    render();
  })();

  /* ---------- TOOL 5: Calculator ---------- */
  (function () {
    var modal = document.getElementById("modal-calc");
    var display = document.getElementById("calc-display");
    var grid = document.getElementById("calc-grid");
    var justEvaluated = false;
    var keys = [
      "C", "⌫", "(", ")",
      "7", "8", "9", "÷",
      "4", "5", "6", "×",
      "1", "2", "3", "-",
      "0", ".", "±", "+",
      "="
    ];

    function handleKey(k) {
      var v = display.value;
      if (v === "Hmm?") { v = "0"; justEvaluated = false; }
      if (k === "C") { display.value = "0"; justEvaluated = false; return; }
      if (k === "⌫") { display.value = v.length > 1 ? v.slice(0, -1) : "0"; justEvaluated = false; return; }
      if (k === "±") { if (v !== "0") display.value = v.charAt(0) === "-" ? v.slice(1) : "-" + v; return; }
      if (k === "=") {
        try {
          var expr = v.replace(/÷/g, "/").replace(/×/g, "*");
          if (/^[0-9+\-*/(). ]+$/.test(expr)) {
            var result = Function('"use strict";return (' + expr + ')')();
            display.value = (result === undefined || isNaN(result) || !isFinite(result))
              ? "Hmm?" : String(Math.round(result * 1e6) / 1e6);
            justEvaluated = true;
          } else { display.value = "Hmm?"; }
        } catch (err) { display.value = "Hmm?"; }
        return;
      }
      var isOp = "÷×-+".indexOf(k) !== -1;
      if (justEvaluated) {
        display.value = isOp ? v + k : (k === "." ? "0." : k);
        justEvaluated = false;
        return;
      }
      if (v === "0" && !isOp && k !== "." && k !== ")") display.value = k;
      else display.value = v + k;
    }

    keys.forEach(function (k) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = k;
      if ("÷×-+".indexOf(k) !== -1) b.className = "op";
      if (k === "=") b.className = "eq";
      b.addEventListener("click", function () { handleKey(k); });
      grid.appendChild(b);
    });

  document.addEventListener("keydown", function (e) {
      if (!modal.classList.contains("open")) return;
      if (e.key >= "0" && e.key <= "9") { handleKey(e.key); e.preventDefault(); }
      else if (e.key === "+" || e.key === "-" || e.key === "." || e.key === "(" || e.key === ")") { handleKey(e.key); e.preventDefault(); }
      else if (e.key === "*") { handleKey("×"); e.preventDefault(); }
      else if (e.key === "/") { handleKey("÷"); e.preventDefault(); }
      else if (e.key === "Enter" || e.key === "=") { handleKey("="); e.preventDefault(); }
      else if (e.key === "Backspace") { handleKey("⌫"); e.preventDefault(); }
      else if (e.key === "c" || e.key === "C") { handleKey("C"); e.preventDefault(); }
    });
  })();

  /* ---------- TOOL 6: Message Box ---------- */
  (function () {
    var KEY = "hoddernet-messages";
    var list = document.getElementById("msglist");
    var form = document.getElementById("msgform");
    function readMsgs() {
      try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; }
    }
    function writeMsgs(msgs) {
      try { localStorage.setItem(KEY, JSON.stringify(msgs)); } catch (e) { /* ignore */ }
    }
    function load() {
      var msgs = readMsgs();
      list.innerHTML = "";
      if (!msgs.length) {
        var empty = document.createElement("div");
        empty.className = "msg";
        empty.innerHTML = "<i>No messages yet — be the first to leave one! 💌</i>";
        list.appendChild(empty);
        return;
      }
      msgs.slice().reverse().forEach(function (m, revIdx) {
        var origIdx = msgs.length - 1 - revIdx;
        var d = document.createElement("div");
        d.className = "msg";
        var head = document.createElement("div");
        head.className = "msg-head";
        var left = document.createElement("div");
        var who = document.createElement("span");
        who.className = "who";
        who.textContent = m.who || "Anonymous friend";
        var when = document.createElement("span");
        when.className = "when";
        when.textContent = " · " + m.when;
        left.appendChild(who); left.appendChild(when);
        var del = document.createElement("button");
        del.type = "button"; del.className = "msg-del"; del.title = "Delete message";
        del.setAttribute("aria-label", "Delete message"); del.textContent = "🗑️";
        del.addEventListener("click", function () {
          var updated = readMsgs(); updated.splice(origIdx, 1); writeMsgs(updated); load();
        });
        head.appendChild(left); head.appendChild(del);
        var body = document.createElement("div");
        body.textContent = m.text;
        d.appendChild(head); d.appendChild(body);
        list.appendChild(d);
      });
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var who = document.getElementById("msg-name").value.trim();
      var text = document.getElementById("msg-text").value.trim();
      if (!text) return;
      var msgs = readMsgs();
      msgs.push({ who: who, text: text, when: new Date().toLocaleDateString() });
      writeMsgs(msgs);
      document.getElementById("msg-text").value = "";
      load();
    });
    load();
  })();

  /* ---------- TOOL 7: Draw Pad ---------- */
  (function () {
    var canvas = document.getElementById("drawcanvas");
    var ctx = canvas.getContext("2d");
    var tools = document.getElementById("drawtools");
    var colors = ["#2b2b2b", "#e03131", "#f783ac", "#f59f00", "#ffd43b", "#2b8a3e", "#1971c2", "#7048e8"];
    var current = colors[0], brushSize = 6, drawing = false, history = [];

    function fillWhite() { ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, canvas.width, canvas.height); }
    function pushHistory() {
      try {
        history.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
        if (history.length > 15) history.shift();
      } catch (e) { /* ignore */ }
    }
    fillWhite();
    ctx.lineCap = "round"; ctx.lineJoin = "round";

    colors.forEach(function (c, i) {
      var s = document.createElement("button");
      s.type = "button"; s.className = "swatch" + (i === 0 ? " active" : ""); s.style.background = c;
      s.setAttribute("aria-label", "Color " + (i + 1));
      s.addEventListener("click", function () {
        current = c;
        tools.querySelectorAll(".swatch, [data-eraser]").forEach(function (x) { x.classList.remove("active"); });
        s.classList.add("active");
      });
      tools.appendChild(s);
    });
    var eraserBtn = document.createElement("button");
    eraserBtn.type = "button"; eraserBtn.className = "tool-chip"; eraserBtn.dataset.eraser = "1"; eraserBtn.textContent = "🧽 Eraser";
    eraserBtn.addEventListener("click", function () {
      current = "#ffffff";
      tools.querySelectorAll(".swatch").forEach(function (x) { x.classList.remove("active"); });
      eraserBtn.classList.add("active");
    });
    tools.appendChild(eraserBtn);

    [["S", 3], ["M", 7], ["L", 15]].forEach(function (pair, idx) {
      var sb = document.createElement("button");
      sb.type = "button"; sb.className = "tool-chip" + (idx === 1 ? " active" : ""); sb.dataset.size = String(pair[1]);
      sb.textContent = pair[0]; sb.title = "Brush size " + pair[0];
      sb.addEventListener("click", function () {
        brushSize = pair[1];
        tools.querySelectorAll("[data-size]").forEach(function (x) { x.classList.remove("active"); });
        sb.classList.add("active");
      });
      tools.appendChild(sb);
    });
    var undoBtn = document.createElement("button");
    undoBtn.type = "button"; undoBtn.className = "tool-chip"; undoBtn.textContent = "↩️ Undo";
    undoBtn.addEventListener("click", function () { if (history.length) ctx.putImageData(history.pop(), 0, 0); });
    tools.appendChild(undoBtn);
    var clearBtn = document.createElement("button");
    clearBtn.type = "button"; clearBtn.className = "tool-chip"; clearBtn.textContent = "🗑️ Clear";
    clearBtn.addEventListener("click", function () { pushHistory(); fillWhite(); });
    tools.appendChild(clearBtn);
    var saveBtn = document.createElement("button");
    saveBtn.type = "button"; saveBtn.className = "tool-chip"; saveBtn.textContent = "💾 Save";
    saveBtn.addEventListener("click", function () {
      var a = document.createElement("a"); a.download = "my-hoddernet-drawing.png"; a.href = canvas.toDataURL("image/png"); a.click();
    });
    tools.appendChild(saveBtn);

    function pos(e) {
      var r = canvas.getBoundingClientRect();
      var src = e.touches ? e.touches[0] : e;
      return { x: (src.clientX - r.left) * (canvas.width / r.width), y: (src.clientY - r.top) * (canvas.height / r.height) };
    }
    function start(e) {
      pushHistory(); drawing = true; var p = pos(e);
      ctx.beginPath(); ctx.moveTo(p.x, p.y);
      ctx.lineWidth = current === "#ffffff" ? brushSize * 2 : brushSize;
      ctx.strokeStyle = current; ctx.lineTo(p.x + 0.1, p.y + 0.1); ctx.stroke();
      if (e.cancelable) e.preventDefault();
    }
    function move(e) { if (!drawing) return; var p = pos(e); ctx.lineTo(p.x, p.y); ctx.stroke(); if (e.cancelable) e.preventDefault(); }
    function end() { drawing = false; }
    canvas.addEventListener("mousedown", start); canvas.addEventListener("mousemove", move); window.addEventListener("mouseup", end);
    canvas.addEventListener("touchstart", start, { passive: false }); canvas.addEventListener("touchmove", move, { passive: false }); canvas.addEventListener("touchend", end);
  })();

  /* ---------- TOOL 9: Explorer Profile & Printable Certificate ---------- */
  (function () {
    var PROF_KEY = "hoddernet-profile";
    var form = document.getElementById("profile-form");
    var picker = document.getElementById("avatar-picker");
    var greet = document.getElementById("profile-greeting");
    var preview = document.getElementById("prof-cert-preview");
    var printBtn = document.getElementById("prof-cert-btn");
    if (!form || !picker) return;

    var avatars = [
      { icon: "🧑‍🚀", req: 0 },
      { icon: "🧪", req: 0 },
      { icon: "🧱", req: 0 },
      { icon: "⛏️", req: 0 },
      { icon: "🤖", req: 0 },
      { icon: "🦖", req: 0 },
      { icon: "🧙‍♂️", req: 0 },
      { icon: "🦊", req: 0 },
      { icon: "⚡", req: 3 },
      { icon: "🛸", req: 6 },
      { icon: "🐉", req: 10 },
      { icon: "👑", req: 15 },
      { icon: "👾", req: 25 },
      { icon: "🦄", req: 40 },
      { icon: "🌌", req: 60 },
      { icon: "🏆", req: 80 }
    ];
    var prof = { avatar: "🧑‍🚀", name: "", title: "Chief Science Explorer" };
    try {
      var saved = JSON.parse(localStorage.getItem(PROF_KEY));
      if (saved && typeof saved === "object") {
        prof.avatar = saved.avatar || prof.avatar;
        prof.name = saved.name || "";
        prof.title = saved.title || prof.title;
      }
    } catch (e) { /* ignore */ }

    var nameIn = document.getElementById("prof-name");
    var titleIn = document.getElementById("prof-title");
    nameIn.value = prof.name;
    titleIn.value = prof.title;

    function getStats() {
      var data = { visited: [], stars: [] };
      try {
        var parsed = JSON.parse(localStorage.getItem(PROGRESS_KEY));
        if (parsed) { data.visited = parsed.visited || []; data.stars = parsed.stars || []; }
      } catch (e) { /* ignore */ }
      var factsSeen = 0;
      try { factsSeen = Number(localStorage.getItem(FACTS_COUNT_KEY) || "0"); } catch (e) { /* ignore */ }
      var fr = isFr();
      var rMap = (fr && frUi().ranks) || {};
      var rank = rMap.explorer || "🌱 Curious Explorer";
      if (data.stars.length >= 15 || data.visited.length >= 35) rank = rMap.legend || "🚀 HodderNet Legend";
      else if (data.stars.length >= 8 || data.visited.length >= 20) rank = rMap.polymath || "🧠 Polymath";
      else if (data.stars.length >= 4 || data.visited.length >= 10) rank = rMap.scientist || "🔬 Junior Scientist";
      else if (data.stars.length >= 1 || data.visited.length >= 3) rank = rMap.trailblazer || "🧭 Trailblazer";
      return { visited: data.visited.length, stars: data.stars.length, facts: factsSeen, rank: rank, total: tiles.length };
    }

    function renderProfile() {
      var fr = isFr();
      if (greet) {
        greet.textContent = prof.name
          ? prof.avatar + (fr ? " Bon retour, " : " Welcome back, ") + prof.name + " — " + (prof.title || (fr ? "Explorateur" : "Explorer")) + "!"
          : "";
      }
      var st = getStats();
      var displayName = (prof.name || (fr ? "Explorateur curieux" : "Curious Explorer")).replace(/</g, "&lt;");
      var displayTitle = (prof.title || (fr ? "Scientifique en chef" : "Chief Science Explorer")).replace(/</g, "&lt;");
      preview.innerHTML =
        '<div style="font-size:2.4rem">' + prof.avatar + ' 🏆</div>' +
        '<div style="font-size:0.85rem;letter-spacing:2px;text-transform:uppercase;color:var(--muted)">' +
          (fr ? 'Certificat officiel de découverte HodderNet' : 'Official HodderNet Certificate of Discovery') +
        '</div>' +
        '<div style="font-size:1.55rem;font-weight:bold;color:var(--pink-dark);margin:4px 0">' + displayName + '</div>' +
        '<div style="font-weight:bold;color:var(--blue-dark)">' + displayTitle + ' · ' + st.rank + '</div>' +
        '<div style="margin-top:8px">' +
          (fr
            ? '🧭 Explorés <strong>' + st.visited + ' / ' + st.total + '</strong> sites · ⭐ <strong>' + st.stars + '</strong> étoiles · 🎲 <strong>' + st.facts + '</strong> faits étonnants'
            : '🧭 Explored <strong>' + st.visited + ' / ' + st.total + '</strong> sites · ⭐ <strong>' + st.stars + '</strong> stars earned · 🎲 <strong>' + st.facts + '</strong> wild facts discovered') +
        '</div>' +
        '<div style="font-size:0.8rem;color:var(--muted);margin-top:6px">' +
          (fr ? 'Décerné le ' : 'Awarded on ') + new Date().toLocaleDateString(fr ? 'fr-CA' : undefined) + (fr ? ' · Portail HodderNet 100 % hors ligne' : ' · HodderNet 100% Offline Portal') +
        '</div>';
    }
    document.addEventListener("hoddernet:langchange", renderProfile);

    function renderAvatars() {
      picker.innerHTML = "";
      var unlockedTrophies = Number(window.HODDERNET_TROPHIES_UNLOCKED || 0);
      var fr = isFr();
      avatars.forEach(function (avObj) {
        var av = avObj.icon;
        var locked = unlockedTrophies < avObj.req;
        var b = document.createElement("button");
        b.type = "button";
        b.className = "game-pill" + (av === prof.avatar ? " active" : "");
        b.style.fontSize = locked ? "0.95rem" : "1.25rem";
        if (locked) {
          b.style.opacity = "0.65";
          b.textContent = "🔒" + av + " " + avObj.req + "🏆";
          b.title = fr
            ? ("Débloque à " + avObj.req + " trophées ! (" + unlockedTrophies + "/12 actuellement)")
            : ("Unlock at " + avObj.req + " trophies! (Currently " + unlockedTrophies + "/12)");
          b.addEventListener("click", function () {
            var box = document.getElementById("trophy-clue-box");
            if (box) {
              box.innerHTML = fr
                ? ("🔒 <strong>Avatar bonus " + av + " :</strong> Gagne <strong>" + avObj.req + " trophées</strong> pour le débloquer ! (Tu en as " + unlockedTrophies + "/12)")
                : ("🔒 <strong>Bonus Avatar " + av + ":</strong> Earn <strong>" + avObj.req + " trophies</strong> to unlock! (You have " + unlockedTrophies + "/12)");
            }
          });
        } else {
          b.textContent = av;
          b.title = avObj.req > 0 ? (fr ? "Avatar bonus débloqué !" : "Unlocked bonus avatar!") : (fr ? "Choisir cet avatar" : "Choose avatar");
          b.addEventListener("click", function () {
            prof.avatar = av;
            picker.querySelectorAll(".game-pill").forEach(function (x) { x.classList.remove("active"); });
            b.classList.add("active");
            renderProfile();
          });
        }
        picker.appendChild(b);
      });
    }
    document.addEventListener("hoddernet:langchange", renderAvatars);
    renderAvatars();

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      prof.name = nameIn.value.trim();
      prof.title = titleIn.value.trim() || "Chief Science Explorer";
      try { localStorage.setItem(PROF_KEY, JSON.stringify(prof)); } catch (err) { /* ignore */ }
      renderProfile();
    });

    if (printBtn) {
      printBtn.addEventListener("click", function () {
        prof.name = nameIn.value.trim();
        prof.title = titleIn.value.trim() || "Chief Science Explorer";
        renderProfile();
        var w = window.open("", "_blank", "width=760,height=560");
        if (!w) { window.print(); return; }
        w.document.write(
          '<!DOCTYPE html><html><head><meta charset="utf-8"><title>HodderNet Explorer Certificate</title>' +
          '<style>body{font-family:"Trebuchet MS",Verdana,sans-serif;display:flex;align-items:center;justify-content:center;min-height:92vh;background:#fff;margin:0;padding:24px;}' +
          '.cert{border:10px double #f59f00;border-radius:24px;padding:36px 42px;text-align:center;max-width:640px;background:#fffdf2;line-height:1.7;}</style>' +
          '</head><body><div class="cert">' + preview.innerHTML + '</div></body></html>'
        );
        w.document.close();
        w.focus();
        setTimeout(function () { w.print(); }, 250);
      });
    }
    renderProfile();

    /* ---------- Multi-Kid Local Profile Switcher (up to 4 siblings on shared devices) ---------- */
    var swBar = document.getElementById("profile-switcher-bar");
    if (swBar) {
      var P_KEY = "hoddernet-profiles-v1";
      function snapshotCur() {
        var d = {};
        try {
          for (var i = 0; i < localStorage.length; i++) {
            var k = localStorage.key(i);
            if (k && k.indexOf("hoddernet-") === 0 && k !== P_KEY) d[k] = localStorage.getItem(k);
          }
        } catch (e) { /* ignore */ }
        return d;
      }
      function loadStore() {
        var st = null;
        try { st = JSON.parse(localStorage.getItem(P_KEY) || "null"); } catch (e) { st = null; }
        if (!st || !Array.isArray(st.slots) || !st.slots.length) {
          st = { active: 0, slots: [{ id: 1, name: prof.name || "Explorer 1", avatar: prof.avatar || "🧑‍🚀", data: snapshotCur() }] };
          try { localStorage.setItem(P_KEY, JSON.stringify(st)); } catch (e) { /* ignore */ }
        }
        return st;
      }
      function switchSlot(targetIdx) {
        var st = loadStore();
        if (targetIdx === st.active || !st.slots[targetIdx]) return;
        st.slots[st.active].data = snapshotCur();
        st.slots[st.active].name = prof.name || st.slots[st.active].name;
        st.slots[st.active].avatar = prof.avatar || st.slots[st.active].avatar;
        st.active = targetIdx;
        try {
          var toDel = [];
          for (var i = 0; i < localStorage.length; i++) {
            var k = localStorage.key(i);
            if (k && k.indexOf("hoddernet-") === 0 && k !== P_KEY) toDel.push(k);
          }
          toDel.forEach(function (k) { localStorage.removeItem(k); });
          var nextData = st.slots[targetIdx].data || {};
          Object.keys(nextData).forEach(function (k) { localStorage.setItem(k, nextData[k]); });
          localStorage.setItem(P_KEY, JSON.stringify(st));
        } catch (e) { /* ignore */ }
        window.location.reload();
      }
      function renderSwitcher() {
        var st = loadStore();
        st.slots[st.active].name = prof.name || st.slots[st.active].name;
        st.slots[st.active].avatar = prof.avatar || st.slots[st.active].avatar;
        var fr = isFr();
        swBar.innerHTML =
          '<div class="display-label" style="margin-bottom:6px">' +
            (fr ? '👨‍👩‍👧‍👦 Explorateurs sur cet appareil (jusqu\'à 4 profils locaux)' : '👨‍👩‍👧‍👦 Explorers on This Device (Up to 4 Local Profiles)') +
          '</div><div class="game-controls" id="prof-slot-btns" style="margin-bottom:0"></div>';
        var wrap = document.getElementById("prof-slot-btns");
        st.slots.forEach(function (sl, idx) {
          var b = document.createElement("button");
          b.type = "button";
          b.className = "game-pill" + (idx === st.active ? " active" : "");
          b.textContent = (sl.avatar || "🧑‍🚀") + " " + (sl.name || ((fr ? "Explorateur " : "Explorer ") + (idx + 1)));
          b.addEventListener("click", function () { switchSlot(idx); });
          wrap.appendChild(b);
        });
        if (st.slots.length < 4) {
          var addB = document.createElement("button");
          addB.type = "button";
          addB.className = "mini-btn";
          addB.textContent = fr ? "➕ Ajouter un profil" : "➕ Add Explorer";
          addB.addEventListener("click", function () {
            var nm = window.prompt(fr ? "Prénom du nouvel explorateur :" : "New explorer's first name:");
            if (!nm || !nm.trim()) return;
            var cur = loadStore();
            cur.slots[cur.active].data = snapshotCur();
            var newProf = { avatar: "🦊", name: nm.trim().slice(0, 30), title: fr ? "Explorateur curieux" : "Curious Explorer" };
            cur.slots.push({ id: Date.now(), name: newProf.name, avatar: newProf.avatar, data: { "hoddernet-profile": JSON.stringify(newProf) } });
            try { localStorage.setItem(P_KEY, JSON.stringify(cur)); } catch (e) { /* ignore */ }
            switchSlot(cur.slots.length - 1);
          });
          wrap.appendChild(addB);
        }
      }
      document.addEventListener("hoddernet:langchange", renderSwitcher);
      renderSwitcher();
    }
  })();

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") document.querySelectorAll(".modal.open").forEach(function (m) { m.classList.remove("open"); });
  });
})();
