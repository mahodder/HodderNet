/* ============ HodderNet portal: themes, search, favorites, progress and 7 tools ============ */
(function () {
  var THEME_KEY = "hoddernet-theme";
  var FAV_KEY = "hoddernet-favorites";
  var PROGRESS_KEY = "hoddernet-progress";

  /* ---------- Theme Switcher ---------- */
  function applyTheme(name) {
    var theme = (name === "space" || name === "calm") ? name : "pastel";
    if (theme === "pastel") document.body.removeAttribute("data-theme");
    else document.body.setAttribute("data-theme", theme);
    document.querySelectorAll("[data-theme-set]").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.themeSet === theme);
    });
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) { /* ignore */ }
  }
  try { applyTheme(localStorage.getItem(THEME_KEY) || "pastel"); } catch (e) { applyTheme("pastel"); }
  document.querySelectorAll("[data-theme-set]").forEach(function (btn) {
    btn.addEventListener("click", function () { applyTheme(btn.dataset.themeSet); });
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
    if (favFilterBtn) favFilterBtn.textContent = "❤️ Favorites (" + favs.length + ")";
    tiles.forEach(function (t) {
      var slot = t.querySelector(".tile-fav");
      if (!slot) return;
      var isFav = favs.indexOf(t.dataset.slug) !== -1;
      slot.textContent = isFav ? "❤️" : "";
      slot.title = isFav ? "Favorited!" : "";
    });
  }
  renderFavorites();

  /* ---------- Search & Category Filter ---------- */
  function applyFilter() {
    var q = (searchbox.value || "").toLowerCase().trim();
    if (searchClear) searchClear.hidden = !q;
    var activeBtn = filterbar.querySelector(".filterbtn.active");
    var cat = activeBtn ? activeBtn.dataset.cat : "all";
    var favs = loadFavs();
    var visibleCount = 0;

    tiles.forEach(function (t) {
      var matchCat = cat === "all"
        || (cat === "favorites" ? favs.indexOf(t.dataset.slug) !== -1 : t.dataset.cat === cat);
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
      if (!visited && !stars) {
        banner.innerHTML = "";
        return;
      }
      var pct = Math.min(100, Math.round((visited / Math.max(1, total)) * 100));
      banner.innerHTML =
        '<div class="progress-top">' +
          '<span>🧭 Explored ' + visited + ' / ' + total + ' places · ⭐ ' + stars + ' stars</span>' +
          '<button type="button" class="progress-reset" id="progress-reset">Reset</button>' +
        '</div>' +
        '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>';
      var resetBtn = document.getElementById("progress-reset");
      if (resetBtn) {
        resetBtn.addEventListener("click", function () {
          if (!window.confirm("Reset your explored badges and stars?")) return;
          try { localStorage.removeItem(PROGRESS_KEY); } catch (e) { /* ignore */ }
          renderProgress();
        });
      }
    }
    renderProgress();
  })();

  /* ---------- Modals ---------- */
  [
    ["tool-periodic", "modal-periodic"],
    ["tool-blocks", "modal-blocks"],
    ["tool-fact", "modal-fact"],
    ["tool-timer", "modal-timer"],
    ["tool-calc", "modal-calc"],
    ["tool-msg", "modal-msg"],
    ["tool-draw", "modal-draw"]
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

  /* ---------- TOOL 1: Mini Periodic Table Explorer ---------- */
  (function () {
    var grid = document.getElementById("periodic-grid");
    var detail = document.getElementById("periodic-detail");
    var search = document.getElementById("periodic-search");
    var quizBtn = document.getElementById("periodic-quiz-btn");
    if (!grid) return;

    var elements = [
      [1, "H", "Hydrogen", "1.008", "nonmetal", "Gas", "Makes up ~75% of all normal matter in the universe and powers stars!"],
      [2, "He", "Helium", "4.003", "noble", "Gas", "Discovered in sunlight BEFORE on Earth! Liquid helium becomes a wall-climbing superfluid."],
      [3, "Li", "Lithium", "6.94", "alkali", "Solid", "The lightest metal of all — it floats on water and powers rechargeable batteries!"],
      [4, "Be", "Beryllium", "9.012", "alkaline", "Solid", "Used in the golden mirrors of the James Webb Space Telescope because it stays stiff in deep cold."],
      [5, "B", "Boron", "10.81", "nonmetal", "Solid", "Makes heat-resistant Pyrex lab glass and turns fireworks bright emerald green!"],
      [6, "C", "Carbon", "12.01", "nonmetal", "Solid", "The backbone of all life — forms both soft pencil graphite AND ultra-hard diamonds!"],
      [7, "N", "Nitrogen", "14.01", "nonmetal", "Gas", "Makes up 78% of the air you're breathing right now!"],
      [8, "O", "Oxygen", "16.00", "nonmetal", "Gas", "Makes up 21% of air — and liquid oxygen is pale blue and magnetic!"],
      [9, "F", "Fluorine", "19.00", "halogen", "Gas", "The most chemically reactive element on the entire Periodic Table."],
      [10, "Ne", "Neon", "20.18", "noble", "Gas", "Glows bright reddish-orange when zapped with electricity inside glass signs!"],
      [11, "Na", "Sodium", "22.99", "alkali", "Solid", "Soft metal that fizzes and bursts into flames in water — yet combines with chlorine to make table salt!"],
      [12, "Mg", "Magnesium", "24.31", "alkaline", "Solid", "Burns with a blindingly bright white light and sits right at the centre of every green chlorophyll molecule!"],
      [13, "Al", "Aluminium", "26.98", "metal", "Solid", "Most abundant metal in Earth's crust — once rarer and pricier than gold until 1886!"],
      [14, "Si", "Silicon", "28.09", "nonmetal", "Solid", "Forms beach sand (quartz) AND the microchips inside every computer and phone!"],
      [15, "P", "Phosphorus", "30.97", "nonmetal", "Solid", "Means 'light-bearer' — glows in the dark and sits on the striker strip of matchboxes."],
      [16, "S", "Sulfur", "32.06", "nonmetal", "Solid", "Bright yellow crystals found around volcanoes — gives rotten eggs their stinky smell!"],
      [17, "Cl", "Chlorine", "35.45", "halogen", "Gas", "Yellow-green gas used in tiny amounts to keep swimming pools clean and paired with Na in salt."],
      [18, "Ar", "Argon", "39.95", "noble", "Gas", "Makes up almost 1% of Earth's air — its name means 'lazy' because it refuses to react!"],
      [19, "K", "Potassium", "39.10", "alkali", "Solid", "Found in bananas (symbol K from Latin 'kalium') — pure potassium sparks purple flames on water!"],
      [20, "Ca", "Calcium", "40.08", "alkaline", "Solid", "Builds strong bones, teeth, seashells, and giant limestone caves!"],
      [22, "Ti", "Titanium", "47.87", "metal", "Solid", "As strong as steel at almost half the weight — used in rockets and spacecraft!"],
      [24, "Cr", "Chromium", "52.00", "metal", "Solid", "Gives rubies their deep red colour and emeralds their vivid green!"],
      [26, "Fe", "Iron", "55.85", "metal", "Solid", "Forms Earth's core, makes your blood red, and rusts to make Mars look red!"],
      [27, "Co", "Cobalt", "58.93", "metal", "Solid", "Named after 'kobolds' (mischievous German goblins) — makes deep royal-blue glass!"],
      [28, "Ni", "Nickel", "58.69", "metal", "Solid", "Magnetic silvery metal packed inside metallic meteorites from space!"],
      [29, "Cu", "Copper", "63.55", "metal", "Solid", "One of the only coloured metals — turns green over time (like the Statue of Liberty!)."],
      [30, "Zn", "Zinc", "65.38", "metal", "Solid", "Coats steel to stop rust and is mixed with copper to make shiny golden brass."],
      [31, "Ga", "Gallium", "69.72", "metal", "Solid", "Melts at 29.8°C — a solid spoon made of gallium melts right in your hand!"],
      [35, "Br", "Bromine", "79.90", "halogen", "Liquid", "One of only TWO elements that is liquid at room temperature!"],
      [36, "Kr", "Krypton", "83.80", "noble", "Gas", "Real noble gas (not green crystal!) used in super-bright camera flashes."],
      [47, "Ag", "Silver", "107.9", "metal", "Solid", "The best conductor of electricity and heat of ANY element (symbol Ag from 'argentum')."],
      [50, "Sn", "Tin", "118.7", "metal", "Solid", "Mixed with copper 5,000 years ago to start the Bronze Age!"],
      [53, "I", "Iodine", "126.9", "halogen", "Solid", "Dark shiny crystals that sublimate directly into gorgeous purple vapour!"],
      [54, "Xe", "Xenon", "131.3", "noble", "Gas", "Used as propellant in real NASA ion thrusters that push deep-space probes!"],
      [55, "Cs", "Caesium", "132.9", "alkali", "Solid", "So accurate at vibrating that atomic clocks use it to define the exact length of 1 second!"],
      [74, "W", "Tungsten", "183.8", "metal", "Solid", "Highest melting point of any pure metal (3,422°C) — real-world cousin of Minecraft Netherite!"],
      [78, "Pt", "Platinum", "195.1", "metal", "Solid", "Rarer than gold and super dense — almost never tarnishes."],
      [79, "Au", "Gold", "197.0", "metal", "Solid", "Forged in colliding neutron stars! One gram can be hammered into a 1-square-metre sheet."],
      [80, "Hg", "Mercury", "200.6", "metal", "Liquid", "The only metal that is liquid at room temperature — once called 'quicksilver'."],
      [82, "Pb", "Lead", "207.2", "metal", "Solid", "Super dense metal (symbol Pb from Latin 'plumbum' — where 'plumber' comes from!)."],
      [83, "Bi", "Bismuth", "209.0", "metal", "Solid", "Grows incredible rainbow staircase 'hopper crystals' when melted and cooled slowly!"],
      [92, "U", "Uranium", "238.0", "metal", "Solid", "Named after planet Uranus — its heavy atoms split in nuclear fission to release huge energy."]
    ];

    var quizTarget = null;

    function showDetail(el) {
      detail.innerHTML =
        "<strong>#" + el[0] + " " + el[2] + " (" + el[1] + ")</strong> · Atomic mass: " + el[3] +
        " · State: " + el[5] + "<br>" + el[6];
    }

    function render(filterText) {
      var q = (filterText || "").toLowerCase().trim();
      grid.innerHTML = "";
      elements.forEach(function (el) {
        var hay = ("#" + el[0] + " " + el[1] + " " + el[2] + " " + el[4] + " " + el[5] + " " + el[6]).toLowerCase();
        if (q && hay.indexOf(q) === -1) return;
        var b = document.createElement("button");
        b.type = "button";
        b.className = "el-tile fam-" + el[4];
        b.innerHTML =
          '<span class="el-num">' + el[0] + '</span>' +
          '<span class="el-sym">' + el[1] + '</span>' +
          '<span class="el-name">' + el[2] + '</span>';
        b.addEventListener("click", function () {
          if (quizTarget) {
            if (el[0] === quizTarget[0]) {
              detail.innerHTML = "🎉 <strong>YES! It's " + el[2] + " (" + el[1] + ", #" + el[0] + ")!</strong> " + el[6];
              quizTarget = null;
            } else {
              detail.innerHTML = "😅 That's " + el[2] + " (" + el[1] + "). Keep looking! <strong>Clue:</strong> " + quizTarget[6];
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

    search.addEventListener("input", function () { quizTarget = null; render(search.value); });
    quizBtn.addEventListener("click", function () {
      search.value = "";
      render("");
      quizTarget = elements[Math.floor(Math.random() * elements.length)];
      detail.innerHTML = "🎯 <strong>MYSTERY ELEMENT:</strong> Click the element that matches this clue:<br><em>\"" + quizTarget[6] + "\"</em>";
    });
    render("");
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

    function drawBoard() {
      ctx.fillStyle = "#dff4ff";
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
      painting = true;
      erasing = e.button === 2;
      paintAt(e, erasing);
    });
    canvas.addEventListener("mousemove", function (e) { if (painting) paintAt(e, erasing); });
    window.addEventListener("mouseup", function () { painting = false; erasing = false; });
    canvas.addEventListener("touchstart", function (e) { painting = true; paintAt(e, false); if (e.cancelable) e.preventDefault(); }, { passive: false });
    canvas.addEventListener("touchmove", function (e) { if (painting) paintAt(e, false); if (e.cancelable) e.preventDefault(); }, { passive: false });
    canvas.addEventListener("touchend", function () { painting = false; });

    document.getElementById("blocks-grid-toggle").addEventListener("click", function () { showGrid = !showGrid; drawBoard(); });
    document.getElementById("blocks-clear").addEventListener("click", function () {
      for (var r = 0; r < ROWS; r++) for (var c = 0; c < COLS; c++) board[r][c] = null;
      drawBoard();
    });
    document.getElementById("blocks-save").addEventListener("click", function () {
      var a = document.createElement("a");
      a.download = "my-hoddernet-build.png";
      a.href = canvas.toDataURL("image/png");
      a.click();
    });
    drawBoard();
  })();

  /* ---------- TOOL 3: Wild Fact Machine (126 facts + category filter + non-repeating deck) ---------- */
  (function () {
    var box = document.getElementById("fact-machine-box");
    var nextBtn = document.getElementById("fact-next-btn");
    var catBar = document.getElementById("fact-cat-bar");
    var counterEl = document.getElementById("fact-counter");
    if (!box || !nextBtn) return;

    var facts = [
      /* --- Original 26 --- */
      ["⚛️ Chemistry", "Gallium melts at 29.8°C — you can literally melt a solid gallium spoon in the palm of your hand!"],
      ["🧱 LEGO", "Six 2×4 LEGO bricks can be snapped together in 915,103,765 different combinations!"],
      ["⛏️ Minecraft", "A Minecraft Java world is 60,000 × 60,000 km — about 7 times the entire surface area of planet Earth!"],
      ["🏛️ History", "Cleopatra lived closer in time to the invention of the iPhone than to the building of the Great Pyramid!"],
      ["🌌 Space", "A single teaspoon of neutron star matter would weigh about a BILLION tonnes — heavier than Mount Everest!"],
      ["⚛️ Chemistry", "Pure sodium explodes in water and chlorine is a toxic gas, yet bonded together (NaCl) they're ordinary table salt!"],
      ["🦕 Science", "T. rex lived closer in time to humans today than to Stegosaurus!"],
      ["🏛️ History", "Oxford University was already teaching students over 300 years BEFORE the Aztec Empire began!"],
      ["🧱 LEGO", "LEGO bricks from 1958 still snap onto brand-new bricks because moulds are accurate to 0.002 millimetres!"],
      ["⚡ Tech & Codes", "Every single logic gate in a computer (AND, OR, XOR, NOT) can be built using ONLY NAND gates!"],
      ["🌌 Space", "Deep inside Uranus and Neptune, extreme pressure may crush carbon into literal diamond rain!"],
      ["⚛️ Chemistry", "Liquid helium cooled near absolute zero becomes a zero-friction superfluid that climbs up glass walls!"],
      ["🦕 Science", "Sharks have existed for ~450 million years — older than trees AND older than Saturn's rings!"],
      ["🏛️ History", "The Bluetooth wireless symbol is made from two Viking runes — the initials of King Harald Bluetooth!"],
      ["⚛️ Chemistry", "Bismuth metal cools into rainbow-coloured spiral 'hopper crystals' that look like tiny sci-fi pyramids!"],
      ["⛏️ Minecraft", "The Creeper was created by accident in 2009 when Notch swapped a pig's height and length in code!"],
      ["🌌 Space", "Because of Einstein's General Relativity, time ticks slightly faster on top of Mount Everest than at sea level!"],
      ["🏛️ History", "In 240 BCE, Eratosthenes measured Earth's circumference using two sticks and shadows — within ~2% of the true size!"],
      ["🧱 LEGO", "NASA's Juno spacecraft carried three custom aluminium LEGO minifigures all the way to Jupiter!"],
      ["🦕 Science", "An average puffy white cumulus cloud weighs around 500,000 kg — about the weight of 100 elephants!"],
      ["⚛️ Chemistry", "Gold atoms on Earth weren't made inside normal stars — they were forged in violent collisions of neutron stars!"],
      ["🏛️ History", "Real honey practically never spoils — 3,000-year-old honey found in Egyptian tombs was still edible!"],
      ["🦕 Science", "Earth has about 3 TRILLION trees — roughly 10 times more trees than stars in our Milky Way galaxy!"],
      ["⚡ Tech & Codes", "The World War II Enigma machine had over 158 quintillion possible settings, changed every midnight!"],
      ["⚛️ Chemistry", "Atoms are more than 99.9999999% empty space — held apart by electromagnetic forces!"],
      ["🦕 Science", "If you could fold a sheet of paper in half 42 times, it would reach all the way to the Moon!"],

      /* --- +100 BRAND-NEW FACTS --- */
      /* Chemistry (+20) */
      ["⚛️ Chemistry", "Only one letter in the entire English alphabet never appears anywhere on the Periodic Table: the letter J!"],
      ["⚛️ Chemistry", "Liquid oxygen isn't clear like air — it's actually a gorgeous pale sky-blue colour AND it's magnetic!"],
      ["⚛️ Chemistry", "Before 1886, aluminium was so hard to extract that it was MORE expensive than gold — Napoleon III served VIP guests on aluminium plates!"],
      ["⚛️ Chemistry", "Helium was discovered on the SUN (in 1868) 27 years before anyone ever found it on Earth — that's why it's named after Helios, the Greek sun god!"],
      ["⚛️ Chemistry", "Glass is not a slow-flowing liquid — medieval church windows are thicker at the bottom simply because glassmakers set the heavier edge down!"],
      ["⚛️ Chemistry", "Diamond and pencil graphite are both 100% pure carbon — the ONLY difference is how their atoms are linked together!"],
      ["⚛️ Chemistry", "The metal osmium is the densest naturally occurring element on Earth — a single brick of osmium weighs over 22 kg!"],
      ["⚛️ Chemistry", "Lithium is so light it's less dense than water AND oil — it floats right on top of cooking oil!"],
      ["⚛️ Chemistry", "Fireworks get their colours from metal salts: strontium makes red, copper makes blue, barium makes green, and sodium makes bright yellow!"],
      ["⚛️ Chemistry", "Bromine and mercury are the ONLY two elements on the entire Periodic Table that are liquid at room temperature!"],
      ["⚛️ Chemistry", "Every atom of iron in your blood was forged inside the core of a giant star that exploded billions of years ago!"],
      ["⚛️ Chemistry", "When lightning strikes beach sand, the extreme heat melts quartz into hollow glass tubes called 'fulgurites' (fossilized lightning)!"],
      ["⚛️ Chemistry", "Dry ice is frozen carbon dioxide (-78.5°C) — instead of melting into a puddle, it 'sublimates' straight from a solid into spooky fog!"],
      ["⚛️ Chemistry", "A single gram of pure gold can be hammered into a super-thin sheet covering a full square metre (you can even see light through it)!"],
      ["⚛️ Chemistry", "Caesium atoms vibrate 9,192,631,770 times per second — atomic clocks count those vibrations to define the exact length of 1 second!"],
      ["⚛️ Chemistry", "Copper is one of the only naturally coloured metals — and when it reacts with air and rain over decades, it turns mint-green like the Statue of Liberty!"],
      ["⚛️ Chemistry", "Water is one of the very few substances on Earth that EXPANDS when it freezes, which is why icebergs float and lakes don't freeze solid from the bottom up!"],
      ["⚛️ Chemistry", "Tungsten's chemical symbol is 'W' because its old German name was 'Wolfram' — literally 'wolf foam' because it gobbled up tin during smelting!"],
      ["⚛️ Chemistry", "Hot water can sometimes freeze faster than cold water in special conditions — a mysterious physics puzzle called the Mpemba effect!"],
      ["⚛️ Chemistry", "Astatine (#85) is the rarest naturally occurring element on Earth — scientists estimate there is less than 30 grams of it in the entire planet's crust at any moment!"],

      /* Minecraft & Gaming (+10) */
      ["⛏️ Minecraft", "Minecraft's very first prototype was coded by Notch in just SIX DAYS in May 2009 — originally called 'Cave Game'!"],
      ["⛏️ Minecraft", "In Minecraft, the Ghast's eerie sound effects are actually sped-up and slowed-down recordings of sound designer C418's sleeping cat!"],
      ["⛏️ Minecraft", "Endermen speak English backwards, pitched down and distorted — listen closely and you can hear 'Hi!', 'Hello!', and 'What's up?'!"],
      ["⛏️ Minecraft", "In Minecraft, a full day-night cycle takes 20 real-world minutes — meaning time in Minecraft runs 72 times faster than on Earth!"],
      ["⛏️ Minecraft", "One Minecraft block equals 1 cubic metre — which means Steve is 1.8 metres (almost 6 feet) tall!"],
      ["⛏️ Minecraft", "The 'Far Lands' in early Minecraft were caused by 32-bit math overflow errors 12.5 million blocks from spawn, turning terrain into surreal Swiss-cheese walls!"],
      ["⛏️ Minecraft", "Players built a working 1-Hz computer inside Minecraft using Redstone that can actually run a tiny playable version of Minecraft inside Minecraft!"],
      ["⛏️ Minecraft", "Minecraft is the best-selling video game in human history, with over 300 million copies sold across platforms!"],
      ["⛏️ Minecraft", "Real-world emerald crystals are actually a variety of the mineral beryl coloured vivid green by tiny traces of chromium or vanadium!"],
      ["⛏️ Minecraft", "In Minecraft, snow golems leave snow trails in cold biomes — just like real atmospheric freezing points depend on temperature and altitude!"],

      /* LEGO & Engineering (+10) */
      ["🧱 LEGO", "The LEGO Group is actually the world's largest tyre manufacturer by sheer number of tyres — producing over 300 million tiny rubber tyres every year!"],
      ["🧱 LEGO", "Every classic LEGO minifigure is exactly 4 bricks tall without hair or a hat — designed so minifigures fit cleanly inside brick-built doorways!"],
      ["🧱 LEGO", "In 2009, TV host James May built a full-sized two-storey house out of 3.3 million LEGO bricks — complete with a working shower and LEGO bed!"],
      ["🧱 LEGO", "LEGO bricks have a secret 'tube-and-stud' coupling system patented in 1958 — those hollow tubes underneath are what give bricks their snap-tight clutch power!"],
      ["🧱 LEGO", "You would need about 40 BILLION LEGO bricks stacked one on top of another to build a tower all the way from Earth to the Moon!"],
      ["🧱 LEGO", "LEGO makes some plant and tree pieces out of sugarcane-based bio-polyethylene plastic instead of oil-based plastic!"],
      ["🧱 LEGO", "The tallest LEGO tower ever built reached over 35 metres (115 feet) high — taller than a 10-storey building!"],
      ["🧱 LEGO", "A single 2×4 LEGO brick can be snapped together and pulled apart more than 37,000 times before it starts losing its grip!"],
      ["🧱 LEGO", "In LEGO Technic, a worm gear can drive a regular gear, but the regular gear CANNOT turn the worm gear backwards — that's called a self-locking mechanism!"],
      ["🧱 LEGO", "The golden yellow colour of classic LEGO minifigures was chosen in 1978 so every kid could imagine the characters as anyone they wanted!"],

      /* History (+20) */
      ["🏛️ History", "Nintendo was founded in 1889 in Kyoto, Japan — the same year the Eiffel Tower opened — originally making hand-painted playing cards!"],
      ["🏛️ History", "Ancient Roman concrete actually heals its own cracks over centuries because tiny bits of quicklime dissolve in rainwater and recrystallize!"],
      ["🏛️ History", "The shortest war in recorded history lasted only 38 to 45 minutes — between Britain and Zanzibar in 1896!"],
      ["🏛️ History", "Ancient Egyptians invented bowling (with stone balls and pins), toothpaste (with crushed eggshells and mint), and 365-day solar calendars!"],
      ["🏛️ History", "The Great Wall of China isn't one continuous wall — it's a network of walls, forts, and watchtowers built by multiple dynasties over 2,000 years!"],
      ["🏛️ History", "When the Titanic sank in 1912, the ancient city of Machu Picchu had only been rediscovered by outside explorers ONE year earlier (1911)!"],
      ["🏛️ History", "Vikings were actually super clean for their era — archaeologists find more combs, tweezers, and ear spoons in Viking graves than almost any other tool!"],
      ["🏛️ History", "In 1903, the Wright brothers' first powered flight lasted 12 seconds and covered 36 metres — shorter than the wingspan of a modern Boeing 747!"],
      ["🏛️ History", "Only 66 years separated the Wright brothers' 12-second flight (1903) from Neil Armstrong walking on the Moon (1969)!"],
      ["🏛️ History", "The Antikythera Mechanism from ancient Greece (~100 BCE) had over 30 precision bronze gears — technology that didn't reappear in Europe for 1,400 years!"],
      ["🏛️ History", "During the Middle Ages, pepper and nutmeg were so rare and valuable that people sometimes paid their rent in peppercorns!"],
      ["🏛️ History", "The Inca Empire in South America built 40,000 km of mountain roads and kept records using knotted strings called 'quipus' instead of written books!"],
      ["🏛️ History", "Ancient Mesopotamians invented the 60-minute hour and 360-degree circle over 4,000 years ago because 60 can be divided evenly by 1, 2, 3, 4, 5, 6, 10, 12, 15, 20, and 30!"],
      ["🏛️ History", "In 1816, a massive volcano eruption in Indonesia (Mount Tambora) filled the sky with ash and caused 'The Year Without a Summer' — with snow in June!"],
      ["🏛️ History", "Woolly mammoths were still walking around on Wrangel Island in the Arctic while the ancient Egyptians were building the Great Pyramid!"],
      ["🏛️ History", "Roman gladiators rarely fought to the death — training them was super expensive, so most matches ended with a referee stopping the bout!"],
      ["🏛️ History", "Before alarm clocks existed, 'knocker-uppers' in 1800s Britain got paid to walk down streets tapping on bedroom windows with long bamboo sticks!"],
      ["🏛️ History", "The Library of Timbuktu in medieval Mali held hundreds of thousands of manuscripts on astronomy, math, medicine, and poetry!"],
      ["🏛️ History", "Paper was invented in Han Dynasty China around 105 CE — more than 1,000 years before the first paper mill opened in Europe!"],
      ["🏛️ History", "In 1859, a giant solar storm called the Carrington Event hit Earth so hard that telegraph wires sparked and operators sent messages with the batteries unplugged!"],

      /* Space & Physics (+15) */
      ["🌌 Space", "A single day on Venus (one full spin) takes 243 Earth days — LONGER than a full Venusian year (225 Earth days)!"],
      ["🌌 Space", "Saturn's average density is lower than liquid water — if you had a bathtub big enough for the whole planet, Saturn would float!"],
      ["🌌 Space", "Footprints left by Apollo astronauts on the Moon could stay there for millions of years because there is no wind or rain to erase them!"],
      ["🌌 Space", "Light from the Sun takes 8 minutes and 20 seconds to reach Earth — meaning whenever you look at the Sun's light, you're seeing 8 minutes into the past!"],
      ["🌌 Space", "Voyager 1 (launched in 1977) is over 24 BILLION km away in interstellar space and STILL sends radio signals back to NASA using less power than a fridge lightbulb!"],
      ["🌌 Space", "Jupiter's moon Io is the most volcanically active world in our Solar System — squeezed and heated by Jupiter's giant gravity!"],
      ["🌌 Space", "The International Space Station zooms around Earth at 27,600 km/h — astronauts onboard see 16 sunrises and 16 sunsets every single day!"],
      ["🌌 Space", "On Mars, sunsets look BLUE instead of red because fine Martian dust scatters red light away and lets blue light pass straight through!"],
      ["🌌 Space", "The largest known star, UY Scuti / Stephenson 2-18, is so gigantic that over 5 BILLION Suns could fit inside it!"],
      ["🌌 Space", "In zero gravity, a candle flame doesn't point upward — it forms a tiny glowing blue sphere!"],
      ["🌌 Space", "Astronauts grow up to 5 centimetres (2 inches) taller in space because without gravity compressing their spines, the discs between their vertebrae expand!"],
      ["🌌 Space", "Sound travels more than 4 times faster through water — and 15 times faster through solid steel — than through air!"],
      ["🌌 Space", "Jupiter is so massive it doesn't just orbit the Sun's centre — the balance point (barycentre) between Jupiter and the Sun actually sits slightly OUTSIDE the Sun!"],
      ["🌌 Space", "There is a giant cloud of space gas near the centre of the Milky Way (Sagittarius B2) containing ethyl formate — the chemical that gives raspberries their flavour!"],
      ["🌌 Space", "A bolt of lightning heats the air around it to ~30,000°C — about FIVE TIMES hotter than the surface of the Sun!"],

      /* Tech, Math & Codes (+10) */
      ["⚡ Tech & Codes", "The very first computer 'bug' logged in 1947 was a literal moth found trapped inside a relay switch of the Harvard Mark II computer!"],
      ["⚡ Tech & Codes", "The Apollo 11 computer that landed humans on the Moon had less processing power and memory than a modern USB-C charger!"],
      ["⚡ Tech & Codes", "A standard deck of 52 playing cards can be shuffled in 52! (8 × 10⁶⁷) ways — every time you shuffle well, that exact order has probably NEVER existed before in human history!"],
      ["⚡ Tech & Codes", "Zero wasn't invented until around the 5th century CE in India — before that, Roman numerals had no symbol for nothing!"],
      ["⚡ Tech & Codes", "Morse code's SOS (··· −−− ···) doesn't stand for 'Save Our Ship' — it was picked purely because 3 dots, 3 dashes, 3 dots is unmistakable in radio static!"],
      ["⚡ Tech & Codes", "There are infinitely many prime numbers — proved by Greek mathematician Euclid over 2,300 years ago in just five lines of logic!"],
      ["⚡ Tech & Codes", "ROT13 is a Caesar cipher shifted by 13 letters — because the alphabet has 26 letters, running ROT13 TWICE automatically decodes the message!"],
      ["⚡ Tech & Codes", "The Fibonacci sequence (1, 1, 2, 3, 5, 8, 13, 21...) shows up naturally in sunflower seed spirals, pinecones, and pineapple scales!"],
      ["⚡ Tech & Codes", "Counting in binary on your fingers lets you count from 0 to 31 on ONE hand — and all the way to 1,023 on two hands!"],
      ["⚡ Tech & Codes", "In 1943, British engineer Tommy Flowers built Colossus at Bletchley Park — the world's first programmable electronic digital computer — to break secret ciphers!"],

      /* Science & Nature (+15) */
      ["🦕 Science", "An octopus has THREE hearts, NINE brains (one central brain plus a mini-brain in each arm), and bright blue copper-based blood!"],
      ["🦕 Science", "Tardigrades ('water bears') are microscopic animals that can survive boiling water, freezing liquid nitrogen, crushing deep-sea pressure, AND the vacuum of outer space!"],
      ["🦕 Science", "Mantis shrimp punch so fast (80 km/h underwater) that they boil the water around their claws, creating tiny collapsing bubbles that flash with light!"],
      ["🦕 Science", "Your body replaces billions of cells every day — and your stomach lining completely rebuilds itself every few days so its own acid doesn't digest it!"],
      ["🦕 Science", "Honeybees can understand the mathematical concept of ZERO and can even be trained to recognise human faces!"],
      ["🦕 Science", "The immortal jellyfish (Turritopsis dohrnii) can hit 'reset' when injured or old, turning its cells back into a baby polyp and starting life over again!"],
      ["🦕 Science", "A blue whale's tongue alone weighs as much as an entire adult African elephant!"],
      ["🦕 Science", "Crows are so clever they can bend wire into hooks to grab food, remember human faces for years, and even drop nuts onto crosswalks so cars crack them open!"],
      ["🦕 Science", "You share roughly 60% of your DNA with a banana — because all living things on Earth use the same basic cellular machinery!"],
      ["🦕 Science", "The world's largest living organism isn't a whale or a redwood — it's a giant underground honey fungus in Oregon covering nearly 10 square kilometres!"],
      ["🦕 Science", "A single lightning-fast snap of a pistol shrimp's claw creates a sound louder than 200 decibels — briefly louder than a jet engine!"],
      ["🦕 Science", "Bamboo isn't a tree — it's actually a giant grass, and some species can grow up to 91 centimetres (3 feet) in a single day!"],
      ["🦕 Science", "Humans have a tiny blind spot in each eye where the optic nerve connects — your brain secretly paints over it so you never notice!"],
      ["🦕 Science", "Platypuses glow bright blue-green under ultraviolet (UV) blacklight — and males even have venomous spurs on their back ankles!"],
      ["🦕 Science", "Earth's inner core is as hot as the surface of the Sun (~5,500°C), yet it stays solid iron because of the mind-boggling pressure crushing it from above!"]
    ];

    var activeCat = "All";
    var deck = [];
    var deckPos = 0;

    function shuffle(arr) {
      var a = arr.slice();
      for (var i = a.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = a[i]; a[i] = a[j]; a[j] = t;
      }
      return a;
    }

    function buildDeck() {
      var pool = activeCat === "All"
        ? facts
        : facts.filter(function (f) { return f[0] === activeCat; });
      deck = shuffle(pool);
      deckPos = 0;
    }

    function showNext() {
      if (!deck.length || deckPos >= deck.length) buildDeck();
      var item = deck[deckPos++];
      box.innerHTML = '<span class="fact-cat-tag">' + item[0] + '</span><div>' + item[1] + '</div>';
      if (counterEl) counterEl.textContent = "Fact " + deckPos + " of " + deck.length + " (" + facts.length + " total!)";
    }

    if (catBar) {
      var cats = ["All", "⚛️ Chemistry", "⛏️ Minecraft", "🧱 LEGO", "🏛️ History", "🌌 Space", "⚡ Tech & Codes", "🦕 Science"];
      cats.forEach(function (c) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "game-pill" + (c === "All" ? " active" : "");
        b.textContent = c === "All" ? "✨ All (" + facts.length + ")" : c;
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

    nextBtn.addEventListener("click", showNext);
    buildDeck();
    showNext();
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

    function chime() {
      if (!soundOn) return;
      try {
        var Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        var ctx = new Ctx();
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

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") document.querySelectorAll(".modal.open").forEach(function (m) { m.classList.remove("open"); });
  });
})();
