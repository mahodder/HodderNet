# HodderNet mini-sites for category: history (14 sites)
# Single source of truth for this category — imported by content_data.py

SITES = [{'slug': 'ancient-egypt',
  'emoji': '🐫',
  'title': 'Ancient Egypt',
  'category': 'history',
  'tags': 'egypt pharaoh pyramids mummy nile hieroglyphs',
  'intro_title': 'Pharaohs, pyramids and secrets of the sand',
  'facts': ['🔺 The Great Pyramid of Giza was the tallest building on Earth for almost 4,000 years — and it '
            'was built with about 2.3 million stone blocks!',
            '📜 Egyptians wrote with hieroglyphs — picture symbols painted on walls and pressed into papyrus '
            'reeds.',
            "🐈 Cats were loved in Egypt! Cutting off a cat's whiskers was even against the law because it "
            'was so sad for the family.',
            '👑 King Tutankhamun became pharaoh when he was only about 9 years old — and his golden mask is '
            'famous everywhere.',
            "🌊 The Nile River flooded every year, leaving rich black soil behind — that's why Egyptians "
            'built their civilisation right beside it.',
            '🦷 Egyptians used teeth made of gold and stone in their mummies — and they were among the first '
            'to use toothpaste-like pastes!'],
  'reveals': [('Why were mummies wrapped in bandages?',
               'Egyptians believed the afterlife was real, so they preserved bodies carefully with hundreds '
               'of metres of linen bandages and charms between the layers.'),
              ('How tall was the Great Pyramid when it was built?',
               'About 148 metres — as tall as a 45-storey building! It lost its pointy cap over centuries of '
               'wind and sand.'),
              ('What did Egyptians use for paper?',
               "Papyrus! A reed that grew along the Nile, pressed and dried into sheets — the word 'paper' "
               'comes from it.')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🏺 Hieroglyph Cartouche Writer</h2>\n'
                          '    <div style="text-align:center;margin-bottom:10px">\n'
                          '      <input id="egy-input" type="text" maxlength="10" value="PHARAOH" '
                          'aria-label="Your name in hieroglyphs" '
                          'style="font-size:1.1rem;font-weight:800;padding:8px '
                          '14px;border-radius:10px;border:2px solid '
                          'var(--border);text-align:center;max-width:260px">\n'
                          '    </div>\n'
                          '    <canvas id="egy-canvas" width="560" height="200" '
                          'style="width:100%;max-width:560px;display:block;margin:0 auto '
                          '10px;border-radius:14px;border:2px solid var(--border)"></canvas>\n'
                          '    <div class="fact" id="egy-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/egypt-hieroglyphs-lab.js"></script>\n'
                          '  </section>',
                  'js': ''},
  'quiz': [('How many stone blocks are in the Great Pyramid?',
            ['About 2.3 million', 'About 100', 'About one thousand'],
            0),
           ('What river did civilisation grow beside?', ['The Nile', 'The Amazon', 'The Thames'], 0),
           ('What were Egyptian picture symbols called?', ['Hieroglyphs', 'Runes', 'Braille'], 0)],
  'deep_dive': [('Cleopatra & The Timeline Twist',
                 'Ancient Egypt lasted SO long that Queen Cleopatra (who lived around 50 BCE) lived closer '
                 'in time to the invention of the iPhone and Moon landing than to the building of the Great '
                 'Pyramid (around 2560 BCE)!'),
                ('The Rosetta Stone Key',
                 'For over 1,400 years nobody could read hieroglyphs — until soldiers found the Rosetta '
                 'Stone in 1799 with the same message carved in three scripts, letting Jean-François '
                 'Champollion crack the code in 1822.')]},
 {'slug': 'ancient-rome',
  'emoji': '🏛️',
  'title': 'Ancient Rome',
  'category': 'history',
  'tags': 'rome gladiators colosseum emperor roman aqueduct',
  'intro_title': 'Gladiators, emperors and a city of marble',
  'facts': ['🏟️ The Colosseum could hold around 50,000 spectators — and the fights happened in the morning '
            'so people could go home by lunchtime!',
            "🛣️ The Romans built roads that lasted centuries — many of Britain's roads still follow the old "
            'Roman ones.',
            "🍕 Romans even had fast food! They ate food from street stalls and 'thermopolia' — like ancient "
            'takeaways.',
            '🏗️ Roman concrete is so good that parts of Roman harbours are still hard after 2,000 years '
            'underwater.',
            "⚔️ Gladiators weren't always fighters — some were slaves, some were prisoners, and some "
            'actually CHOSE to fight because they were famous stars!',
            "🧄 Roman soldiers were sometimes paid in salt — that's where the phrase 'not worth salt' comes "
            'from... well, nearly!'],
  'reveals': [('Why did the Roman Empire fall?',
               'It got too big to govern, had lots of emperors arguing, and invasions came from all sides. '
               'It faded away slowly over hundreds of years.'),
              ('What did Romans wash with?',
               'Bath houses! Public baths were the social hub — like a gym, cinema and lounge all in one '
               'building.'),
              ('Did Romans use numbers we recognise?',
               'They used our numbers — but no zero! They managed fine with I, V, X and L: XIV is 14 in '
               'Roman numerals.')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🏛️ Roman Numeral Converter</h2>\n'
                          '    <div style="text-align:center;margin-bottom:10px">\n'
                          '      <input id="rom-num" type="number" min="1" max="3999" value="2026" '
                          'aria-label="Number to convert" '
                          'style="font-size:1.1rem;font-weight:800;padding:8px '
                          '14px;border-radius:10px;border:2px solid '
                          'var(--border);text-align:center;width:140px">\n'
                          '    </div>\n'
                          '    <div id="rom-out" class="periodic-detail" '
                          'style="text-align:center;font-size:1.6rem;font-weight:900;margin-bottom:10px"></div>\n'
                          '    <div class="game-controls" id="rom-btns" style="margin-bottom:8px"></div>\n'
                          '    <div class="fact" id="rom-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/rome-numerals-lab.js"></script>\n'
                          '  </section>',
                  'js': ''},
  'quiz': [('How many people could the Colosseum hold?', ['About 50,000', 'About 10', 'About 5 million'], 0),
           ('What number is XIV?', ['14', '41', '24'], 0),
           ('Where did Romans eat takeaway food?',
            ['At thermopolia stalls', 'At home', 'In the Colosseum'],
            0)],
  'deep_dive': [('Self-Healing Roman Concrete',
                 'Scientists recently discovered why Roman concrete lasts 2,000 years: Romans mixed hot '
                 "quicklime with volcanic ash, leaving tiny white 'lime clasts' that dissolve in rainwater "
                 'and automatically seal cracks!'),
                ('Gravity-Powered Aqueducts',
                 'Roman aqueducts carried fresh water up to 90 km into cities using ZERO electric pumps — '
                 'just a super precise gentle downward slope of a few centimetres per hundred metres.')]},
 {'slug': 'knights-castles',
  'emoji': '🏰',
  'title': 'Knights & Castles',
  'category': 'history',
  'tags': 'knights castles medieval queens kings armour',
  'intro_title': 'Stone walls and shining armour',
  'facts': ["🛡️ A knight's armour was so heavy that helping him up onto his horse took two servants and a "
            'pulley!',
            "🏰 Castles had moats — but moats weren't always full of water. A dry, deep ditch worked just as "
            'well.',
            '🗝️ The drawbridge let defenders raise a bridge to cross the moat — and drop it to trap enemies '
            'outside.',
            "👑 Knights had to train from age 7: as a page, then a squire, and finally they were 'knighted' "
            'in a ceremony.',
            '🏹 The longbow could fire arrows over 200 metres — further than most knights could throw a '
            'spear!',
            "🔔 A castle's strongest room was the keep — the tower in the middle where the lord and lady "
            'lived.'],
  'reveals': [('What did people do for fun at a castle?',
               'Jousting tournaments, feasts with plenty of music, and chess! Rich ladies also enjoyed board '
               'games and embroidery.'),
              ('Why were castles built on hills?',
               'Being high up made them hard to attack — attackers had to climb uphill while defenders '
               'rained arrows down on them.'),
              ('What is a siege?',
               'An army surrounds a castle and waits it out, cutting off food until the people inside give '
               'up. Smart generals knew patience won sieges!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>☄️ Castle Catapult Physics &amp; Shield Studio</h2>\n'
                          '    <canvas id="knt-canvas" width="560" height="280" '
                          'style="width:100%;max-width:560px;display:block;margin:0 auto '
                          '10px;border-radius:14px;border:2px solid var(--border);touch-action:none"></canvas>\n'
                          '    <div class="game-controls" id="knt-ctrls" style="margin-bottom:8px"></div>\n'
                          '    <div class="fact" id="knt-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/knights-shield-lab.js"></script>\n'
                          '  </section>',
                  'js': ''},
  'quiz': [('How old did boys start knight training?', ['Age 7', 'Age 30', 'Age 16'], 0),
           ('What was the strongest room in a castle?', ['The keep', 'The kitchen', 'The dungeon'], 0),
           ('What was a dry ditch around a castle called?', ['A moat', 'A drawbridge', 'A tunnel'], 0)],
  'deep_dive': [('Spiral Staircase Engineering',
                 'Medieval castles deliberately built spiral staircases curving clockwise going UP — giving '
                 'right-handed defenders at the top plenty of room to swing, while attackers climbing up had '
                 'their sword arms cramped against the central pillar!')]},
 {'slug': 'vikings',
  'emoji': '⚔️',
  'title': 'The Viking Age',
  'category': 'history',
  'tags': 'vikings ships norse raiders legends horns',
  'intro_title': 'Seafarers from the north',
  'facts': ['⛵ Viking longships were so fast and shallow that they could sail UP rivers and land right on a '
            'beach.',
            "🧢 Vikings probably didn't wear horned helmets — that image came from 19th-century opera "
            'costumes!',
            '🗺️ Vikings reached America nearly 500 years before Christopher Columbus — their sagas tell of a '
            'land called Vinland.',
            '✍️ Vikings wrote runestones — stone monuments with messages carved in secret-looking runes.',
            '🏔️ Viking homes were often built with turf roofs, which kept families warm through icy winters.',
            '⚖️ Viking women had more rights than in many other places of the time — they could own land and '
            'divorce!'],
  'reveals': [('Which English words come from the Vikings?',
               "Lots of everyday words! 'Sky', 'window', 'egg', 'cake', and even 'Thursday' (named after "
               'Thor, the Norse god of thunder) all come from Old Norse!'),
              ('How did Vikings navigate without maps?',
               'They watched the sun, stars, waves and even the behaviour of birds — and they told each '
               'other stories called sagas to remember the routes.'),
              ('Were all Vikings raiders?',
               'No! Many were farmers, traders and explorers who sailed the frozen northern seas looking for '
               'new land and goods.')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🪓 Viking Rune Stone Carver</h2>\n'
                          '    <div style="text-align:center;margin-bottom:10px">\n'
                          '      <input id="vik-input" type="text" maxlength="12" value="VIKING" '
                          'aria-label="Text to carve in runes" '
                          'style="font-size:1.1rem;font-weight:800;padding:8px '
                          '14px;border-radius:10px;border:2px solid '
                          'var(--border);text-align:center;max-width:260px">\n'
                          '    </div>\n'
                          '    <canvas id="vik-canvas" width="560" height="205" '
                          'style="width:100%;max-width:560px;display:block;margin:0 auto '
                          '10px;border-radius:14px;border:2px solid var(--border)"></canvas>\n'
                          '    <div class="fact" id="vik-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/vikings-runes-lab.js"></script>\n'
                          '  </section>',
                  'js': ''},
  'quiz': [('Did Vikings wear horned helmets?',
            ['No, that came from opera!', 'Yes, always', 'Only kings'],
            0),
           ('What were Viking stories called?', ['Sagas', 'Fables', 'Myths'], 0),
           ('Which land did Vikings reach first?', ['America (Vinland)', 'Australia', 'Japan'], 0)],
  'deep_dive': [('Sunstones & Polarized Light',
                 "Viking sagas mention a magical 'sunstone' for finding the Sun on cloudy days. Scientists "
                 'think it was real Iceland spar (calcite crystal), which splits polarized sunlight so '
                 'sailors could locate the Sun even through fog!'),
                ('Bluetooth Is Named After a Viking King',
                 'The Bluetooth wireless logo is actually a combination of two Norse runes (ᚼ + ᛒ) — the '
                 "initials of King Harald 'Bluetooth' Gormsson, who united Denmark and Norway!")]},
 {'slug': 'world-flags',
  'emoji': '🚩',
  'title': 'World Flags Quiz',
  'category': 'history',
  'tags': 'flags countries geography match game world',
  'intro_title': 'Every flag has a story',
  'facts': ["🇯🇵 Japan's flag is called the Nisshoki — it means 'sun origin'. Japan is known as the Land of "
            'the Rising Sun!',
            "🇨🇭 Switzerland's flag is a perfect square — and it's one of only two square national flags in "
            'the world (the other is Vatican City).',
            "🇨🇦 The maple leaf on Canada's flag was chosen because maple leaves are a symbol of Canada.",
            "🇧🇷 Brazil's flag has 27 stars — one for each state of Brazil, arranged like the night sky over "
            'Rio on a special day in 1889.',
            "🇳🇵 Nepal's flag is the only one that isn't rectangular — it's made of two triangles joined "
            'together!',
            "🇦🇺 Australia's flag includes the Southern Cross constellation in the top corner."],
  'reveals': [('What does the Union Jack mean?',
               'It mixes the crosses of three patron saints — England, Scotland and Ireland — into one flag '
               'for the United Kingdom.'),
              ("Why is Switzerland's flag square?",
               'Swiss regiments used square flags in battle, and the square shape was kept because it became '
               'beloved.'),
              ('What do colours on flags mean?',
               "Often they don't mean much officially — but red is often bravery, blue is freedom, green is "
               'hope, and white is peace in many designs.')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🚩 Endless 32-Flag World Challenge</h2>\n'
                          '    <p style="margin-bottom:10px">Guess which country belongs to each flag! Get '
                          '<strong>8 right</strong> to earn a ⭐ star!</p>\n'
                          '    <div id="flag-emoji" '
                          'style="font-size:4.5rem;text-align:center;line-height:1.2;margin:8px 0"></div>\n'
                          '    <p id="flag-hint" '
                          'style="text-align:center;font-weight:bold;color:var(--blue-dark);margin-bottom:12px"></p>\n'
                          '    <div class="quiz-opts" id="flag-opts" style="justify-content:center"></div>\n'
                          '    <div class="quiz-score" id="flag-score" '
                          'style="text-align:center;margin-top:12px" aria-live="polite">Score: 0 · Streak: '
                          '0</div>\n'
                          '  </section>',
                  'js': '(function(){\n'
                        '  var flags=[\n'
                        '    ["🇯🇵","Japan","Asia"],["🇨🇭","Switzerland","Europe"],["🇨🇦","Canada","North '
                        'America"],["🇧🇷","Brazil","South America"],\n'
                        '    ["🇳🇵","Nepal","Asia"],["🇦🇺","Australia","Oceania"],["🇬🇧","United '
                        'Kingdom","Europe"],["🇺🇸","United States","North America"],\n'
                        '    '
                        '["🇫🇷","France","Europe"],["🇩🇪","Germany","Europe"],["🇮🇹","Italy","Europe"],["🇪🇸","Spain","Europe"],\n'
                        '    ["🇲🇽","Mexico","North America"],["🇦🇷","Argentina","South '
                        'America"],["🇪🇬","Egypt","Africa"],["🇿🇦","South Africa","Africa"],\n'
                        '    '
                        '["🇰🇪","Kenya","Africa"],["🇮🇳","India","Asia"],["🇨🇳","China","Asia"],["🇰🇷","South '
                        'Korea","Asia"],\n'
                        '    ["🇳🇿","New '
                        'Zealand","Oceania"],["🇳🇴","Norway","Europe"],["🇸🇪","Sweden","Europe"],["🇬🇷","Greece","Europe"],\n'
                        '    ["🇹🇷","Turkey","Europe / Asia"],["🇵🇪","Peru","South '
                        'America"],["🇨🇱","Chile","South America"],["🇮🇸","Iceland","Europe"],\n'
                        '    '
                        '["🇮🇪","Ireland","Europe"],["🇵🇹","Portugal","Europe"],["🇹🇭","Thailand","Asia"],["🇲🇦","Morocco","Africa"]\n'
                        '  ];\n'
                        '  var '
                        'fEl=document.getElementById("flag-emoji"),hEl=document.getElementById("flag-hint");\n'
                        '  var '
                        'oEl=document.getElementById("flag-opts"),sEl=document.getElementById("flag-score");\n'
                        '  var score=0,streak=0,best=0,last=-1,busy=false;\n'
                        '  function next(){\n'
                        '    busy=false;\n'
                        '    var i;\n'
                        '    do{i=Math.floor(Math.random()*flags.length);}while(i===last);\n'
                        '    last=i;\n'
                        '    var ans=flags[i];\n'
                        '    fEl.textContent=ans[0];\n'
                        '    hEl.textContent="Continent hint: "+ans[2];\n'
                        '    var choices=[ans];\n'
                        '    while(choices.length<4){\n'
                        '      var cand=flags[Math.floor(Math.random()*flags.length)];\n'
                        '      if(choices.indexOf(cand)===-1)choices.push(cand);\n'
                        '    }\n'
                        '    choices.sort(function(){return Math.random()-0.5;});\n'
                        '    oEl.innerHTML="";\n'
                        '    choices.forEach(function(ch){\n'
                        '      var b=document.createElement("button");\n'
                        '      b.type="button";b.className="quiz-opt";b.textContent=ch[1];\n'
                        '      b.addEventListener("click",function(){\n'
                        '        if(busy)return;busy=true;\n'
                        '        oEl.querySelectorAll(".quiz-opt").forEach(function(x){\n'
                        '          x.disabled=true;\n'
                        '          if(x.textContent===ans[1])x.classList.add("correct");\n'
                        '        });\n'
                        '        if(ch[1]===ans[1]){\n'
                        '          score++;streak++;if(streak>best)best=streak;\n'
                        '          var extra="";\n'
                        '          '
                        'if(score===8&&window.HodderNet){window.HodderNet.markStar("world-flags");window.HodderNet.celebrate();extra=" '
                        '🌟 Star earned!";}\n'
                        '          sEl.textContent="✅ Correct! "+ans[0]+" "+ans[1]+" · Score: "+score+" · '
                        'Streak: "+streak+" (Best: "+best+")"+extra;\n'
                        '        }else{\n'
                        '          b.classList.add("wrong");streak=0;\n'
                        '          sEl.textContent="😅 That was "+ans[0]+" "+ans[1]+"! Score: "+score+" (Best '
                        'streak: "+best+")";\n'
                        '        }\n'
                        '        setTimeout(next,1100);\n'
                        '      });\n'
                        '      oEl.appendChild(b);\n'
                        '    });\n'
                        '  }\n'
                        '  next();\n'
                        '})();'},
  'deep_dive': [('Why Almost No Flags Use Purple',
                 "Until 1856, purple dye ('Tyrian purple') had to be extracted from tens of thousands of "
                 'tiny Mediterranean sea snails — making it more expensive than gold! Only two national '
                 'flags (Dominica and Nicaragua) include purple today.')]},
 {'slug': 'inventors',
  'emoji': '💡',
  'title': 'Famous Inventors',
  'category': 'history',
  'tags': 'inventors invention lightbulb telephone steam engine',
  'intro_title': 'People who changed the world',
  'facts': ['💡 Thomas Edison tested thousands of materials before the lightbulb worked — but he said he '
            "never failed, just found 10,000 ways that didn't work.",
            "📞 The first telephone call ever made was: 'Mr Watson, come here — I want to see you!'",
            "🚂 George Stephenson built the 'Rocket' steam locomotive, which won a famous race and proved "
            'trains could go fast.',
            '🧖 Margaret Knight invented a machine that could cut and fold paper bags — she patented it while '
            "hiding her invention from a factory that didn't want women inventing things!",
            "⌨️ The QWERTY keyboard was designed to slow typists down slightly so keys wouldn't jam on early "
            'typewriters.',
            "🚗 The first 'joyriding' happened in 1895 — before cars, people rode electric taxis for fun in "
            'New York.'],
  'reveals': [('What did the Wright brothers do?',
               'They were bike mechanics who built the first powered aeroplane to fly, and they filmed their '
               'first flight at Kitty Hawk in 1903 — it lasted only 12 seconds!'),
              ('Who invented the microwave?',
               'An engineer named Percy Spencer discovered it by accident when a chocolate bar in his pocket '
               'melted while he was testing radar equipment!'),
              ('What is a patent?',
               'A patent is an official document that says an invention belongs to its inventor for a number '
               'of years — like a special licence.')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>💡 Famous Inventors Workshop Matcher</h2>\n'
                          '    <div id="inv-prompt" class="periodic-detail" '
                          'style="text-align:center;font-weight:800;margin-bottom:10px"></div>\n'
                          '    <div class="game-controls" id="inv-choices" style="margin-bottom:8px"></div>\n'
                          '    <div class="fact" id="inv-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/inventors-match-lab.js"></script>\n'
                          '  </section>',
                  'js': ''},
  'quiz': [('What did the first telephone call say?', ['Hello?', 'Mr Watson, come here!', 'Goodbye'], 1),
           ('What did Edison say about his failed bulb tests?',
            ["He found 10,000 ways that didn't work", 'He gave up', 'He never tested anything'],
            0),
           ('Why was QWERTY designed?',
            ["To slow typists so keys wouldn't jam", 'To be hard to type', 'By accident'],
            0)],
  'deep_dive': [('Ada Lovelace: The First Computer Programmer',
                 'In 1843 — over 100 years before electronic computers existed — mathematician Ada Lovelace '
                 "wrote the first algorithm designed for Charles Babbage's mechanical Analytical Engine, and "
                 'predicted computers would one day create music and art!'),
                ("Marie Curie's Two Nobel Prizes",
                 'Marie Curie discovered the elements polonium and radium and became the first person ever '
                 'to win TWO Nobel Prizes — in two different sciences (Physics AND Chemistry)!')]},
 {'slug': 'explorers',
  'emoji': '🧭',
  'title': 'Early Explorers',
  'category': 'history',
  'tags': 'explorers ships sailing discovery maps voyage',
  'intro_title': 'Sailors who crossed unknown seas',
  'facts': ['🚢 Polynesian navigators sailed thousands of kilometres in wooden canoes, steering by the stars, '
            'waves and birds — no maps at all!',
            '🧭 An astrolabe helped sailors measure the angle of the sun and stars to figure out where they '
            'were.',
            '🗺️ Explorers often hired the best mapmakers — a good map was worth a fortune and sometimes kept '
            'secret for decades.',
            '🍋 Sailors carried sauerkraut and citrus to fight scurvy — a disease from lacking vitamin C on '
            'long voyages.',
            "⚓ Magellan's expedition was the first to sail all the way around the world, though Magellan "
            "himself didn't finish the journey.",
            '🏔️ When explorers returned with tales of new lands, kings and queens would often fund the next '
            'voyage straight away.'],
  'reveals': [("What was a ship's log?",
               "A daily record written by the ship's officers: weather, distances, and anything unusual — "
               'like sea monsters (which were often just giant squid!).'),
              ('Why were ships packed with salt meat?',
               "Fresh food rotted quickly, so sailors lived on salted beef, hard biscuits called ship's "
               'biscuit, and beer — which was safer than water!'),
              ('How did sailors know which way was south?',
               "In the northern hemisphere, the night sky's North Star stays still while everything else "
               'moves — it was a natural compass.')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🧭 Compass Rose &amp; Island Navigator</h2>\n'
                          '    <canvas id="exp-canvas" width="560" height="225" '
                          'style="width:100%;max-width:560px;display:block;margin:0 auto '
                          '10px;border-radius:14px;border:2px solid var(--border)"></canvas>\n'
                          '    <div class="game-controls" id="exp-dirs" style="margin-bottom:8px"></div>\n'
                          '    <div class="fact" id="exp-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/explorers-compass-lab.js"></script>\n'
                          '  </section>',
                  'js': ''},
  'quiz': [('What helped sailors find their position?',
            ['The astrolabe', 'A GPS', 'A map of the sea floor'],
            0),
           ('What disease did citrus fruit protect against?', ['Scurvy', 'Colds', 'Sea sickness'], 0),
           ('Who led the first voyage around the world?',
            ["Magellan's expedition", 'Cook', 'The Vikings'],
            0)],
  'deep_dive': [('The Longitude Prize & Marine Clocks',
                 'Measuring north-south (latitude) from the stars was easy, but measuring east-west '
                 '(longitude) at sea was impossible until self-taught clockmaker John Harrison built the H4 '
                 'marine chronometer in 1759!')]},
 {'slug': 'ancient-greece',
  'emoji': '🏺',
  'title': 'Ancient Greece & Thinkers',
  'category': 'history',
  'tags': 'greece archimedes eratosthenes antikythera athens sparta olympics philosophy history',
  'intro_emoji': '🏺',
  'intro_title': 'Ancient mathematicians, inventors, and big ideas!',
  'facts': ["🌍 Around 240 BCE, Greek librarian Eratosthenes measured Earth's circumference using just TWO "
            'sticks, their shadows at noon, and geometry — and got within about 2% of the true answer!',
            '⚙️ The Antikythera Mechanism (found in a 2,100-year-old shipwreck) is a bronze gear-driven '
            "'analog computer' that predicted solar eclipses and planetary positions!",
            '🛁 Mathematician Archimedes discovered how buoyancy works in his bathtub and supposedly ran '
            "through the streets shouting 'Eureka!' ('I found it!').",
            '🏅 The ancient Olympic Games began around 776 BCE in Olympia — Greek city-states even paused '
            "wars for an 'Olympic Truce' so athletes could travel safely.",
            '🎭 Ancient Greeks invented theatre (with comedy and tragedy masks), democracy (in Athens), and '
            "the word 'atom' ('atomos', meaning 'indivisible')!",
            "🦉 Archimedes also designed compound pulleys and levers, famously boasting: 'Give me a place to "
            "stand, and I shall move the Earth!'"],
  'reveals': [('How did Eratosthenes measure Earth without leaving Egypt?',
               'On the summer solstice, the Sun shone straight down a well in Syene (zero shadow), while in '
               'Alexandria 800 km north it cast a 7.2° shadow — 1/50th of a full 360° circle. So 50 × 800 km '
               '= 40,000 km!'),
              ('What was the Library of Alexandria?',
               'The greatest library of the ancient world in Greek-ruled Egypt, holding hundreds of '
               'thousands of papyrus scrolls from across the Mediterranean.'),
              ('How did Greek thinkers guess atoms existed 2,400 years ago?',
               "Philosopher Democritus reasoned that if you kept cutting a pebble in half forever, you'd "
               "eventually reach a tiny uncuttable building block — which he named 'atomos'!")],
  'deep_dive': [("Hero's Ancient Steam Engine",
                 "Around 60 CE, Greek engineer Hero of Alexandria invented the 'aeolipile' — a spinning "
                 'steam-powered sphere — 1,700 years before the Industrial Revolution!'),
                ('The Sieve of Eratosthenes',
                 'Eratosthenes also invented a fast algorithm for finding prime numbers by crossing out '
                 'multiples of 2, 3, 5, 7... — programmers still teach it today!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>⚖️ Archimedes Lever &amp; Fulcrum Physics Lab</h2>\n'
                          '    <canvas id="grk-canvas" width="560" height="215" '
                          'style="width:100%;max-width:560px;display:block;margin:0 auto '
                          '10px;border-radius:14px;border:2px solid var(--border)"></canvas>\n'
                          '    <div '
                          'style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-bottom:10px">\n'
                          '      <label style="font-weight:700">🔺 Fulcrum Position<input id="grk-ful" '
                          'type="range" min="18" max="78" value="50" style="width:100%"></label>\n'
                          '      <label style="font-weight:700">🔴 Push Weight (kg)<input id="grk-eff" '
                          'type="range" min="15" max="60" value="30" style="width:100%"></label>\n'
                          '    </div>\n'
                          '    <div class="fact" id="grk-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/greece-lever-lab.js"></script>\n'
                          '  </section>',
                  'js': ''},
  'quiz': [("How did Eratosthenes measure Earth's size in 240 BCE?",
            ['Using shadows and geometry', 'Sailing around the world', 'Using a telescope'],
            0),
           ('What was the Antikythera Mechanism?',
            ['An ancient bronze gear computer for astronomy', 'A Greek warship', 'A type of chariot'],
            0),
           ("What does the Greek word 'atomos' mean?",
            ['Indivisible (uncuttable)', 'Super tiny', 'Glowing'],
            0)]},
 {'slug': 'world-war-codebreakers',
  'emoji': '🔐',
  'title': 'Secret Codes & History',
  'category': 'history',
  'tags': 'codes ciphers cryptography enigma alan turing caesar cipher morse code bletchley history',
  'intro_emoji': '🔐',
  'intro_title': 'How secret ciphers and math changed history!',
  'facts': ['🏛️ Over 2,000 years ago, Julius Caesar sent secret military messages by shifting every letter '
            'in the alphabet 3 places forward — A became D, B became E!',
            '📡 Morse code turns letters into short dots (·) and long dashes (−). The most common English '
            "letter 'E' is just a single dot so telegraph operators could tap faster!",
            '🧠 During World War II, mathematician Alan Turing and thousands of codebreakers at Bletchley '
            'Park built electromechanical machines called Bombes to crack the Enigma cipher!',
            '🗣️ The Navajo Code Talkers created an unbroken spoken code in World War II using the Navajo '
            "language — for example, 'iron fish' meant submarine and 'hummingbird' meant fighter plane!",
            "🔍 Frequency analysis is a codebreaker's secret weapon: in English, the letters E, T, A, O, I, N "
            'show up most often, giving away simple letter-swap ciphers!',
            '🔒 Today, every secure website uses modern cryptography based on multiplying giant prime numbers '
            'that would take regular computers billions of years to factor!'],
  'reveals': [('How many settings did the Enigma machine have?',
               'Over 158 quintillion (158,000,000,000,000,000,000) possible settings — and the settings '
               'changed every single midnight!'),
              ('What was the most famous Morse code distress signal?',
               "SOS (··· −−− ···)! It doesn't actually stand for 'Save Our Ship' — it was chosen simply "
               'because three dots, three dashes, three dots is super easy to recognise in static!'),
              ('What is the difference between a code and a cipher?',
               "A code replaces whole words or phrases (like 'hummingbird' = fighter plane), while a cipher "
               'scrambles individual letters (like shifting A → D).')],
  'deep_dive': [('The First Electronic Programmable Computer',
                 'To crack an even harder cipher called Lorenz, engineer Tommy Flowers at Bletchley Park '
                 "built Colossus in 1943 — the world's first programmable electronic digital computer!")],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🔐 Codebreaker Academy (23 Missions · Level 1 &amp; Level 2!)</h2>\n'
                          '    <p style="margin-bottom:10px">Use the <strong>Caesar Wheel</strong> below to '
                          'test shifts or encode your own messages — then crack all <strong>23 secret '
                          'missions</strong> across 10 real historical &amp; computer ciphers!</p>\n'
                          '    <div class="cipher-box">\n'
                          '      <input id="cipher-in" type="text" maxlength="60" value="HELLO HODDERNET" '
                          'aria-label="Message to encode">\n'
                          '      <div class="game-controls" style="margin:10px 0">\n'
                          '        <label for="cipher-shift" '
                          'style="font-weight:bold;color:var(--blue-dark)">Caesar Shift: <span '
                          'id="shift-val">3</span></label>\n'
                          '        <input id="cipher-shift" type="range" min="-25" max="25" value="3">\n'
                          '      </div>\n'
                          '      <div class="fact" id="cipher-out" '
                          'style="font-family:monospace;font-size:1.2rem;letter-spacing:2px;text-align:center"></div>\n'
                          '    </div>\n'
                          '    <details class="reveal" style="margin-top:12px">\n'
                          '      <summary>📖 Spy Decoder Cheat Sheet (A1Z26 · Atbash · Morse · Binary ASCII · '
                          'Vigenère)</summary>\n'
                          '      <div class="cipher-ref">\n'
                          '        <strong>A1Z26:</strong> A=1 B=2 C=3 D=4 E=5 F=6 G=7 H=8 I=9 J=10 K=11 '
                          'L=12 M=13 N=14 O=15 P=16 Q=17 R=18 S=19 T=20 U=21 V=22 W=23 X=24 Y=25 Z=26<br>\n'
                          '        <strong>Atbash Mirror:</strong> A↔Z B↔Y C↔X D↔W E↔V F↔U G↔T H↔S I↔R J↔Q '
                          'K↔P L↔O M↔N<br>\n'
                          '        <strong>Morse:</strong> A ·− | C −·−· | D −·· | E · | N −· | O −−− | S '
                          '··· | T −<br>\n'
                          '        <strong>Binary ASCII Trick:</strong> Ignore the first 3 bits '
                          '(<code>010</code>)! Convert the last 5 bits (16, 8, 4, 2, 1) to A1Z26: e.g. '
                          '<code>01000001</code> → <code>00001</code> = 1 = <strong>A</strong>!<br>\n'
                          '        <strong>Vigenère Keyword:</strong> Each keyword letter gives a different '
                          "shift (A=0, B=1, C=2... Z=25). Subtract each keyword letter's shift to decode!\n"
                          '      </div>\n'
                          '    </details>\n'
                          '    <hr class="soft-hr">\n'
                          '    <div class="card-head" style="margin-bottom:8px">\n'
                          '      <h3 id="mission-title" style="color:var(--pink-dark);margin:0"></h3>\n'
                          '      <div style="display:flex;gap:6px">\n'
                          '        <button class="mini-btn" type="button" id="mission-prev">⬅️ '
                          'Prev</button>\n'
                          '        <button class="mini-btn" type="button" id="mission-next">Next '
                          '➡️</button>\n'
                          '      </div>\n'
                          '    </div>\n'
                          '    <p id="mission-brief" style="font-size:0.95rem;margin-bottom:8px"></p>\n'
                          '    <div class="fact" id="mission-code" '
                          'style="font-family:monospace;font-size:1.45rem;font-weight:bold;letter-spacing:3px;text-align:center"></div>\n'
                          '    <form class="mission-input-row" id="mission-form">\n'
                          '      <input id="mission-guess" type="text" maxlength="20" placeholder="Type '
                          'decoded word..." autocomplete="off" aria-label="Decoded answer">\n'
                          '      <button class="mini-btn" type="submit">🔓 Crack It!</button>\n'
                          '      <button class="mini-btn" type="button" id="mission-hint-btn">💡 '
                          'Hint</button>\n'
                          '      <button class="mini-btn" type="button" id="mission-choices-btn">👀 '
                          'Choices</button>\n'
                          '    </form>\n'
                          '    <div class="quiz-opts" id="mission-opts" '
                          'style="justify-content:center;margin-top:8px" hidden></div>\n'
                          '    <div class="quiz-score" id="mission-score" aria-live="polite" '
                          'style="margin-top:10px">Cracked: 0 / 23 (Crack 5 for a ⭐ star!)</div>\n'
                          '  </section>',
                  'js': '(function(){\n'
                        '  function shiftText(str,n){\n'
                        '    var out="";\n'
                        '    for(var i=0;i<str.length;i++){\n'
                        '      var c=str.charCodeAt(i);\n'
                        '      if(c>=65&&c<=90)out+=String.fromCharCode(((c-65+n%26+26)%26)+65);\n'
                        '      else if(c>=97&&c<=122)out+=String.fromCharCode(((c-97+n%26+26)%26)+97);\n'
                        '      else out+=str[i];\n'
                        '    }\n'
                        '    return out;\n'
                        '  }\n'
                        '  var '
                        'inp=document.getElementById("cipher-in"),rng=document.getElementById("cipher-shift");\n'
                        '  var '
                        'sval=document.getElementById("shift-val"),outEl=document.getElementById("cipher-out");\n'
                        '  function updateCipher(){\n'
                        '    var s=Number(rng.value);\n'
                        '    sval.textContent=(s>0?"+":"")+s;\n'
                        '    outEl.textContent=shiftText(inp.value.toUpperCase(),s);\n'
                        '  }\n'
                        '  inp.addEventListener("input",updateCipher);\n'
                        '  rng.addEventListener("input",updateCipher);\n'
                        '  updateCipher();\n'
                        '\n'
                        '  var missions=[\n'
                        '    {rank:"🟢 Rookie",type:"Caesar Cipher (Shift '
                        '+3)",code:"GLDPRQG",plain:"DIAMOND",hint:"Shift each letter BACK 3 places (or paste '
                        'into the Caesar Wheel above with shift '
                        '-3!).",choices:["DIAMOND","EMERALD","REDSTONE"]},\n'
                        '    {rank:"🟢 Rookie",type:"Caesar Cipher (Shift '
                        '+3)",code:"DWRPV",plain:"ATOMS",hint:"Shift each letter BACK 3: D→A, W→T, '
                        'R→O...",choices:["ATOMS","WATER","LASER"]},\n'
                        '    {rank:"🟢 Rookie",type:"Reverse '
                        'Cipher",code:"NAIDISBO",plain:"OBSIDIAN",hint:"Read the secret word completely '
                        'backwards from right to left!",choices:["OBSIDIAN","NETHERITE","BASALT"]},\n'
                        '    {rank:"🔵 Agent",type:"Caesar Cipher (Shift '
                        '+1)",code:"SFETUPOF",plain:"REDSTONE",hint:"Every letter moved 1 step forward in '
                        'the alphabet (S→R, F→E...).",choices:["REDSTONE","REPEATER","PISTONS"]},\n'
                        '    {rank:"🔵 Agent",type:"Caesar Cipher (Shift '
                        '+5)",code:"QJLT",plain:"LEGO",hint:"Shift every letter BACK 5 places! Q is 5 '
                        'letters after L.",choices:["LEGO","GEAR","AXLE"]},\n'
                        '    {rank:"🔵 Agent",type:"Caesar Cipher (Shift '
                        '+5)",code:"JZWJPF",plain:"EUREKA",hint:"Archimedes shouted this word! Shift each '
                        'letter BACK 5 places.",choices:["EUREKA","ENIGMA","ATHENS"]},\n'
                        '    {rank:"🔵 Agent",type:"A1Z26 Number '
                        'Code",code:"20-21-18-9-14-7",plain:"TURING",hint:"A=1, B=2, C=3... Open the Spy '
                        'Cheat Sheet! 20=T, 21=U, 18=R...",choices:["TURING","ENIGMA","CIPHER"]},\n'
                        '    {rank:"🔵 Agent",type:"A1Z26 Number '
                        'Code",code:"13-9-14-5-3-18-1-6-20",plain:"MINECRAFT",hint:"13=M, 9=I, 14=N, 5=E... '
                        'A favourite block-building game!",choices:["MINECRAFT","REDSTONE","CRAFTING"]},\n'
                        '    {rank:"🟣 Master",type:"Atbash Mirror (A↔Z)",code:"TLOW",plain:"GOLD",hint:"Flip '
                        'the alphabet like a mirror: A↔Z, B↔Y, G↔T, L↔O, '
                        'D↔W!",choices:["GOLD","IRON","ZINC"]},\n'
                        '    {rank:"🟣 Master",type:"Atbash Mirror '
                        '(A↔Z)",code:"XIZUG",plain:"CRAFT",hint:"Use the Atbash Mirror in the Cheat Sheet: '
                        'X→C, I→R, Z→A...",choices:["CRAFT","BRICK","BLOCK"]},\n'
                        '    {rank:"🟣 Master",type:"Morse Code",code:"···  −−−  ···",plain:"SOS",hint:"The '
                        'most famous distress signal in history! ··· = S, −−− = '
                        'O.",choices:["SOS","TNT","DNA"]},\n'
                        '    {rank:"🟣 Master",type:"Morse Code",code:"−·−·  −−−  −··  '
                        '·",plain:"CODE",hint:"Check the Morse Cheat Sheet: −·−· = C, −−− = O, −·· = D, · = '
                        'E!",choices:["CODE","DATA","NODE"]},\n'
                        '    {rank:"🟣 Master",type:"Morse Code",code:"−·  ·  −−−  −·",plain:"NEON",hint:"A '
                        'glowing noble gas! −· = N, · = E, −−− = O, −· = '
                        'N.",choices:["NEON","IRON","ZINC"]},\n'
                        '    {rank:"🏆 Genius",type:"2-Rail Fence Cipher",code:"EIM '
                        'NGA",plain:"ENIGMA",hint:"The word was written in a zig-zag on 2 rows (E I M on '
                        'top, N G A on bottom). Zip the two halves back together alternating: '
                        'E-N-I-G-M-A!",choices:["ENIGMA","EUREKA","BINARY"]},\n'
                        '    {rank:"🏆 Genius",type:"ROT13 (Shift '
                        '13)",code:"DHNAGHZ",plain:"QUANTUM",hint:"ROT13 shifts by 13 — because 13+13=26, '
                        'pasting DHNAGHZ into the Caesar Wheel at +13 decodes '
                        'it!",choices:["QUANTUM","GRAVITY","NEUTRON"]},\n'
                        '    {rank:"🔥 Level 2 · Binary",type:"8-Bit Binary ASCII",code:"01001000 '
                        '01001001",plain:"HI",hint:"Check the Binary ASCII trick in the Cheat Sheet! Last 5 '
                        'bits: 01000=8 (H), 01001=9 (I)!",choices:["HI","GO","NO"]},\n'
                        '    {rank:"🔥 Level 2 · Binary",type:"8-Bit Binary ASCII",code:"01000011 01001111 '
                        '01000100 01000101",plain:"CODE",hint:"Last 5 bits of each byte: 00011=3 (C), '
                        '01111=15 (O), 00100=4 (D), 00101=5 (E)!",choices:["CODE","DATA","BYTE"]},\n'
                        '    {rank:"🔥 Level 2 · Binary",type:"8-Bit Binary ASCII",code:"01000001 01010100 '
                        '01001111 01001101",plain:"ATOM",hint:"Last 5 bits: 1 (A), 20 (T), 15 (O), 13 (M) — '
                        'the building block of chemistry!",choices:["ATOM","IRON","GOLD"]},\n'
                        '    {rank:"🔥 Level 2 · Vigenère",type:"Vigenère Cipher (Keyword: '
                        'CAT)",code:"NEZQ",plain:"LEGO",hint:"Keyword CAT repeats as C-A-T-C (shifts 2, 0, '
                        '19, 2). Subtract them: N-2=L, E-0=E, Z-19=G, '
                        'Q-2=O!",choices:["LEGO","MARS","ATOM"]},\n'
                        '    {rank:"🔥 Level 2 · Vigenère",type:"Vigenère Cipher (Keyword: '
                        'KEY)",code:"WEPC",plain:"MARS",hint:"Keyword KEY repeats as K-E-Y-K (shifts 10, 4, '
                        '24, 10). Subtract: W-10=M, E-4=A, P-24=R, '
                        'C-10=S!",choices:["MARS","MOON","STAR"]},\n'
                        '    {rank:"🔥 Level 2 · Vigenère",type:"Vigenère Cipher (Keyword: '
                        'SUN)",code:"KNNJ",plain:"STAR",hint:"Keyword SUN repeats as S-U-N-S (shifts 18, 20, '
                        '13, 18). Subtract each shift from K-N-N-J!",choices:["STAR","NOVA","LAVA"]},\n'
                        '    {rank:"🔥 Level 2 · Spy",type:"Hidden Acrostic Message",code:"Brave Robots '
                        'Invent Clever Kinetic Structures",plain:"BRICKS",hint:"Read ONLY the very first '
                        'letter of every word in the sentence!",choices:["BRICKS","ROBOTS","BLOCKS"]},\n'
                        '    {rank:"🔥 Level 2 · Spy",type:"QWERTY Keyboard Shift (1 key '
                        'RIGHT)",code:"YTRZ",plain:"TREX",hint:"Look at a real QWERTY keyboard! Each letter '
                        'was typed 1 key to the RIGHT of the true letter (Y→T, T→R, R→E, '
                        'Z→X)!",choices:["TREX","DINO","FROG"]}\n'
                        '  ];\n'
                        '\n'
                        '  var idx=0,solved={};\n'
                        '  var titleEl=document.getElementById("mission-title");\n'
                        '  var briefEl=document.getElementById("mission-brief");\n'
                        '  var codeEl=document.getElementById("mission-code");\n'
                        '  var guessEl=document.getElementById("mission-guess");\n'
                        '  var optsEl=document.getElementById("mission-opts");\n'
                        '  var scoreEl=document.getElementById("mission-score");\n'
                        '\n'
                        '  function solvedCount(){return Object.keys(solved).length;}\n'
                        '\n'
                        '  function checkAnswer(word){\n'
                        '    var m=missions[idx];\n'
                        '    var clean=(word||"").toUpperCase().trim();\n'
                        '    if(!clean)return;\n'
                        '    if(clean===m.plain){\n'
                        '      var isNew=!solved[idx];\n'
                        '      solved[idx]=true;\n'
                        '      var count=solvedCount();\n'
                        '      var extra="";\n'
                        '      if(count===5&&isNew&&window.HodderNet){\n'
                        '        window.HodderNet.markStar("world-war-codebreakers");\n'
                        '        window.HodderNet.celebrate();\n'
                        '        extra=" 🌟 Star earned!";\n'
                        '      }else if(count===missions.length&&isNew&&window.HodderNet){\n'
                        '        window.HodderNet.markStar("world-war-codebreakers");\n'
                        '        window.HodderNet.celebrate();\n'
                        '        extra=" 🏆 ALL 15 MISSIONS CRACKED — MASTER CODEBREAKER!";\n'
                        '      }\n'
                        '      scoreEl.textContent="🔓 CRACKED! "+m.code+" = "+m.plain+" · Cracked: "+count+" '
                        '/ "+missions.length+extra;\n'
                        '      guessEl.value="";\n'
                        '      renderMission(true);\n'
                        '    }else{\n'
                        '      scoreEl.textContent="🤔 Not \'"+clean+"\' — try again, check the Cheat Sheet, '
                        'or click 💡 Hint!";\n'
                        '    }\n'
                        '  }\n'
                        '\n'
                        '  function renderMission(keepScore){\n'
                        '    var m=missions[idx];\n'
                        '    var doneMark=solved[idx]?" ✅":"";\n'
                        '    titleEl.textContent="Mission "+(idx+1)+"/"+missions.length+" · '
                        '"+m.rank+doneMark;\n'
                        '    briefEl.textContent="Cipher: "+m.type;\n'
                        '    codeEl.textContent=m.code;\n'
                        '    optsEl.hidden=true;\n'
                        '    optsEl.innerHTML="";\n'
                        '    var list=m.choices.slice().sort(function(){return Math.random()-0.5;});\n'
                        '    list.forEach(function(word){\n'
                        '      var b=document.createElement("button");\n'
                        '      b.type="button";\n'
                        '      b.className="quiz-opt";\n'
                        '      b.textContent=word;\n'
                        '      b.addEventListener("click",function(){checkAnswer(word);});\n'
                        '      optsEl.appendChild(b);\n'
                        '    });\n'
                        '    if(!keepScore){\n'
                        '      scoreEl.textContent="Cracked: "+solvedCount()+" / '
                        '"+missions.length+(solved[idx]?" (Already cracked! ✅)":" (Crack 5 for a ⭐ '
                        'star!)");\n'
                        '    }\n'
                        '  }\n'
                        '\n'
                        '  document.getElementById("mission-form").addEventListener("submit",function(e){\n'
                        '    e.preventDefault();\n'
                        '    checkAnswer(guessEl.value);\n'
                        '  });\n'
                        '  document.getElementById("mission-hint-btn").addEventListener("click",function(){\n'
                        '    scoreEl.textContent="💡 Hint: "+missions[idx].hint;\n'
                        '  });\n'
                        '  '
                        'document.getElementById("mission-choices-btn").addEventListener("click",function(){\n'
                        '    optsEl.hidden=!optsEl.hidden;\n'
                        '  });\n'
                        '  document.getElementById("mission-prev").addEventListener("click",function(){\n'
                        '    idx=(idx-1+missions.length)%missions.length;\n'
                        '    guessEl.value="";\n'
                        '    renderMission(false);\n'
                        '  });\n'
                        '  document.getElementById("mission-next").addEventListener("click",function(){\n'
                        '    idx=(idx+1)%missions.length;\n'
                        '    guessEl.value="";\n'
                        '    renderMission(false);\n'
                        '  });\n'
                        '  renderMission(false);\n'
                        '})();'}},
 {'slug': 'medieval-inventions',
  'emoji': '⚙️',
  'title': "History's Wild Inventions",
  'category': 'history',
  'tags': 'inventions printing press compass gunpowder trebuchet medieval history science engineering',
  'intro_emoji': '⚙️',
  'intro_title': 'Clever machines that reshaped the world!',
  'facts': ["🖨️ Johannes Gutenberg's movable-type printing press (around 1440) let books be printed "
            'thousands of times faster — kicking off a worldwide explosion of science and learning!',
            '🧭 The magnetic compass was first invented in Han Dynasty China over 2,000 years ago using '
            'naturally magnetic lodestone — originally for alignment before sailors used it at sea!',
            '🎆 Gunpowder was invented by Chinese alchemists around the 9th century while searching for a '
            'potion of immortality — instead, they accidentally invented fireworks!',
            "🏰 A medieval trebuchet wasn't a giant slingshot — it used a massive falling counterweight and a "
            'sling lever to hurl boulders over 300 metres using pure gravity physics!',
            '👓 Eyeglasses were invented in northern Italy around 1286 — before that, scholars with blurry '
            "eyesight couldn't easily read tiny handwriting once they got older!",
            '🌬️ Windmills first appeared in Persia (modern Iran) over 1,000 years ago to grind grain and '
            'pump water — the earliest clean wind energy!'],
  'reveals': [("Why did Gutenberg's printing press matter so much?",
               'Before 1440, every book had to be copied by hand by scribes — taking months for one copy. '
               'Within 50 years of the press, over 20 million books had been printed across Europe!'),
              ('How did ancient sailors know which way North was with a lodestone?',
               'Earth itself acts like a giant bar magnet! A floating magnetized needle automatically aligns '
               "with Earth's magnetic field lines."),
              ('Why is a trebuchet more powerful than a simple seesaw catapult?',
               "Its long throwing arm plus a hinged sling creates a 'whip effect' that doubles the launch "
               'speed of the projectile right at release!')],
  'deep_dive': [('Chain Reactions of Invention',
                 'Notice how inventions unlock each other: eyeglasses let older scholars read longer → '
                 'printing presses spread books cheaply → scientists shared experiments across countries → '
                 'the Scientific Revolution began!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>⚙️ Medieval Waterwheel Power Lab</h2>\n'
                          '    <canvas id="med-canvas" width="560" height="220" '
                          'style="width:100%;max-width:560px;display:block;margin:0 auto '
                          '10px;border-radius:14px;border:2px solid var(--border)"></canvas>\n'
                          '    <div style="max-width:420px;margin:0 auto 10px;text-align:center">\n'
                          '      <label style="font-weight:700">🌊 River Flow Speed<input id="med-flow" '
                          'type="range" min="0" max="10" value="5" style="width:100%"></label>\n'
                          '    </div>\n'
                          '    <div class="fact" id="med-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/medieval-machines-lab.js"></script>\n'
                          '  </section>',
                  'js': ''},
  'quiz': [('What were Chinese alchemists looking for when they accidentally invented gunpowder?',
            ['A potion of immortality', 'A way to make gold', 'A stronger glue'],
            0),
           ('What powered a medieval trebuchet?',
            ['A heavy falling counterweight and gravity', 'Giant rubber bands', 'Steam pressure'],
            0),
           ("Around what year did Gutenberg's printing press spark a book revolution?",
            ['1440', '1940', '500 BCE'],
            0)]},
 {'slug': 'timeline-detective',
  'emoji': '⏳',
  'title': 'History Timeline Detective',
  'category': 'history',
  'tags': 'history timeline dates overlaps ancient modern detective quiz trivia',
  'intro_emoji': '⏳',
  'intro_title': 'History overlaps in ways that will blow your mind!',
  'facts': ['🦣 When ancient Egyptians finished the Great Pyramid of Giza (~2560 BCE), woolly mammoths were '
            'STILL alive on Wrangel Island in the Arctic (until ~2000 BCE)!',
            '🎮 Nintendo was founded in 1889 — 14 years BEFORE the Wright brothers ever flew an aeroplane '
            '(1903)!',
            '📠 The first electric fax machine was patented in 1843 — while samurai warriors were STILL '
            'active in Japan (until the 1870s)!',
            '🎓 Oxford University began teaching around 1096 — over 330 years BEFORE the Aztec Empire was '
            'founded (1428)!',
            '🚂 The first passenger steam railway opened in 1825 — BEFORE the first bicycle with pedals was '
            'invented (1860s)!',
            "🌌 Harvard University (founded 1636) is older than Isaac Newton's theory of gravity (1687) — "
            "early students couldn't even study calculus yet!"],
  'reveals': [('How do scientists know how old ancient objects are?',
               'Radiocarbon dating! Living things absorb tiny amounts of radioactive Carbon-14. After they '
               'die, it decays at a steady clockwork rate (half-life = 5,730 years), letting scientists read '
               'the age!'),
              ('What is stratigraphy?',
               'Reading layers of rock and soil like pages in a book — unless an earthquake flips them, '
               'deeper layers are older than the layers stacked on top!'),
              ('Why do timelines trick our brains?',
               "Because we usually study 'Ancient Egypt' in one chapter and 'Woolly Mammoths' in another, "
               'our brains forget they overlapped in real time!')],
  'deep_dive': [('Dendrochronology (Tree-Ring Clocks)',
                 'Trees grow one ring per year — wide in wet years, narrow in dry years. By matching '
                 'overlapping ring patterns from living trees and ancient wooden beams, scientists built an '
                 'unbroken year-by-year calendar going back over 12,000 years!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>⏳ Which Happened FIRST? History Duel</h2>\n'
                          '    <p style="margin-bottom:12px">Tap whichever event happened <strong>EARLIER in '
                          'history</strong>! Get a 6-in-a-row streak to earn a ⭐ star!</p>\n'
                          '    <div class="duel-wrap" id="duel-wrap"></div>\n'
                          '    <div class="quiz-score" id="duel-score" aria-live="polite" '
                          'style="margin-top:12px">Streak: 0 · Best: 0</div>\n'
                          '  </section>',
                  'js': '(function(){\n'
                        '  var pairs=[\n'
                        '    [{t:"🎓 Oxford University starts teaching",y:1096},{t:"🏛️ Aztec Empire '
                        'founded",y:1428}],\n'
                        '    [{t:"🔺 Great Pyramid of Giza built",y:-2560},{t:"🦣 Last woolly mammoths '
                        'disappear",y:-2000}],\n'
                        '    [{t:"🎮 Nintendo founded in Japan",y:1889},{t:"✈️ Wright brothers\' first '
                        'flight",y:1903}],\n'
                        '    [{t:"🖨️ Gutenberg printing press",y:1440},{t:"🏔️ Machu Picchu built by the '
                        'Inca",y:1450}],\n'
                        '    [{t:"📠 First fax machine patented",y:1843},{t:"⚔️ End of the Samurai era in '
                        'Japan",y:1877}],\n'
                        '    [{t:"🚂 First public steam railway",y:1825},{t:"🚲 First pedal bicycle '
                        'invented",y:1861}],\n'
                        '    [{t:"🧭 Magnetic compass invented in China",y:-200},{t:"🏛️ Roman Colosseum '
                        'opens",y:80}],\n'
                        '    [{t:"📖 Harvard University founded",y:1636},{t:"🍎 Newton publishes laws of '
                        'gravity",y:1687}],\n'
                        '    [{t:"🧱 First plastic LEGO bricks made",y:1949},{t:"🚀 First satellite Sputnik '
                        'launched",y:1957}],\n'
                        '    [{t:"🦈 First sharks swim Earth\'s oceans",y:-450000000},{t:"🌳 First trees '
                        'appear on Earth",y:-385000000}],\n'
                        '    [{t:"🦕 Stegosaurus roams Earth",y:-150000000},{t:"🦖 T. rex roams '
                        'Earth",y:-66000000}],\n'
                        '    [{t:"⚡ First electric battery (Volta)",y:1800},{t:"📸 First permanent photograph '
                        'taken",y:1826}],\n'
                        '    [{t:"📜 Paper invented in Han China",y:105},{t:"⛵ Viking raid on '
                        'Lindisfarne",y:793}],\n'
                        '    [{t:"🌍 Eratosthenes measures Earth",y:-240},{t:"👑 Queen Cleopatra '
                        'born",y:-69}],\n'
                        '    [{t:"💻 Ada Lovelace writes first algorithm",y:1843},{t:"📞 First telephone call '
                        'made",y:1876}],\n'
                        '    [{t:"⚛️ Mendeleev\'s Periodic Table",y:1869},{t:"💡 Edison\'s practical '
                        'lightbulb",y:1879}]\n'
                        '  ];\n'
                        '  function fmtYear(y){\n'
                        '    if(y<=-1000000)return Math.abs(y/1000000)+" million BCE";\n'
                        '    return y<0?Math.abs(y)+" BCE":String(y)+" CE";\n'
                        '  }\n'
                        '  var '
                        'wrap=document.getElementById("duel-wrap"),scoreEl=document.getElementById("duel-score");\n'
                        '  var streak=0,best=0,last=-1,busy=false;\n'
                        '  function next(){\n'
                        '    busy=false;\n'
                        '    var i;\n'
                        '    do{i=Math.floor(Math.random()*pairs.length);}while(i===last&&pairs.length>1);\n'
                        '    last=i;\n'
                        '    var pair=pairs[i].slice();\n'
                        '    if(Math.random()<0.5)pair.reverse();\n'
                        '    wrap.innerHTML="";\n'
                        '    pair.forEach(function(item,idx){\n'
                        '      var other=pair[1-idx];\n'
                        '      var b=document.createElement("button");\n'
                        '      b.type="button";\n'
                        '      b.className="duel-btn";\n'
                        '      b.textContent=item.t;\n'
                        '      b.addEventListener("click",function(){\n'
                        '        if(busy)return;\n'
                        '        busy=true;\n'
                        '        var win=item.y<other.y;\n'
                        '        b.classList.add(win?"correct":"wrong");\n'
                        '        if(win){\n'
                        '          streak++;if(streak>best)best=streak;\n'
                        '          var extra="";\n'
                        '          '
                        'if(streak===6&&window.HodderNet){window.HodderNet.markStar("timeline-detective");window.HodderNet.celebrate();extra=" '
                        '🌟 Star earned!";}\n'
                        '          scoreEl.textContent="✅ YES! "+item.t+" ("+fmtYear(item.y)+") beat '
                        '"+other.t+" ("+fmtYear(other.y)+") · Streak: "+streak+" (Best: "+best+")"+extra;\n'
                        '        }else{\n'
                        '          streak=0;\n'
                        '          scoreEl.textContent="🤯 Plot twist! "+other.t+" ("+fmtYear(other.y)+") '
                        'came BEFORE "+item.t+" ("+fmtYear(item.y)+")! (Best streak: "+best+")";\n'
                        '        }\n'
                        '        setTimeout(next,2200);\n'
                        '      });\n'
                        '      wrap.appendChild(b);\n'
                        '    });\n'
                        '  }\n'
                        '  next();\n'
                        '})();'}},
 {'slug': 'ancient-wonders',
  'emoji': '🏛️',
  'title': 'Ancient Wonders & Megastructures',
  'category': 'history',
  'tags': 'ancient wonders pyramids petra angkor wat stonehenge machu picchu architecture engineering '
          'history',
  'intro_emoji': '🏛️',
  'intro_title': 'Mind-blowing megastructures built without modern machines!',
  'facts': ["🏔️ Machu Picchu in Peru was built by the Inca high in the Andes mountains using 'ashlar' "
            'stonework — stones carved so precisely that not even a sheet of paper fits between them, with '
            'ZERO mortar!',
            '🪨 Petra in Jordan is a 2,000-year-old desert city carved directly into solid rose-pink '
            'sandstone cliffs — complete with hidden clay pipes and dams that captured rare desert flash '
            'floods!',
            '🛕 Angkor Wat in Cambodia (built ~1150 CE) is the largest religious monument on Earth, covering '
            '162 hectares — surrounded by a massive hand-dug moat and reservoirs!',
            '☀️ Stonehenge in England (~2500 BCE) aligns with the sunrise on the summer solstice and sunset '
            'on the winter solstice — some of its 25-tonne sarsen stones were hauled over 25 km!',
            '🗼 The Lighthouse of Alexandria in ancient Egypt stood over 100 metres tall and used a giant '
            'polished bronze mirror by day (and a roaring fire by night) to guide ships 50 km away!',
            '🌉 The Pont du Gard in France is a 3-storey Roman stone aqueduct bridge built nearly 2,000 years '
            "ago without mortar — and it's STILL standing strong today!"],
  'reveals': [('Which of the Seven Wonders of the Ancient World is still standing?',
               'Only ONE: the Great Pyramid of Giza in Egypt — which is also the oldest of all seven (built '
               'around 2560 BCE)!'),
              ("Why didn't Inca stone walls collapse during earthquakes?",
               'Because they used interlocking trapezoidal stones with no mortar — during an earthquake, the '
               'stones dance slightly and settle right back into place!'),
              ('How did ancient builders lift multi-tonne blocks without cranes?',
               'Clever physics! Wooden sledges over wet sand (which cuts friction in half!), earthen ramps, '
               'wooden levers, counterweights, and lots of teamwork!')],
  'deep_dive': [('Wet Sand Physics at Giza',
                 'Physicists proved in 2014 that adding the right amount of water to desert sand makes it '
                 'twice as stiff and cuts sliding friction in HALF — matching an ancient Egyptian tomb '
                 'painting showing a worker pouring water in front of a giant statue sledge!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🔺 Ancient Wonders Height Comparator</h2>\n'
                          '    <div class="game-controls" id="wnd-btns" style="margin-bottom:8px"></div>\n'
                          '    <canvas id="wnd-canvas" width="560" height="220" '
                          'style="width:100%;max-width:560px;display:block;margin:0 auto '
                          '10px;border-radius:14px;border:2px solid var(--border)"></canvas>\n'
                          '    <div class="fact" id="wnd-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/wonders-scale-lab.js"></script>\n'
                          '  </section>',
                  'js': ''},
  'quiz': [('Which of the Seven Wonders of the Ancient World is still standing today?',
            ['The Great Pyramid of Giza', 'The Colossus of Rhodes', 'The Hanging Gardens'],
            0),
           ("How did the Inca hold Machu Picchu's giant stone walls together?",
            ['Precision interlocking stones with zero mortar', 'Steel bolts', 'Tree sap glue'],
            0),
           ('What desert city in Jordan was carved straight into rose-pink cliffs?',
            ['Petra', 'Pompeii', 'Babylon'],
            0)]},
 {'slug': 'world-explorer',
  'emoji': '🌍',
  'title': 'Interactive World Map',
  'category': 'history',
  'tags': 'world map continents geography earth oceans landmarks rivers mountains explorer',
  'intro_emoji': '🌍',
  'intro_title': 'Click all 7 continents to explore our planet!',
  'facts': ["🌏 Asia is Earth's largest continent by BOTH land area and population — home to Mount Everest "
            '(8,849 m) and more than half of all humans on Earth!',
            '🌍 Africa is the second-largest continent, home to 54 countries, the Sahara Desert, the Nile '
            'River (~6,650 km), and the cradle of human evolution!',
            '🌎 South America holds the Amazon Rainforest (producing huge rainfall and hosting ~10% of all '
            'known species on Earth) and the 7,000-km Andes Mountains!',
            '🧊 Antarctica is the coldest, windiest, and DRIEST continent on Earth — technically a giant icy '
            "desert holding ~70% of the planet's fresh water!",
            '🦘 Oceania includes Australia (the only nation that spans an entire continent), New Zealand, and '
            'thousands of Pacific islands including the Great Barrier Reef!',
            "🌊 About 71% of Earth's surface is covered by ONE connected global ocean (divided into the "
            'Pacific, Atlantic, Indian, Southern, and Arctic oceans)!'],
  'reveals': [('What was Pangaea?',
               'About 250 million years ago, ALL seven continents were locked together in one giant '
               'supercontinent called Pangaea — slowly drifting apart on tectonic plates ever since!'),
              ('Which ocean is the biggest?',
               "The Pacific Ocean! It's so gigantic that ALL seven continents on Earth could fit inside it "
               'with room left over!')],
  'deep_dive': [('Why Flat World Maps Distort Size (Mercator Projection)',
                 'Peeling a round globe onto a flat rectangle stretches areas near the North and South Poles '
                 '— making Greenland look as big as Africa on many maps, even though Africa is actually 14 '
                 'TIMES larger than Greenland!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🗺️ Interactive World Atlas &amp; Landmarks Explorer v2.0</h2>\n'
                          '    <div class="game-controls" style="margin-bottom:8px">\n'
                          '      <button class="game-pill active" id="world-mode-explore" type="button">🗺️ '
                          'Explore Atlas &amp; Landmarks</button>\n'
                          '      <button class="game-pill" id="world-mode-quiz" type="button">🧭 Where in the '
                          'World? Quiz</button>\n'
                          '    </div>\n'
                          '    <div style="text-align:center">\n'
                          '      <svg id="world-svg" viewBox="0 0 760 390" '
                          'style="width:100%;max-width:680px;border:3px solid '
                          'var(--blue);border-radius:16px;background:#bfe6ff" role="img" '
                          'aria-label="Clickable world continents map">\n'
                          '        <g id="cont-na" data-cont="na" style="cursor:pointer">\n'
                          '          <path d="M40,55 L185,40 L235,95 L195,155 L155,195 L130,190 L105,155 '
                          'L55,120 Z" fill="#51cf66" stroke="#1e293b" stroke-width="3"/>\n'
                          '          <text id="lbl-na" x="130" y="132" font-size="13" font-weight="bold" '
                          'text-anchor="middle" fill="#1e293b">North America</text>\n'
                          '        </g>\n'
                          '        <g id="cont-sa" data-cont="sa" style="cursor:pointer">\n'
                          '          <path d="M165,205 L235,210 L265,260 L235,340 L195,355 L175,285 Z" '
                          'fill="#94d82d" stroke="#1e293b" stroke-width="3"/>\n'
                          '          <text id="lbl-sa" x="215" y="305" font-size="12" font-weight="bold" '
                          'text-anchor="middle" fill="#1e293b">South America</text>\n'
                          '        </g>\n'
                          '        <g id="cont-eu" data-cont="eu" style="cursor:pointer">\n'
                          '          <path d="M335,55 L445,45 L465,105 L410,130 L345,120 L325,90 Z" '
                          'fill="#ffd43b" stroke="#1e293b" stroke-width="3"/>\n'
                          '          <text id="lbl-eu" x="405" y="114" font-size="13" font-weight="bold" '
                          'text-anchor="middle" fill="#1e293b">Europe</text>\n'
                          '        </g>\n'
                          '        <g id="cont-af" data-cont="af" style="cursor:pointer">\n'
                          '          <path d="M335,140 L445,140 L475,205 L435,315 L380,310 L355,225 L325,190 '
                          'Z" fill="#ffa94d" stroke="#1e293b" stroke-width="3"/>\n'
                          '          <text id="lbl-af" x="398" y="232" font-size="15" font-weight="bold" '
                          'text-anchor="middle" fill="#1e293b">Africa</text>\n'
                          '        </g>\n'
                          '        <g id="cont-as" data-cont="as" style="cursor:pointer">\n'
                          '          <path d="M455,45 L675,55 L700,145 L635,205 L545,215 L485,175 L465,115 '
                          'Z" fill="#ff8787" stroke="#1e293b" stroke-width="3"/>\n'
                          '          <text id="lbl-as" x="590" y="112" font-size="16" font-weight="bold" '
                          'text-anchor="middle" fill="#1e293b">Asia</text>\n'
                          '        </g>\n'
                          '        <g id="cont-oc" data-cont="oc" style="cursor:pointer">\n'
                          '          <path d="M585,250 L690,245 L715,310 L645,330 L580,305 Z" fill="#b197fc" '
                          'stroke="#1e293b" stroke-width="3"/>\n'
                          '          <text id="lbl-oc" x="635" y="302" font-size="14" font-weight="bold" '
                          'text-anchor="middle" fill="#1e293b">Oceania</text>\n'
                          '        </g>\n'
                          '        <g id="cont-an" data-cont="an" style="cursor:pointer">\n'
                          '          <path d="M130,362 L630,362 L660,384 L100,384 Z" fill="#f8f9fa" '
                          'stroke="#1e293b" stroke-width="3"/>\n'
                          '          <text id="lbl-an" x="260" y="378" font-size="13" font-weight="bold" '
                          'text-anchor="middle" fill="#1e293b">Antarctica</text>\n'
                          '        </g>\n'
                          '        <g id="world-pins"></g>\n'
                          '      </svg>\n'
                          '    </div>\n'
                          '    <div class="fact" id="world-info" style="margin-top:10px;text-align:center" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/world-atlas-lab.js"></script>\n'
                          '  </section>',
                  'js': ''}},
 {'slug': 'canada-explorer',
  'emoji': '🍁',
  'title': 'Interactive Canada Map',
  'category': 'history',
  'tags': 'canada provinces territories capitals ottawa quebec ontario atlantic arctic geography map',
  'intro_emoji': '🍁',
  'intro_title': 'Explore all 10 Provinces and 3 Territories from coast to coast to coast!',
  'facts': ['🍁 Canada is the 2nd-largest country on Earth by land area (~9.98 million km²) and borders THREE '
            'oceans: Pacific, Atlantic, and Arctic!',
            '🌊 Canada has the longest coastline of any country in the world (over 243,000 km) and holds MORE '
            'lakes than the rest of the world combined!',
            '🏛️ Canada has 10 Provinces and 3 Northern Territories (Yukon, Northwest Territories, and '
            'Nunavut), with Ottawa as the national capital!',
            '🗣️ Canada has two official languages — English and French — alongside more than 70 Indigenous '
            'languages spoken across First Nations, Inuit, and Métis communities!',
            "🥞 Quebec produces more than 70% of the ENTIRE world's maple syrup every spring!",
            '🌊 The Bay of Fundy (between New Brunswick and Nova Scotia) has the highest ocean tides on Earth '
            '— rising up to 16 metres (as tall as a 5-storey building)!'],
  'reveals': [('What is the difference between a Canadian province and a territory?',
               "Provinces have their own constitutional powers written directly into Canada's Constitution, "
               'while Territories receive their powers from the federal Parliament of Canada!'),
              ('Which Canadian territory is the newest?',
               "Nunavut! It was officially created on April 1, 1999, and its name means 'Our Land' in "
               'Inuktitut!'),
              ("Where did the name 'Canada' come from?",
               "From the St. Lawrence Iroquoian word 'kanata', meaning 'village' or 'settlement' — shared "
               'with explorer Jacques Cartier in 1535!')],
  'deep_dive': [('The Canadian Shield (Ancient 4-Billion-Year-Old Rock!)',
                 'A gigantic horseshoe of exposed Precambrian bedrock called the Canadian Shield covers '
                 'nearly half of Canada — containing some of the oldest known rocks on Earth (over 4 billion '
                 'years old!) carved into thousands of lakes by Ice Age glaciers!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🍁 Interactive Canada Provinces &amp; Territories Map</h2>\n'
                          '    <div class="game-controls" style="margin-bottom:8px">\n'
                          '      <button class="game-pill active" id="can-mode-explore" type="button">🍁 '
                          'Explore All 13 Regions</button>\n'
                          '      <button class="game-pill" id="can-mode-quiz" type="button">🧭 Find the '
                          'Province/Capital Quiz</button>\n'
                          '    </div>\n'
                          '    <div style="text-align:center">\n'
                          '      <svg id="can-svg" viewBox="0 0 760 400" '
                          'style="width:100%;max-width:700px;border:3px solid var(--red, '
                          '#e03131);border-radius:16px;background:#dbeafe" role="img" aria-label="Clickable '
                          'map of Canadian provinces and territories">\n'
                          '        <!-- Territories (Top Row) -->\n'
                          '        <g data-prov="yt" style="cursor:pointer">\n'
                          '          <path d="M55,75 L135,55 L155,175 L85,175 Z" fill="#a78bfa" '
                          'stroke="#1e293b" stroke-width="2.5"/>\n'
                          '          <text id="can-lbl-yt" x="112" y="135" font-size="14" font-weight="bold" '
                          'text-anchor="middle" fill="#1e293b">YT</text>\n'
                          '        </g>\n'
                          '        <g data-prov="nt" style="cursor:pointer">\n'
                          '          <path d="M135,55 L295,60 L295,185 L155,175 Z" fill="#60a5fa" '
                          'stroke="#1e293b" stroke-width="2.5"/>\n'
                          '          <text id="can-lbl-nt" x="220" y="135" font-size="14" font-weight="bold" '
                          'text-anchor="middle" fill="#1e293b">NT</text>\n'
                          '        </g>\n'
                          '        <g data-prov="nu" style="cursor:pointer">\n'
                          '          <path d="M295,40 L485,35 L505,120 L435,195 L295,185 Z" fill="#38bdf8" '
                          'stroke="#1e293b" stroke-width="2.5"/>\n'
                          '          <text id="can-lbl-nu" x="392" y="120" font-size="15" font-weight="bold" '
                          'text-anchor="middle" fill="#1e293b">NU</text>\n'
                          '        </g>\n'
                          '        <!-- Western & Prairie Provinces -->\n'
                          '        <g data-prov="bc" style="cursor:pointer">\n'
                          '          <path d="M75,175 L165,175 L155,320 L80,310 L55,245 Z" fill="#4ade80" '
                          'stroke="#1e293b" stroke-width="2.5"/>\n'
                          '          <text id="can-lbl-bc" x="115" y="255" font-size="15" font-weight="bold" '
                          'text-anchor="middle" fill="#1e293b">BC</text>\n'
                          '        </g>\n'
                          '        <g data-prov="ab" style="cursor:pointer">\n'
                          '          <path d="M165,175 L235,180 L230,325 L155,320 Z" fill="#86efac" '
                          'stroke="#1e293b" stroke-width="2.5"/>\n'
                          '          <text id="can-lbl-ab" x="195" y="255" font-size="15" font-weight="bold" '
                          'text-anchor="middle" fill="#1e293b">AB</text>\n'
                          '        </g>\n'
                          '        <g data-prov="sk" style="cursor:pointer">\n'
                          '          <path d="M235,180 L300,185 L300,328 L230,325 Z" fill="#fde047" '
                          'stroke="#1e293b" stroke-width="2.5"/>\n'
                          '          <text id="can-lbl-sk" x="266" y="258" font-size="15" font-weight="bold" '
                          'text-anchor="middle" fill="#1e293b">SK</text>\n'
                          '        </g>\n'
                          '        <g data-prov="mb" style="cursor:pointer">\n'
                          '          <path d="M300,185 L378,190 L372,332 L300,328 Z" fill="#fbbf24" '
                          'stroke="#1e293b" stroke-width="2.5"/>\n'
                          '          <text id="can-lbl-mb" x="338" y="262" font-size="15" font-weight="bold" '
                          'text-anchor="middle" fill="#1e293b">MB</text>\n'
                          '        </g>\n'
                          '        <!-- Central Canada -->\n'
                          '        <g data-prov="on" style="cursor:pointer">\n'
                          '          <path d="M378,195 L488,225 L500,348 L455,372 L420,340 L372,332 Z" '
                          'fill="#fb923c" stroke="#1e293b" stroke-width="2.5"/>\n'
                          '          <text id="can-lbl-on" x="438" y="295" font-size="16" font-weight="bold" '
                          'text-anchor="middle" fill="#1e293b">ON</text>\n'
                          '        </g>\n'
                          '        <g data-prov="qc" style="cursor:pointer">\n'
                          '          <path d="M488,165 L590,155 L615,245 L575,335 L500,348 L488,225 Z" '
                          'fill="#f87171" stroke="#1e293b" stroke-width="2.5"/>\n'
                          '          <text id="can-lbl-qc" x="546" y="262" font-size="16" font-weight="bold" '
                          'text-anchor="middle" fill="#1e293b">QC</text>\n'
                          '        </g>\n'
                          '        <!-- Atlantic Canada -->\n'
                          '        <g data-prov="nl" style="cursor:pointer">\n'
                          '          <path d="M590,155 L665,148 L705,215 L655,245 L615,235 Z" fill="#c084fc" '
                          'stroke="#1e293b" stroke-width="2.5"/>\n'
                          '          <text id="can-lbl-nl" x="652" y="204" font-size="14" font-weight="bold" '
                          'text-anchor="middle" fill="#1e293b">NL</text>\n'
                          '        </g>\n'
                          '        <g data-prov="nb" style="cursor:pointer">\n'
                          '          <path d="M582,285 L635,280 L640,335 L588,338 Z" fill="#f472b6" '
                          'stroke="#1e293b" stroke-width="2.5"/>\n'
                          '          <text id="can-lbl-nb" x="611" y="314" font-size="13" font-weight="bold" '
                          'text-anchor="middle" fill="#1e293b">NB</text>\n'
                          '        </g>\n'
                          '        <g data-prov="pe" style="cursor:pointer">\n'
                          '          <rect x="642" y="268" width="44" height="26" rx="8" fill="#fb7185" '
                          'stroke="#1e293b" stroke-width="2.5"/>\n'
                          '          <text id="can-lbl-pe" x="664" y="286" font-size="12" font-weight="bold" '
                          'text-anchor="middle" fill="#1e293b">PE</text>\n'
                          '        </g>\n'
                          '        <g data-prov="ns" style="cursor:pointer">\n'
                          '          <path d="M645,302 L718,295 L708,350 L646,348 Z" fill="#2dd4bf" '
                          'stroke="#1e293b" stroke-width="2.5"/>\n'
                          '          <text id="can-lbl-ns" x="680" y="328" font-size="13" font-weight="bold" '
                          'text-anchor="middle" fill="#1e293b">NS</text>\n'
                          '        </g>\n'
                          '      </svg>\n'
                          '    </div>\n'
                          '    <div class="fact" id="can-info" style="margin-top:10px;text-align:center" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/canada-atlas-lab.js"></script>\n'
                          '  </section>',
                  'js': ''}}]
