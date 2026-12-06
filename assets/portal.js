/* ============ HodderNet portal: search, filter and tools ============ */
(function () {
  var tiles = Array.prototype.slice.call(document.querySelectorAll(".tile"));
  var labels = Array.prototype.slice.call(document.querySelectorAll(".section-label[data-catlabel]"));
  var searchbox = document.getElementById("searchbox");
  var filterbar = document.getElementById("filterbar");

  function applyFilter() {
    var q = (searchbox.value || "").toLowerCase().trim();
    var cat = filterbar.querySelector(".filterbtn.active").dataset.cat;
    tiles.forEach(function (t) {
      var matchCat = cat === "all" || t.dataset.cat === cat;
      var matchQ = !q || t.textContent.toLowerCase().indexOf(q) !== -1 || t.dataset.tags.indexOf(q) !== -1;
      t.classList.toggle("hidden", !(matchCat && matchQ));
    });
    labels.forEach(function (l) {
      var any = false;
      var grid = l.nextElementSibling;
      grid.querySelectorAll(".tile").forEach(function (t) { if (!t.classList.contains("hidden")) any = true; });
      l.style.display = any ? "" : "none";
      grid.style.display = any ? "" : "none";
    });
  }

  searchbox.addEventListener("input", applyFilter);
  filterbar.addEventListener("click", function (e) {
    var btn = e.target.closest(".filterbtn");
    if (!btn) return;
    filterbar.querySelectorAll(".filterbtn").forEach(function (b) { b.classList.remove("active"); });
    btn.classList.add("active");
    applyFilter();
  });

  /* ---------- modals ---------- */
  [["tool-calc", "modal-calc"], ["tool-msg", "modal-msg"], ["tool-draw", "modal-draw"]].forEach(function (pair) {
    document.getElementById(pair[0]).addEventListener("click", function () { document.getElementById(pair[1]).classList.add("open"); });
  });
  document.querySelectorAll(".modal").forEach(function (m) {
    m.addEventListener("click", function (e) { if (e.target === m) m.classList.remove("open"); });
    m.querySelector(".modal-close").addEventListener("click", function () { m.classList.remove("open"); });
  });
  /* ---------- calculator ---------- */
  (function () {
    var display = document.getElementById("calc-display");
    var grid = document.getElementById("calc-grid");
    var keys = ["C", "⌫", "÷", "×", "7", "8", "9", "-", "4", "5", "6", "+", "1", "2", "3", "=", "0", ".", "±", "("];
    keys.forEach(function (k) {
      var b = document.createElement("button");
      b.textContent = k;
      if ("÷×-=".indexOf(k) !== -1) b.className = "op";
      b.addEventListener("click", function () {
        var v = display.value;
        if (k === "C") { display.value = "0"; return; }
        if (k === "⌫") { display.value = v.length > 1 ? v.slice(0, -1) : "0"; return; }
        if (k === "±") { display.value = v.charAt(0) === "-" ? v.slice(1) : "-" + v; return; }
        if (k === "=") {
          try {
            var expr = v.replace(/÷/g, "/").replace(/×/g, "*");
            if (/^[0-9+\-*/(). ]+$/.test(expr)) {
              var result = Function('"use strict";return (' + expr + ')')();
              display.value = (result === undefined || isNaN(result) || !isFinite(result)) ? "Hmm?" : String(Math.round(result * 1e6) / 1e6);
            } else { display.value = "Hmm?"; }
          } catch (err) { display.value = "Hmm?"; }
          return;
        }
        display.value = (v === "0" || /^[0-9.+\-*/()]+$/.test(v)) ? k : v + k;
      });
      grid.appendChild(b);
    });
  })();

  /* ---------- message box (localStorage) ---------- */
  (function () {
    var KEY = "hoddernet-messages";
    var list = document.getElementById("msglist");
    var form = document.getElementById("msgform");
    function load() {
      var msgs = [];
      try { msgs = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { msgs = []; }
      list.innerHTML = "";
      if (!msgs.length) {
        var empty = document.createElement("div");
        empty.className = "msg";
        empty.innerHTML = "<i>No messages yet — be the first to leave one! 💌</i>";
        list.appendChild(empty);
        return;
      }
      msgs.slice().reverse().forEach(function (m) {
        var d = document.createElement("div");
        d.className = "msg";
        var who = document.createElement("span");
        who.className = "who";
        who.textContent = (m.who || "Anonymous friend");
        var when = document.createElement("span");
        when.className = "when";
        when.textContent = " · " + m.when;
        var body = document.createElement("div");
        body.textContent = m.text;
        d.appendChild(who); d.appendChild(when); d.appendChild(body);
        list.appendChild(d);
      });
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var who = document.getElementById("msg-name").value.trim();
      var text = document.getElementById("msg-text").value.trim();
      if (!text) return;
      var msgs = [];
      try { msgs = JSON.parse(localStorage.getItem(KEY)) || []; } catch (err) { msgs = []; }
      msgs.push({ who: who, text: text, when: new Date().toLocaleDateString() });
      try { localStorage.setItem(KEY, JSON.stringify(msgs)); } catch (err) { /* storage may be blocked on file:// */ }
      document.getElementById("msg-text").value = "";
      load();
    });
    load();
  })();

  /* ---------- draw pad ---------- */
  (function () {
    var canvas = document.getElementById("drawcanvas");
    var ctx = canvas.getContext("2d");
    var tools = document.getElementById("drawtools");
    var colors = ["#2b2b2b", "#e03131", "#f783ac", "#f59f00", "#2b8a3e", "#1971c2", "#7048e8"];
    var current = colors[0];
    var drawing = false;
    ctx.lineWidth = 6; ctx.lineCap = "round"; ctx.lineJoin = "round";

    colors.forEach(function (c, i) {
      var s = document.createElement("span");
      s.className = "swatch" + (i === 0 ? " active" : "");
      s.style.background = c;
      s.addEventListener("click", function () {
        current = c;
        tools.querySelectorAll(".swatch").forEach(function (x) { x.classList.remove("active"); });
        s.classList.add("active");
      });
      tools.appendChild(s);
    });
    var clearBtn = document.createElement("button");
    clearBtn.textContent = "🧽 Clear";
    clearBtn.addEventListener("click", function () { ctx.clearRect(0, 0, canvas.width, canvas.height); });
    tools.appendChild(clearBtn);

    function pos(e) {
      var r = canvas.getBoundingClientRect();
      var src = e.touches ? e.touches[0] : e;
      return { x: (src.clientX - r.left) * (canvas.width / r.width), y: (src.clientY - r.top) * (canvas.height / r.height) };
    }
    function start(e) { drawing = true; var p = pos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.strokeStyle = current; if (e.cancelable) e.preventDefault(); }
    function move(e) { if (!drawing) return; var p = pos(e); ctx.lineTo(p.x, p.y); ctx.stroke(); if (e.cancelable) e.preventDefault(); }
    function end() { drawing = false; }
    canvas.addEventListener("mousedown", start);
    canvas.addEventListener("mousemove", move);
    window.addEventListener("mouseup", end);
    canvas.addEventListener("touchstart", start, { passive: false });
    canvas.addEventListener("touchmove", move, { passive: false });
    canvas.addEventListener("touchend", end);
  })();

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") document.querySelectorAll(".modal.open").forEach(function (m) { m.classList.remove("open"); });
  });
})();