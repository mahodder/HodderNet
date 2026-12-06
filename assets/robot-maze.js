/* ============ HodderNet Robot Maze Coder v2.0 (12 Levels · F1 · Loops · IF · Debugger · Maze Maker) ============ */
(function () {
  var gridEl = document.getElementById("maze-grid");
  if (!gridEl) return;

  var SAVE_KEY = "hoddernet-robot-maze";
  var LEVELS = [
    { name: "1. First Steps", par: 4, hint: "Tap ⬆️ Forward 4 times to grab the diamond!", start: [2, 0, 1], map: [".....", ".....", "....D", ".....", "....."] },
    { name: "2. Corner Turn", par: 9, hint: "Go straight UP, turn ↪️ Right at the top, and head to 💎!", start: [4, 0, 0], map: ["....D", ".#.##", ".#.##", ".#.##", "....."] },
    { name: "3. Loop Square (Use F1!)", par: 6, hint: "Put [⬆️, ⬆️, ⬆️, ⬆️, ↪️] inside F1, then put ONE [🔁 3×F1] block in MAIN!", start: [4, 0, 0], map: ["D...D", ".###.", ".#.#.", ".###.", "....D"] },
    { name: "4. Lava Bridge", par: 10, hint: "Step around the lava pool — use 👣 Step if you want to test one move at a time!", start: [2, 0, 1], map: ["LLLLL", "L...L", "..L.D", "LLLLL", "LLLLL"] },
    { name: "5. Double Diamonds", par: 12, hint: "Grab BOTH 💎 diamonds! Try putting repeated moves into F1 to beat Par.", start: [4, 0, 1], map: ["##.##", "D...D", "##.##", ".....", "....."] },
    { name: "6. Golden Key Vault", par: 14, hint: "Grab the 🗝️ Key first! That unlocks the 🔒 Door guarding the 💎 Diamond.", start: [4, 0, 1], map: ["###GD", "###.#", "K...#", "###.#", "....#"] },
    { name: "7. Portal Warp!", par: 4, hint: "Step onto the 🟣 Portal to warp straight across the lava to the other 🟣 Portal!", start: [2, 0, 1], map: ["LLLLL", "L.P.D", "..P.L", "LLLLL", "LLLLL"] },
    { name: "8. Slippery Ice", par: 7, hint: "Stepping on 🧊 Ice slides you all the way across until dry land or a wall!", start: [4, 0, 0], map: ["..IID", ".#...", ".I...", ".I...", "....."] },
    { name: "9. Ice & Lava Slide", par: 5, hint: "Careful! Slide across the top 🧊 Ice straight into the 💎 Diamond!", start: [2, 0, 1], map: ["LLLLL", "L.IID", "..I.L", "LLLLL", "LLLLL"] },
    { name: "10. Smart Sensor (IF!)", par: 4, hint: "Put [👁️ IF Blocked→R, ⬆️] inside F1, then call [🔁 4×F1, 🔁 4×F1] in MAIN!", start: [4, 0, 0], map: ["....D", ".####", ".####", ".####", "....."] },
    { name: "11. Portal Key Heist", par: 14, hint: "Warp through the 🟣 Portal to grab 🗝️ Key, warp back, and unlock the 🔒 Vault!", start: [5, 0, 1], map: ["K.P#GD", "####.#", "...P.#", "###..#", ".....#", "......"] },
    { name: "12. Grand Master Vault", par: 18, hint: "Combine 🗝️ Key, 🟣 Portals, 🧊 Ice slides, and F1 loops to grab BOTH 💎 Diamonds!", start: [5, 0, 0], map: ["D.II.P", "####.#", "K....#", "#.####", "#P..GD", "....##"] }
  ];

  var DR = [-1, 0, 1, 0], DC = [0, 1, 0, -1], ARROWS = ["⬆️", "➡️", "⬇️", "⬅️"];
  var CMD_LABELS = {
    F: "⬆️", L: "↩️", R: "↪️",
    F1: "🧩F1", "2F1": "🔁2×F1", "3F1": "🔁3×F1", "4F1": "🔁4×F1",
    IBR: "👁️IF→R", IBL: "👁️IF→L"
  };

  var lvlIdx = 0;
  var curMap = [];
  var curStart = [2, 0, 1];
  var mainProg = [];
  var f1Prog = [];
  var activeTrack = "main";
  var editing = false;
  var editTile = "#";
  var speeds = [{ label: "🐢 Slow", ms: 460 }, { label: "🐇 Normal", ms: 240 }, { label: "⚡ Turbo", ms: 90 }];
  var speedIdx = 1;

  var bot = { r: 0, c: 0, d: 1 };
  var hasKey = false;
  var collected = {};
  var execQueue = null;
  var execPos = 0;
  var activeHighlight = null;
  var runTimer = null;

  var progress = {};
  try { progress = JSON.parse(localStorage.getItem(SAVE_KEY)) || {}; } catch (e) { progress = {}; }

  var titleEl = document.getElementById("maze-lvl-title");
  var parEl = document.getElementById("maze-par");
  var mainBox = document.getElementById("maze-main-track");
  var f1Box = document.getElementById("maze-f1-track");
  var statusEl = document.getElementById("maze-status");
  var editBar = document.getElementById("maze-edit-bar");
  var editBtn = document.getElementById("maze-edit-btn");
  var speedBtn = document.getElementById("maze-speed-btn");

  function stopRun() {
    if (runTimer) { clearTimeout(runTimer); runTimer = null; }
    execQueue = null;
    execPos = 0;
    activeHighlight = null;
  }

  function resetBot() {
    stopRun();
    bot = { r: curStart[0], c: curStart[1], d: curStart[2] };
    hasKey = false;
    collected = {};
    renderTracks();
    renderGrid();
  }

  function loadLevel(idx) {
    stopRun();
    editing = false;
    if (editBar) editBar.hidden = true;
    if (editBtn) editBtn.textContent = "🛠️ Maze Maker";
    lvlIdx = (idx + LEVELS.length) % LEVELS.length;
    var lv = LEVELS[lvlIdx];
    curMap = lv.map.slice();
    curStart = lv.start.slice();
    mainProg = [];
    f1Prog = [];
    activeTrack = "main";
    resetBot();
    statusEl.textContent = "💡 " + lv.hint;
  }

  function totalDiamonds() {
    var cnt = 0;
    for (var r = 0; r < curMap.length; r++)
      for (var c = 0; c < curMap.length; c++)
        if (curMap[r][c] === "D") cnt++;
    return cnt;
  }

  function findPortals() {
    var list = [];
    for (var r = 0; r < curMap.length; r++)
      for (var c = 0; c < curMap.length; c++)
        if (curMap[r][c] === "P") list.push([r, c]);
    return list;
  }

  function renderGrid() {
    var N = curMap.length;
    var lv = LEVELS[lvlIdx];
    var stars = progress[lvlIdx] || 0;
    var starTxt = stars === 3 ? " ⭐⭐⭐" : (stars === 2 ? " ⭐⭐" : "");
    titleEl.textContent = (editing ? "🛠️ Editing: " : "") + lv.name + starTxt;
    if (parEl) parEl.textContent = "Par: " + lv.par + " blocks · Your blocks: " + (mainProg.length + f1Prog.length) + (hasKey ? " · 🗝️ Key!" : "");

    gridEl.style.gridTemplateColumns = "repeat(" + N + ", " + (N > 5 ? 50 : 58) + "px)";
    gridEl.innerHTML = "";
    for (var r = 0; r < N; r++) {
      for (var c = 0; c < N; c++) {
        (function (rr, cc) {
          var ch = curMap[rr][cc];
          var cell = document.createElement("div");
          var cls = "maze-cell";
          if (ch === "#") cls += " wall";
          else if (ch === "L") cls += " lava";
          else if (ch === "D" && !collected[rr + "," + cc]) cls += " goal";
          else if (ch === "I") cls += " ice";
          else if (ch === "P") cls += " portal";
          else if (ch === "G" && !hasKey) cls += " locked";
          cell.className = cls;
          cell.style.width = (N > 5 ? 50 : 58) + "px";
          cell.style.height = (N > 5 ? 50 : 58) + "px";
          if (editing) cell.style.cursor = "pointer";

          if (bot.r === rr && bot.c === cc) cell.textContent = "🤖" + ARROWS[bot.d];
          else if (ch === "#") cell.textContent = "🧱";
          else if (ch === "L") cell.textContent = "🌋";
          else if (ch === "D") cell.textContent = collected[rr + "," + cc] ? "✨" : "💎";
          else if (ch === "K") cell.textContent = hasKey ? "" : "🗝️";
          else if (ch === "G") cell.textContent = hasKey ? "🔓" : "🔒";
          else if (ch === "P") cell.textContent = "🟣";
          else if (ch === "I") cell.textContent = "🧊";

          cell.addEventListener("click", function () {
            if (!editing) return;
            if (editTile === "START") {
              curStart = [rr, cc, (curStart[0] === rr && curStart[1] === cc) ? (curStart[2] + 1) % 4 : 1];
              resetBot();
              return;
            }
            if (curStart[0] === rr && curStart[1] === cc) return;
            var row = curMap[rr];
            curMap[rr] = row.slice(0, cc) + editTile + row.slice(cc + 1);
            renderGrid();
          });
          gridEl.appendChild(cell);
        })(r, c);
      }
    }
  }

  function renderTrack(container, arr, trackName) {
    container.classList.toggle("active-track", activeTrack === trackName);
    container.innerHTML = "";
    if (!arr.length) {
      var hint = document.createElement("span");
      hint.style.opacity = "0.65";
      hint.textContent = trackName === "main" ? "(tap commands above to add to MAIN)" : "(optional reusable F1 routine)";
      container.appendChild(hint);
      return;
    }
    arr.forEach(function (cmd, idx) {
      var pill = document.createElement("button");
      pill.type = "button";
      var isRunning = activeHighlight && activeHighlight.track === trackName && activeHighlight.idx === idx;
      pill.className = "code-chip" + (isRunning ? " running" : "");
      pill.textContent = CMD_LABELS[cmd] || cmd;
      pill.title = "Click to remove block";
      pill.addEventListener("click", function (e) {
        e.stopPropagation();
        if (runTimer) return;
        arr.splice(idx, 1);
        renderTracks();
        renderGrid();
      });
      container.appendChild(pill);
    });
  }

  function renderTracks() {
    renderTrack(mainBox, mainProg, "main");
    renderTrack(f1Box, f1Prog, "f1");
  }

  function buildExecQueue() {
    var out = [];
    function expand(arr, trackName, depth) {
      if (depth > 3 || out.length > 160) return;
      arr.forEach(function (cmd, i) {
        if (cmd === "F1" || cmd === "2F1" || cmd === "3F1" || cmd === "4F1") {
          var times = cmd === "F1" ? 1 : Number(cmd.charAt(0));
          for (var t = 0; t < times; t++) expand(f1Prog, "f1", depth + 1);
        } else {
          out.push({ cmd: cmd, track: trackName, idx: i });
        }
      });
    }
    expand(mainProg, "main", 0);
    return out;
  }

  function executeOneStep() {
    if (!execQueue) {
      resetBot();
      execQueue = buildExecQueue();
      execPos = 0;
      if (!execQueue.length) {
        statusEl.textContent = "Add some commands to MAIN first!";
        return "done";
      }
    }
    if (execPos >= execQueue.length) {
      activeHighlight = null;
      renderTracks();
      statusEl.textContent = "🤔 Program finished before collecting all 💎 Diamonds! Debug or add more blocks.";
      return "done";
    }

    var item = execQueue[execPos++];
    activeHighlight = { track: item.track, idx: item.idx };
    var N = curMap.length;
    var cmd = item.cmd;

    if (cmd === "L") {
      bot.d = (bot.d + 3) % 4;
    } else if (cmd === "R") {
      bot.d = (bot.d + 1) % 4;
    } else if (cmd === "IBR" || cmd === "IBL") {
      var tr = bot.r + DR[bot.d], tc = bot.c + DC[bot.d];
      var blocked = tr < 0 || tr >= N || tc < 0 || tc >= N
        || curMap[tr][tc] === "#" || curMap[tr][tc] === "L"
        || (curMap[tr][tc] === "G" && !hasKey);
      if (blocked) bot.d = cmd === "IBR" ? (bot.d + 1) % 4 : (bot.d + 3) % 4;
    } else if (cmd === "F") {
      var portals = findPortals();
      var moved = false;
      for (var slide = 0; slide < N + 2; slide++) {
        var nr = bot.r + DR[bot.d], nc = bot.c + DC[bot.d];
        if (nr < 0 || nr >= N || nc < 0 || nc >= N || curMap[nr][nc] === "#" || (curMap[nr][nc] === "G" && !hasKey)) {
          if (moved && curMap[bot.r][bot.c] === "I") break;
          renderTracks(); renderGrid();
          statusEl.textContent = "💥 Bonk! Robot hit a " + (nr >= 0 && nr < N && nc >= 0 && nc < N && curMap[nr][nc] === "G" ? "🔒 Locked Door (grab 🗝️ Key first!)" : "🧱 Wall") + " on step " + execPos + "!";
          return "fail";
        }
        bot.r = nr; bot.c = nc; moved = true;
        var ch = curMap[bot.r][bot.c];
        if (ch === "L") {
          renderTracks(); renderGrid();
          statusEl.textContent = "🌋 Sizzle! Robot stepped in lava on step " + execPos + " — debug your path!";
          return "fail";
        }
        if (ch === "D") collected[bot.r + "," + bot.c] = true;
        if (ch === "K") hasKey = true;
        if (ch === "P" && portals.length === 2) {
          var dest = (portals[0][0] === bot.r && portals[0][1] === bot.c) ? portals[1] : portals[0];
          bot.r = dest[0]; bot.c = dest[1];
          break;
        }
        if (ch !== "I") break;
      }
    }

    renderTracks();
    renderGrid();

    var need = totalDiamonds();
    var got = Object.keys(collected).length;
    if (need > 0 && got >= need) {
      var used = mainProg.length + f1Prog.length;
      var par = LEVELS[lvlIdx].par;
      var earned = used <= par ? 3 : 2;
      if ((progress[lvlIdx] || 0) < earned) {
        progress[lvlIdx] = earned;
        try { localStorage.setItem(SAVE_KEY, JSON.stringify(progress)); } catch (e) { /* ignore */ }
      }
      var clearedCount = Object.keys(progress).length;
      var extra = "";
      if (clearedCount >= 3 && window.HodderNet) {
        window.HodderNet.markStar("robot-maze");
        window.HodderNet.celebrate();
        extra = " 🌟 Portal Star earned!";
      }
      statusEl.textContent = (earned === 3 ? "🏆 3-STAR MASTER CODER! " : "🎉 LEVEL CLEARED! ") +
        "Solved with " + used + " blocks (Par: " + par + ") · " + clearedCount + " / " + LEVELS.length + " levels cleared!" + extra;
      renderGrid();
      return "win";
    }
    return "continue";
  }

  /* Track focus selection */
  mainBox.addEventListener("click", function () { activeTrack = "main"; renderTracks(); });
  f1Box.addEventListener("click", function () { activeTrack = "f1"; renderTracks(); });

  /* Command buttons */
  document.querySelectorAll("[data-rcmd]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (runTimer) return;
      var cmd = btn.dataset.rcmd;
      var target = activeTrack === "f1" ? f1Prog : mainProg;
      if (activeTrack === "f1" && (cmd === "F1" || cmd === "2F1" || cmd === "3F1" || cmd === "4F1")) {
        statusEl.textContent = "💡 Put F1 / Loop blocks inside MAIN — F1 holds the basic steps!";
        return;
      }
      if (target.length >= 24) return;
      target.push(cmd);
      renderTracks();
      renderGrid();
    });
  });

  document.getElementById("maze-run").addEventListener("click", function () {
    stopRun();
    resetBot();
    execQueue = buildExecQueue();
    execPos = 0;
    if (!execQueue.length) { statusEl.textContent = "Add commands to MAIN first!"; return; }
    statusEl.textContent = "🚀 Running algorithm (" + execQueue.length + " atomic steps)...";
    function loop() {
      var res = executeOneStep();
      if (res === "continue") {
        runTimer = setTimeout(loop, speeds[speedIdx].ms);
      } else {
        runTimer = null;
      }
    }
    runTimer = setTimeout(loop, 150);
  });

  document.getElementById("maze-step").addEventListener("click", function () {
    if (runTimer) return;
    var res = executeOneStep();
    if (res === "continue") statusEl.textContent = "👣 Step " + execPos + " / " + execQueue.length + " executed. Click 👣 Step again!";
  });

  document.getElementById("maze-reset-bot").addEventListener("click", function () {
    resetBot();
    statusEl.textContent = "🤖 Robot reset to start!";
  });

  document.getElementById("maze-clear").addEventListener("click", function () {
    stopRun();
    if (activeTrack === "f1") f1Prog = [];
    else mainProg = [];
    resetBot();
  });

  document.getElementById("maze-prev").addEventListener("click", function () { loadLevel(lvlIdx - 1); });
  document.getElementById("maze-next").addEventListener("click", function () { loadLevel(lvlIdx + 1); });

  if (speedBtn) {
    speedBtn.addEventListener("click", function () {
      speedIdx = (speedIdx + 1) % speeds.length;
      speedBtn.textContent = speeds[speedIdx].label;
    });
  }

  /* Maze Maker Editor + 3 Slots + Share Code */
  if (editBtn && editBar) {
    editBtn.addEventListener("click", function () {
      stopRun();
      editing = !editing;
      editBar.hidden = !editing;
      editBtn.textContent = editing ? "✅ Done Editing" : "🛠️ Maze Maker";
      statusEl.textContent = editing ? "🛠️ Pick a tile below and click grid squares to design your own maze!" : "💡 " + LEVELS[lvlIdx].hint;
      renderGrid();
    });
    editBar.addEventListener("click", function (e) {
      var b = e.target.closest("[data-etile]");
      if (!b) return;
      editTile = b.dataset.etile;
      editBar.querySelectorAll("[data-etile]").forEach(function (x) { x.classList.remove("active"); });
      b.classList.add("active");
    });
  }

  function encodeMaze() {
    return curMap.length + ":" + curStart.join(",") + ":" + curMap.join("|");
  }
  function decodeMaze(str) {
    var parts = String(str || "").trim().split(":");
    if (parts.length !== 3) return false;
    var st = parts[1].split(",").map(Number);
    var rows = parts[2].split("|");
    if (st.length !== 3 || rows.length < 4 || rows.length > 7) return false;
    if (!rows.every(function (r) { return r.length === rows.length; })) return false;
    curMap = rows;
    curStart = st;
    resetBot();
    return true;
  }

  var slotSel = document.getElementById("maze-slot");
  document.getElementById("maze-slot-save").addEventListener("click", function () {
    var s = slotSel ? slotSel.value : "1";
    try {
      localStorage.setItem("hoddernet-maze-slot-" + s, encodeMaze());
      statusEl.textContent = "📥 Saved custom maze to Slot " + s + "!";
    } catch (e) { statusEl.textContent = "⚠️ Could not save slot."; }
  });
  document.getElementById("maze-slot-load").addEventListener("click", function () {
    var s = slotSel ? slotSel.value : "1";
    try {
      var raw = localStorage.getItem("hoddernet-maze-slot-" + s);
      if (raw && decodeMaze(raw)) statusEl.textContent = "📤 Loaded custom maze from Slot " + s + "!";
      else statusEl.textContent = "📭 Slot " + s + " is empty!";
    } catch (e) { statusEl.textContent = "⚠️ Could not load slot."; }
  });
  document.getElementById("maze-share").addEventListener("click", function () {
    var code = encodeMaze();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(function () {
        statusEl.textContent = "📋 Maze Code copied! Share it: " + code;
      });
    } else {
      window.prompt("Copy this Maze Code to share:", code);
    }
  });
  document.getElementById("maze-import").addEventListener("click", function () {
    var code = window.prompt("Paste a HodderNet Maze Code here:");
    if (!code) return;
    if (decodeMaze(code)) statusEl.textContent = "✅ Custom Maze Code loaded! Program your robot to beat it!";
    else statusEl.textContent = "⚠️ That didn't look like a valid Maze Code.";
  });

  loadLevel(0);
})();
