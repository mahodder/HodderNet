# HodderNet mini-sites for category: math (12 sites)
# Single source of truth for this category — imported by content_data.py

SITES = [{'slug': 'math-games',
  'emoji': '🧮',
  'title': 'Math Games Playground',
  'category': 'math',
  'tags': 'maths addition subtraction multiplication numbers quiz game',
  'intro_title': 'Numbers are fun — play and practise!',
  'facts': ["➕ The '+' sign was first used in 1489 — before that, people wrote 'et' (Latin for 'and')!",
            '🔢 The number zero travelled to Europe from India about 1,000 years ago and changed maths '
            'forever.',
            '🎲 Dice were invented about 3,000 years ago, and loading dice with uneven sides was already a '
            'thing back then.',
            '🧮 An abacus can be FASTER than a calculator for simple addition — experts have raced them and '
            'the abacus sometimes wins!',
            "🔍 A 'perfect number' is one where adding up all its divisors gives the number itself — 6 is the "
            'first one (1+2+3=6).',
            '🎯 Roman numerals had no zero — try counting to 10 in Roman without one!'],
  'reveals': [('What is the maths of a smile?',
               'Fibonacci! The spiral patterns in seashells, pinecones and sunflowers follow a number '
               'sequence where each number is the sum of the two before it.'),
              ('Why is 6 interesting?',
               "6 is a 'perfect number' because its divisors 1, 2 and 3 add up to 6. Mathematicians have "
               'loved this ever since ancient Greece.'),
              ('How did people count without numbers?',
               'On their fingers, with tally sticks, with knots in string, and with pebbles — counting '
               'starts with the body!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🎮 Math Challenge Machine</h2>\n'
                          '    <p style="margin-bottom:12px">Pick a mode and tap the right answer — get 5 in '
                          'a row to earn a ⭐ star!</p>\n'
                          '    <div class="game-controls" id="math-modes">\n'
                          '      <button class="game-pill active" type="button" data-mode="add">➕ '
                          'Add</button>\n'
                          '      <button class="game-pill" type="button" data-mode="sub">➖ '
                          'Subtract</button>\n'
                          '      <button class="game-pill" type="button" data-mode="mul">✖️ '
                          'Multiply</button>\n'
                          '      <button class="game-pill" type="button" data-mode="mix">🎲 Mix</button>\n'
                          '      <button class="game-pill" type="button" id="math-diff" data-diff="easy">🌱 '
                          'Easy</button>\n'
                          '    </div>\n'
                          '    <p id="sumq" class="game-prompt"></p>\n'
                          '    <div class="quiz-opts" id="sumopts" style="justify-content:center"></div>\n'
                          '    <div class="quiz-score" id="sumscore">Ready? Tap an answer!</div>\n'
                          '  </section>',
                  'js': '(function(){\n'
                        '  var '
                        'q=document.getElementById("sumq"),opts=document.getElementById("sumopts"),score=document.getElementById("sumscore");\n'
                        '  var '
                        'modeBar=document.getElementById("math-modes"),diffBtn=document.getElementById("math-diff");\n'
                        '  var mode="add",diff="easy",correct=0,streak=0,bestStreak=0,busy=false;\n'
                        '  function rand(min,max){return Math.floor(Math.random()*(max-min+1))+min;}\n'
                        '  function pickOp(){\n'
                        '    if(mode!=="mix")return mode;\n'
                        '    var list=["add","sub","mul"];\n'
                        '    return list[rand(0,2)];\n'
                        '  }\n'
                        '  function next(){\n'
                        '    busy=false;\n'
                        '    var op=pickOp(),a,b,ans,sym;\n'
                        '    var big=diff==="medium";\n'
                        '    if(op==="add"){a=rand(1,big?40:15);b=rand(1,big?40:15);ans=a+b;sym="+";}\n'
                        '    else if(op==="sub"){a=rand(2,big?50:20);b=rand(1,a);ans=a-b;sym="−";}\n'
                        '    else{a=rand(1,big?12:6);b=rand(1,big?10:6);ans=a*b;sym="×";}\n'
                        '    q.textContent=a+" "+sym+" "+b+" = ?";\n'
                        '    opts.innerHTML="";\n'
                        '    var seen=[ans],guard=0;\n'
                        '    while(seen.length<4&&guard<60){\n'
                        '      guard++;\n'
                        '      var spread=op==="mul"?Math.max(4,a):6;\n'
                        '      var d=ans+rand(-spread,spread);\n'
                        '      if(d>=0&&seen.indexOf(d)===-1)seen.push(d);\n'
                        '    }\n'
                        '    seen.sort(function(){return Math.random()-0.5;});\n'
                        '    seen.forEach(function(v){\n'
                        '      var b2=document.createElement("button");\n'
                        '      b2.className="quiz-opt";\n'
                        '      b2.type="button";\n'
                        '      b2.textContent=v;\n'
                        '      b2.addEventListener("click",function(){\n'
                        '        if(busy)return;\n'
                        '        busy=true;\n'
                        '        var btns=opts.querySelectorAll(".quiz-opt");\n'
                        '        btns.forEach(function(x){\n'
                        '          x.disabled=true;\n'
                        '          if(Number(x.textContent)===ans)x.classList.add("correct");\n'
                        '        });\n'
                        '        if(v===ans){\n'
                        '          correct++;streak++;\n'
                        '          if(streak>bestStreak)bestStreak=streak;\n'
                        '          var extra="";\n'
                        '          if(streak===5&&window.HodderNet&&window.HodderNet.markStar){\n'
                        '            window.HodderNet.markStar("math-games");\n'
                        '            extra=" 🌟 Star earned!";\n'
                        '          }\n'
                        '          score.textContent="⭐ Correct! "+correct+" right · Streak: '
                        '"+streak+extra;\n'
                        '        }else{\n'
                        '          b2.classList.add("wrong");\n'
                        '          streak=0;\n'
                        '          score.textContent="😅 It was "+ans+" — try the next one! ("+correct+" '
                        'right)";\n'
                        '        }\n'
                        '        setTimeout(next,700);\n'
                        '      });\n'
                        '      opts.appendChild(b2);\n'
                        '    });\n'
                        '  }\n'
                        '  modeBar.addEventListener("click",function(e){\n'
                        '    var btn=e.target.closest(".game-pill");\n'
                        '    if(!btn)return;\n'
                        '    if(btn===diffBtn){\n'
                        '      diff=diff==="easy"?"medium":"easy";\n'
                        '      diffBtn.textContent=diff==="easy"?"🌱 Easy":"🚀 Medium";\n'
                        '      next();\n'
                        '      return;\n'
                        '    }\n'
                        '    if(!btn.dataset.mode)return;\n'
                        '    mode=btn.dataset.mode;\n'
                        '    '
                        'modeBar.querySelectorAll("[data-mode]").forEach(function(x){x.classList.remove("active");});\n'
                        '    btn.classList.add("active");\n'
                        '    next();\n'
                        '  });\n'
                        '  next();\n'
                        '})();'}},
 {'slug': 'memory-match',
  'emoji': '🃏',
  'title': 'Memory Matching Game',
  'category': 'math',
  'tags': 'memory matching pairs cards brain game',
  'intro_title': 'Train your brain with pairs',
  'facts': ['🧠 Your brain is like a muscle — puzzles and games make it stronger, just like sport makes '
            'muscles stronger!',
            "🃏 Memory games use a skill called 'working memory' — holding information in your head while you "
            'use it.',
            '⏱️ Players often get faster with practice — your brain builds patterns it can remember quickly.',
            "🎴 Matching games were popular in Victorian England with printed cards called 'pairs'.",
            "🔍 Eye-spotting training helps! Professional memory champions don't have superpowers — they use "
            "a technique called the 'memory palace'.",
            "🎯 The game is hard when cards are far apart and easy when they're close — spacing changes the "
            'challenge!'],
  'reveals': [('How does the memory palace trick work?',
               "You imagine a place you know well and mentally 'put' each thing you need to remember in a "
               'different spot. Then you take a walk through it in your mind!'),
              ('Why is it easier to remember things in a story?',
               'Because your brain loves connections! A silly story links facts together, so pulling one out '
               'pulls the rest along with it.')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🎮 Emoji Memory Match</h2>\n'
                          '    <p style="margin-bottom:12px">Flip two cards to find all 6 matching pairs in '
                          'as few moves as you can!</p>\n'
                          '    <div class="game-controls" id="mem-controls">\n'
                          '      <button class="game-pill active" type="button" data-theme="elements">⚛️ '
                          'Elements (8–13!)</button>\n'
                          '      <button class="game-pill" type="button" data-theme="animals">🐾 '
                          'Animals</button>\n'
                          '      <button class="game-pill" type="button" data-theme="space">🚀 '
                          'Space</button>\n'
                          '      <button class="game-pill" type="button" data-theme="food">🍎 Food</button>\n'
                          '      <button class="game-pill" type="button" id="mem-restart">🔄 Play '
                          'Again</button>\n'
                          '    </div>\n'
                          '    <div id="memgrid" class="memgrid"></div>\n'
                          '    <div class="quiz-score" id="memscore">Moves: 0 · Pairs: 0 / 6</div>\n'
                          '  </section>',
                  'js': '(function(){\n'
                        '  var '
                        'grid=document.getElementById("memgrid"),score=document.getElementById("memscore");\n'
                        '  var '
                        'controls=document.getElementById("mem-controls"),restartBtn=document.getElementById("mem-restart");\n'
                        '  var isFr=function(){return window.HODDERNET_LANG==="fr";};\n'
                        '  var themes={\n'
                        '    animals:["🐶","🐱","🦊","🐸","🐵","🦁"],\n'
                        '    space:["🪐","🚀","🌙","⭐","🛸","☄️"],\n'
                        '    food:["🍎","🍕","🍩","🍓","🌮","🍦"]\n'
                        '  };\n'
                        '  var elemPairs=[\n'
                        '    {k:"Au",a:"Au",en:"Gold",fr:"Or"},\n'
                        '    {k:"Fe",a:"Fe",en:"Iron",fr:"Fer"},\n'
                        '    {k:"O2",a:"O₂",en:"Oxygen",fr:"Oxygène"},\n'
                        '    {k:"Na",a:"Na",en:"Sodium",fr:"Sodium"},\n'
                        '    {k:"He",a:"He",en:"Helium",fr:"Hélium"},\n'
                        '    {k:"C",a:"C",en:"Carbon",fr:"Carbone"}\n'
                        '  ];\n'
                        '  var theme="elements",first=null,lock=false,matched=0,moves=0;\n'
                        '  function shuffle(a){for(var i=a.length-1;i>0;i--){var '
                        'j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}\n'
                        '  function start(){\n'
                        '    var fr=isFr();\n'
                        '    grid.innerHTML="";\n'
                        '    first=null;lock=false;matched=0;moves=0;\n'
                        '    score.textContent=fr?"Coups : 0 · Paires : 0 / 6":"Moves: 0 · Pairs: 0 / 6";\n'
                        '    var deck=[];\n'
                        '    if(theme==="elements"){\n'
                        '      elemPairs.forEach(function(p){\n'
                        '        deck.push({key:p.k,face:p.a});\n'
                        '        deck.push({key:p.k,face:fr?p.fr:p.en});\n'
                        '      });\n'
                        '    }else{\n'
                        '      '
                        'themes[theme].forEach(function(e){deck.push({key:e,face:e});deck.push({key:e,face:e});});\n'
                        '    }\n'
                        '    shuffle(deck).forEach(function(item){\n'
                        '      var c=document.createElement("button");\n'
                        '      c.type="button";\n'
                        '      c.className="memcard";\n'
                        '      c.textContent="❓";\n'
                        '      if(theme==="elements")c.style.fontSize="1.05rem";\n'
                        '      c.setAttribute("aria-label","Hidden card");\n'
                        '      c.addEventListener("click",function(){\n'
                        '        if(lock||c.dataset.done||c===first)return;\n'
                        '        c.textContent=item.face;\n'
                        '        c.dataset.key=item.key;\n'
                        '        c.classList.add("flipped");\n'
                        '        c.setAttribute("aria-label","Card "+item.face);\n'
                        '        if(!first){first=c;return;}\n'
                        '        moves++;\n'
                        '        lock=true;\n'
                        '        var a=first,b=c;first=null;\n'
                        '        if(a.dataset.key===b.dataset.key){\n'
                        '          a.dataset.done=b.dataset.done="1";\n'
                        '          a.classList.add("matched");b.classList.add("matched");\n'
                        '          matched++;lock=false;\n'
                        '          if(matched===6){\n'
                        '            score.textContent=isFr()?("🏆 BRAVO ! 6 paires en "+moves+" coups '
                        '!"):("🏆 YOU WIN! All 6 pairs in "+moves+" moves!");\n'
                        '            '
                        'if(window.HodderNet&&window.HodderNet.markStar)window.HodderNet.markStar("memory-match");\n'
                        '          }else{\n'
                        '            score.textContent=isFr()?("🎉 Paire trouvée ! Coups : "+moves+" · Paires '
                        ': "+matched+" / 6"):("🎉 Pair found! Moves: "+moves+" · Pairs: "+matched+" / 6");\n'
                        '          }\n'
                        '        }else{\n'
                        '          score.textContent=isFr()?("Coups : "+moves+" · Paires : "+matched+" / '
                        '6"):("Moves: "+moves+" · Pairs: "+matched+" / 6");\n'
                        '          setTimeout(function(){\n'
                        '            a.textContent="❓";b.textContent="❓";\n'
                        '            a.classList.remove("flipped");b.classList.remove("flipped");\n'
                        '            a.setAttribute("aria-label","Hidden '
                        'card");b.setAttribute("aria-label","Hidden card");\n'
                        '            lock=false;\n'
                        '          },750);\n'
                        '        }\n'
                        '      });\n'
                        '      grid.appendChild(c);\n'
                        '    });\n'
                        '  }\n'
                        '  controls.addEventListener("click",function(e){\n'
                        '    var btn=e.target.closest(".game-pill");\n'
                        '    if(!btn)return;\n'
                        '    if(btn===restartBtn){start();return;}\n'
                        '    if(!btn.dataset.theme)return;\n'
                        '    theme=btn.dataset.theme;\n'
                        '    '
                        'controls.querySelectorAll("[data-theme]").forEach(function(x){x.classList.remove("active");});\n'
                        '    btn.classList.add("active");\n'
                        '    start();\n'
                        '  });\n'
                        '  '
                        'document.addEventListener("hoddernet:langchange",function(){if(theme==="elements")start();});\n'
                        '  start();\n'
                        '})();'}},
 {'slug': 'shapes-patterns',
  'emoji': '🔷',
  'title': 'Shapes & Patterns',
  'category': 'math',
  'tags': 'shapes geometry patterns triangles circles squares logic',
  'intro_title': 'Geometry hiding everywhere',
  'facts': ['🐝 Honeycomb cells are hexagons — the shape that uses the least wax to hold the most honey!',
            '🔺 A triangle is the strongest shape — builders use triangles in bridges and towers because they '
            "can't squash flat.",
            '⚙️ Gears are circles with teeth, and they turn force into movement — clockmakers have used them '
            'for centuries.',
            '🎨 Escher the artist drew shapes that fit together with no gaps — like a puzzle that goes on '
            'forever.',
            '❄️ Snowflakes are hexagons too — six sides, every single one!',
            '🏗️ Tessellations are patterns of shapes with no gaps — think bathroom tiles and quilts.'],
  'reveals': [('How many triangles fit in a hexagon?',
               'Six! Cut a hexagon from its centre and you get six triangles — bees know this without going '
               'to school.'),
              ('What is symmetry?',
               'Symmetry is when one half is the mirror image of the other. Butterfly wings, your own face '
               'and most masks are symmetrical!'),
              ('Why do snakes and worms look like curves?',
               "Circles and curves roll — and rolling is the easiest way to move when you don't have legs!")],
  'quiz': [('Which shape is honeycomb?', ['Hexagon', 'Square', 'Circle'], 0),
           ('What is the strongest shape for bridges?', ['Triangle', 'Circle', 'Heart'], 0),
           ('What is a pattern with no gaps called?', ['A tessellation', 'A mosaic', 'A maze'], 0)],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🔷 Tessellation &amp; Pattern Tile Studio</h2>\n'
                          '    <div class="game-controls" id="shp-tools" style="margin-bottom:8px"></div>\n'
                          '    <canvas id="shp-canvas" width="560" height="240" '
                          'style="width:100%;max-width:560px;display:block;margin:0 auto '
                          '10px;border-radius:14px;border:2px solid '
                          'var(--border);touch-action:none"></canvas>\n'
                          '    <div class="fact" id="shp-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/shapes-tessellation-lab.js"></script>\n'
                          '  </section>',
                  'js': ''},
  'deep_dive': [('The Honeycomb Conjecture Proof',
                 'Mathematician Thomas Hales finally proved in 1999 what bees knew for millions of years: a '
                 'regular hexagonal grid divides a flat plane into equal areas using the absolute MINIMUM '
                 'total perimeter of wax!')]},
 {'slug': 'riddles',
  'emoji': '🤔',
  'title': 'Riddles & Puzzles',
  'category': 'math',
  'tags': 'riddles puzzles brain teasers funny thinking game',
  'intro_title': 'Brain ticklers and giggle-makers',
  'facts': ['🧠 Riddles make your brain work in a special way — you have to think about words in a sneaky new '
            'way!',
            '😂 The best riddle-tellers laugh at their own jokes — laughing is part of solving!',
            "🔍 Puzzle-solving builds 'lateral thinking' — finding sideways answers that don't come straight.",
            '📚 Riddles are VERY old — some written riddles are older than 3,000 years!',
            '🎩 A riddle has two parts: the setup and the twist. The twist is the fun bit.'],
  'reveals': [("What has keys but can't open locks?", 'A piano! It has 88 keys — but no door in sight.'),
              ('I speak without a mouth and hear without ears. What am I?',
               'An echo! Shout in a big cave and it answers you back.'),
              ('What building has the most stories?',
               'A library! Full of stories — and it never needs a lift.'),
              ('What can travel around the world while staying in a corner?',
               'A stamp! It stays in the corner of an envelope but travels everywhere the letter goes.')],
  'quiz': [('What has keys but no locks?', ['A piano', 'A keychain', 'A map'], 0),
           ('What building has the most stories?', ['A library', 'A skyscraper', 'A castle'], 0),
           ('What gets wetter the more it dries?', ['A towel', 'A sponge', 'A fish'], 0)],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>⚖️ Balance Scale Coin Detective</h2>\n'
                          '    <canvas id="rid-canvas" width="560" height="220" '
                          'style="width:100%;max-width:560px;display:block;margin:0 auto '
                          '10px;border-radius:14px;border:2px solid var(--border)"></canvas>\n'
                          '    <div class="game-controls" id="rid-coins" style="margin-bottom:8px"></div>\n'
                          '    <div class="game-controls" id="rid-actions" style="margin-bottom:8px"></div>\n'
                          '    <div class="fact" id="rid-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/riddles-scale-lab.js"></script>\n'
                          '  </section>',
                  'js': ''}},
 {'slug': 'measuring',
  'emoji': '📏',
  'title': 'Measuring Basics',
  'category': 'math',
  'tags': 'measuring lengths weight time money numbers units',
  'intro_title': 'How long? How heavy? How much?',
  'facts': ["👣 People measured with their bodies for centuries — a 'foot' really WAS a foot, and a 'cubit' "
            'was an elbow to fingertip!',
            "⚖️ A metric tonne is exactly 1,000 kilograms — that's as heavy as a small elephant.",
            '📏 A metre is just a bit longer than a yard — about as long as a big stride.',
            "🕐 The word 'second' for time comes from the Latin 'secunda minuta' — meaning a small "
            'minute-within-a-minute!',
            "🐘 Blue whale tongues weigh about as much as an elephant — that's how we measure huge things.",
            '🌡️ 37°C is normal human temperature, but a fever starts around 38°C.'],
  'reveals': [('What is a light-year?',
               "A distance, not a time! It's how far light travels in one year — about 9.5 trillion "
               'kilometres. Stars are measured in light-years because numbers get too big otherwise!'),
              ('Why did people invent standard measures?',
               'Because trading went badly when everyone used their own hand and arm! Kings and queens made '
               'standard weights so markets could trust each other.'),
              ('How big is a millimetre?',
               'Tiny — about the width of a pencil tip. There are 10 millimetres in a centimetre, and 100 '
               'centimetres in a metre!')],
  'quiz': [("What was a 'foot' originally?", ['A real foot', 'A shoe', 'A step'], 0),
           ('What is a light-year?', ['A distance', 'A time', 'A speed'], 0),
           ('How many millimetres in a centimetre?', ['10', '100', '1000'], 0)],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>📏 Virtual Ruler &amp; Metric Lab</h2>\n'
                          '    <div class="game-controls" id="msr-objs" style="margin-bottom:8px"></div>\n'
                          '    <canvas id="msr-canvas" width="560" height="215" '
                          'style="width:100%;max-width:560px;display:block;margin:0 auto '
                          '10px;border-radius:14px;border:2px solid var(--border)"></canvas>\n'
                          '    <div style="max-width:520px;margin:0 auto 10px;text-align:center">\n'
                          '      <div id="msr-val" style="font-weight:800;margin-bottom:4px">10 cm</div>\n'
                          '      <input id="msr-slide" type="range" min="1" max="30" value="10" '
                          'style="width:100%">\n'
                          '    </div>\n'
                          '    <div class="game-controls" style="margin-bottom:8px"><button class="game-pill '
                          'active" id="msr-check" type="button">📏 Check Measurement</button></div>\n'
                          '    <div class="fact" id="msr-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/measuring-lab.js"></script>\n'
                          '  </section>',
                  'js': ''},
  'deep_dive': [('How the Metre Is Defined Today',
                 "Today, 1 metre isn't a metal bar in a vault — it is defined by the speed of light: the "
                 'exact distance light travels in a vacuum in 1 / 299,792,458th of a second!')]},
 {'slug': 'number-sequences',
  'emoji': '🧩',
  'title': 'Sequence & Pattern Cracker',
  'category': 'math',
  'tags': 'math patterns sequences fibonacci primes squares binary logic puzzles brain',
  'intro_emoji': '🧩',
  'intro_title': 'Spot the hidden rule behind every number pattern!',
  'facts': ['🌻 The Fibonacci sequence (1, 1, 2, 3, 5, 8, 13, 21...) is built by adding the previous two '
            'numbers — and appears in sunflower spirals, pinecones, and nautilus shells!',
            '🔢 Prime numbers (2, 3, 5, 7, 11, 13...) can ONLY be divided evenly by 1 and themselves. The '
            'largest known prime has over 41 MILLION digits!',
            '💻 Powers of 2 (1, 2, 4, 8, 16, 32, 64...) are the heartbeat of computers — notice how Minecraft '
            'item stacks max out at 64 (2⁶)!',
            '🔺 Triangular numbers (1, 3, 6, 10, 15, 21...) count how many bowling pins or dots form a neat '
            'triangle — add 1+2+3+4+5 and you get 15!',
            '📦 Square numbers (1, 4, 9, 16, 25...) have a secret shortcut: the gap between each square is '
            'always the next ODD number (+3, +5, +7, +9...)!',
            '❗ Factorials (1!, 2!, 3!, 4!, 5! = 1, 2, 6, 24, 120) grow astonishingly fast — 5! is how many '
            'ways you can line up 5 LEGO minifigures (120 ways)!'],
  'reveals': [('Why do Minecraft stacks stop at 64?',
               'Because 64 = 2⁶ is a clean power of 2 in binary (1000000), making inventory math super tidy '
               'for computers!'),
              ('What is the Collatz Conjecture?',
               "Pick ANY positive whole number: if it's even, divide by 2; if it's odd, multiply by 3 and "
               'add 1. Repeat! Every number ever tested eventually reaches 1 — yet nobody in history has '
               'proved WHY!'),
              ('How do you add 1 + 2 + 3 + ... + 100 in 5 seconds?',
               'Young Carl Friedrich Gauss paired them up: (1+100) + (2+99) + ... = 50 pairs of 101 = '
               '5,050!')],
  'deep_dive': [("Pascal's Triangle Secrets",
                 'Start with 1 at the top; each number below is the sum of the two numbers above it (1 / 1 1 '
                 '/ 1 2 1 / 1 3 3 1 / 1 4 6 4 1). Hidden inside it are powers of 2 (row sums), triangular '
                 'numbers, AND Fibonacci numbers!'),
                ('The Golden Ratio (φ ≈ 1.618)',
                 'Divide any big Fibonacci number by the one before it (like 89 ÷ 55 or 144 ÷ 89) and you '
                 'zoom right in on φ = 1.6180339..., the Golden Ratio!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🧩 Pattern Sequence Cracker (12 Levels!)</h2>\n'
                          '    <p style="margin-bottom:10px">Find the hidden math rule and type the next '
                          'number in the sequence — solve 5 for a ⭐ star or crack all 12!</p>\n'
                          '    <div class="card-head" style="margin-bottom:8px">\n'
                          '      <h3 id="seq-title" style="color:var(--pink-dark);margin:0"></h3>\n'
                          '      <div style="display:flex;gap:6px">\n'
                          '        <button class="mini-btn" type="button" id="seq-prev">⬅️ Prev</button>\n'
                          '        <button class="mini-btn" type="button" id="seq-next">Next ➡️</button>\n'
                          '      </div>\n'
                          '    </div>\n'
                          '    <div class="fact" id="seq-prompt" '
                          'style="font-family:monospace;font-size:1.5rem;font-weight:bold;text-align:center;letter-spacing:2px"></div>\n'
                          '    <form class="mission-input-row" id="seq-form">\n'
                          '      <input id="seq-guess" type="number" placeholder="Next number?" '
                          'autocomplete="off" aria-label="Next number in sequence">\n'
                          '      <button class="mini-btn" type="submit">✅ Check</button>\n'
                          '      <button class="mini-btn" type="button" id="seq-hint">💡 Hint</button>\n'
                          '      <button class="mini-btn" type="button" id="seq-choices-btn">👀 '
                          'Choices</button>\n'
                          '    </form>\n'
                          '    <div class="quiz-opts" id="seq-opts" '
                          'style="justify-content:center;margin-top:8px" hidden></div>\n'
                          '    <div class="quiz-score" id="seq-score" aria-live="polite" '
                          'style="margin-top:10px">Solved: 0 / 12 (Solve 5 for a ⭐ star!)</div>\n'
                          '  </section>',
                  'js': '(function(){\n'
                        '  var puzzles=[\n'
                        '    {rank:"🟢 Warm-Up",seq:"2, 4, 6, 8, 10, ?",ans:12,hint:"Add 2 each '
                        'step!",choices:[11,12,14]},\n'
                        '    {rank:"🟢 Warm-Up",seq:"5, 10, 15, 20, 25, ?",ans:30,hint:"Count by '
                        '5s!",choices:[28,30,35]},\n'
                        '    {rank:"🟢 Warm-Up",seq:"1, 2, 4, 8, 16, ?",ans:32,hint:"Powers of 2 — double the '
                        'number each time!",choices:[24,30,32]},\n'
                        '    {rank:"🔵 Clever",seq:"1, 4, 9, 16, 25, ?",ans:36,hint:"Square numbers: 1×1, '
                        '2×2, 3×3, 4×4, 5×5, 6×6!",choices:[32,36,42]},\n'
                        '    {rank:"🔵 Clever",seq:"1, 1, 2, 3, 5, 8, 13, ?",ans:21,hint:"Fibonacci! Add the '
                        'previous two numbers together (8 + 13).",choices:[19,20,21]},\n'
                        '    {rank:"🔵 Clever",seq:"1, 3, 6, 10, 15, ?",ans:21,hint:"Triangular numbers: the '
                        'gap grows by 1 each time (+2, +3, +4, +5, +6)!",choices:[20,21,22]},\n'
                        '    {rank:"🔵 Clever",seq:"2, 3, 5, 7, 11, 13, ?",ans:17,hint:"Prime numbers! What '
                        'is the next number after 13 divisible only by 1 and itself?",choices:[15,17,19]},\n'
                        '    {rank:"🟣 Tricky",seq:"1, 8, 27, 64, ?",ans:125,hint:"Cube numbers! 1³, 2³, 3³, '
                        '4³, 5³ (5×5×5)!",choices:[100,125,128]},\n'
                        '    {rank:"🟣 Tricky",seq:"3, 6, 12, 24, 48, ?",ans:96,hint:"Multiply by 2 every '
                        'step (48 × 2)!",choices:[72,84,96]},\n'
                        '    {rank:"🟣 Tricky",seq:"100, 95, 85, 70, 50, ?",ans:25,hint:"Subtract 5, then 10, '
                        'then 15, then 20, then 25!",choices:[20,25,30]},\n'
                        '    {rank:"🏆 Genius",seq:"1, 2, 6, 24, 120, ?",ans:720,hint:"Factorials! Multiply '
                        'by 2, then ×3, then ×4, then ×5, then ×6 (120 × 6)!",choices:[240,600,720]},\n'
                        '    {rank:"🏆 Genius",seq:"2, 5, 11, 23, 47, ?",ans:95,hint:"Each step: double the '
                        'number and add 1! (47 × 2 + 1)",choices:[94,95,96]}\n'
                        '  ];\n'
                        '  var idx=0,solved={};\n'
                        '  var '
                        'titleEl=document.getElementById("seq-title"),promptEl=document.getElementById("seq-prompt");\n'
                        '  var '
                        'guessEl=document.getElementById("seq-guess"),optsEl=document.getElementById("seq-opts"),scoreEl=document.getElementById("seq-score");\n'
                        '\n'
                        '  function countSolved(){return Object.keys(solved).length;}\n'
                        '  function check(val){\n'
                        '    var n=Number(val);\n'
                        '    if(isNaN(n)||val==="")return;\n'
                        '    var p=puzzles[idx];\n'
                        '    if(n===p.ans){\n'
                        '      var isNew=!solved[idx];\n'
                        '      solved[idx]=true;\n'
                        '      var c=countSolved();\n'
                        '      var extra="";\n'
                        '      '
                        'if(c===5&&isNew&&window.HodderNet){window.HodderNet.markStar("number-sequences");window.HodderNet.celebrate();extra=" '
                        '🌟 Star earned!";}\n'
                        '      else '
                        'if(c===puzzles.length&&isNew&&window.HodderNet){window.HodderNet.markStar("number-sequences");window.HodderNet.celebrate();extra=" '
                        '🏆 ALL 12 PATTERNS CRACKED!";}\n'
                        '      scoreEl.textContent="🎉 Spot on! Answer = "+p.ans+" · Solved: "+c+" / '
                        '"+puzzles.length+extra;\n'
                        '      guessEl.value="";\n'
                        '      render(true);\n'
                        '    }else{\n'
                        '      scoreEl.textContent="🤔 Not "+n+" — look closely at how each step changes, or '
                        'click 💡 Hint!";\n'
                        '    }\n'
                        '  }\n'
                        '  function render(keepScore){\n'
                        '    var p=puzzles[idx];\n'
                        '    titleEl.textContent="Level "+(idx+1)+"/"+puzzles.length+" · '
                        '"+p.rank+(solved[idx]?" ✅":"");\n'
                        '    promptEl.textContent=p.seq;\n'
                        '    optsEl.hidden=true;\n'
                        '    optsEl.innerHTML="";\n'
                        '    p.choices.slice().sort(function(){return '
                        'Math.random()-0.5;}).forEach(function(num){\n'
                        '      var b=document.createElement("button");\n'
                        '      b.type="button";b.className="quiz-opt";b.textContent=num;\n'
                        '      b.addEventListener("click",function(){check(num);});\n'
                        '      optsEl.appendChild(b);\n'
                        '    });\n'
                        '    if(!keepScore)scoreEl.textContent="Solved: "+countSolved()+" / '
                        '"+puzzles.length+(solved[idx]?" (Already solved! ✅)":" (Solve 5 for a ⭐ star!)");\n'
                        '  }\n'
                        '  '
                        'document.getElementById("seq-form").addEventListener("submit",function(e){e.preventDefault();check(guessEl.value);});\n'
                        '  '
                        'document.getElementById("seq-hint").addEventListener("click",function(){scoreEl.textContent="💡 '
                        'Hint: "+puzzles[idx].hint;});\n'
                        '  '
                        'document.getElementById("seq-choices-btn").addEventListener("click",function(){optsEl.hidden=!optsEl.hidden;});\n'
                        '  '
                        'document.getElementById("seq-prev").addEventListener("click",function(){idx=(idx-1+puzzles.length)%puzzles.length;guessEl.value="";render(false);});\n'
                        '  '
                        'document.getElementById("seq-next").addEventListener("click",function(){idx=(idx+1)%puzzles.length;guessEl.value="";render(false);});\n'
                        '  render(false);\n'
                        '})();'}},
 {'slug': 'strategy-nim',
  'emoji': '♟️',
  'title': 'Strategy, Chess & Game Theory',
  'category': 'math',
  'tags': 'chess strategy game theory nim math logic puzzles binary xor ai games',
  'intro_emoji': '♟️',
  'intro_title': 'Think three moves ahead like a grandmaster!',
  'facts': ['♟️ There are more possible chess games (the Shannon Number: ~10¹²⁰) than there are ATOMS in the '
            'entire observable universe (~10⁸⁰)!',
            "🧠 In 1997, IBM's Deep Blue became the first computer to defeat a reigning World Chess Champion "
            '(Garry Kasparov) in a full match!',
            "🎯 'Game Theory' is the math of strategy — scientists use it to study chess, auctions, traffic "
            'jams, and even how animals decide whether to share or compete!',
            '🔢 The ancient stone-taking game of Nim looks like guesswork, yet mathematicians proved it has a '
            '100% unbeatable winning strategy using binary XOR!',
            '🐴 A chess Knight is the only piece that can jump over other pieces — and every single move it '
            'makes ALWAYS lands on the opposite square colour!',
            '👑 The longest possible chess game before a draw rule kicks in is over 5,000 moves, yet the '
            "fastest possible checkmate ('Fool's Mate') takes just TWO moves!"],
  'reveals': [('What is the secret binary trick to winning Nim?',
               'Write the number of gems in each pile in binary and XOR them together (called the '
               "'nim-sum'). If you leave your opponent a nim-sum of 0 (like two equal piles: 3 and 3), you "
               'can copy their moves and ALWAYS win!'),
              ("What is a 'fork' in chess?",
               "A sneaky tactical move where ONE piece (especially a Knight!) attacks two of your opponent's "
               'valuable pieces at the exact same time so they can only save one!'),
              ("What is the 'Prisoner's Dilemma'?",
               'A famous Game Theory puzzle showing why two players cooperating together beats both acting '
               'selfishly — it explains why teamwork evolved in nature!')],
  'deep_dive': [('Solved Games vs. Unsolved Games',
                 "Tic-Tac-Toe and Checkers are 'solved' (a computer knows the exact optimal play from move "
                 '1). Chess and Go are so astronomically huge that even the fastest supercomputers still '
                 'rely on clever search and neural networks!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>♟️ Nim Gem Strategy Duel</h2>\n'
                          '    <p style="margin-bottom:10px">Take <strong>1, 2, or 3 gems</strong> from any '
                          'single pile on your turn. Whoever takes the <strong>VERY LAST GEM</strong> wins! '
                          'Beat the AI to earn a ⭐ star!</p>\n'
                          '    <div id="nim-piles" class="nim-piles"></div>\n'
                          '    <div class="game-controls" style="margin-top:12px">\n'
                          '      <button class="mini-btn" type="button" id="nim-reset">🔄 New Game</button>\n'
                          '      <button class="mini-btn" type="button" id="nim-tip">💡 Strategy '
                          'Hint</button>\n'
                          '    </div>\n'
                          '    <div class="quiz-score" id="nim-status" aria-live="polite">Your turn! Click a '
                          'pile button to take gems.</div>\n'
                          '  </section>',
                  'js': '(function(){\n'
                        '  var piles=[3,5,7],turn="player",over=false;\n'
                        '  var '
                        'wrap=document.getElementById("nim-piles"),statusEl=document.getElementById("nim-status");\n'
                        '\n'
                        '  function total(){return piles[0]+piles[1]+piles[2];}\n'
                        '  function render(){\n'
                        '    wrap.innerHTML="";\n'
                        '    piles.forEach(function(cnt,i){\n'
                        '      var col=document.createElement("div");\n'
                        '      col.className="fact";\n'
                        '      col.style.textAlign="center";\n'
                        '      var gems="";\n'
                        '      for(var k=0;k<cnt;k++)gems+="💎";\n'
                        '      col.innerHTML="<strong>Pile "+(i+1)+" ("+cnt+")</strong><div '
                        'style=\'font-size:1.35rem;min-height:2rem;margin:6px 0\'>"+(gems||"· empty '
                        '·")+"</div>";\n'
                        '      var btns=document.createElement("div");\n'
                        '      btns.className="game-controls";\n'
                        '      btns.style.marginBottom="0";\n'
                        '      [1,2,3].forEach(function(n){\n'
                        '        var b=document.createElement("button");\n'
                        '        b.type="button";b.className="mini-btn";b.textContent="-"+n;\n'
                        '        b.disabled=over||turn!=="player"||cnt<n;\n'
                        '        b.addEventListener("click",function(){playerMove(i,n);});\n'
                        '        btns.appendChild(b);\n'
                        '      });\n'
                        '      col.appendChild(btns);\n'
                        '      wrap.appendChild(col);\n'
                        '    });\n'
                        '  }\n'
                        '\n'
                        '  function playerMove(pileIdx,take){\n'
                        '    if(over||turn!=="player"||piles[pileIdx]<take)return;\n'
                        '    piles[pileIdx]-=take;\n'
                        '    if(total()===0){\n'
                        '      over=true;\n'
                        '      statusEl.textContent="🏆 YOU BEAT THE AI! Master Strategist! 🌟 Star earned!";\n'
                        '      '
                        'if(window.HodderNet){window.HodderNet.markStar("strategy-nim");window.HodderNet.celebrate();}\n'
                        '      render();\n'
                        '      return;\n'
                        '    }\n'
                        '    turn="ai";\n'
                        '    statusEl.textContent="🤖 AI is thinking...";\n'
                        '    render();\n'
                        '    setTimeout(aiMove,650);\n'
                        '  }\n'
                        '\n'
                        '  function aiMove(){\n'
                        '    if(over)return;\n'
                        '    /* Smart-but-beatable AI: plays winning move 65% of the time, otherwise random '
                        'legal move */\n'
                        '    var chosen=null;\n'
                        '    if(Math.random()<0.65){\n'
                        '      outer: for(var i=0;i<3;i++){\n'
                        '        for(var t=1;t<=Math.min(3,piles[i]);t++){\n'
                        '          var copy=piles.slice();copy[i]-=t;\n'
                        '          if((copy[0]^copy[1]^copy[2])===0){chosen=[i,t];break outer;}\n'
                        '        }\n'
                        '      }\n'
                        '    }\n'
                        '    if(!chosen){\n'
                        '      var nonEmpty=[0,1,2].filter(function(i){return piles[i]>0;});\n'
                        '      var pi=nonEmpty[Math.floor(Math.random()*nonEmpty.length)];\n'
                        '      var tk=Math.floor(Math.random()*Math.min(3,piles[pi]))+1;\n'
                        '      chosen=[pi,tk];\n'
                        '    }\n'
                        '    piles[chosen[0]]-=chosen[1];\n'
                        '    if(total()===0){\n'
                        '      over=true;\n'
                        '      statusEl.textContent="🤖 AI took "+chosen[1]+" from Pile "+(chosen[0]+1)+" and '
                        'grabbed the last gem! Hit 🔄 New Game to outsmart it!";\n'
                        '    }else{\n'
                        '      turn="player";\n'
                        '      statusEl.textContent="🤖 AI took "+chosen[1]+" from Pile "+(chosen[0]+1)+". '
                        'Your turn!";\n'
                        '    }\n'
                        '    render();\n'
                        '  }\n'
                        '\n'
                        '  document.getElementById("nim-reset").addEventListener("click",function(){\n'
                        '    piles=[3,5,7];turn="player";over=false;\n'
                        '    statusEl.textContent="Your turn! Take 1, 2, or 3 gems from any pile.";\n'
                        '    render();\n'
                        '  });\n'
                        '  document.getElementById("nim-tip").addEventListener("click",function(){\n'
                        '    statusEl.textContent="💡 Pro Tip: Try to leave TWO equal piles (like 3 & 3, or 2 '
                        '& 2) and 0 in the third — then mirror whatever the AI does!";\n'
                        '  });\n'
                        '  render();\n'
                        '})();'}},
 {'slug': 'logic-minesweeper',
  'emoji': '💣',
  'title': 'Logic Minesweeper',
  'category': 'math',
  'tags': 'minesweeper logic deduction puzzle math grid strategy brain game',
  'intro_emoji': '💣',
  'intro_title': 'Pure deductive logic — no guessing required!',
  'facts': ['🧠 Every number revealed in Minesweeper tells you the EXACT count of hidden mines touching that '
            'square (including diagonals — up to 8 neighbours)!',
            "🚩 Placing a flag on a square you've logically proved is a mine lets you safely clear every "
            'other neighbour around a satisfied number!',
            '💻 Minesweeper was famously bundled with Windows in 1990 partly to help people practise fast, '
            'accurate left- and right-clicking with a computer mouse!',
            '🔢 Mathematician Richard Kaye proved in 2000 that solving arbitrary giant Minesweeper boards is '
            "'NP-complete' — connected to one of the million-dollar Millennium Prize math problems!",
            '🔍 Corner squares only have 3 neighbours, edge squares have 5, and middle squares have 8 — '
            "spotting corners and '1-2-1' wall patterns is a pro-level superpower!",
            "🎯 If a square shows '0' (blank), it has ZERO mines around it — so the game automatically "
            'flood-fills all safe neighbours in one chain reaction!'],
  'reveals': [("What is the famous '1-2-1' pattern?",
               'When three squares in a row along a flat edge read 1-2-1, the two mines MUST be directly in '
               "front of the two '1's — and the square in front of the '2' is guaranteed 100% SAFE!"),
              ('Can you lose on your very first click?',
               'Not in HodderNet Minesweeper! Mines are placed AFTER your first click so your opening move '
               'is always safe!')],
  'deep_dive': [('Satisfiability & Boolean Constraints',
                 'Every numbered tile in Minesweeper is actually a Boolean algebra equation! Computer '
                 "scientists use Minesweeper to teach 'constraint satisfaction' — the exact same math used "
                 'to schedule airline flights and solve Sudoku!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>💣 Logic Minesweeper</h2>\n'
                          '    <p style="margin-bottom:10px">Reveal every safe square without hitting a '
                          'mine! Toggle <strong>🚩 Flag Mode</strong> (or right-click) to mark mines — win '
                          'any board to earn a ⭐ star!</p>\n'
                          '    <div class="game-controls">\n'
                          '      <button class="game-pill active" type="button" id="ms-easy">🌱 6×6 (5 '
                          'mines)</button>\n'
                          '      <button class="game-pill" type="button" id="ms-med">🚀 8×8 (10 '
                          'mines)</button>\n'
                          '      <button class="mini-btn" type="button" id="ms-flag-mode">⛏️ Mode: '
                          'Reveal</button>\n'
                          '      <button class="mini-btn" type="button" id="ms-reset">🔄 New Board</button>\n'
                          '    </div>\n'
                          '    <div id="ms-grid" class="ms-grid"></div>\n'
                          '    <div class="quiz-score" id="ms-status" '
                          'style="text-align:center;margin-top:10px" aria-live="polite"></div>\n'
                          '  </section>',
                  'js': '(function(){\n'
                        '  var N=6,MINES=5,flagMode=false,firstClick=true,over=false,board=[];\n'
                        '  var '
                        'gridEl=document.getElementById("ms-grid"),stEl=document.getElementById("ms-status");\n'
                        '  var flagBtn=document.getElementById("ms-flag-mode");\n'
                        '\n'
                        '  function init(){\n'
                        '    firstClick=true;over=false;board=[];\n'
                        '    for(var r=0;r<N;r++){\n'
                        '      board[r]=[];\n'
                        '      for(var c=0;c<N;c++)board[r][c]={m:false,rev:false,f:false,n:0};\n'
                        '    }\n'
                        '    stEl.textContent="Tap any square to start! Mines hidden: "+MINES;\n'
                        '    render();\n'
                        '  }\n'
                        '  function placeMines(safeR,safeC){\n'
                        '    var placed=0;\n'
                        '    while(placed<MINES){\n'
                        '      var r=Math.floor(Math.random()*N),c=Math.floor(Math.random()*N);\n'
                        '      if((r===safeR&&c===safeC)||board[r][c].m)continue;\n'
                        '      board[r][c].m=true;placed++;\n'
                        '    }\n'
                        '    for(var r2=0;r2<N;r2++){\n'
                        '      for(var c2=0;c2<N;c2++){\n'
                        '        var cnt=0;\n'
                        '        for(var dr=-1;dr<=1;dr++)for(var dc=-1;dc<=1;dc++){\n'
                        '          var nr=r2+dr,nc=c2+dc;\n'
                        '          if(nr>=0&&nr<N&&nc>=0&&nc<N&&board[nr][nc].m)cnt++;\n'
                        '        }\n'
                        '        board[r2][c2].n=cnt;\n'
                        '      }\n'
                        '    }\n'
                        '  }\n'
                        '  function reveal(r,c){\n'
                        '    if(r<0||r>=N||c<0||c>=N)return;\n'
                        '    var cell=board[r][c];\n'
                        '    if(cell.rev||cell.f)return;\n'
                        '    cell.rev=true;\n'
                        '    if(cell.n===0&&!cell.m){\n'
                        '      for(var dr=-1;dr<=1;dr++)for(var dc=-1;dc<=1;dc++)reveal(r+dr,c+dc);\n'
                        '    }\n'
                        '  }\n'
                        '  function checkWin(){\n'
                        '    var safeLeft=0;\n'
                        '    for(var r=0;r<N;r++)for(var '
                        'c=0;c<N;c++)if(!board[r][c].m&&!board[r][c].rev)safeLeft++;\n'
                        '    if(safeLeft===0){\n'
                        '      over=true;\n'
                        '      stEl.textContent="🏆 BOARD CLEARED! Pure logical deduction! 🌟 Star earned!";\n'
                        '      '
                        'if(window.HodderNet){window.HodderNet.markStar("logic-minesweeper");window.HodderNet.celebrate();}\n'
                        '    }\n'
                        '  }\n'
                        '  function render(){\n'
                        '    gridEl.style.gridTemplateColumns="repeat("+N+", 44px)";\n'
                        '    gridEl.innerHTML="";\n'
                        '    var flags=0;\n'
                        '    for(var r=0;r<N;r++)for(var c=0;c<N;c++)if(board[r][c].f)flags++;\n'
                        '    if(!over&&!firstClick)stEl.textContent="🚩 Flags placed: "+flags+" / "+MINES;\n'
                        '    for(var r2=0;r2<N;r2++){\n'
                        '      for(var c2=0;c2<N;c2++){\n'
                        '        (function(rr,cc){\n'
                        '          var cell=board[rr][cc];\n'
                        '          var b=document.createElement("button");\n'
                        '          b.type="button";\n'
                        '          b.className="ms-cell"+(cell.rev?" open":"")+(cell.rev&&cell.m?" '
                        'boom":"");\n'
                        '          if(cell.rev)b.textContent=cell.m?"💣":(cell.n?String(cell.n):"");\n'
                        '          else if(cell.f)b.textContent="🚩";\n'
                        '          b.addEventListener("contextmenu",function(e){\n'
                        '            e.preventDefault();\n'
                        '            if(over||cell.rev)return;\n'
                        '            cell.f=!cell.f;render();\n'
                        '          });\n'
                        '          b.addEventListener("click",function(){\n'
                        '            if(over||cell.rev)return;\n'
                        '            if(flagMode){cell.f=!cell.f;render();return;}\n'
                        '            if(cell.f)return;\n'
                        '            if(firstClick){placeMines(rr,cc);firstClick=false;}\n'
                        '            if(cell.m){\n'
                        '              over=true;\n'
                        '              for(var i=0;i<N;i++)for(var '
                        'j=0;j<N;j++)if(board[i][j].m)board[i][j].rev=true;\n'
                        '              stEl.textContent="💥 Boom! Hit a mine — hit 🔄 New Board to try '
                        'again!";\n'
                        '              render();return;\n'
                        '            }\n'
                        '            reveal(rr,cc);\n'
                        '            checkWin();\n'
                        '            render();\n'
                        '          });\n'
                        '          gridEl.appendChild(b);\n'
                        '        })(r2,c2);\n'
                        '      }\n'
                        '    }\n'
                        '  }\n'
                        '  flagBtn.addEventListener("click",function(){\n'
                        '    flagMode=!flagMode;\n'
                        '    flagBtn.textContent=flagMode?"🚩 Mode: Flag":"⛏️ Mode: Reveal";\n'
                        '  });\n'
                        '  document.getElementById("ms-easy").addEventListener("click",function(){\n'
                        '    N=6;MINES=5;\n'
                        '    document.getElementById("ms-easy").classList.add("active");\n'
                        '    document.getElementById("ms-med").classList.remove("active");\n'
                        '    init();\n'
                        '  });\n'
                        '  document.getElementById("ms-med").addEventListener("click",function(){\n'
                        '    N=8;MINES=10;\n'
                        '    document.getElementById("ms-med").classList.add("active");\n'
                        '    document.getElementById("ms-easy").classList.remove("active");\n'
                        '    init();\n'
                        '  });\n'
                        '  document.getElementById("ms-reset").addEventListener("click",init);\n'
                        '  init();\n'
                        '})();'}},
 {'slug': 'game-2048',
  'emoji': '🔢',
  'title': '2048 Powers of 2',
  'category': 'math',
  'tags': '2048 powers of two binary math puzzle tiles game strategy numbers',
  'intro_emoji': '🔢',
  'intro_title': 'Merge binary powers of 2 all the way to 2048!',
  'facts': ['⚡ Every tile in 2048 is a pure power of 2: 2¹=2, 2²=4, 2³=8, 2⁴=16, 2⁵=32, 2⁶=64 (a Minecraft '
            'stack!), 2⁷=128, 2⁸=256, 2⁹=512, 2¹⁰=1024, 2¹¹=2048!',
            "🧠 The winning pro strategy in 2048 is the 'Corner Snake': keep your biggest tile locked in ONE "
            'corner and line up smaller tiles in descending order beside it!',
            '💻 19-year-old Italian developer Gabriele Cirulli coded the original 2048 in a single weekend in '
            '2014 — and millions of people played it within days!',
            "📈 Because each merge doubles the value, reaching 2048 takes at least 1,024 base '2' tiles "
            'combined in a giant binary tree!'],
  'reveals': [('What is the highest tile mathematically possible on a 4×4 board?',
               '131,072 (2¹⁷)! That would fill all 16 squares with 2, 4, 8, 16 ... all the way up to 65,536 '
               'merging into 131,072!'),
              ('Why does 1,024 matter in computers?',
               '1,024 = 2¹⁰ is 1 Kibibyte (roughly 1 kilobyte) — computers love powers of 2 because memory '
               'addresses are counted in binary!')],
  'deep_dive': [('Exponential Scaling in Binary',
                 'Going from 2 to 64 takes 6 doublings. Going from 64 to 2048 takes only 5 MORE doublings — '
                 'yet 2048 is 32 TIMES larger than 64!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🔢 2048 Powers-of-2 Arcade</h2>\n'
                          '    <p style="margin-bottom:10px">Use <strong>Arrow keys / WASD</strong> or tap '
                          'the directional buttons below to slide &amp; merge matching tiles! Reach '
                          '<strong>256</strong> for a ⭐ star (or <strong>2048</strong> for glory!).</p>\n'
                          '    <div id="g2048-hud" class="quiz-score" '
                          'style="text-align:center;margin-bottom:8px">Score: 0</div>\n'
                          '    <div id="g2048-grid" class="g2048-grid"></div>\n'
                          '    <div class="game-controls" style="margin-top:12px">\n'
                          '      <button class="mini-btn" type="button" data-dir="left">⬅️</button>\n'
                          '      <button class="mini-btn" type="button" data-dir="up">⬆️</button>\n'
                          '      <button class="mini-btn" type="button" data-dir="down">⬇️</button>\n'
                          '      <button class="mini-btn" type="button" data-dir="right">➡️</button>\n'
                          '      <button class="mini-btn" type="button" id="g2048-reset">🔄 New '
                          'Game</button>\n'
                          '    </div>\n'
                          '  </section>',
                  'js': '(function(){\n'
                        '  var g=[],score=0,best=0,starred=false;\n'
                        '  var BEST_K="hoddernet-2048-best";\n'
                        '  try{best=Number(localStorage.getItem(BEST_K)||"0");}catch(e){}\n'
                        '  var '
                        'gridEl=document.getElementById("g2048-grid"),hudEl=document.getElementById("g2048-hud");\n'
                        '  var '
                        'colors={0:"#e9ecef",2:"#fff9db",4:"#ffe066",8:"#ffa94d",16:"#ff8787",32:"#fa5252",64:"#e03131",128:"#74c0fc",256:"#339af0",512:"#b197fc",1024:"#7950f2",2048:"#40c057"};\n'
                        '\n'
                        '  function spawn(){\n'
                        '    var empty=[];\n'
                        '    for(var r=0;r<4;r++)for(var c=0;c<4;c++)if(g[r][c]===0)empty.push([r,c]);\n'
                        '    if(!empty.length)return;\n'
                        '    var p=empty[Math.floor(Math.random()*empty.length)];\n'
                        '    g[p[0]][p[1]]=Math.random()<0.9?2:4;\n'
                        '  }\n'
                        '  function reset(){\n'
                        '    g=[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]];score=0;\n'
                        '    spawn();spawn();render();\n'
                        '  }\n'
                        '  function slideRow(row){\n'
                        '    var arr=row.filter(function(x){return x!==0;});\n'
                        '    for(var i=0;i<arr.length-1;i++){\n'
                        '      if(arr[i]===arr[i+1]){\n'
                        '        arr[i]*=2;score+=arr[i];\n'
                        '        if(arr[i]>=256&&!starred){\n'
                        '          starred=true;\n'
                        '          '
                        'if(window.HodderNet){window.HodderNet.markStar("game-2048");window.HodderNet.celebrate();}\n'
                        '        }\n'
                        '        arr.splice(i+1,1);\n'
                        '      }\n'
                        '    }\n'
                        '    while(arr.length<4)arr.push(0);\n'
                        '    return arr;\n'
                        '  }\n'
                        '  function move(dir){\n'
                        '    var before=JSON.stringify(g);\n'
                        '    if(dir==="left"){for(var r=0;r<4;r++)g[r]=slideRow(g[r]);}\n'
                        '    else if(dir==="right"){for(var '
                        'r2=0;r2<4;r2++)g[r2]=slideRow(g[r2].slice().reverse()).reverse();}\n'
                        '    else if(dir==="up"){\n'
                        '      for(var c=0;c<4;c++){\n'
                        '        var col=slideRow([g[0][c],g[1][c],g[2][c],g[3][c]]);\n'
                        '        for(var r3=0;r3<4;r3++)g[r3][c]=col[r3];\n'
                        '      }\n'
                        '    }else if(dir==="down"){\n'
                        '      for(var c2=0;c2<4;c2++){\n'
                        '        var col2=slideRow([g[3][c2],g[2][c2],g[1][c2],g[0][c2]]).reverse();\n'
                        '        for(var r4=0;r4<4;r4++)g[r4][c2]=col2[r4];\n'
                        '      }\n'
                        '    }\n'
                        '    if(JSON.stringify(g)!==before){\n'
                        '      '
                        'if(score>best){best=score;try{localStorage.setItem(BEST_K,String(best));}catch(e){}}\n'
                        '      spawn();render();\n'
                        '    }\n'
                        '  }\n'
                        '  function render(){\n'
                        '    hudEl.textContent="Score: "+score+"  ·  🏆 Best: "+best+(starred?"  ·  ⭐ Star '
                        'earned!":"");\n'
                        '    gridEl.innerHTML="";\n'
                        '    for(var r=0;r<4;r++){\n'
                        '      for(var c=0;c<4;c++){\n'
                        '        var v=g[r][c],d=document.createElement("div");\n'
                        '        d.className="g2048-cell";\n'
                        '        d.style.background=colors[v]||"#2b8a3e";\n'
                        '        d.style.color=v>=16?"#ffffff":"#2b2b2b";\n'
                        '        d.textContent=v?String(v):"";\n'
                        '        gridEl.appendChild(d);\n'
                        '      }\n'
                        '    }\n'
                        '  }\n'
                        '  document.querySelectorAll("[data-dir]").forEach(function(b){\n'
                        '    b.addEventListener("click",function(){move(b.dataset.dir);});\n'
                        '  });\n'
                        '  document.getElementById("g2048-reset").addEventListener("click",reset);\n'
                        '  document.addEventListener("keydown",function(e){\n'
                        '    var '
                        'map={ArrowLeft:"left",a:"left",A:"left",ArrowRight:"right",d:"right",D:"right",ArrowUp:"up",w:"up",W:"up",ArrowDown:"down",s:"down",S:"down"};\n'
                        '    if(map[e.key]){e.preventDefault();move(map[e.key]);}\n'
                        '  });\n'
                        '  reset();\n'
                        '})();'}},
 {'slug': 'tower-of-hanoi',
  'emoji': '🗼',
  'title': 'Tower of Hanoi',
  'category': 'math',
  'tags': 'tower of hanoi recursion math puzzle discs algorithms logic powers of two',
  'intro_emoji': '🗼',
  'intro_title': 'The legendary recursive math puzzle!',
  'facts': ['🗼 Invented by French mathematician Édouard Lucas in 1883, the Tower of Hanoi has just 3 simple '
            'rules: move 1 disc at a time, only move a top disc, and NEVER place a bigger disc on top of a '
            'smaller disc!',
            '⚡ The minimum number of moves for N discs is ALWAYS 2ⁿ − 1: 3 discs = 7 moves, 4 discs = 15 '
            'moves, 5 discs = 31 moves!',
            '🤯 A legend says monks in a temple move a 64-disc golden tower at 1 move per second — how long '
            'would 2⁶⁴ − 1 moves take? Over 584 BILLION YEARS (42 times the age of the universe)!',
            "💻 Computer scientists use Tower of Hanoi to teach 'recursion' — solving a giant problem by "
            'solving a slightly smaller copy of the exact same problem inside itself!'],
  'reveals': [('What is the secret trick to solving Tower of Hanoi?',
               'Move the smallest disc every OTHER turn in the exact same direction (A→C→B→A for odd discs, '
               'or A→B→C→A for even discs), then make the only other legal move!'),
              ('Why is it always 2ⁿ − 1 moves?',
               'To move N discs, you must move the top (N−1) discs out of the way, move the bottom disc (1 '
               'move), then move the (N−1) discs back on top — doubling plus 1 every time!')],
  'deep_dive': [('Binary Counting Solves Tower of Hanoi!',
                 'Count in binary: 001, 010, 011, 100, 101... Each time you add 1, look at WHICH binary bit '
                 'flips from 0 to 1 — that tells you the EXACT disc to move next!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🗼 Interactive Tower of Hanoi</h2>\n'
                          '    <p style="margin-bottom:10px">Move the entire stack from <strong>Peg '
                          'A</strong> to <strong>Peg C</strong> without EVER putting a larger disc on top of '
                          'a smaller one! Click a peg to pick up, then click a peg to drop!</p>\n'
                          '    <div class="game-controls">\n'
                          '      <button class="game-pill active" type="button" data-discs="3">3 Discs (Min '
                          '7)</button>\n'
                          '      <button class="game-pill" type="button" data-discs="4">4 Discs (Min '
                          '15)</button>\n'
                          '      <button class="game-pill" type="button" data-discs="5">5 Discs (Min '
                          '31)</button>\n'
                          '      <button class="mini-btn" type="button" id="han-reset">🔄 Reset</button>\n'
                          '    </div>\n'
                          '    <div id="han-pegs" class="han-pegs"></div>\n'
                          '    <div class="quiz-score" id="han-status" '
                          'style="text-align:center;margin-top:10px" aria-live="polite"></div>\n'
                          '  </section>',
                  'js': '(function(){\n'
                        '  var count=3,pegs=[[],[],[]],picked=null,moves=0;\n'
                        '  var '
                        'wrap=document.getElementById("han-pegs"),stEl=document.getElementById("han-status");\n'
                        '  var colors=["#e03131","#f59f00","#40c057","#339af0","#7950f2"];\n'
                        '\n'
                        '  function reset(){\n'
                        '    pegs=[[],[],[]];picked=null;moves=0;\n'
                        '    for(var i=count;i>=1;i--)pegs[0].push(i);\n'
                        '    stEl.textContent="Moves: 0 (Optimal: "+(Math.pow(2,count)-1)+") — Click Peg A '
                        'to pick up top disc!";\n'
                        '    render();\n'
                        '  }\n'
                        '  function clickPeg(i){\n'
                        '    if(picked===null){\n'
                        '      if(!pegs[i].length)return;\n'
                        '      picked=i;render();return;\n'
                        '    }\n'
                        '    if(picked===i){picked=null;render();return;}\n'
                        '    var src=pegs[picked],dst=pegs[i];\n'
                        '    var disc=src[src.length-1];\n'
                        '    if(dst.length&&dst[dst.length-1]<disc){\n'
                        '      stEl.textContent="🚫 Illegal move! Can\'t put a bigger disc on a smaller disc! '
                        '(Moves: "+moves+")";\n'
                        '      picked=null;render();return;\n'
                        '    }\n'
                        '    dst.push(src.pop());picked=null;moves++;\n'
                        '    var opt=Math.pow(2,count)-1;\n'
                        '    if(pegs[2].length===count){\n'
                        '      stEl.textContent="🏆 SOLVED in "+moves+" moves! "+(moves===opt?"⚡ '
                        'MATHEMATICALLY PERFECT ("+opt+")! ":"(Optimal is "+opt+") ")+"🌟 Star earned!";\n'
                        '      '
                        'if(window.HodderNet){window.HodderNet.markStar("tower-of-hanoi");window.HodderNet.celebrate();}\n'
                        '    }else{\n'
                        '      stEl.textContent="Moves: "+moves+" (Optimal: "+opt+")";\n'
                        '    }\n'
                        '    render();\n'
                        '  }\n'
                        '  function render(){\n'
                        '    wrap.innerHTML="";\n'
                        '    ["Peg A","Peg B","Peg C"].forEach(function(lbl,i){\n'
                        '      var col=document.createElement("button");\n'
                        '      col.type="button";\n'
                        '      col.className="han-peg"+(picked===i?" selected":"");\n'
                        '      var stack="";\n'
                        '      pegs[i].slice().reverse().forEach(function(d){\n'
                        '        var w=36+d*22;\n'
                        '        stack+=\'<div class="han-disc" '
                        'style="width:\'+w+\'px;background:\'+colors[(d-1)%colors.length]+\'">\'+d+\'</div>\';\n'
                        '      });\n'
                        '      col.innerHTML=\'<div class="han-stack">\'+stack+\'</div><div '
                        'class="han-base">\'+lbl+\'</div>\';\n'
                        '      col.addEventListener("click",function(){clickPeg(i);});\n'
                        '      wrap.appendChild(col);\n'
                        '    });\n'
                        '  }\n'
                        '  document.querySelectorAll("[data-discs]").forEach(function(b){\n'
                        '    b.addEventListener("click",function(){\n'
                        '      count=Number(b.dataset.discs);\n'
                        '      '
                        'document.querySelectorAll("[data-discs]").forEach(function(x){x.classList.remove("active");});\n'
                        '      b.classList.add("active");\n'
                        '      reset();\n'
                        '    });\n'
                        '  });\n'
                        '  document.getElementById("han-reset").addEventListener("click",reset);\n'
                        '  reset();\n'
                        '})();'}},
 {'slug': 'turtle-fractals',
  'emoji': '🐢',
  'title': 'Turtle Graphics & Fractals Lab',
  'category': 'math',
  'tags': 'turtle logo coding geometry angles polygons stars fractals koch sierpinski math art',
  'intro_emoji': '❄️',
  'intro_title': 'Turn angles, loops, and recursion into glowing mathematical art!',
  'facts': ['🐢 Turtle Graphics was invented in 1967 by Wally Feurzeig, Seymour Papert, and Cynthia Solomon '
            'for the Logo programming language so kids could SEE math come alive!',
            '📐 Total Turtle Trip Theorem: To draw ANY closed regular polygon with N sides, the turtle turns '
            'by exactly 360° ÷ N at each corner (90° for a square, 120° for a triangle, 60° for a hexagon)!',
            '⭐ Turning 144° five times makes a perfect 5-pointed star because 5 × 144° = 720° (two full 360° '
            'spins)!',
            '❄️ A FRACTAL is a never-ending pattern that repeats its own shape at smaller and smaller scales '
            '— like snowflakes, ferns, broccoli (Romanesco), lightning bolts, and coastlines!',
            '🌲 Real trees grow like recursive fractal code: a trunk splits into 2 branches, each branch '
            'splits into 2 smaller branches, and so on!',
            '🌀 Adding just +3 or +4 pixels to the forward step on every turn transforms a simple polygon '
            'into a mesmerizing geometric spiral!'],
  'reveals': [('Why do you turn 120° instead of 60° to draw an equilateral triangle?',
               'Because the turtle turns the EXTERIOR angle! Inside the triangle each corner is 60°, so to '
               'swing around from straight ahead (180°), the turtle turns 180° − 60° = 120°!'),
              ('What is recursion in coding and fractals?',
               'Recursion is when a rule calls ITSELF on a smaller version of the same problem — like '
               'drawing a tree branch that draws two smaller tree branches at its tip!'),
              ('Can a Koch Snowflake have infinite perimeter inside a finite area?',
               'YES! Every time you add bumps to the snowflake, its outer edge gets 4/3 times longer '
               '(heading toward infinity!), yet the whole snowflake still fits neatly inside a circle!')],
  'deep_dive': [('Fractal Dimension (Between 1D and 2D!)',
                 'A straight line is 1-dimensional and a flat square is 2-dimensional — but mathematician '
                 'Benoit Mandelbrot showed that crinkly fractals like the Koch Curve actually have a '
                 'fractional dimension of log(4)/log(3) ≈ 1.26D!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🐢 Turtle Graphics &amp; Fractal Geometry Studio v3.0</h2>\n'
                          '    <div class="game-controls" id="tur-tabs" style="margin-bottom:6px"></div>\n'
                          '    <div class="game-controls" id="tur-ch-bar" style="margin-bottom:6px"></div>\n'
                          '    <div id="tur-status" class="quiz-score" '
                          'style="text-align:center;margin-bottom:6px" aria-live="polite"></div>\n'
                          '    <div style="text-align:center;margin:6px 0">\n'
                          '      <canvas id="tur-canvas" width="640" height="360" '
                          'style="max-width:100%;border:3px solid '
                          'var(--purple);border-radius:16px;background:#090d1f;cursor:crosshair;touch-action:none"></canvas>\n'
                          '    </div>\n'
                          '    <div id="tur-code" class="periodic-detail" '
                          'style="text-align:center;font-family:monospace;font-weight:700;margin-bottom:8px"></div>\n'
                          '    <div id="tur-pane-loop">\n'
                          '      <div class="mastery-grid" style="max-width:540px;margin:0 auto 8px">\n'
                          '        <label class="mastery-row"><span id="tur-rep-l">🔁 Repeat:</span><input '
                          'id="tur-rep" type="range" min="1" max="72" value="5"><span '
                          'id="tur-rep-v">5</span></label>\n'
                          '        <label class="mastery-row"><span id="tur-len-l">📏 Forward:</span><input '
                          'id="tur-len" type="range" min="10" max="150" value="80"><span id="tur-len-v">80 '
                          'px</span></label>\n'
                          '        <label class="mastery-row"><span id="tur-ang-l">↪️ Turn '
                          'Angle:</span><input id="tur-ang" type="range" min="1" max="179" value="72"><span '
                          'id="tur-ang-v">72°</span></label>\n'
                          '        <label class="mastery-row"><span id="tur-grow-l">🌀 Spiral '
                          'Grow:</span><input id="tur-grow" type="range" min="-2" max="8" value="0"><span '
                          'id="tur-grow-v">+0</span></label>\n'
                          '      </div>\n'
                          '    </div>\n'
                          '    <div id="tur-pane-frac" style="display:none">\n'
                          '      <div class="game-controls" style="margin-bottom:6px">\n'
                          '        <button class="game-pill active" id="tur-p-koch" type="button">❄️ Koch '
                          'Snowflake</button>\n'
                          '        <button class="game-pill" id="tur-p-tree" type="button">🌳 Fractal '
                          'Tree</button>\n'
                          '        <button class="game-pill" id="tur-p-sierp" type="button">🔺 '
                          'Sierpinski</button>\n'
                          '        <button class="game-pill" id="tur-p-dragon" type="button">🐉 Dragon '
                          'Curve</button>\n'
                          '        <button class="game-pill" id="tur-p-spiro" type="button">🌀 '
                          'Spirograph</button>\n'
                          '        <button class="game-pill" id="tur-p-mandel" type="button">🌌 Mandelbrot '
                          'Zoom</button>\n'
                          '      </div>\n'
                          '      <div class="mastery-grid" style="max-width:540px;margin:0 auto 8px">\n'
                          '        <label class="mastery-row"><span id="tur-dep-l">🔍 Recursion '
                          'Depth:</span><input id="tur-dep" type="range" min="1" max="6" value="3"><span '
                          'id="tur-dep-v">3</span></label>\n'
                          '        <label class="mastery-row"><span id="tur-fang-l">🌿 Branch '
                          'Angle:</span><input id="tur-fang" type="range" min="10" max="65" value="28"><span '
                          'id="tur-fang-v">28°</span></label>\n'
                          '      </div>\n'
                          '    </div>\n'
                          '    <div id="tur-pane-code" style="display:none;max-width:600px;margin:0 auto '
                          '10px">\n'
                          '      <div class="game-controls" id="tur-chips" style="margin-bottom:6px"></div>\n'
                          '      <textarea id="tur-editor" rows="3" aria-label="Turtle code editor" '
                          'style="width:100%;font-family:monospace;font-size:0.95rem;padding:8px;border-radius:10px;border:2px '
                          'solid var(--border);background:var(--card);color:var(--text)">REPEAT 5 [ FD 90 RT '
                          '144 ]</textarea>\n'
                          '      <div id="tur-cheat" '
                          'style="font-size:0.82rem;opacity:0.82;text-align:center;margin:4px 0 8px"></div>\n'
                          '      <div class="game-controls" id="tur-examples" '
                          'style="margin-bottom:8px"></div>\n'
                          '      <div class="game-controls" id="tur-slots" style="margin-top:4px"></div>\n'
                          '    </div>\n'
                          '    <div class="game-controls">\n'
                          '      <button class="surprise-btn" id="tur-run" type="button">▶️ Draw!</button>\n'
                          '      <button class="game-pill" id="tur-speed" type="button">🐢 Speed: '
                          'Walk</button>\n'
                          '      <button class="game-pill" id="tur-sym" type="button">🐢 Turtles: '
                          '1×</button>\n'
                          '      <button class="game-pill" id="tur-pal" type="button">🌈 Rainbow</button>\n'
                          '      <button class="game-pill active" id="tur-glow" type="button">✨ Neon: '
                          'ON</button>\n'
                          '      <button class="game-pill active" id="tur-save" type="button">📸 Save '
                          'PNG</button>\n'
                          '      <button class="mini-btn" id="tur-clear" type="button">🧹 Clear</button>\n'
                          '    </div>\n'
                          '    <script src="../../assets/turtle-fractal-lab.js"></script>\n'
                          '  </section>',
                  'js': ''}},
 {'slug': 'fractions-pizza-lab',
  'emoji': '🍕',
  'title': 'Visual Fractions & Pizza Math',
  'category': 'math',
  'tags': 'fractions pizza math equivalent numerator denominator percent decimal ratios slices',
  'intro_emoji': '🍕',
  'intro_title': 'See why 1/2, 2/4, and 4/8 are secretly the exact same amount of pizza!',
  'facts': ['🍕 Every fraction has two numbers: the NUMERATOR on top (how many slices you have) and the '
            'DENOMINATOR on the bottom (how many equal slices the whole pizza is cut into)!',
            '✨ EQUIVALENT FRACTIONS look different on paper (like 1/2, 2/4, 3/6, and 4/8) but cover the '
            'EXACT SAME area of the pizza!',
            "📏 Making the denominator BIGGER cuts the pizza into SMALLER slices — that's why 1/8 of a pizza "
            'is much smaller than 1/3!',
            '💯 Fractions, decimals, and percentages are three languages for the exact same number: 1/4 = '
            '0.25 = 25%, and 3/4 = 0.75 = 75%!',
            '🎵 Musicians use fractions every single second: quarter notes (1/4), eighth notes (1/8), and '
            'half notes (1/2) divide every musical bar!'],
  'reveals': [('How do you check if two fractions are equivalent without drawing?',
               'Multiply or divide BOTH the top and bottom by the same number! For example, 1/3 × (2/2) = '
               '2/6 — same value, twice as many slices!'),
              ('What happens when the numerator equals the denominator (like 4/4 or 6/6)?',
               'You have EVERY slice — which equals 1 WHOLE pizza (100%)!'),
              ('Why do you need a common denominator to add fractions?',
               'Because you can only add slices that are the SAME size! To add 1/2 + 1/4, slice the 1/2 into '
               '2/4 first, then 2/4 + 1/4 = 3/4!')],
  'deep_dive': [('Egyptian Unit Fractions (4,000 Years Ago!)',
                 "Ancient Egyptian mathematicians almost exclusively wrote fractions with '1' on top (unit "
                 'fractions like 1/2, 1/3, 1/6)! Instead of writing 5/6, they wrote 1/2 + 1/3 — a clever '
                 'trick that actually made sharing loaves of bread super fair!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🍕 Visual Fractions &amp; Pizza Equivalence Lab</h2>\n'
                          '    <div id="frc-hud" class="periodic-detail" '
                          'style="text-align:center;margin-bottom:6px;font-weight:800"></div>\n'
                          '    <div style="text-align:center;margin:6px 0">\n'
                          '      <canvas id="frc-canvas" width="640" height="270" '
                          'style="max-width:100%;border:3px solid '
                          'var(--yellow);border-radius:16px;background:#0f172a"></canvas>\n'
                          '    </div>\n'
                          '    <div class="mastery-grid" style="max-width:560px;margin:8px auto">\n'
                          '      <label class="mastery-row"><span>🍕 A Slices:</span><input id="frc-an" '
                          'type="range" min="0" max="12" value="1"><span id="frc-va">1 / 2</span></label>\n'
                          '      <label class="mastery-row"><span>🔪 A Cut Into:</span><input id="frc-ad" '
                          'type="range" min="2" max="12" value="2"><span></span></label>\n'
                          '      <label class="mastery-row"><span>🍕 B Slices:</span><input id="frc-bn" '
                          'type="range" min="0" max="12" value="2"><span id="frc-vb">2 / 4</span></label>\n'
                          '      <label class="mastery-row"><span>🔪 B Cut Into:</span><input id="frc-bd" '
                          'type="range" min="2" max="12" value="4"><span></span></label>\n'
                          '    </div>\n'
                          '    <div class="game-controls">\n'
                          '      <button class="surprise-btn" id="frc-check" type="button">✅ Serve '
                          'Order!</button>\n'
                          '    </div>\n'
                          '    <div class="fact" id="frc-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/fractions-pizza-lab.js"></script>\n'
                          '  </section>',
                  'js': ''}}]
