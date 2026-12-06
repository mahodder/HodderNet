/* HodderNet LEGO Technic Gear Ratio, Compound Gearbox & Torque Lab v2.0 (100% Offline) */
(function () {
  var cv = document.getElementById("gear-canvas");
  if (!cv) return;
  var ctx = cv.getContext("2d");

  var selA = document.getElementById("gear-a");
  var selB = document.getElementById("gear-b");
  var selM = document.getElementById("gear-m");
  var selC = document.getElementById("gear-c");
  var selD = document.getElementById("gear-d");
  var wrapM = document.getElementById("gear-m-wrap");
  var wrapS2 = document.getElementById("gear-s2-wrap");

  var rpmIn = document.getElementById("gear-rpm");
  var rpmOut = document.getElementById("gear-rpm-out");
  var revBtn = document.getElementById("gear-rev");
  var pauseBtn = document.getElementById("gear-pause");
  var readEl = document.getElementById("gear-readout");
  var studEl = document.getElementById("gear-studs");
  var misEl = document.getElementById("gear-mission");
  var scEl = document.getElementById("gear-score");
  var testBtn = document.getElementById("gear-test");

  var mode = "single"; // "single" | "idler" | "compound"
  var bench = "hill";  // "hill" | "drag" | "crane"
  var motorDir = 1;    // 1 = CW, -1 = CCW
  var paused = false;
  var angle = 0;
  var benchPos = 0;    // 0..1 progress for test bench animation

  var MISSIONS = [
    {
      desc: "🏔️ Mission 1 (Monster Truck): Build a 3:1 torque ratio (3× slower, 3× stronger)!",
      check: function (st) { return Math.abs(st.torque - 3) < 0.02; }
    },
    {
      desc: "🏎️ Mission 2 (Drag Racer): Make the output spin 5× FASTER for top speed!",
      check: function (st) { return Math.abs(st.speed - 5) < 0.02; }
    },
    {
      desc: "⚖️ Mission 3 (Direct Drive): Make both gears spin 1:1 in OPPOSITE directions!",
      check: function (st) { return Math.abs(st.torque - 1) < 0.02 && st.outDir !== motorDir; }
    },
    {
      desc: "🔁 Mission 4 (Idler Reverser): Use Idler Mode so the output spins the SAME direction as the motor!",
      check: function (st) { return mode === "idler" && st.outDir === motorDir; }
    },
    {
      desc: "🏗️ Mission 5 (Heavy Crane): Use Compound Mode to build at least 9:1 torque!",
      check: function (st) { return mode === "compound" && st.torque >= 8.99; }
    },
    {
      desc: "⚡ Mission 6 (Hyper-Spinner): Use Compound Mode to spin the output 15× or FASTER!",
      check: function (st) { return mode === "compound" && st.speed >= 14.99; }
    },
    {
      desc: "🧮 Mission 7 (Precision 6:1): Combine gears to hit an EXACT 6:1 torque ratio!",
      check: function (st) { return Math.abs(st.torque - 6) < 0.02; }
    },
    {
      desc: "🚀 Mission 8 (Mega Crawler): Max out a Compound Gearbox to a colossal 25:1 torque!",
      check: function (st) { return mode === "compound" && Math.abs(st.torque - 25) < 0.05; }
    }
  ];

  var mIdx = 0;
  var passedMap = {};

  function getState() {
    var a = Number(selA.value);
    var b = Number(selB.value);
    var m = selM ? Number(selM.value) : 16;
    var c = selC ? Number(selC.value) : 8;
    var d = selD ? Number(selD.value) : 24;
    var rpm = rpmIn ? Number(rpmIn.value) : 60;
    var torque, speed, outDir, studsText;

    if (mode === "single") {
      torque = b / a;
      speed = a / b;
      outDir = -motorDir;
      studsText = "📏 Real LEGO Axle Spacing: (" + a + "T + " + b + "T) ÷ 16 = " + ((a + b) / 16).toFixed(2).replace(/\.?0+$/, "") + " studs apart";
    } else if (mode === "idler") {
      torque = b / a;
      speed = a / b;
      outDir = motorDir;
      var s1 = ((a + m) / 16).toFixed(2).replace(/\.?0+$/, "");
      var s2 = ((m + b) / 16).toFixed(2).replace(/\.?0+$/, "");
      studsText = "📏 Real LEGO Spacing: A↔Idler = " + s1 + " studs · Idler↔B = " + s2 + " studs (Idler flips direction without changing ratio!)";
    } else {
      torque = (b / a) * (d / c);
      speed = (a / b) * (c / d);
      outDir = motorDir;
      var c1 = ((a + b) / 16).toFixed(2).replace(/\.?0+$/, "");
      var c2 = ((c + d) / 16).toFixed(2).replace(/\.?0+$/, "");
      studsText = "📏 Stage 1 (" + a + "T→" + b + "T): " + c1 + " studs · Stage 2 (" + c + "T→" + d + "T): " + c2 + " studs (Middle axle locks B & C together!)";
    }
    return {
      a: a, b: b, m: m, c: c, d: d,
      rpm: rpm,
      outRpm: rpm * speed,
      torque: torque,
      speed: speed,
      outDir: outDir,
      studsText: studsText
    };
  }

  function fmtNum(n) {
    return n >= 10 ? n.toFixed(1).replace(/\.0$/, "") : n.toFixed(2).replace(/\.?0+$/, "");
  }

  function updateUI() {
    if (wrapM) wrapM.hidden = (mode !== "idler");
    if (wrapS2) wrapS2.hidden = (mode !== "compound");
    var st = getState();
    if (rpmOut) rpmOut.textContent = st.rpm + " RPM";
    var dirTxt = st.outDir === motorDir ? "SAME direction ↻" : "OPPOSITE direction ↺";
    if (readEl) {
      readEl.textContent =
        "⚙️ Ratio: " + fmtNum(st.torque) + ":1 · 💨 Output: " + Math.round(st.outRpm) + " RPM (" + fmtNum(st.speed) + "× speed) · 💪 Torque: " + fmtNum(st.torque) + "× · " + dirTxt;
    }
    if (studEl) studEl.textContent = st.studsText;
    if (misEl) misEl.textContent = MISSIONS[mIdx % MISSIONS.length].desc;
  }

  function drawGear(cx, cy, teeth, r, ang, col, label, dirSign) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(ang);
    ctx.fillStyle = col;
    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 2;
    ctx.beginPath();
    var step = (Math.PI * 2) / teeth;
    for (var i = 0; i < teeth; i++) {
      var a1 = i * step;
      var a2 = a1 + step * 0.44;
      ctx.lineTo(Math.cos(a1) * (r + 6), Math.sin(a1) * (r + 6));
      ctx.lineTo(Math.cos(a2) * (r + 6), Math.sin(a2) * (r + 6));
      ctx.lineTo(Math.cos(a2 + step * 0.12) * r, Math.sin(a2 + step * 0.12) * r);
      ctx.lineTo(Math.cos(a1 + step) * r, Math.sin(a1 + step) * r);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // LEGO Technic Cross-Axle Hub
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(0, 0, Math.max(8, r * 0.27), 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#1e293b";
    var arm = Math.max(6, r * 0.22);
    ctx.fillRect(-2.5, -arm, 5, arm * 2);
    ctx.fillRect(-arm, -2.5, arm * 2, 5);
    ctx.restore();

    // Label & spin arrow below/above
    if (label) {
      ctx.fillStyle = "#1e293b";
      ctx.font = "bold 11px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(label + " " + (dirSign > 0 ? "↻" : "↺"), cx, cy + r + 20);
    }
  }

  function drawBench(st) {
    var y0 = 178;
    ctx.fillStyle = "#f1f5f9";
    ctx.fillRect(0, y0, cv.width, cv.height - y0);
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, y0);
    ctx.lineTo(cv.width, y0);
    ctx.stroke();

    if (bench === "hill") {
      // Draw 30-degree ramp
      ctx.fillStyle = "#86efac";
      ctx.beginPath();
      ctx.moveTo(40, cv.height);
      ctx.lineTo(cv.width - 40, y0 + 18);
      ctx.lineTo(cv.width - 40, cv.height);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#15803d";
      ctx.stroke();

      var stalled = st.torque < 2.5;
      if (!paused) {
        if (stalled) {
          benchPos = Math.min(0.32, benchPos + 0.005);
        } else {
          benchPos = (benchPos + Math.max(0.002, Math.min(0.025, 0.004 * st.speed))) % 1;
        }
      }
      var jitter = (stalled && !paused) ? Math.sin(Date.now() * 0.06) * 2.5 : 0;
      var rx = 70 + benchPos * (cv.width - 150) + jitter;
      var ry = cv.height - 14 - benchPos * (cv.height - y0 - 32);

      ctx.save();
      ctx.translate(rx, ry);
      ctx.rotate(-0.15);
      ctx.fillStyle = stalled ? "#ef4444" : "#f59e0b";
      ctx.fillRect(-18, -16, 36, 14);
      ctx.fillStyle = "#1e293b";
      ctx.beginPath();
      ctx.arc(-11, -1, 6, 0, Math.PI * 2);
      ctx.arc(11, -1, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = stalled ? "#dc2626" : "#15803d";
      ctx.font = "bold 12px sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(
        stalled
          ? "🏔️ Hill Climber: STALLED! Needs 2.5×+ torque to climb!"
          : "🏔️ Hill Climber: Climbing smoothly! (" + fmtNum(st.torque) + "× torque)",
        14, y0 + 18
      );
    } else if (bench === "drag") {
      ctx.fillStyle = "#334155";
      ctx.fillRect(20, y0 + 30, cv.width - 40, 26);
      ctx.strokeStyle = "#facc15";
      ctx.setLineDash([12, 10]);
      ctx.beginPath();
      ctx.moveTo(24, y0 + 43);
      ctx.lineTo(cv.width - 24, y0 + 43);
      ctx.stroke();
      ctx.setLineDash([]);

      if (!paused) {
        benchPos = (benchPos + Math.max(0.0015, Math.min(0.045, 0.005 * st.speed))) % 1;
      }
      var cx = 36 + benchPos * (cv.width - 80);
      ctx.fillStyle = "#3b82f6";
      ctx.fillRect(cx - 18, y0 + 28, 36, 12);
      ctx.fillStyle = "#ef4444";
      ctx.fillRect(cx - 10, y0 + 22, 16, 7);
      ctx.fillStyle = "#0f172a";
      ctx.beginPath();
      ctx.arc(cx - 10, y0 + 41, 5, 0, Math.PI * 2);
      ctx.arc(cx + 10, y0 + 41, 5, 0, Math.PI * 2);
      ctx.fill();

      var kmh = Math.round(st.outRpm * 0.45);
      ctx.fillStyle = "#1d4ed8";
      ctx.font = "bold 12px sans-serif";
      ctx.textAlign = "left";
      ctx.fillText("🏎️ Drag Strip: " + kmh + " km/h (" + fmtNum(st.speed) + "× wheel speed)", 14, y0 + 18);
    } else {
      // Crane Winch
      var tooWeak = st.torque < 3;
      if (!paused) {
        if (tooWeak) benchPos = Math.min(0.15, benchPos + 0.004);
        else benchPos = (benchPos + Math.max(0.002, Math.min(0.02, 0.004 * st.speed))) % 1;
      }
      var liftH = tooWeak ? (benchPos * 15 + (paused ? 0 : Math.sin(Date.now() * 0.05) * 1.5)) : benchPos * 40;
      ctx.strokeStyle = "#475569";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(cv.width / 2 - 40, y0 + 12);
      ctx.lineTo(cv.width / 2 + 40, y0 + 12);
      ctx.stroke();
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cv.width / 2, y0 + 12);
      ctx.lineTo(cv.width / 2, cv.height - 16 - liftH);
      ctx.stroke();
      ctx.fillStyle = tooWeak ? "#ef4444" : "#22c55e";
      ctx.fillRect(cv.width / 2 - 16, cv.height - 24 - liftH, 32, 18);
      ctx.fillStyle = "#fff";
      ctx.font = "bold 10px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("100g", cv.width / 2, cv.height - 12 - liftH);

      ctx.fillStyle = tooWeak ? "#dc2626" : "#15803d";
      ctx.font = "bold 12px sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(
        tooWeak
          ? "🏗️ Crane Winch: TOO HEAVY! Needs 3×+ torque to lift 100g!"
          : "🏗️ Crane Winch: Lifting! Pulling force = " + fmtNum(st.torque * 10) + " N",
        14, y0 + 18
      );
    }
  }

  function loop() {
    var st = getState();
    ctx.clearRect(0, 0, cv.width, cv.height);
    // Light clean background for gears
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, cv.width, 178);

    var rad = function (t) { return 12 + t * 1.05; };
    var cy = 82;

    if (mode === "single") {
      var rA = rad(st.a), rB = rad(st.b);
      var cx1 = cv.width / 2 - (rA + rB) / 2 + rA - 3;
      var cx2 = cx1 + rA + rB + 6;
      drawGear(cx1, cy, st.a, rA, angle, "#f59f00", "Driver " + st.a + "T", motorDir);
      drawGear(cx2, cy, st.b, rB, -angle * (st.a / st.b) + Math.PI / st.b, "#339af0", "Output " + st.b + "T", -motorDir);
    } else if (mode === "idler") {
      var rA2 = rad(st.a), rM = rad(st.m), rB2 = rad(st.b);
      var tot = rA2 * 2 + rM * 2 + rB2 * 2 + 12;
      var x1 = (cv.width - tot) / 2 + rA2;
      var x2 = x1 + rA2 + rM + 6;
      var x3 = x2 + rM + rB2 + 6;
      var angM = -angle * (st.a / st.m) + Math.PI / st.m;
      var angB = angle * (st.a / st.b);
      drawGear(x1, cy, st.a, rA2, angle, "#f59f00", "Driver " + st.a + "T", motorDir);
      drawGear(x2, cy, st.m, rM, angM, "#a855f7", "Idler " + st.m + "T", -motorDir);
      drawGear(x3, cy, st.b, rB2, angB, "#339af0", "Output " + st.b + "T", motorDir);
    } else {
      // Compound 2-stage: A -> B (locked to C on middle axle) -> D
      var rA3 = rad(st.a), rB3 = rad(st.b), rC3 = rad(st.c), rD3 = rad(st.d);
      var midX = cv.width / 2;
      var xA = midX - (rA3 + rB3 + 6);
      var xD = midX + (rC3 + rD3 + 6);
      var angMid = -angle * (st.a / st.b) + Math.PI / st.b;
      var angOut = angle * (st.a / st.b) * (st.c / st.d);
      drawGear(xA, cy, st.a, rA3, angle, "#f59f00", "A: " + st.a + "T", motorDir);
      // Draw larger of B/C behind smaller so both are visible on the shared axle!
      if (rB3 >= rC3) {
        drawGear(midX, cy, st.b, rB3, angMid, "#22c55e", "Axle B" + st.b + "/C" + st.c, -motorDir);
        drawGear(midX, cy, st.c, rC3, angMid, "#a855f7", "", -motorDir);
      } else {
        drawGear(midX, cy, st.c, rC3, angMid, "#a855f7", "Axle B" + st.b + "/C" + st.c, -motorDir);
        drawGear(midX, cy, st.b, rB3, angMid, "#22c55e", "", -motorDir);
      }
      drawGear(xD, cy, st.d, rD3, angOut, "#339af0", "D: " + st.d + "T", motorDir);
    }

    drawBench(st);

    if (!paused) {
      angle += motorDir * (st.rpm / 60) * 0.028;
    }
    requestAnimationFrame(loop);
  }

  [selA, selB, selM, selC, selD].forEach(function (s) {
    if (s) s.addEventListener("change", updateUI);
  });
  if (rpmIn) rpmIn.addEventListener("input", updateUI);

  if (revBtn) {
    revBtn.addEventListener("click", function () {
      motorDir *= -1;
      revBtn.textContent = motorDir > 0 ? "↻ Motor: CW" : "↺ Motor: CCW";
      updateUI();
    });
  }
  if (pauseBtn) {
    pauseBtn.addEventListener("click", function () {
      paused = !paused;
      pauseBtn.textContent = paused ? "▶️ Resume" : "⏸️ Pause";
    });
  }

  document.querySelectorAll("[data-gear-mode]").forEach(function (b) {
    b.addEventListener("click", function () {
      mode = b.dataset.gearMode;
      benchPos = 0;
      document.querySelectorAll("[data-gear-mode]").forEach(function (x) { x.classList.toggle("active", x === b); });
      updateUI();
    });
  });

  document.querySelectorAll("[data-gear-bench]").forEach(function (b) {
    b.addEventListener("click", function () {
      bench = b.dataset.gearBench;
      benchPos = 0;
      document.querySelectorAll("[data-gear-bench]").forEach(function (x) { x.classList.toggle("active", x === b); });
    });
  });

  if (testBtn) {
    testBtn.addEventListener("click", function () {
      var st = getState();
      var m = MISSIONS[mIdx % MISSIONS.length];
      if (m.check(st)) {
        passedMap[mIdx % MISSIONS.length] = true;
        var count = Object.keys(passedMap).length;
        mIdx = (mIdx + 1) % MISSIONS.length;
        var extra = "";
        if (count >= 3 && window.HodderNet) {
          window.HodderNet.markStar("lego-engineering");
          if (count === 3 || count === MISSIONS.length) window.HodderNet.celebrate();
          extra = count === MISSIONS.length ? " 🏆 MASTER TECHNIC ENGINEER (8/8)!" : " ⭐ Star earned!";
        }
        if (scEl) scEl.textContent = "🎉 Mission Passed! (" + fmtNum(st.torque) + ":1) · Completed: " + count + " / " + MISSIONS.length + extra;
        updateUI();
      } else {
        if (scEl) scEl.textContent = "🔧 Not quite yet! Check the Mode, Gear Ratio & Direction readout above and tweak your gears!";
      }
    });
  }

  updateUI();
  loop();
})();
