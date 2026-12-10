# HodderNet mini-sites for category: fun (11 sites)
# Single source of truth for this category — imported by content_data.py

SITES = [{'slug': 'transport',
  'emoji': '🚂',
  'title': 'Transport Machines',
  'category': 'fun',
  'tags': 'transport machines trucks trains planes cars engines',
  'intro_title': 'From steam engines to super-fast trains — how we get around!',
  'facts': ['🚄 The fastest train in the world reached 603 km/h — it floats on a cushion of air using '
            'magnetic levitation!',
            "🚗 The first 'horseless carriage' was slower than a horse — but it had a real advantage: no "
            'poopy breaks.',
            '✈️ A plane is made of about 3 million parts — and every single one had to be designed to work '
            'together perfectly.',
            '🚀 The Saturn V Moon rocket burned about 20 tonnes of fuel every single SECOND during liftoff!',
            '🚢 The biggest ship ever built was almost 400 metres long — bigger than 4 football pitches lined '
            'up end to end!',
            '🚲 The bicycle is the most efficient machine humans have ever invented — you can travel 100 km '
            'on the calories in one snack bar!'],
  'reveals': [("Why don't trains have steering wheels?",
               "Because trains don't steer — their wheels follow the rails! The rails guide every turn, so "
               "the driver just presses buttons. That's why you can see the train coming: it can't swerve "
               'out of the way!'),
              ('How do planes stay up?',
               "Wings are shaped so air moves faster over the top than the bottom — that creates lift. It's "
               'the same trick as holding your hand out of a car window and feeling it push up!'),
              ('When was the first petrol-powered car built?',
               'Karl Benz built the first practical petrol car in 1886 — and it had only 3 wheels and a top '
               'speed of about 16 km/h!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🏁 Transport Speed Drag Race</h2>\n'
                          '    <canvas id="trn-canvas" width="560" height="220" '
                          'style="width:100%;max-width:560px;display:block;margin:0 auto '
                          '10px;border-radius:14px;border:2px solid var(--border)"></canvas>\n'
                          '    <div class="game-controls" style="margin-bottom:8px"><button class="game-pill '
                          'active" id="trn-go" type="button">🏁 Start Speed Race!</button></div>\n'
                          '    <div class="fact" id="trn-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/transport-race-lab.js"></script>\n'
                          '  </section>',
                  'js': ''},
  'quiz': [('How fast can the fastest train go?', ['603 km/h', '300 km/h', '1,000 km/h'], 0),
           ('What is the most efficient machine ever invented?', ['The bicycle', 'The car', 'The plane'], 0),
           ("Why don't trains have steering wheels?",
            ['The rails guide every turn', 'The driver steers with a button', "They don't need to"],
            0)]},
 {'slug': 'australia',
  'emoji': '🦘',
  'title': 'Australia & the Outback',
  'category': 'fun',
  'tags': 'australia outback kangaroos places maps',
  'intro_title': 'The land down under is full of surprises',
  'facts': ["🦘 Kangaroos can't walk backwards — they can only hop forwards, so in Aboriginal legend they "
            'were once thought to be lucky!',
            '🐨 A koala sleeps 20 hours a day — and it has fingerprints so similar to human ones that even '
            "experts can't tell them apart!",
            "🐜 The outback is so dry that some rocks look like mushrooms — they're called 'hoodoos' and "
            "they've been balancing for thousands of years.",
            "🌏 Australia is both a country AND a continent — the only place in the world that's both at the "
            'same time.',
            "🐦 The symbol on Australia's 10-cent coin is a superb lyrebird — an amazing bird that can copy "
            'the sounds of other birds, cameras and even car alarms!',
            '🐧 Little penguins are the smallest penguins in the world — about the size of a rubber duck, and '
            'they come ashore at dusk.'],
  'reveals': [('Why are kangaroos such good hoppers?',
               'Their big back legs work like springs — they store energy with every hop, so the faster they '
               'go, the less energy they use. A kangaroo can hop at 55 km/h without getting tired!'),
              ('What is the outback like?',
               'The outback is the remote heart of Australia — red dirt, flat horizons and tiny towns. It '
               'covers 70% of the continent and has more kangaroos than people!'),
              ('What do Aboriginal and Torres Strait Islander peoples call Australia?',
               'There are over 250 First Nations language groups across Australia, each with their own name '
               'for their Country! Their stories and cultures are the oldest continuous cultures on Earth — '
               'over 60,000 years old.')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🦘 Interactive Australia &amp; Outback Explorer</h2>\n'
                          '    <div class="game-controls" id="aus-btns" style="margin-bottom:8px"></div>\n'
                          '    <canvas id="aus-canvas" width="560" height="230" '
                          'style="width:100%;max-width:560px;display:block;margin:0 auto '
                          '10px;border-radius:14px;border:2px solid var(--border)"></canvas>\n'
                          '    <div class="fact" id="aus-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/australia-map-lab.js"></script>\n'
                          '  </section>',
                  'js': ''},
  'quiz': [("What animal can't walk backwards?", ['The kangaroo', 'The koala', 'The emu'], 0),
           ('How many hours a day does a koala sleep?', ['20 hours', '12 hours', '8 hours'], 0),
           ("What is Australia's national animal?", ['The kangaroo', 'The koala', 'The emu'], 0)],
  'deep_dive': [('Australia Moves 7 cm Every Year!',
                 'Because the Indo-Australian tectonic plate is the fastest-moving continental plate on '
                 'Earth, Australia drifts north-northeast by ~7 centimetres per year — forcing Australia to '
                 'update its GPS coordinates in 2016 by 1.5 metres!')]},
 {'slug': 'art',
  'emoji': '🎨',
  'title': 'Art for Kids',
  'category': 'fun',
  'tags': 'art painting famous artists colours creativity',
  'intro_title': "Everyone's an artist — even you",
  'facts': ['🖌️ Van Gogh only sold ONE painting while he was alive — now his paintings sell for millions!',
            '🎨 Blue has been the hardest colour to make — before the 1800s, blue paint was rare and '
            'expensive.',
            '🖼️ The Sistine Chapel ceiling took 4 years to paint — Michelangelo stood on scaffolding and '
            'craned his neck for every single day.',
            '✋ Your handprint is unique — nobody in the world has ever made the exact same handprint you '
            'would make.',
            '🌈 Picasso could draw like a master by age 9 — but he spent the rest of his life trying to draw '
            'like a child.',
            '🏛️ The earliest cave paintings are over 40,000 years old — made with charcoal, ochre and spit!'],
  'reveals': [('What is abstract art?',
               "Art that doesn't try to look exactly like real life — it uses shapes and colours to express "
               "feelings. Does it make you feel something? Then it's working!"),
              ('Why did Michelangelo paint the ceiling upside down?',
               'Actually, he stood and bent his neck back — he painted looking UP at the ceiling. His neck '
               'still hurts from the memory of it!'),
              ("Is art supposed to be 'good'?",
               "Art is supposed to be honest. The best art isn't the most perfect — it's the most brave. So "
               'grab a pencil and make something only you could make.')],
  'quiz': [('How many paintings did Van Gogh sell in his lifetime?', ['One', 'Ten', 'A hundred'], 0),
           ('What is abstract art?',
            ['Art that expresses feelings with shapes and colours', 'A type of painting', 'A famous artist'],
            0),
           ('How old are the earliest cave paintings?',
            ['Over 40,000 years', '1,000 years', '100 years'],
            0)],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🎨 Magic Art Studio: Kaleidoscope, Famous Brushes &amp; Warhol '
                          'Pop-Art</h2>\n'
                          '    <div class="game-controls" id="art-syms" style="margin-bottom:6px"></div>\n'
                          '    <div class="game-controls" id="art-brushes" style="margin-bottom:6px"></div>\n'
                          '    <div '
                          'style="display:flex;justify-content:center;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">\n'
                          '      <div class="game-controls" id="art-palette" style="margin:0"></div>\n'
                          '      <input id="art-custom-col" type="color" value="#38bdf8" aria-label="Custom '
                          'paint color" style="width:32px;height:28px;border:2px solid '
                          'var(--blue);border-radius:6px;cursor:pointer">\n'
                          '      <label style="font-weight:bold;font-size:0.86rem"><span id="art-size-l">🖌️ '
                          'Size:</span> <input id="art-size" type="range" min="2" max="24" value="8" '
                          'style="width:86px;vertical-align:middle"> <span id="art-size-v">8 '
                          'px</span></label>\n'
                          '    </div>\n'
                          '    <div style="text-align:center;margin:6px 0">\n'
                          '      <canvas id="art-canvas" width="580" height="370" '
                          'style="max-width:100%;border:3px solid '
                          'var(--purple);border-radius:16px;cursor:crosshair;touch-action:none"></canvas>\n'
                          '    </div>\n'
                          '    <div class="game-controls" style="margin-top:6px">\n'
                          '      <button class="surprise-btn" id="art-pop" type="button">💥 Warhol Pop-Art '
                          '4-Panel!</button>\n'
                          '      <button class="game-pill" id="art-paper" type="button">🌙 Paper: '
                          'Night</button>\n'
                          '      <button class="mini-btn" id="art-undo" type="button">↩️ Undo</button>\n'
                          '      <button class="mini-btn" id="art-clear" type="button">🧹 Clear</button>\n'
                          '      <button class="game-pill" id="art-save" type="button">💾 Save PNG</button>\n'
                          '    </div>\n'
                          '    <div class="fact" id="art-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/art-studio-lab.js"></script>\n'
                          '  </section>',
                  'js': ''}},
 {'slug': 'music',
  'emoji': '🎵',
  'title': 'Music Basics',
  'category': 'fun',
  'tags': 'music instruments rhythm sounds notes',
  'intro_title': 'Every kid is a musician waiting to happen',
  'facts': ['🎸 The electric guitar was invented in 1931 — before that, guitarists had to shout over a whole '
            'orchestra!',
            '🥁 Drumming is the oldest musical tradition — archaeologists have found drums that are 40,000 '
            'years old.',
            '🎹 A piano has 88 keys — 52 white keys and 36 black keys — covering more than seven octaves of '
            'musical notes!',
            '🎤 Singing in the shower sounds better because the hard walls bounce the sound back at you, '
            'making your voice richer.',
            '🐝 Bees can be trained to recognise musical pitch — they do a little waggle dance to show which '
            'note they like.',
            "🌙 Music can slow your heartbeat and calm your nerves — doctors now use 'music therapy' for "
            'patients recovering from illness.'],
  'reveals': [('Why do some songs make you want to dance?',
               'Because your brain is wired to feel rhythm — research shows that even babies bounce to a '
               'beat. Your body hears music before your brain does.'),
              ('What is the difference between music and noise?',
               'Music has patterns — regular beats, repeated melodies, recognisable structure. Your brain '
               'loves patterns, which is why music feels so good.'),
              ('Can animals make music?',
               'Some can! Birds sing complex songs, whales sing across hundreds of kilometres of ocean, and '
               'elephants hum at frequencies too low for human ears to hear.')],
  'deep_dive': [('The Math of Musical Octaves',
                 'Musical notes are sound waves vibrating in Hertz (Hz). Middle A vibrates at 440 Hz. Double '
                 'the frequency to 880 Hz and you hear the exact same note ONE OCTAVE higher — Pythagoras '
                 'discovered musical ratios on vibrating strings over 2,500 years ago!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🎹 Offline Synth Piano &amp; Melody Challenge v2.0</h2>\n'
                          '    <p style="margin-bottom:10px">Tap the keys (or keyboard <strong>A S D F G H J '
                          'K</strong>) to jam, switch synth voices, learn a guided song, record your own '
                          'melody, or play the <strong>🎵 Melody Game</strong> at Slow / Medium / Fast '
                          'speed!</p>\n'
                          '    <div class="game-controls">\n'
                          '      <select id="piano-voice" class="mini-select" aria-label="Synth voice">\n'
                          '        <option value="triangle" selected>🎹 Soft Piano</option>\n'
                          '        <option value="square">🎮 8-Bit Chiptune</option>\n'
                          '        <option value="sine">🔔 Crystal Bell</option>\n'
                          '        <option value="sawtooth">🎸 Synth Lead</option>\n'
                          '      </select>\n'
                          '      <select id="piano-speed" class="mini-select" aria-label="Melody speed">\n'
                          '        <option value="950" selected>🐢 Slow (Relaxed)</option>\n'
                          '        <option value="740">🚶 Medium</option>\n'
                          '        <option value="560">⚡ Fast</option>\n'
                          '      </select>\n'
                          '      <select id="piano-song" class="mini-select" aria-label="Learn a guided '
                          'song">\n'
                          '        <option value="">🎼 Learn a Song...</option>\n'
                          '        <option value="twinkle">⭐ Twinkle Twinkle</option>\n'
                          '        <option value="ode">🎉 Ode to Joy</option>\n'
                          '        <option value="mary">🐑 Mary\'s Lamb</option>\n'
                          '        <option value="space">🚀 Space Fanfare</option>\n'
                          '      </select>\n'
                          '    </div>\n'
                          '    <div style="text-align:center;margin:8px 0">\n'
                          '      <canvas id="piano-wave" width="440" height="68" '
                          'style="max-width:100%;border:2px solid '
                          'var(--purple);border-radius:12px;background:#0f172a;touch-action:none"></canvas>\n'
                          '    </div>\n'
                          '    <div id="melody-dots" '
                          'style="text-align:center;font-size:1.1rem;min-height:1.4em;margin-bottom:6px"></div>\n'
                          '    <div class="piano-keys" id="piano-keys"></div>\n'
                          '    <div class="game-controls" style="margin-top:12px">\n'
                          '      <button class="surprise-btn" type="button" id="melody-start">🎵 Play Melody '
                          'Game</button>\n'
                          '      <button class="mini-btn" type="button" id="melody-replay" hidden>🔁 Replay '
                          'Pattern</button>\n'
                          '      <button class="mini-btn" type="button" id="piano-rec">🔴 Record</button>\n'
                          '      <button class="mini-btn" type="button" id="piano-play-rec" hidden>▶️ Play '
                          'Recording</button>\n'
                          '    </div>\n'
                          '    <div class="quiz-score" id="piano-status" style="text-align:center" '
                          'aria-live="polite">Free-play mode! Tap any key to hear real sound waves.</div>\n'
                          '    <script src="../../assets/synth-piano.js"></script>\n'
                          '  </section>',
                  'js': ''}},
 {'slug': 'legends',
  'emoji': '🐉',
  'title': 'Mythical Creatures',
  'category': 'fun',
  'tags': 'mythical legends dragons unicorns stories myths',
  'intro_title': 'Dragons, unicorns and creatures that never were',
  'facts': ['🐉 Dragon myths appear in almost EVERY culture on Earth — from Europe to China to South America.',
            "🦄 The word 'unicorn' comes from the Latin 'unicornis' meaning 'one-horn' — early sailors "
            'thought narwhal tusks were unicorn horns!',
            '🐲 Chinese dragons are friendly — they bring rain and control rivers, unlike the fire-breathing '
            'dragons of European legends.',
            "🦅 The phoenix rises from its ashes — a symbol of rebirth and renewal that's been around for "
            '3,000 years.',
            '🧜\u200d♀️ Mermaid legends may have come from sightings of manatees — slow, gentle sea cows that '
            "surface like they're watching you.",
            '🐉 The earliest known dragon legend is carved into a stone tablet over 4,000 years old — in '
            'ancient Mesopotamia.'],
  'reveals': [('Why do dragons appear in so many different cultures?',
               'Because humans everywhere look up at the sky and wonder — maybe dragons are our way of '
               'making sense of storms, volcanoes and the unknown.'),
              ('What is a kraken?',
               'A legendary sea monster from Scandinavian folklore — said to be so big it could pull a whole '
               "ship down with its tentacles. Real giant squid weren't confirmed until the 2000s!"),
              ('Are there real animals that inspired mythical creatures?',
               'Yes! The one-horned rhinoceros inspired the unicorn, giant octopuses inspired the kraken, '
               'and dinosaur bones inspired dragon legends all over the world.')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🐉 Mythical Creature Mashup Creator</h2>\n'
                          '    <div id="leg-preview" class="periodic-detail" '
                          'style="text-align:center;margin-bottom:10px"></div>\n'
                          '    <div class="game-controls" id="leg-ctrls" style="margin-bottom:8px"></div>\n'
                          '    <div class="fact" id="leg-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/legends-mashup-lab.js"></script>\n'
                          '  </section>',
                  'js': ''},
  'quiz': [('What was a narwhal tusk thought to be?',
            ['A unicorn horn', 'A dragon tooth', "A mermaid's comb"],
            0),
           ('Where do dragon legends come from?',
            ['Almost every culture on Earth', 'Only Europe', 'Only Asia'],
            0),
           ('What does a phoenix symbolise?', ['Rebirth and renewal', 'Good luck', 'Speed'], 0)]},
 {'slug': 'wordplay',
  'emoji': '🗣️',
  'title': 'Silly Wordplay',
  'category': 'fun',
  'tags': 'words rhymes puns language funny silly',
  'intro_title': 'Words are playful — and puns are serious fun',
  'facts': ["🤣 The longest known English pun is over 200 words long — it's a riddle about a riddle, and it "
            'goes on and on and on!',
            "🔤 A 'palindrome' reads the same backwards — like 'racecar' and 'level'. People have even "
            'written whole palindrome poems thousands of words long!',
            "🗣️ English has over 170,000 words — and about 10 new ones are added every day. You're speaking "
            'a living, breathing language!',
            "🎭 A 'portmanteau' is when two words smash together — like 'smog' (smoke + fog) or 'brunch' "
            '(breakfast + lunch).',
            "😂 The Oxford Dictionary says the most punny English word is 'pun' itself — because a pun is a "
            'word that plays on words!',
            "🐝 The word 'wordplay' was first used in print in the 1500s — people have been making up silly "
            'puns for 500 years.'],
  'reveals': [("What's the difference between a pun and a joke?",
               'A pun plays with words — a joke plays with situations. A good pun makes you groan AND smile '
               'at the same time.'),
              ('Why do people love dad jokes?',
               "Because they're the most predictable kind of humour — and that's exactly why they're so "
               'good. You know the punchline is coming, and you laugh anyway!'),
              ('Can you invent your own word?',
               "Yes! Linguists call it a 'neologism'. In fact, 'podcast', 'blog' and 'meme' all started as "
               "someone's silly invention.")],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🪞 Palindrome Mirror &amp; Wordplay Lab</h2>\n'
                          '    <div style="text-align:center;margin-bottom:10px">\n'
                          '      <input id="wrd-in" type="text" maxlength="24" value="RACECAR" '
                          'aria-label="Word to test" style="font-size:1.1rem;font-weight:800;padding:8px '
                          '14px;border-radius:10px;border:2px solid '
                          'var(--border);text-align:center;max-width:300px">\n'
                          '    </div>\n'
                          '    <div class="game-controls" id="wrd-btns" style="margin-bottom:8px"></div>\n'
                          '    <div class="fact" id="wrd-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/wordplay-lab.js"></script>\n'
                          '  </section>',
                  'js': ''},
  'quiz': [('What is a palindrome?',
            ['A word that reads the same backwards', 'A type of poem', 'A silly name'],
            0),
           ('What is a portmanteau?', ['Two words smashed into one', 'A type of pun', 'A long word'], 0),
           ('How many new words are added to English every day?',
            ['About 10', 'About 100', 'About 1,000'],
            0)]},
 {'slug': 'how-things-made',
  'emoji': '🏭',
  'title': 'How Things Are Made',
  'category': 'fun',
  'tags': 'how things are made chocolate paper factories making',
  'intro_title': 'From raw materials to finished objects — follow the journey!',
  'facts': ['🍫 A single chocolate bar travels about 2,000 kilometres from cocoa tree to your hand.',
            '📄 A paper bag uses about 20% less energy than a plastic bag — but it takes 1 month to break '
            'down in landfill.',
            '🚗 A car is made of about 30,000 individual parts — and every single one has a job to do.',
            '🛢️ It takes millions of years for oil to form underground from ancient plants and sea creatures '
            "— which is why we need to look after Earth's resources!",
            '👟 A pair of trainers has over 250 parts — laces, eyelets, soles, cushioning and more.',
            '🪑 A wooden chair goes through 30+ steps from forest to furniture — each one done by a different '
            'craftsman.'],
  'reveals': [('How is paper made?',
               'Wood is chipped, boiled, bleached and pressed into giant sheets. The fastest way to recycle '
               'paper is to make it into new paper — but after 5-7 times, the fibres get too short to '
               'reuse.'),
              ('Why is glass so special for recycling?',
               'Because glass can be recycled over and over and over again — it never wears out. A jar can '
               'become a bottle can become a jar forever!'),
              ('What is the hardest thing to recycle?',
               'Plastic bags and film — they tangle in recycling machines and ruin the process. So next '
               'time, make sure your plastic is clean, dry and in the right bin!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🏭 Mini Factory Assembly Line</h2>\n'
                          '    <div class="game-controls" id="fac-prods" style="margin-bottom:8px"></div>\n'
                          '    <div class="game-controls" id="fac-steps" style="margin-bottom:8px"></div>\n'
                          '    <div class="fact" id="fac-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/factory-line-lab.js"></script>\n'
                          '  </section>',
                  'js': ''},
  'quiz': [('How far does a chocolate bar travel from tree to hand?',
            ['About 2,000 km', 'About 100 km', 'About 10,000 km'],
            0),
           ('How many parts are in a pair of trainers?', ['Over 250', 'About 50', 'About 1,000'], 0),
           ('What material can be recycled forever?', ['Glass', 'Plastic', 'Paper'], 0)]},
 {'slug': 'time-calendars',
  'emoji': '🕰️',
  'title': 'Time & Calendars',
  'category': 'fun',
  'tags': 'time calendars days months history of clocks',
  'intro_title': 'How humans learned to count the days',
  'facts': ['📅 The ancient Egyptians invented the first calendar based on the sun and the stars — about '
            '4,000 years ago!',
            '⏰ A day is exactly 24 hours long — but the Earth used to spin faster, so a day used to be '
            'shorter!',
            '🗓️ The Roman calendar had only 10 months — January and February were added later, which is why '
            'July is named after Julius Caesar!',
            '🕰️ The first mechanical clocks were huge — they were the size of a room and could only tell the '
            'time to the hour!',
            "🌙 A month is based on the Moon's cycle — 'month' and 'moon' come from the same ancient word!",
            '⏳ An hour has 60 minutes because the ancient Babylonians counted in 60s — a number system they '
            'invented over 4,000 years ago!'],
  'reveals': [('Why does a leap year have 366 days?',
               'Because the Earth actually takes about 365.25 days to orbit the sun — so every 4 years we '
               'add an extra day to catch up!'),
              ('Who invented the clock?',
               'No one person did — clocks evolved over thousands of years, from sundials and water clocks '
               'to the first mechanical clocks in European monasteries around 1300.'),
              ('Why do we have different time zones?',
               "Because the Earth spins! When it's noon in London it's midnight in Australia — so we divide "
               'the world into 24 zones, each one hour apart.')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🌍 World Time Zones &amp; Day/Night Lab</h2>\n'
                          '    <div style="max-width:460px;margin:0 auto 12px;text-align:center">\n'
                          '      <label style="font-weight:700">🕒 Rotate Earth (UTC Hour)<input id="tz-utc" '
                          'type="range" min="0" max="23" value="15" style="width:100%"></label>\n'
                          '    </div>\n'
                          '    <div id="tz-grid" '
                          'style="display:grid;grid-template-columns:repeat(auto-fit,minmax(95px,1fr));gap:8px;margin-bottom:10px"></div>\n'
                          '    <div class="fact" id="tz-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/time-zones-lab.js"></script>\n'
                          '  </section>',
                  'js': ''},
  'quiz': [('How many days are in a leap year?', ['366', '365', '364'], 0),
           ('Why do we count 60 minutes in an hour?',
            ['The ancient Babylonians counted in 60s', 'Because of fingers', "It's random"],
            0),
           ('What is a month based on?', ["The Moon's cycle", 'The sun', 'A star'], 0)],
  'deep_dive': [('The Missing 10 Days of 1582',
                 'When Europe switched from the Julian calendar to the more accurate Gregorian calendar in '
                 'October 1582, Thursday October 4 was immediately followed by Friday October 15 — 10 '
                 'calendar days vanished overnight to fix seasonal drift!')]},
 {'slug': 'wild-random-facts',
  'emoji': '🤯',
  'title': 'Wild & Weird Facts',
  'category': 'fun',
  'tags': 'random facts trivia weird surprising mind blowing science history fun',
  'intro_emoji': '🤯',
  'intro_title': 'Wait... is that REALLY true?! (Yes!)',
  'facts': ['🎓 Oxford University was already teaching students in 1096 — more than 300 years BEFORE the '
            'Aztec Empire even started (1428)!',
            "🍌 Bananas are slightly radioactive because they contain natural potassium-40 — don't worry, "
            "you'd have to eat millions in one sitting to feel any effect!",
            '🍯 Real honey practically never spoils! Archaeologists have found 3,000-year-old pots of honey '
            'inside ancient Egyptian tombs that were still edible.',
            "🦈 Sharks are older than trees AND older than Saturn's rings! Sharks appeared ~450 million years "
            "ago, trees ~385 million, and Saturn's rings may be under 200 million years old.",
            '☁️ An average puffy cumulus cloud looks weightless, yet it weighs about 500,000 kilograms — '
            'roughly the weight of 100 elephants floating overhead!',
            '🐙 Wombats are the only animals in the world that make CUBE-shaped poop — which stops it from '
            'rolling off rocks when they mark their territory!'],
  'reveals': [('Can you fold a piece of paper in half 42 times?',
               'Physically impossible by hand — and if you somehow could, its thickness would double 42 '
               'times and reach ALL THE WAY TO THE MOON (over 400,000 km)!'),
              ('Are there more trees on Earth or stars in the Milky Way?',
               'MORE TREES! Earth has roughly 3 TRILLION trees, while the Milky Way galaxy has around '
               '100–400 billion stars!'),
              ('Why did Nintendo exist before lightbulbs were common?',
               'Nintendo was founded in Japan in 1889 — originally making handmade playing cards called '
               'Hanafuda!')],
  'deep_dive': [('Exponential Growth (The Paper Fold Math)',
                 'Paper is about 0.1 mm thick. After 1 fold: 0.2 mm. After 10 folds: 10 cm. After 20 folds: '
                 '105 metres. After 42 folds: 0.1 mm × 2⁴² = 439,804 km — past the Moon!'),
                ('Want Even More?',
                 "Open the '🎲 Fact Machine' tool on the HodderNet Home page for 40+ more rapid-fire random "
                 'facts!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🚨 Fact or Myth Rapid-Fire Buzzer</h2>\n'
                          '    <div id="wld-prompt" class="periodic-detail" '
                          'style="text-align:center;font-weight:800;margin-bottom:10px"></div>\n'
                          '    <div class="game-controls" id="wld-btns" style="margin-bottom:8px"></div>\n'
                          '    <div class="fact" id="wld-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/wild-facts-buzzer-lab.js"></script>\n'
                          '  </section>',
                  'js': ''},
  'quiz': [('Which is older: Oxford University or the Aztec Empire?',
            ['Oxford University', 'The Aztec Empire', 'They started the same year'],
            0),
           ('Roughly how much does an average puffy cumulus cloud weigh?',
            ['About 500,000 kg (100 elephants)', 'About 5 kilograms', 'Zero — air has no weight'],
            0),
           ('Which food has been found still edible in 3,000-year-old Egyptian tombs?',
            ['Honey', 'Cheese', 'Bread'],
            0),
           ('Are there more trees on Earth or stars in our Milky Way galaxy?',
            ['More trees on Earth (~3 trillion)', 'More stars in the Milky Way', 'About the same'],
            0)]},
 {'slug': 'chiptune-synth',
  'emoji': '🎹',
  'title': '8-Bit Chiptune Sequencer',
  'category': 'fun',
  'tags': 'music chiptune 8bit retro synth sequencer beats melody sound waves video game audio',
  'intro_emoji': '🎵',
  'intro_title': 'How Retro Video Games Made Music With Math!',
  'facts': ['🎮 Classic 1980s consoles like the NES and Game Boy did NOT play recorded MP3 files — they had '
            'tiny sound chips that generated math waveforms in real time!',
            '📈 A Square Wave jumps sharply between high and low voltage, giving classic retro games their '
            'punchy, buzzing lead melody sound!',
            '🔺 A Triangle Wave ramps smoothly up and down like zig-zag mountains, creating a warm, hollow '
            'bass sound without needing much memory!',
            '⚡ A Sawtooth Wave climbs steadily and drops like a cliff — synthesizers love it for bright, '
            'futuristic sci-fi leads!',
            '🎹 Our sequencer uses a Pentatonic Scale (5 notes per octave: C, D, E, G, A), which is why '
            'almost ANY combination of squares you tap sounds musical!',
            '⏱️ BPM stands for Beats Per Minute — 120 BPM means exactly 2 beats per second, the sweet spot '
            'for upbeat video game levels!',
            '🥁 Early game composers invented drum sounds out of pure white noise (random static bursts) for '
            'hi-hats and rapid pitch drops for kick drums!',
            '💾 The entire iconic Super Mario Bros. overworld theme took less than 2 kilobytes of data — '
            'smaller than a single tiny emoji image today!',
            '🌊 Sound is really just air pressure vibrating back and forth — 440 vibrations per second (440 '
            'Hz) is the musical note A4!',
            '🔁 A 16-step loop divides one musical measure into 16 equal slices (sixteenth notes), letting '
            'you build catchy rhythms fast!'],
  'reveals': [("Why does a pentatonic scale almost never sound 'wrong'?",
               'Because it skips the two half-step notes that clash sharply with other notes — musicians '
               'across the entire world have used pentatonic scales for thousands of years!'),
              ('How does your browser make sound with zero audio files?',
               'Using the built-in Web Audio API! It creates virtual oscillators that calculate sine, '
               'square, triangle, and sawtooth waves mathematically 44,100 times per second!'),
              ("What makes a Kick drum sound 'punchy'?",
               'A kick drum starts at a medium pitch (~145 Hz) and drops super fast down to a deep bass (~42 '
               'Hz) in just a tenth of a second!'),
              ('Why did old game music have only 3 or 4 channels?',
               "Because each sound channel needed its own physical transistor circuit on the console's "
               'silicon chip — composers had to be genius problem-solvers to make 4 channels sound like a '
               'full orchestra!'),
              ("What happens when you double a note's frequency (Hz)?",
               'You jump up by exactly ONE OCTAVE — for example, C4 is 261.6 Hz and C5 is 523.3 Hz!')],
  'deep_dive': [("Fourier's Secret Behind Wave Shapes",
                 'Mathematician Joseph Fourier proved that ANY repeating wave — like a Square or Sawtooth '
                 'wave — is actually built by stacking invisible pure Sine waves (called harmonics) on top '
                 'of each other! Square waves contain only odd harmonics (1×, 3×, 5× frequency), which gives '
                 'them their hollow, clarinet-like retro buzz.'),
                ('How Digital Audio Samples Sound',
                 'Your computer speaker moves smoothly, so to turn math into sound, it calculates the wave '
                 'height 44,100 or 48,000 times every single second (the sample rate). According to the '
                 "Nyquist Theorem, that's fast enough to reproduce every frequency up to 22,050 Hz — right "
                 'above the highest pitch human ears can hear!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🎹 Interactive 8-Bit Chiptune Sequencer</h2>\n'
                          '    <p style="margin-bottom:10px">Tap squares to compose your own 16-step retro '
                          'game soundtrack, switch waveforms, or try a preset — hit <strong>▶️ Play '
                          'Loop</strong> with 6+ notes to earn a ⭐ star!</p>\n'
                          '    <div class="game-controls">\n'
                          '      <button class="surprise-btn" type="button" id="chip-play">▶️ Play '
                          'Loop</button>\n'
                          '      <button class="mini-btn" type="button" id="chip-rand">🎲 Random '
                          'Groove</button>\n'
                          '      <button class="mini-btn" type="button" id="chip-clear">🧹 Clear</button>\n'
                          '      <select id="chip-wave" class="mini-select" aria-label="Waveform">\n'
                          '        <option value="square">📈 Square (NES)</option>\n'
                          '        <option value="triangle">🔺 Triangle (Soft)</option>\n'
                          '        <option value="sawtooth">⚡ Sawtooth (Synth)</option>\n'
                          '      </select>\n'
                          '      <label style="font-weight:bold;font-size:0.9rem">⏱️ <span '
                          'id="chip-bpm-out">120 BPM</span> <input id="chip-bpm" type="range" min="80" '
                          'max="165" value="120" style="width:90px"></label>\n'
                          '    </div>\n'
                          '    <div class="game-controls">\n'
                          '      <button class="game-pill" type="button" data-chip-preset="chill">⛏️ Chill '
                          'Blocks</button>\n'
                          '      <button class="game-pill" type="button" data-chip-preset="boss">👾 8-Bit '
                          'Boss</button>\n'
                          '      <button class="game-pill" type="button" data-chip-preset="space">🚀 Space '
                          'Pulse</button>\n'
                          '    </div>\n'
                          '    <div id="chip-grid" class="chip-grid"></div>\n'
                          '    <div class="quiz-score" id="chip-status" '
                          'style="text-align:center;margin-top:10px" aria-live="polite"></div>\n'
                          '    <script src="../../assets/chiptune-lab.js"></script>\n'
                          '  </section>',
                  'js': ''}},
 {'slug': 'pixel-art-studio',
  'emoji': '🎨',
  'title': 'Pixel Art & Sprite Studio',
  'category': 'fun',
  'tags': 'pixel art sprite animation drawing retro game art 8bit creative studio png',
  'intro_emoji': '👾',
  'intro_title': 'How retro video games turned tiny colored squares into living characters!',
  'facts': ["👾 Every screen you look at is made of millions of tiny squares called PIXELS ('picture "
            "elements') — classic 1980s game characters like Mario were drawn on tiny 16×16 grids!",
            "🎬 Animation works by flipping slightly different still pictures ('frames') fast — even just 2 "
            'to 4 frames can make a spaceship flicker or an alien dance!',
            "🪞 Mirror symmetry is a game artist's secret weapon: drawing just the left half of a rocket, "
            'helmet, or robot automatically builds a crisp balanced sprite!',
            "🎮 Early Nintendo NES sprites could only use 3 colors plus transparent per character — that's "
            'why Mario wears overalls, a hat, and a mustache so his face and arms stayed readable!',
            '💾 A 16×16 sprite has only 256 pixels total — tiny enough to fit in less than a single kilobyte '
            'of memory!'],
  'reveals': [('Why do retro pixel games still look awesome today?',
               'Because working with a small grid forces super clear silhouettes and bold colors — your '
               'imagination fills in the rest!'),
              ('What does FPS mean in animation?',
               'Frames Per Second! Classic cartoons run at 12–24 FPS, modern video games run at 60 FPS, and '
               'cozy retro sprite loops look great at 4–8 FPS!'),
              ('Can you save your pixel art?',
               "YES! Click '💾 Save PNG' right below your preview to download your finished sprite directly "
               'to your computer or tablet!')],
  'deep_dive': [('Raster Pixels vs. Vector Graphics',
                 "Pixel art is 'raster' art (a fixed grid of colored squares that looks blocky when zoomed "
                 "in). Logos and our interactive maps use 'vector' math (lines & curves that stay "
                 'razor-sharp at ANY size)!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🎨 16×16 Pixel Art &amp; 12-Frame Sprite Studio v2.0</h2>\n'
                          '    <div class="game-controls" style="margin-bottom:6px">\n'
                          '      <button class="game-pill active" id="px-t-draw" type="button">✏️ '
                          'Draw</button>\n'
                          '      <button class="game-pill" id="px-t-fill" type="button">🪣 Bucket</button>\n'
                          '      <button class="game-pill" id="px-t-pick" type="button">💉 Pick</button>\n'
                          '      <button class="game-pill" id="px-t-erase" type="button">🧽 Erase</button>\n'
                          '      <button class="game-pill active" id="px-mirror" type="button">🪞 Mirror: '
                          'ON</button>\n'
                          '      <button class="game-pill active" id="px-onion" type="button">👻 Onion Skin: '
                          'ON</button>\n'
                          '      <button class="mini-btn" id="px-undo" type="button">↩️ Undo</button>\n'
                          '      <button class="mini-btn" id="px-redo" type="button">↪️ Redo</button>\n'
                          '    </div>\n'
                          '    <div '
                          'style="display:flex;justify-content:center;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:8px">\n'
                          '      <div class="game-controls" id="px-palette" style="margin:0"></div>\n'
                          '      <input id="px-custom-col" type="color" value="#3b82f6" aria-label="Custom '
                          'color" style="width:32px;height:28px;border:2px solid '
                          'var(--blue);border-radius:6px;cursor:pointer">\n'
                          '    </div>\n'
                          '    <div '
                          'style="display:flex;justify-content:center;align-items:center;gap:18px;flex-wrap:wrap;margin:6px '
                          '0">\n'
                          '      <canvas id="px-canvas" width="320" height="320" '
                          'style="max-width:100%;border:3px solid '
                          'var(--purple);border-radius:12px;cursor:crosshair;touch-action:none"></canvas>\n'
                          '      <div style="text-align:center">\n'
                          '        <canvas id="px-preview" width="128" height="128" style="border:3px solid '
                          'var(--blue);border-radius:12px;image-rendering:pixelated"></canvas>\n'
                          '        <div class="game-controls" style="margin-top:6px">\n'
                          '          <button class="surprise-btn" id="px-play" type="button">⏸️ '
                          'Pause</button>\n'
                          '          <button class="mini-btn" id="px-fps" type="button">⚡ 6 FPS</button>\n'
                          '        </div>\n'
                          '        <div class="game-controls" style="margin-top:4px">\n'
                          '          <button class="mini-btn" type="button" data-px-nudge="-1,0" '
                          'aria-label="Shift Left">⬅️</button>\n'
                          '          <button class="mini-btn" type="button" data-px-nudge="0,-1" '
                          'aria-label="Shift Up">⬆️</button>\n'
                          '          <button class="mini-btn" type="button" data-px-nudge="0,1" '
                          'aria-label="Shift Down">⬇️</button>\n'
                          '          <button class="mini-btn" type="button" data-px-nudge="1,0" '
                          'aria-label="Shift Right">➡️</button>\n'
                          '        </div>\n'
                          '        <div style="margin-top:6px">\n'
                          '          <button class="game-pill" id="px-test-btn" type="button">🕹️ Test-Drive '
                          'Sprite!</button>\n'
                          '        </div>\n'
                          '      </div>\n'
                          '    </div>\n'
                          '    <div id="px-game-wrap" style="display:none;text-align:center;margin:10px '
                          '0;padding:10px;border:3px dashed var(--yellow);border-radius:14px">\n'
                          '      <div id="px-game-score" style="font-weight:800;margin-bottom:6px">⭐ Stars '
                          'Collected: 0</div>\n'
                          '      <canvas id="px-game-canvas" width="340" height="210" '
                          'style="max-width:100%;border:3px solid '
                          'var(--green);border-radius:12px;touch-action:none"></canvas>\n'
                          '    </div>\n'
                          '    <div class="game-controls" id="px-frames" style="margin:6px 0"></div>\n'
                          '    <div class="game-controls" style="margin-top:4px">\n'
                          '      <button class="game-pill" id="px-add-fr" type="button">➕ Add '
                          'Frame</button>\n'
                          '      <button class="game-pill" id="px-copy" type="button">📋 Duplicate</button>\n'
                          '      <button class="mini-btn" id="px-del-fr" type="button">🗑️ Delete</button>\n'
                          '      <button class="mini-btn" id="px-clear" type="button">🧹 Clear</button>\n'
                          '      <button class="game-pill" id="px-save" type="button">💾 PNG</button>\n'
                          '      <button class="game-pill" id="px-sheet" type="button">🎞️ Sprite '
                          'Sheet</button>\n'
                          '    </div>\n'
                          '    <div class="game-controls" style="margin-top:4px">\n'
                          '      <button class="game-pill" id="px-p-alien" type="button">👾 Dancing Alien '
                          '(4f)</button>\n'
                          '      <button class="game-pill" id="px-p-rocket" type="button">🚀 Blasting Rocket '
                          '(4f)</button>\n'
                          '      <button class="game-pill" id="px-p-heart" type="button">❤️ Beating Heart '
                          '(4f)</button>\n'
                          '    </div>\n'
                          '    <div class="fact" id="px-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/pixel-art-lab.js"></script>\n'
                          '  </section>',
                  'js': ''}}]
