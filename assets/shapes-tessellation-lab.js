/* Shapes & Patterns — Tessellation & Pattern Tile Studio (100% offline, EN/FR-CA) */
(function () {
  var cvs = document.getElementById("shp-canvas");
  if (!cvs) return;
  var ctx = cvs.getContext("2d");
  var toolsEl = document.getElementById("shp-tools");
  var infoEl = document.getElementById("shp-info");
  var lang = function () { return document.documentElement.lang === "fr" ? "fr" : "en"; };
  var T = {
    en: {
      sq: "🟦 Square Grid", hex: "⬡ Honeycomb", tri: "🔺 Triangles",
      sym: "🪞 Mirror: ", on: "ON", off: "OFF", clear: "🧹 Clear", save: "📸 Save PNG",
      hint: "Tap tiles on the canvas to build a repeating tessellation pattern!",
      star: "⭐ Awesome tessellation! You painted {n} tiles with zero gaps!"
    },
    fr: {
      sq: "🟦 Grille carrée", hex: "⬡ Nid d'abeille", tri: "🔺 Triangles",
      sym: "🪞 Miroir : ", on: "OUI", off: "NON", clear: "🧹 Effacer", save: "📸 Enregistrer PNG",
      hint: "Touche les tuiles sur la toile pour créer un pavage géométrique !",
      star: "⭐ Superbe pavage ! Tu as peint {n} tuiles sans aucun espace vide !"
    }
  };
  var COLORS = ["#ef4444", "#f59e0b", "#10b981", "#3b82f6", "#8b5cf6", "#ec4899"];
  var mode = "hex", colorIdx = 3, mirror = true, grid = {}, painted = 0, starred = false;

  function renderTools() {
    var t = T[lang()];
    var h = "";
    [["hex", t.hex], ["sq", t.sq], ["tri", t.tri]].forEach(function (m) {
      h += '<button class="game-pill' + (mode === m[0] ? " active" : "") + '" type="button" data-m="' + m[0] + '">' + m[1] + "</button>";
    });
    COLORS.forEach(function (c, i) {
      h += '<button class="game-pill' + (colorIdx === i ? " active" : "") + '" type="button" data-c="' + i + '" style="background:' + c + ';color:#fff;min-width:34px" aria-label="Color ' + (i + 1) + '">●</button>';
    });
    h += '<button class="game-pill' + (mirror ? " active" : "") + '" type="button" data-sym="1">' + t.sym + (mirror ? t.on : t.off) + "</button>";
    h += '<button class="game-pill" type="button" data-clr="1">' + t.clear + "</button>";
    h += '<button class="game-pill active" type="button" data-save="1">' + t.save + "</button>";
    toolsEl.innerHTML = h;
    toolsEl.querySelectorAll("[data-m]").forEach(function (b) {
      b.addEventListener("click", function () { mode = b.getAttribute("data-m"); grid = {}; renderTools(); draw(); });
    });
    toolsEl.querySelectorAll("[data-c]").forEach(function (b) {
      b.addEventListener("click", function () { colorIdx = +b.getAttribute("data-c"); renderTools(); });
    });
    var sb = toolsEl.querySelector("[data-sym]");
    if (sb) sb.addEventListener("click", function () { mirror = !mirror; renderTools(); });
    var cb = toolsEl.querySelector("[data-clr]");
    if (cb) cb.addEventListener("click", function () { grid = {}; draw(); });
    var sv = toolsEl.querySelector("[data-save]");
    if (sv) sv.addEventListener("click", function () {
      try {
        var a = document.createElement("a");
        a.download = "hoddernet-tessellation.png";
        a.href = cvs.toDataURL("image/png");
        a.click();
      } catch (e) {}
    });
  }

  function cells() {
    var list = [], W = cvs.width, H = cvs.height;
    if (mode === "sq") {
      var s = 40, cols = Math.floor(W / s), rows = Math.floor(H / s);
      for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) {
        list.push({ id: c + "," + r, cx: c * s + s / 2, cy: r * s + s / 2,
          pts: [[c*s, r*s], [(c+1)*s, r*s], [(c+1)*s, (r+1)*s], [c*s, (r+1)*s]] });
      }
    } else if (mode === "hex") {
      var R = 24, dx = R * 1.5, dy = R * Math.sqrt(3);
      for (var col = 0; col < 15; col++) for (var row = 0; row < 6; row++) {
        var cx = 28 + col * dx, cy = 28 + row * dy + (col % 2 ? dy / 2 : 0);
        if (cx > W - 10 || cy > H - 10) continue;
        var pts = [];
        for (var k = 0; k < 6; k++) {
          var a = Math.PI / 3 * k;
          pts.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]);
        }
        list.push({ id: col + "," + row, cx: cx, cy: cy, pts: pts });
      }
    } else {
      var w = 44, h = 38;
      for (var rr = 0; rr < 7; rr++) for (var cc = 0; cc < 24; cc++) {
        var x = cc * (w / 2), y = rr * h;
        var up = (rr + cc) % 2 === 0;
        var p = up ? [[x, y + h], [x + w / 2, y], [x + w, y + h]] : [[x, y], [x + w, y], [x + w / 2, y + h]];
        list.push({ id: cc + "," + rr, cx: x + w / 2, cy: y + h / 2, pts: p });
      }
    }
    return list;
  }

  function draw() {
    var dark = document.body.getAttribute("data-theme") === "space";
    ctx.clearRect(0, 0, cvs.width, cvs.height);
    ctx.fillStyle = dark ? "#0f172a" : "#f8fafc";
    ctx.fillRect(0, 0, cvs.width, cvs.height);
    cells().forEach(function (cell) {
      ctx.beginPath();
      cell.pts.forEach(function (p, i) { if (i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); });
      ctx.closePath();
      ctx.fillStyle = grid[cell.id] || (dark ? "#1e293b" : "#ffffff");
      ctx.fill();
      ctx.strokeStyle = dark ? "#475569" : "#cbd5e1";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    });
  }

  function paintAt(px, py) {
    var list = cells(), best = null, bd = 9999;
    list.forEach(function (c) {
      var d = Math.hypot(c.cx - px, c.cy - py);
      if (d < bd) { bd = d; best = c; }
    });
    if (!best || bd > 32) return;
    grid[best.id] = COLORS[colorIdx];
    painted++;
    if (mirror) {
      var mx = cvs.width - best.cx, mb = null, mbd = 9999;
      list.forEach(function (c) {
        var d = Math.hypot(c.cx - mx, c.cy - best.cy);
        if (d < mbd) { mbd = d; mb = c; }
      });
      if (mb && mbd < 34) grid[mb.id] = COLORS[colorIdx];
    }
    draw();
    var t = T[lang()];
    if (painted >= 8) {
      infoEl.textContent = t.star.replace("{n}", Object.keys(grid).length);
      if (!starred) { starred = true; if (window.HodderNet && window.HodderNet.markStar) window.HodderNet.markStar("shapes-patterns"); }
    } else {
      infoEl.textContent = t.hint + " (" + Object.keys(grid).length + "/8)";
    }
  }

  cvs.addEventListener("pointerdown", function (e) {
    var r = cvs.getBoundingClientRect();
    paintAt((e.clientX - r.left) * (cvs.width / r.width), (e.clientY - r.top) * (cvs.height / r.height));
  });

  function updateUI() {
    renderTools();
    draw();
    infoEl.textContent = T[lang()].hint;
  }
  document.addEventListener("hoddernet:langchange", updateUI);
  window.addEventListener("hoddernet:langchange", updateUI);
  updateUI();
})();
