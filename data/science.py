# HodderNet mini-sites for category: science (22 sites)
# Single source of truth for this category — imported by content_data.py

SITES = [{'slug': 'solar-system',
  'emoji': '🪐',
  'title': 'The Solar System',
  'category': 'science',
  'tags': 'space planets sun moon mars jupiter rocket stars',
  'intro_title': 'Our neighbourhood in space',
  'facts': ['☀️ The Sun is so big that 1.3 million Earths could fit inside it!',
            "🪐 Jupiter is the biggest planet — it's a giant ball of gas with a storm called the Great Red "
            'Spot that has raged for hundreds of years.',
            '🌙 One day on Venus lasts longer than one year on Venus — it spins very slowly and backwards!',
            '🚀 Astronauts on the Moon had to bounce around because gravity there is much weaker than '
            "Earth's.",
            '❄️ There is a frozen dwarf planet called Pluto — and another dwarf planet called Eris that is '
            'even further away.',
            '🌟 Light from the Sun takes 8 minutes to reach Earth — but it travels at 300,000 kilometres per '
            'second!'],
  'reveals': [('Why is Mars red?',
               'Mars is covered in rusty dust — iron rust gives the whole planet its reddish colour.'),
              ('What is the Milky Way?',
               'Our galaxy! It contains hundreds of billions of stars, and our Sun is just one of them.'),
              ('Could you weigh less on other planets?',
               'Yes! On Jupiter you would weigh 2.5 times more, but on the Moon only one-sixth of your Earth '
               'weight.')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🔭 Interactive Solar System Orrery v2.0</h2>\n'
                          '    <p style="text-align:center;margin:0 0 8px">Tap any planet on the canvas or '
                          'bar to inspect it, calculate your <strong>Age &amp; Weight</strong> on other '
                          'worlds, or play <strong>Planet Detective</strong> for a ⭐ star!</p>\n'
                          '    <div class="game-controls" id="orr-planets"></div>\n'
                          '    <div id="orr-quiz-box" class="quiz-score" '
                          'style="display:none;text-align:center;margin:6px 0" aria-live="polite"></div>\n'
                          '    <div style="text-align:center;margin:8px 0">\n'
                          '      <canvas id="orr-canvas" width="640" height="410" '
                          'style="max-width:100%;border:3px solid '
                          'var(--blue);border-radius:16px;background:#070b1d;cursor:pointer"></canvas>\n'
                          '    </div>\n'
                          '    <div class="game-controls">\n'
                          '      <label style="font-weight:bold"><span id="orr-speed-lbl">⏱️ Time '
                          'Warp:</span> <input id="orr-speed" type="range" min="0" max="6" step="0.5" '
                          'value="2"></label>\n'
                          '      <button class="mini-btn" type="button" id="orr-pause">⏸️ Pause</button>\n'
                          '      <button class="game-pill" type="button" id="orr-quiz-btn">🔎 Planet '
                          'Detective Challenge</button>\n'
                          '      <span id="orr-years" style="font-weight:700;font-size:0.9rem"></span>\n'
                          '    </div>\n'
                          '    <div class="fact" id="orr-info" style="text-align:center;margin:8px '
                          '0"></div>\n'
                          '    <div class="game-controls" style="margin:6px 0">\n'
                          '      <label style="font-weight:bold"><span id="orr-age-lbl">Your Earth '
                          'Age:</span> <input id="orr-age" type="number" min="1" max="120" value="9" '
                          'style="width:62px;padding:4px;border-radius:8px;border:2px solid '
                          'var(--blue)"></label>\n'
                          '      <label style="font-weight:bold"><span id="orr-wt-lbl">Your Weight '
                          '(kg):</span> <input id="orr-wt" type="number" min="5" max="200" value="30" '
                          'style="width:66px;padding:4px;border-radius:8px;border:2px solid '
                          'var(--blue)"></label>\n'
                          '    </div>\n'
                          '    <div class="periodic-detail" id="orr-calc" '
                          'style="text-align:center;font-weight:700"></div>\n'
                          '    <script src="../../assets/solar-orrery-lab.js"></script>\n'
                          '  </section>',
                  'js': ''},
  'deep_dive': [('Diamond Rain on Ice Giants',
                 'Deep inside Uranus and Neptune, the pressure is so extreme that scientists think carbon '
                 'atoms get crushed into literal diamonds that rain down toward the core!'),
                ('Why Space Is Completely Silent',
                 'Sound needs air or matter to travel as vibration waves. Because space is a near-vacuum, '
                 'even an exploding star would make zero sound if you floated nearby.')]},
 {'slug': 'weather',
  'emoji': '⛈️',
  'title': 'Weather & Storms',
  'category': 'science',
  'tags': 'weather rain storm clouds snow rainbow tornado',
  'intro_title': 'What makes the sky grumpy?',
  'facts': ['⛈️ A single thunderstorm has enough energy to power a whole city for a day!',
            '🌈 A rainbow is actually a circle — we usually only see the top half because of where we stand.',
            '❄️ Snowflakes always have six sides, and no two are ever exactly the same.',
            '🌪️ A tornado can pick up a house and put it somewhere else entirely — scientists have followed '
            'one with radar!',
            "☁️ A cloud looks fluffy but it's actually made of billions of tiny water droplets packed "
            'together.',
            '⚡ Lightning is five times hotter than the surface of the Sun!'],
  'reveals': [('How does rain happen?',
               'Water evaporates from lakes and oceans, rises, cools and forms clouds. When droplets bump '
               'together and get heavy, they fall as rain!'),
              ('Why does thunder rumble?',
               'Thunder is the sound of air rapidly heated by lightning. It rumbles because the sound '
               'bounces off clouds and hills.'),
              ('What is the eye of a storm?',
               'A big hurricane has a calm, often clear centre called the eye — the wildest weather is in '
               'the ring around it.')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>⛈️ Weather, Lightning &amp; Storm Simulator</h2>\n'
                          '    <div class="game-controls" id="wx-missions" style="margin-bottom:8px"></div>\n'
                          '    <div style="text-align:center;margin:6px 0">\n'
                          '      <canvas id="wx-canvas" width="640" height="300" '
                          'style="max-width:100%;border:3px solid var(--blue);border-radius:16px"></canvas>\n'
                          '    </div>\n'
                          '    <div class="mastery-grid" style="max-width:540px;margin:8px auto">\n'
                          '      <label class="mastery-row"><span id="wx-temp-l">🌡️ Air Temp:</span><input '
                          'id="wx-temp" type="range" min="-15" max="40" value="22"><span id="wx-temp-v">22 '
                          '°C</span></label>\n'
                          '      <label class="mastery-row"><span id="wx-hum-l">💧 Humidity:</span><input '
                          'id="wx-hum" type="range" min="0" max="100" value="30"><span '
                          'id="wx-hum-v">30%</span></label>\n'
                          '      <label class="mastery-row"><span id="wx-wind-l">💨 Wind Shear:</span><input '
                          'id="wx-wind" type="range" min="0" max="120" value="15"><span id="wx-wind-v">15 '
                          'km/h</span></label>\n'
                          '    </div>\n'
                          '    <div class="game-controls">\n'
                          '      <button class="surprise-btn" id="wx-bolt" type="button">⚡ Flash '
                          'Lightning!</button>\n'
                          '    </div>\n'
                          '    <div class="fact" id="wx-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/weather-storm-lab.js"></script>\n'
                          '  </section>',
                  'js': ''},
  'deep_dive': [('Why Hurricanes Spin Opposite Ways',
                 "Earth's rotation creates the Coriolis Effect, twisting hurricanes counter-clockwise in the "
                 'Northern Hemisphere and clockwise in the Southern Hemisphere — and preventing hurricanes '
                 'from ever crossing the Equator!')]},
 {'slug': 'human-body',
  'emoji': '🫀',
  'title': 'The Human Body',
  'category': 'science',
  'tags': 'body bones brain heart senses health five',
  'intro_title': 'The amazing machine that is YOU',
  'facts': ['🫀 Your heart beats about 100,000 times a day without you ever having to ask it to.',
            '🦴 Babies are born with about 300 bones, but grown-ups have only 206 — some fuse together as you '
            'grow!',
            '🧠 Your brain uses about 20% of your energy, even while you sleep.',
            '👆 No two fingerprints are alike — even identical twins have different ones!',
            '👁️ Your eyes send messages to your brain faster than a blink of an eye.',
            '💪 Your bones are stronger than steel by weight!'],
  'reveals': [('Why do we blush?',
               "When we feel embarrassed, blood vessels in our cheeks widen — that's the blush! It's "
               "automatic and we can't control it."),
              ('How do taste buds work?',
               "Taste buds detect sweet, salty, sour and bitter — but most of what we 'taste' is actually "
               'smell!'),
              ('What is a hiccup?',
               "A spasm of the diaphragm, the muscle under your lungs. Scientists don't fully know why we "
               'get them!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🫀 Interactive Human Body Systems Lab</h2>\n'
                          '    <div class="game-controls" id="hb-systems" style="margin-bottom:6px"></div>\n'
                          '    <div class="game-controls" id="hb-activity" style="margin-bottom:6px"></div>\n'
                          '    <div id="hb-hud" class="periodic-detail" '
                          'style="text-align:center;margin-bottom:6px;font-weight:700"></div>\n'
                          '    <div style="text-align:center;margin:6px 0">\n'
                          '      <canvas id="hb-canvas" width="640" height="340" '
                          'style="max-width:100%;border:3px solid var(--pink, '
                          '#f06595);border-radius:16px;background:#0f172a"></canvas>\n'
                          '    </div>\n'
                          '    <div class="game-controls">\n'
                          '      <button class="surprise-btn" id="hb-doc-btn" type="button">🩺 Junior Doctor '
                          'Quiz</button>\n'
                          '    </div>\n'
                          '    <div class="fact" id="hb-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/human-body-lab.js"></script>\n'
                          '  </section>',
                  'js': ''},
  'deep_dive': [("Your Brain's Electrical Speed",
                 'Your brain contains ~86 billion neurons connected by over 100 trillion synapses — firing '
                 'electrical signals up to 400 km/h while running on only about 20 watts of power (less than '
                 'a dim lightbulb)!')]},
 {'slug': 'plants',
  'emoji': '🌱',
  'title': 'Plants & Growing',
  'category': 'science',
  'tags': 'plants seeds growing flowers roots photosynthesis garden',
  'intro_title': 'Quiet wonders that grow',
  'facts': ['🌻 Young sunflowers follow the Sun across the sky — a behaviour called heliotropism.',
            '🌳 The oldest living tree is a bristlecone pine over 4,800 years old — alive when the pyramids '
            'were being built!',
            "🥜 Peanuts don't grow on trees — they grow UNDERGROUND!",
            '🎋 Bamboo grows nearly a metre in a single day — the fastest grower on Earth.',
            '🌱 A seed has been found that can still sprout after 30,000 years!',
            '🍎 Apples are relatives of roses, pears and almonds.'],
  'reveals': [("How do plants 'eat'?",
               'Plants make their own food from sunlight, water and air — photosynthesis! They breathe out '
               'the oxygen we breathe in.'),
              ('Why do plants bend towards light?',
               'A hormone called auxin makes the shaded side of the stem grow faster, so the plant bends '
               'towards the light.'),
              ('What is a seed?',
               'A seed is like a lunchbox with a baby plant inside and packed food for the journey up to the '
               'sun.')],
  'quiz': [('Where do peanuts grow?', ['Underground', 'On trees', 'In the sea'], 0),
           ('What is the fastest growing plant?', ['Bamboo', 'Sunflower', 'Rose'], 0),
           ('What do plants breathe out that we need?', ['Oxygen', 'Carbon dioxide', 'Nitrogen'], 0)],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🌱 Photosynthesis &amp; Plant Growth Lab</h2>\n'
                          '    <canvas id="plt-canvas" width="560" height="250" '
                          'style="width:100%;max-width:560px;display:block;margin:0 auto '
                          '10px;border-radius:14px;border:2px solid var(--border)"></canvas>\n'
                          '    <div '
                          'style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;margin-bottom:10px">\n'
                          '      <label style="font-weight:700"><span id="plt-sun-l">☀️ Sunlight</span>: '
                          '<span id="plt-sun-v">70%</span><input id="plt-sun" type="range" min="0" max="100" '
                          'value="70" style="width:100%"></label>\n'
                          '      <label style="font-weight:700"><span id="plt-wat-l">💧 Water</span>: <span '
                          'id="plt-wat-v">65%</span><input id="plt-wat" type="range" min="0" max="100" '
                          'value="65" style="width:100%"></label>\n'
                          '      <label style="font-weight:700"><span id="plt-co2-l">💨 CO₂ Air</span>: <span '
                          'id="plt-co2-v">65%</span><input id="plt-co2" type="range" min="0" max="100" '
                          'value="65" style="width:100%"></label>\n'
                          '    </div>\n'
                          '    <div class="game-controls" style="margin-bottom:8px"><button '
                          'class="game-pill" id="plt-reset" type="button">🔄 Reset Seed</button></div>\n'
                          '    <div class="fact" id="plt-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/plants-growth-lab.js"></script>\n'
                          '  </section>',
                  'js': ''},
  'deep_dive': [('The Wood Wide Web',
                 'Underground forests are wired together by vast networks of mycorrhizal fungi connecting '
                 'tree roots — mother trees actually pump extra carbon sugars to shaded baby seedlings '
                 'through this fungal internet!')]},
 {'slug': 'volcanoes',
  'emoji': '🌋',
  'title': 'Volcanoes & Earthquakes',
  'category': 'science',
  'tags': 'volcano lava earthquake magma eruption rocks',
  'intro_title': 'When the ground rumbles',
  'facts': ['🌋 There are about 1,350 potentially active volcanoes on Earth, and around 50 erupt each year.',
            '🔥 Lava can be nearly 1,200°C — far hotter than any oven.',
            '🏝️ A new volcanic island called Surtsey rose out of the sea near Iceland in 1963 and kept '
            'growing!',
            '🌍 Earthquakes happen when giant slabs of rock underground grind past each other.',
            '⛰️ Mount Everest was once under the sea — its rocks contain sea-creature fossils!',
            '🌫️ Volcanic ash makes soil so rich that farmers love it.'],
  'reveals': [('What is inside a volcano?',
               'A magma chamber! Hot melted rock is pushed up through a pipe — once it erupts, we call it '
               'lava.'),
              ('Can you predict an earthquake?',
               'Not exactly — scientists can measure where stress builds up, but the exact moment is still a '
               'surprise.'),
              ('Do volcanoes ever help?',
               'Yes! Ash makes farming soil rich, and old volcanoes leave behind cosy hot springs.')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🌋 Plate Tectonics, Volcano &amp; Seismograph Lab v2.0</h2>\n'
                          '    <div class="game-controls" style="margin-bottom:8px">\n'
                          '      <button class="game-pill active" id="volc-b-conv" type="button">⛰️ '
                          'Convergent (Collide)</button>\n'
                          '      <button class="game-pill" id="volc-b-div" type="button">🌊 Divergent (Pull '
                          'Apart)</button>\n'
                          '      <button class="game-pill" id="volc-b-trans" type="button">⚡ Transform '
                          '(Slide Past)</button>\n'
                          '      <button class="surprise-btn" id="volc-go" type="button">🌍 Move Tectonic '
                          'Plates!</button>\n'
                          '    </div>\n'
                          '    <div style="text-align:center;margin:6px 0">\n'
                          '      <canvas id="volc-canvas" width="640" height="270" '
                          'style="max-width:100%;border:3px solid var(--blue);border-radius:16px"></canvas>\n'
                          '    </div>\n'
                          '    <div id="volc-mag" '
                          'style="text-align:center;font-weight:800;font-size:0.9rem;margin:4px '
                          '0">Seismograph · Magnitude: M 0.4</div>\n'
                          '    <div style="text-align:center;margin:4px 0 8px">\n'
                          '      <canvas id="volc-seis" width="640" height="76" '
                          'style="max-width:100%;border-radius:12px;border:2px solid #334155"></canvas>\n'
                          '    </div>\n'
                          '    <div class="fact" id="volc-info" style="text-align:center" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/volcano-tectonics-lab.js"></script>\n'
                          '  </section>',
                  'js': ''},
  'deep_dive': [('Real-Life Obsidian!',
                 'When silica-rich lava cools super fast — too fast for mineral crystals to form — it turns '
                 'into real volcanic glass called obsidian. Unlike in Minecraft, real obsidian is super '
                 'sharp (sharper than surgical steel!) and brittle, not blast-proof!'),
                ('Olympus Mons on Mars',
                 "The biggest volcano in our Solar System isn't on Earth — it's Olympus Mons on Mars, nearly "
                 '3 times taller than Mount Everest!')]},
 {'slug': 'colors-light',
  'emoji': '🌈',
  'title': 'Colors & Light',
  'category': 'science',
  'tags': 'colors rainbow light prism red blue yellow',
  'intro_title': 'The secret life of colour',
  'facts': ['🌈 White light is secretly made of ALL the colours mixed together — a prism splits it back '
            'apart!',
            '🎨 When you mix red and yellow paint you get orange. Mix blue and yellow and you get green.',
            "👀 Our eyes have two kinds of colour cells: cones for colour and rods for low light — that's why "
            'we see better in dim rooms after a while.',
            '🔦 Sound travels slow — light travels FAST. Light zooms at 300,000 km every second.',
            "🖤 Black is not a colour — it's what happens when almost no light bounces back to your eyes.",
            '🌊 The ocean looks blue because water absorbs the red part of sunlight and reflects the blue '
            'back at us.'],
  'reveals': [("What is a rainbow's real shape?",
               'A full circle! We only see the top half because the ground gets in the way.'),
              ('Why do leaves change colour in autumn?',
               'In spring and summer, green chlorophyll hides other colours. When days get shorter, the '
               'green fades away and the yellows and oranges show through!'),
              ('Can you see sound?',
               "No — but you can feel it! Big bass speakers make your chest vibrate, and some people 'see' "
               'music when they hear it — a treat called synaesthesia.')],
  'deep_dive': [('Additive Light (RGB) vs. Subtractive Paint (RYB/CMY)',
                 'Paint absorbs light, so mixing all paints turns muddy brown. Screens EMIT light (Red, '
                 'Green, Blue) — mixing 100% Red + 100% Green + 100% Blue light creates pure blinding '
                 'WHITE!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🌈 Colors, Light &amp; Optical Prism Lab v2.0</h2>\n'
                          '    <div class="game-controls" style="margin-bottom:8px">\n'
                          '      <button class="game-pill active" id="clr-m-light" type="button">🔦 RGB Light '
                          '(Additive)</button>\n'
                          '      <button class="game-pill" id="clr-m-paint" type="button">🎨 CMY Paint '
                          '(Subtractive)</button>\n'
                          '      <button class="game-pill" id="clr-m-prism" type="button">🔺 Glass Prism '
                          'Spectrum</button>\n'
                          '    </div>\n'
                          '    <div style="text-align:center;margin:6px 0">\n'
                          '      <canvas id="clr-canvas" width="620" height="290" '
                          'style="max-width:100%;border:3px solid '
                          'var(--purple);border-radius:16px"></canvas>\n'
                          '    </div>\n'
                          '    <div class="mastery-grid" style="max-width:520px;margin:8px auto">\n'
                          '      <label class="mastery-row"><span id="clr-l1">🔴 Red Light:</span><input '
                          'id="clr-s1" type="range" min="0" max="255" value="255"><span '
                          'id="clr-v1">100%</span></label>\n'
                          '      <label class="mastery-row" id="clr-r2"><span id="clr-l2">🟢 Green '
                          'Light:</span><input id="clr-s2" type="range" min="0" max="255" value="255"><span '
                          'id="clr-v2">100%</span></label>\n'
                          '      <label class="mastery-row" id="clr-r3"><span id="clr-l3">🔵 Blue '
                          'Light:</span><input id="clr-s3" type="range" min="0" max="255" value="255"><span '
                          'id="clr-v3">100%</span></label>\n'
                          '    </div>\n'
                          '    <div class="fact" id="clr-info" style="text-align:center" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/colors-light-lab.js"></script>\n'
                          '  </section>',
                  'js': ''}},
 {'slug': 'five-senses',
  'emoji': '👁️',
  'title': 'The Five Senses',
  'category': 'science',
  'tags': 'senses sight hearing taste smell touch brain',
  'intro_title': 'How your body explores the world',
  'facts': ['👁️ Your eyes can tell apart millions of different colours!',
            "👂 Your inner ear controls your balance — that's why spinning around makes you dizzy and wobbly "
            'afterwards.',
            '👃 Smell is strongly linked to memory — a certain scent can instantly transport you back to '
            'years ago.',
            '👅 Your tongue has taste zones, but actually you can taste all flavours anywhere on your tongue.',
            '✋ Your skin is the biggest organ — it covers your whole body and can feel a single butterfly '
            'landing on you!',
            '🧠 Your brain stitches all five senses together into one picture of the world — try closing your '
            "eyes and you'll rely more on the others!"],
  'reveals': [('Which sense is strongest?',
               "It differs for everyone! Some people are 'super-tasters', and some dogs have 300 million "
               'smell receptors — humans only have about 6 million.'),
              ('Why do you get goosebumps?',
               'Tiny muscles pull each hair upright — an old reflex from when our furry ancestors fluffed up '
               'to look bigger and stay warm.'),
              ('What is synaesthesia?',
               'A rare treat where one sense triggers another — like hearing colours or tasting words! About '
               '4% of people have it.')],
  'quiz': [('Which sense is linked most strongly to memory?', ['Sight', 'Smell', 'Hearing'], 1),
           ('What is the biggest organ of your body?', ['Your heart', 'Your skin', 'Your brain'], 1),
           ('What does your inner ear help with?', ['Balance', 'Taste', 'Colour'], 0)],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>👁️ Five Senses &amp; Brain-Trick Experiment Lab (4 Stations!)</h2>\n'
                          '    <div class="game-controls" id="fs-tabs" style="margin-bottom:10px"></div>\n'
                          '\n'
                          '    <!-- Station 1: Optical Illusions & Stroop -->\n'
                          '    <div id="fs-pane-0">\n'
                          '      <div class="game-controls" id="fs-ill-modes" '
                          'style="margin-bottom:8px"></div>\n'
                          '      <div style="text-align:center;margin:6px 0">\n'
                          '        <canvas id="fs-ill-canvas" width="600" height="240" '
                          'style="max-width:100%;border:3px solid '
                          'var(--purple);border-radius:16px;background:#0f172a"></canvas>\n'
                          '      </div>\n'
                          '      <div id="fs-ill-sl-wrap" class="game-controls" style="margin:6px 0">\n'
                          '        <label style="font-weight:bold"><span id="fs-ill-sl-l">Adjust right side '
                          'until both look EQUAL:</span> <input id="fs-ill-sl" type="range" min="90" '
                          'max="210" value="130"></label>\n'
                          '        <button class="surprise-btn" id="fs-ill-reveal" type="button">👀 Reveal '
                          'Truth!</button>\n'
                          '      </div>\n'
                          '      <div id="fs-stroop-wrap" style="display:none;text-align:center;margin:12px '
                          '0">\n'
                          '        <div id="fs-stroop-word" '
                          'style="font-size:3rem;font-weight:900;letter-spacing:3px;margin-bottom:10px">BLUE</div>\n'
                          '        <div class="game-controls" id="fs-stroop-btns"></div>\n'
                          '      </div>\n'
                          '      <div class="fact" id="fs-ill-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    </div>\n'
                          '\n'
                          '    <!-- Station 2: Sight vs Sound Reaction Timer -->\n'
                          '    <div id="fs-pane-1" style="display:none">\n'
                          '      <div class="game-controls" style="margin-bottom:10px">\n'
                          '        <button class="game-pill active" id="fs-rx-sight" type="button">👁️ Sight '
                          'Flash Test</button>\n'
                          '        <button class="game-pill" id="fs-rx-sound" type="button">👂 Sound Beep '
                          'Test</button>\n'
                          '      </div>\n'
                          '      <div style="text-align:center;margin:10px 0">\n'
                          '        <button id="fs-rx-pad" type="button" '
                          'style="width:min(460px,95%);height:140px;font-size:1.45rem;font-weight:900;border-radius:18px;border:4px '
                          'solid var(--blue);cursor:pointer;transition:background 0.08s">▶️ Start Reaction '
                          'Test</button>\n'
                          '      </div>\n'
                          '      <div class="fact" id="fs-rx-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    </div>\n'
                          '\n'
                          '    <!-- Station 3: Taste + Smell Flavor Mixer -->\n'
                          '    <div id="fs-pane-2" style="display:none">\n'
                          '      <div class="game-controls" id="fs-tastes" style="margin-bottom:8px"></div>\n'
                          '      <div class="game-controls" id="fs-aromas" style="margin-bottom:8px"></div>\n'
                          '      <div class="game-controls" style="margin-bottom:8px">\n'
                          '        <button class="surprise-btn" id="fs-plug" type="button">👃 Nose: OPEN '
                          '(Smelling!)</button>\n'
                          '      </div>\n'
                          '      <div class="fact" id="fs-flav-info" '
                          'style="text-align:center;margin-top:8px" aria-live="polite"></div>\n'
                          '    </div>\n'
                          '\n'
                          '    <!-- Station 4: Animal Super-Senses Vision -->\n'
                          '    <div id="fs-pane-3" style="display:none">\n'
                          '      <div class="game-controls" id="fs-ani-bar" '
                          'style="margin-bottom:8px"></div>\n'
                          '      <div style="text-align:center;margin:6px 0">\n'
                          '        <canvas id="fs-ani-canvas" width="600" height="250" '
                          'style="max-width:100%;border:3px solid '
                          'var(--green);border-radius:16px"></canvas>\n'
                          '      </div>\n'
                          '      <div class="fact" id="fs-ani-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    </div>\n'
                          '\n'
                          '    <script src="../../assets/five-senses-lab.js"></script>\n'
                          '  </section>',
                  'js': ''}},
 {'slug': 'chemistry-lab',
  'emoji': '🧪',
  'title': 'Chemistry & Atoms',
  'category': 'science',
  'tags': 'chemistry atoms molecules reactions periodic table protons electrons water salt lab',
  'intro_emoji': '🧪',
  'intro_title': 'Mix atoms, build molecules, unlock matter!',
  'facts': ['⚛️ Everything you can touch — your desk, air, stars, and YOU — is made of tiny atoms. A single '
            'drop of water holds more than a sextillion (1,000,000,000,000,000,000,000) water molecules!',
            "🎈 Atoms are over 99.9999999% empty space! If an atom's nucleus were the size of a marble in the "
            'middle of a football stadium, its electrons would be specks zipping around the outer seats.',
            '🧂 Pure sodium metal explodes in water and chlorine is a toxic yellow gas — yet chemically '
            'bonded together (NaCl), they make ordinary table salt you sprinkle on chips!',
            '🔥 Exothermic reactions release heat (like a campfire or hand warmers), while endothermic '
            'reactions absorb heat and feel cold (like instant ice packs!).',
            '🍋 Acids (like lemon juice and vinegar) have a pH below 7 and taste sour; bases (like baking '
            'soda and soap) have a pH above 7 and feel slippery. Mixing them makes fizzy CO₂ gas!',
            '🌟 Every heavy element on Earth — including the iron in your blood and gold in jewellery — was '
            'forged inside ancient exploding stars (supernovas) and colliding neutron stars!'],
  'reveals': [('What decides which element an atom is?',
               'Its number of protons (the atomic number)! Every atom with 1 proton is Hydrogen, 6 protons '
               'is Carbon, and 79 protons is Gold.'),
              ('Why does ice float on liquid water?',
               'When water freezes, its H₂O molecules lock into a hexagonal crystal lattice with extra space '
               'between them — making solid ice about 9% less dense than liquid water!'),
              ('What is a noble gas?',
               'Elements in the far-right column of the Periodic Table (like Helium and Neon). Their outer '
               'electron shells are completely full, so they almost never react with other elements!')],
  'deep_dive': [('Covalent vs. Ionic Bonds',
                 'Atoms bond to fill their outer electron shells. In ionic bonds (like NaCl salt), one atom '
                 'transfers an electron to another so opposite charges attract. In covalent bonds (like H₂O '
                 'water), atoms share electrons!'),
                ('Conservation of Mass',
                 'In any chemical reaction, atoms are never created or destroyed — they just rearrange into '
                 'new partners, like taking apart a LEGO model and rebuilding the exact same bricks into '
                 'something new!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🧪 Visual Chemistry Molecule Maker v2.0</h2>\n'
                          '    <div class="game-controls" id="mol-atoms" style="margin-bottom:8px"></div>\n'
                          '    <div style="text-align:center;margin:6px 0">\n'
                          '      <canvas id="mol-canvas" width="620" height="270" '
                          'style="max-width:100%;border:3px solid '
                          'var(--purple);border-radius:16px;background:#0f172a"></canvas>\n'
                          '    </div>\n'
                          '    <div class="game-controls">\n'
                          '      <button class="surprise-btn" id="mol-react" type="button">⚗️ React &amp; '
                          'Bond!</button>\n'
                          '      <button class="mini-btn" id="mol-clear" type="button">🧹 Clear '
                          'Chamber</button>\n'
                          '    </div>\n'
                          '    <div class="fact" id="mol-info" style="text-align:center;margin:8px 0" '
                          'aria-live="polite"></div>\n'
                          '    <div class="game-controls" id="mol-shelf"></div>\n'
                          '    <script src="../../assets/chemistry-molecule-lab.js"></script>\n'
                          '  </section>',
                  'js': ''}},
 {'slug': 'periodic-elements',
  'emoji': '⚛️',
  'title': 'Extreme Elements',
  'category': 'science',
  'tags': 'periodic table elements gallium tungsten bismuth helium carbon mercury uranium chemistry',
  'intro_emoji': '⚛️',
  'intro_title': 'Meet the wildest elements on the Periodic Table!',
  'facts': ['💧 Gallium (Ga, #31) is a solid shiny metal on your desk — until you hold it in your hand! It '
            'melts at 29.8°C, turning into a silvery puddle from your body heat.',
            "🌈 Bismuth (Bi, #83) is a heavy metal that grows jaw-dropping rainbow 'hopper crystals' shaped "
            'like tiny Mayan pyramids when melted and cooled slowly!',
            '🔥 Tungsten (W, #74) has the highest melting point of any pure metal: 3,422°C — hotter than '
            "lava! Its symbol 'W' comes from its old name, Wolfram.",
            "🎈 Liquid Helium (He, #2) cooled near absolute zero (-271°C) turns into a 'superfluid' with zero "
            'friction — it literally climbs up and out of glass cups on its own!',
            '✏️ Carbon (C, #6) is a shape-shifter: depending on how its atoms connect, the exact same '
            'element forms soft grey pencil graphite, ultra-hard sparkling diamonds, OR football-shaped '
            'buckyballs!',
            '💥 Alkali metals like Sodium (Na), Potassium (K), and Caesium (Cs) are so soft you can slice '
            'them with a butter knife — and they fizz or explode on contact with water!'],
  'reveals': [('Why are some element symbols totally different from their English names?',
               'Many come from Latin! Gold is Au (aurum), Silver is Ag (argentum), Iron is Fe (ferrum), '
               "Sodium is Na (natrium), and Lead is Pb (plumbum — where 'plumber' comes from!)."),
              ('Who invented the Periodic Table?',
               'Russian chemist Dmitri Mendeleev in 1869! He even left blank spaces for undiscovered '
               'elements and accurately predicted their properties before anyone found them!'),
              ('Which two elements are liquid at room temperature?',
               'Only Mercury (Hg, a shiny heavy metal) and Bromine (Br, a smelly reddish-brown nonmetal) are '
               'liquids at normal room temperature!')],
  'deep_dive': [('Island of Stability',
                 'Scientists have created synthetic elements all the way up to #118 (Oganesson), though most '
                 "decay in milliseconds. Nuclear physicists predict an 'Island of Stability' around elements "
                 '120–126 where superheavy atoms might last much longer!'),
                ('Check the Portal Tool!',
                 "Head back to the HodderNet Home page and click '⚛️ Periodic Table' under Fun Tools to "
                 'click and explore 45 elements interactively!')],
  'quiz': [('Which shiny metal melts right in the palm of your hand?', ['Gallium', 'Tungsten', 'Iron'], 0),
           ("Why is Gold's chemical symbol 'Au'?",
            ["From the Latin word 'aurum'", 'Because it was found in Australia', "From the word 'autumn'"],
            0),
           ('Which element grows rainbow staircase-shaped crystals?', ['Bismuth', 'Helium', 'Carbon'], 0),
           ('Which pure metal has the highest melting point (3,422°C)?',
            ['Tungsten', 'Gallium', 'Sodium'],
            0)],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>⚛️ Extreme Elements Reactivity &amp; Melting Lab</h2>\n'
                          '    <div class="game-controls" id="eel-els" style="margin-bottom:8px"></div>\n'
                          '    <canvas id="eel-canvas" width="560" height="220" '
                          'style="width:100%;max-width:560px;display:block;margin:0 auto '
                          '10px;border-radius:14px;border:2px solid var(--border)"></canvas>\n'
                          '    <div class="game-controls" id="eel-tests" style="margin-bottom:8px"></div>\n'
                          '    <div class="fact" id="eel-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/extreme-elements-lab.js"></script>\n'
                          '  </section>',
                  'js': ''}},
 {'slug': 'black-holes-quantum',
  'emoji': '🕳️',
  'title': 'Black Holes & Quantum',
  'category': 'science',
  'tags': 'black holes quantum physics gravity relativity einstein neutron star space time dilation',
  'intro_emoji': '🌌',
  'intro_title': 'Where gravity bends time and atoms break the rules!',
  'facts': ["🕳️ A black hole's 'event horizon' is the point of no return — gravity is so intense that even "
            'light moving at 300,000 km/s cannot escape!',
            "⏰ Gravity actually slows down TIME! Thanks to Einstein's General Relativity, clocks tick "
            'slightly faster on top of a mountain than at sea level — GPS satellites have to correct for '
            'this every day!',
            '🍝 Falling feet-first into a stellar black hole would pull your feet much harder than your head, '
            "stretching you like a noodle — astronomers genuinely call this 'spaghettification'!",
            '⭐ A neutron star (the crushed core of an exploded giant star) is so dense that a single '
            'teaspoon of it would weigh about a BILLION tonnes — heavier than Mount Everest!',
            '🌊 In the quantum world, tiny particles like electrons and photons act like BOTH solid particles '
            'AND spread-out waves at the same time!',
            '📸 In 2019, scientists linked radio telescopes across the entire Earth to snap the very first '
            'real image of a supermassive black hole (M87*, 55 million light-years away)!'],
  'reveals': [('Do black holes suck up everything in space like a vacuum cleaner?',
               'Nope! If our Sun magically turned into a black hole of the same mass, Earth would stay in '
               'the exact same orbit (though it would get very dark and freezing cold!).'),
              ('What is Hawking Radiation?',
               "Physicist Stephen Hawking calculated that quantum effects right at a black hole's edge cause "
               'it to slowly leak tiny amounts of energy — so over trillions of years, black holes actually '
               'evaporate!'),
              ('What is quantum entanglement?',
               'Two tiny particles can become linked so measuring one instantly tells you the state of its '
               "partner, even light-years away — Einstein famously called it 'spooky action at a "
               "distance'!")],
  'deep_dive': [('Sagittarius A*',
                 'Right at the centre of our Milky Way galaxy sits a supermassive black hole called '
                 "Sagittarius A* with the mass of about 4 million Suns — don't worry, we're safely 26,000 "
                 'light-years away!'),
                ('Double-Slit Experiment',
                 'When scientists fire single electrons one at a time through two tiny slits, they still '
                 'create a wave interference pattern on the screen — as if each single electron went through '
                 'BOTH slits at once!')],
  'quiz': [('What do astronomers call the stretching effect near a black hole?',
            ['Spaghettification', 'Noodling', 'Gravity-tug'],
            0),
           ('How much would a single teaspoon of a neutron star weigh?',
            ['About a billion tonnes', 'About 10 kilograms', 'About as much as a car'],
            0),
           ('What happens to time near super-strong gravity?',
            ['Time slows down', 'Time speeds up', 'Time runs backwards'],
            0),
           ('What is the name of the point of no return around a black hole?',
            ['The event horizon', 'The dark ring', 'The gravity wall'],
            0)],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🕳️ Black Hole Relativity &amp; Quantum Physics Lab (3 Experiments!)</h2>\n'
                          '    <div class="game-controls" id="bhq-tabs" style="margin-bottom:10px"></div>\n'
                          '\n'
                          '    <!-- Tab 1: Black Hole Light Bending & Time Dilation -->\n'
                          '    <div id="bhq-pane-0">\n'
                          '      <div id="bh-hud" class="periodic-detail" '
                          'style="text-align:center;margin-bottom:6px;font-weight:700"></div>\n'
                          '      <div style="text-align:center;margin:6px 0">\n'
                          '        <canvas id="bh-canvas" width="620" height="290" '
                          'style="max-width:100%;border:3px solid '
                          'var(--purple);border-radius:16px;background:#050814"></canvas>\n'
                          '      </div>\n'
                          '      <div class="mastery-grid" style="max-width:540px;margin:6px auto">\n'
                          '        <label class="mastery-row"><span id="bh-aim-l">🔦 Photon Aim:</span><input '
                          'id="bh-aim" type="range" min="-110" max="110" value="72"><span id="bh-aim-v">72 '
                          'px</span></label>\n'
                          '        <label class="mastery-row"><span id="bh-dist-l">🧑\u200d🚀 Astronaut '
                          'Distance:</span><input id="bh-dist" type="range" min="1.05" max="5.5" step="0.05" '
                          'value="3.0"><span id="bh-dist-v">3.00× Rs</span></label>\n'
                          '      </div>\n'
                          '      <div class="game-controls">\n'
                          '        <button class="surprise-btn" id="bh-fire" type="button">🔦 Fire '
                          'Photon</button>\n'
                          '        <button class="game-pill" id="bh-burst" type="button">✨ Fire 5 '
                          'Photons</button>\n'
                          '      </div>\n'
                          '      <div class="fact" id="bh-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    </div>\n'
                          '\n'
                          '    <!-- Tab 2: Quantum Double-Slit Experiment -->\n'
                          '    <div id="bhq-pane-1" style="display:none">\n'
                          '      <div style="text-align:center;margin:6px 0">\n'
                          '        <canvas id="ds-canvas" width="620" height="260" '
                          'style="max-width:100%;border:3px solid '
                          'var(--blue);border-radius:16px;background:#060b18"></canvas>\n'
                          '      </div>\n'
                          '      <div class="game-controls" style="margin-top:6px">\n'
                          '        <button class="game-pill" id="ds-fire1" type="button">⚡ Fire 1 '
                          'Electron</button>\n'
                          '        <button class="surprise-btn" id="ds-fire30" type="button">🚀 Fire 30 '
                          'Electrons</button>\n'
                          '        <button class="game-pill" id="ds-det" type="button">👁️ Slit Detector: OFF '
                          '(Wave Mode)</button>\n'
                          '        <button class="mini-btn" id="ds-clear" type="button">🧹 Clear '
                          'Screen</button>\n'
                          '      </div>\n'
                          '      <div class="fact" id="ds-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    </div>\n'
                          '\n'
                          '    <!-- Tab 3: Superposition & Quantum Entanglement -->\n'
                          '    <div id="bhq-pane-2" style="display:none;text-align:center">\n'
                          '      <div id="q-box-vis" style="margin:10px auto;max-width:340px;padding:28px '
                          '16px;border-radius:18px;border:4px solid '
                          'var(--purple);color:#ffffff;font-size:2rem;font-weight:900">📦 🌀 😺 / 😴 ?</div>\n'
                          '      <div class="game-controls" style="margin:8px 0">\n'
                          '        <button class="game-pill" id="q-super" type="button">🌀 Put in '
                          'Superposition</button>\n'
                          '        <button class="surprise-btn" id="q-meas" type="button">👁️ Open Box '
                          '(Measure!)</button>\n'
                          '        <button class="game-pill" id="q-ent" type="button">🔗 Entangle Earth ↔ '
                          'Mars Pair</button>\n'
                          '      </div>\n'
                          '      <div class="fact" id="q-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '      <div class="periodic-detail" id="q-ent-vis" '
                          'style="text-align:center;margin-top:6px;font-weight:700"></div>\n'
                          '    </div>\n'
                          '\n'
                          '    <script src="../../assets/black-hole-quantum-lab.js"></script>\n'
                          '  </section>',
                  'js': ''}},
 {'slug': 'rockets-orbits',
  'emoji': '🚀',
  'title': 'Rockets & Orbital Mechanics',
  'category': 'science',
  'tags': 'rockets space orbit gravity apollo jwst saturn v escape velocity jump weight',
  'intro_emoji': '🚀',
  'intro_title': 'How rockets escape Earth and stay in orbit!',
  'facts': ["🔥 Rockets work in the empty vacuum of space because of Newton's Third Law: pushing super-hot "
            'exhaust gas backwards at thousands of km/h pushes the rocket forwards — no air needed!',
            "🌍 To escape Earth's gravity completely, a spacecraft needs to reach 'escape velocity': about "
            '11.2 kilometres EVERY SECOND (over 40,000 km/h)!',
            '🛰️ Astronauts on the International Space Station float NOT because there is zero gravity — '
            "Earth's gravity up there is still ~90% as strong! They're actually falling AROUND Earth so fast "
            'they keep missing it!',
            "🚀 Rockets drop empty fuel tanks in 'stages' on the way up so they don't waste precious fuel "
            'carrying dead metal into orbit — SpaceX boosters even fly back down and land themselves!',
            '🔭 The James Webb Space Telescope (JWST) orbits a special gravitational balance point called L2, '
            '1.5 million kilometres past Earth, shielded from the Sun by a tennis-court-sized sunshield!',
            '🌙 The Saturn V Moon rocket stood 111 metres tall (taller than the Statue of Liberty!) and '
            'generated more power during liftoff than 85 Hoover Dams!'],
  'reveals': [('Why do rockets curve sideways instead of flying straight up?',
               'Going straight up just makes you fall straight back down! To stay in orbit, a rocket must '
               "accelerate sideways to ~28,000 km/h so its curved fall matches Earth's round horizon!"),
              ("What is a gravity assist ('slingshot')?",
               'Spacecraft fly close behind a moving planet to steal a tiny bit of its orbital momentum, '
               'speeding up for free without burning a single drop of extra rocket fuel!'),
              ('Why do returning capsules glow orange-hot?',
               "Slamming into Earth's atmosphere at 28,000 km/h compresses the air in front of the heat "
               'shield so hard it heats up to over 1,600°C!')],
  'deep_dive': [('The Tyranny of the Rocket Equation',
                 'Russian teacher Konstantin Tsiolkovsky proved in 1903 why rockets are ~90% fuel by mass: '
                 'to carry extra fuel, you need even MORE fuel just to lift that extra fuel — exponential '
                 'math!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🌌 Solar System Gravity &amp; Jump Lab</h2>\n'
                          '    <p style="margin-bottom:10px">Enter any weight and jump height on Earth to '
                          "see how heavy you'd feel and how high you'd jump across the cosmos!</p>\n"
                          '    <div class="game-controls">\n'
                          '      <label style="font-weight:bold">Weight (kg): <input id="grav-w" '
                          'type="number" min="1" max="500" value="30" class="mini-select" '
                          'style="width:86px"></label>\n'
                          '      <label style="font-weight:bold">Earth Jump (cm): <input id="grav-j" '
                          'type="number" min="5" max="300" value="40" class="mini-select" '
                          'style="width:86px"></label>\n'
                          '    </div>\n'
                          '    <div id="grav-bars" class="factgrid"></div>\n'
                          '    <div class="quiz-score" id="grav-note" style="margin-top:10px"></div>\n'
                          '  </section>',
                  'js': '(function(){\n'
                        '  var worlds=[\n'
                        '    {name:"🌕 The Moon",g:0.165,color:"#94a3b8"},\n'
                        '    {name:"❄️ Pluto",g:0.063,color:"#74c0fc"},\n'
                        '    {name:"🔴 Mars",g:0.38,color:"#ff6b6b"},\n'
                        '    {name:"🌍 Earth",g:1.0,color:"#51cf66"},\n'
                        '    {name:"🪐 Jupiter (cloud tops)",g:2.53,color:"#f59f00"},\n'
                        '    {name:"⭐ Neutron Star",g:100000000000,color:"#b197fc"}\n'
                        '  ];\n'
                        '  var wEl=document.getElementById("grav-w"),jEl=document.getElementById("grav-j");\n'
                        '  var '
                        'bars=document.getElementById("grav-bars"),note=document.getElementById("grav-note");\n'
                        '  var starred=false;\n'
                        '\n'
                        '  function render(){\n'
                        '    var w=Math.max(1,Number(wEl.value)||30);\n'
                        '    var j=Math.max(5,Number(jEl.value)||40);\n'
                        '    bars.innerHTML="";\n'
                        '    worlds.forEach(function(p){\n'
                        '      var row=document.createElement("div");\n'
                        '      row.className="fact";\n'
                        '      if(p.g>1000){\n'
                        '        row.innerHTML="<strong>"+p.name+"</strong> — Weight: '
                        '<strong>"+(w*100).toLocaleString()+" BILLION kg!</strong> · Jump: 0.0000000004 cm '
                        '(instant pancake!)";\n'
                        '      }else{\n'
                        '        var nw=(w*p.g).toFixed(1);\n'
                        '        var nj=Math.round(j/p.g);\n'
                        '        var pct=Math.min(100,Math.max(4,Math.round((nj/(j/0.063))*100)));\n'
                        '        row.innerHTML=\n'
                        '          "<strong>"+p.name+"</strong> ("+p.g+"× Earth gravity) — Weight: '
                        '<strong>"+nw+" kg</strong> · Jump: <strong>"+nj+" cm</strong> '
                        '("+(nj/100).toFixed(2)+" m)"+\n'
                        '          \'<div class="progress-track" style="height:10px;margin-top:6px"><div '
                        'class="progress-fill" '
                        'style="width:\'+pct+\'%;background:\'+p.color+\'"></div></div>\';\n'
                        '      }\n'
                        '      bars.appendChild(row);\n'
                        '    });\n'
                        '    note.textContent="🚀 On Pluto you\'d jump "+((j/0.063)/100).toFixed(1)+" metres '
                        '— right over a house!";\n'
                        '  }\n'
                        '  function onEdit(){\n'
                        '    render();\n'
                        '    if(!starred&&window.HodderNet){\n'
                        '      starred=true;\n'
                        '      window.HodderNet.markStar("rockets-orbits");\n'
                        '    }\n'
                        '  }\n'
                        '  wEl.addEventListener("input",onEdit);\n'
                        '  jEl.addEventListener("input",onEdit);\n'
                        '  render();\n'
                        '})();'}},
 {'slug': 'rocks-minerals',
  'emoji': '💎',
  'title': 'Rocks, Minerals & Gems',
  'category': 'science',
  'tags': 'rocks minerals gems mohs hardness diamond emerald quartz obsidian geology minecraft mining',
  'intro_emoji': '💎',
  'intro_title': 'Real-world geology & the Mohs hardness scale!',
  'facts': ['⛏️ Geologists measure mineral scratch-hardness on the Mohs Scale from 1 to 10: Talc is 1 (you '
            'can scratch it with a fingernail!), Quartz is 7, Emerald is 8, and Diamond is 10!',
            '🔥 Rocks constantly recycle in the Rock Cycle: Igneous rocks cool from magma (like basalt & '
            'granite), Sedimentary rocks press from sand/mud (like sandstone), and Metamorphic rocks '
            'transform under heat & pressure (like marble)!',
            '💎 Rubies and sapphires are actually the EXACT same mineral (corundum, Mohs 9) — tiny traces of '
            'chromium turn it ruby-red, while iron and titanium turn it sapphire-blue!',
            '🪨 Pumice is a volcanic igneous rock so packed with trapped gas bubbles that it actually FLOATS '
            'on water!',
            "⚡ Quartz crystals are 'piezoelectric' — squeeze a quartz crystal and it generates a tiny spark "
            "of electricity! That's why tiny vibrating quartz crystals keep wristwatches accurate!",
            '💜 Amethyst geodes form inside hollow gas bubbles trapped in ancient lava flows, where '
            'mineral-rich water slowly grows purple quartz crystals over millions of years!'],
  'reveals': [('What is the difference between a rock and a mineral?',
               'A mineral is a single pure crystal recipe (like quartz or gold), while a rock (like granite) '
               'is a chunky mixture of several different minerals baked together!'),
              ('Where does real emerald get its green colour?',
               'Emeralds are crystals of the mineral beryl tinted vivid green by trace atoms of chromium or '
               'vanadium.'),
              ("Why does fool's gold (pyrite) trick people?",
               'Pyrite is iron sulfide (FeS₂) that grows in shiny brass-gold cubes — you can tell it from '
               'real gold because pyrite leaves a greenish-black streak on unglazed tile, while real gold '
               'leaves a gold streak!')],
  'deep_dive': [("Why Mohs Isn't Linear",
                 "Diamond (Mohs 10) isn't just slightly harder than Corundum (Mohs 9) — on an absolute "
                 'hardness scale, diamond is roughly FOUR TIMES harder than corundum and over 1,500 times '
                 'harder than talc!')],
  'quiz': [('Which mineral sits at the very top (10) of the Mohs hardness scale?',
            ['Diamond', 'Quartz', 'Talc'],
            0),
           ('Which volcanic rock is so full of gas bubbles that it floats on water?',
            ['Pumice', 'Granite', 'Obsidian'],
            0),
           ('Rubies and sapphires are both varieties of which mineral?', ['Corundum', 'Quartz', 'Pyrite'], 0),
           ('What are rocks formed from cooled magma or lava called?',
            ['Igneous rocks', 'Sedimentary rocks', 'Metamorphic rocks'],
            0)],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>💎 Mohs Hardness Scratch Tester &amp; Rock Lab</h2>\n'
                          '    <div class="game-controls" id="rk-mins" style="margin-bottom:8px"></div>\n'
                          '    <canvas id="rk-canvas" width="560" height="220" '
                          'style="width:100%;max-width:560px;display:block;margin:0 auto '
                          '10px;border-radius:14px;border:2px solid var(--border)"></canvas>\n'
                          '    <div class="game-controls" id="rk-tools" style="margin-bottom:8px"></div>\n'
                          '    <div class="fact" id="rk-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/rocks-mohs-lab.js"></script>\n'
                          '  </section>',
                  'js': ''}},
 {'slug': 'microbes-worlds',
  'emoji': '🦠',
  'title': 'Microbes & Invisible Worlds',
  'category': 'science',
  'tags': 'microbes bacteria viruses cells microscope tardigrades bioluminescence immune vaccines biology',
  'intro_emoji': '🔬',
  'intro_title': 'Billions of tiny living wonders too small to see!',
  'facts': ['🦠 There are more bacteria living peacefully in and on your body (~38 trillion!) than human '
            'cells (~30 trillion) — most of them are helpful allies that help you digest food!',
            '🌊 Some ocean microbes called dinoflagellates glow bright electric blue when waves disturb them '
            '— a chemical light show called bioluminescence!',
            '💨 Roughly HALF of all the oxygen you breathe comes not from land trees, but from microscopic '
            'ocean phytoplankton floating near the sea surface!',
            "🧬 Viruses are 10 to 100 times smaller than bacteria — they aren't even full cells, just tiny "
            'packets of genetic instructions wrapped in a geometric protein shell!',
            "🛡️ Your immune system's white blood cells patrol your bloodstream like microscopic knights — "
            'and memory cells remember past germs so they can defeat them faster next time!',
            '🍞 Yeast is a helpful single-celled fungus that eats sugar and burps out tiny bubbles of carbon '
            'dioxide gas — making bread dough puff up light and fluffy!'],
  'reveals': [('Who was the first person to see microbes?',
               'Dutch cloth merchant Antonie van Leeuwenhoek in the 1670s! He ground his own tiny glass '
               "lenses, looked at a drop of pond water, and named the wiggling critters 'animalcules'!"),
              ('How does a vaccine work?',
               "A vaccine shows your immune system a harmless 'wanted poster' (a weakened piece or blueprint "
               'of a germ) so your body practises building antibodies before the real germ ever arrives!'),
              ('What is the weirdest microbe habitat on Earth?',
               'Extremophiles live in boiling deep-sea hydrothermal vents (over 100°C!), super-salty lakes, '
               'and even inside solid rocks kilometres underground!')],
  'deep_dive': [('Bacteriophages: Tiny Lunar Landers',
                 'Bacteriophages are viruses that hunt ONLY bacteria (never humans!). Under an electron '
                 'microscope, they look astonishingly like miniature alien spider-robots or Apollo lunar '
                 'landers!')],
  'quiz': [("Roughly how much of Earth's oxygen is made by microscopic ocean phytoplankton?",
            ['About half (50%)', 'About 1%', 'Zero'],
            0),
           ('What helpful microbe makes bread dough rise with tiny CO₂ bubbles?',
            ['Yeast', 'Algae', 'Moss'],
            0),
           ('What do we call living microbes that glow in the dark?',
            ['Bioluminescent', 'Magnetic', 'Volcanic'],
            0)],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🔬 Virtual Microscope &amp; Microbe Explorer</h2>\n'
                          '    <div class="game-controls" id="mic-slides" style="margin-bottom:8px"></div>\n'
                          '    <canvas id="mic-canvas" width="560" height="250" '
                          'style="width:100%;max-width:560px;display:block;margin:0 auto '
                          '10px;border-radius:14px;border:2px solid var(--border)"></canvas>\n'
                          '    <div '
                          'style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-bottom:10px">\n'
                          '      <label style="font-weight:700"><span id="mic-zoom-l">🔍 '
                          'Magnification</span>: <span id="mic-zoom-v">100×</span><input id="mic-zoom" '
                          'type="range" min="1" max="3" step="1" value="1" style="width:100%"></label>\n'
                          '      <label style="font-weight:700"><span id="mic-focus-l">🎯 Focus '
                          'Dial</span><input id="mic-focus" type="range" min="0" max="100" value="30" '
                          'style="width:100%"></label>\n'
                          '    </div>\n'
                          '    <div class="fact" id="mic-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/microscope-lab.js"></script>\n'
                          '  </section>',
                  'js': ''}},
 {'slug': 'electricity-magnets',
  'emoji': '🧲',
  'title': 'Electricity & Magnets',
  'category': 'science',
  'tags': 'electricity magnets circuits voltage current electromagnet tesla edison faraday physics',
  'intro_emoji': '🧲',
  'intro_title': 'The invisible force powering our modern world!',
  'facts': ['⚡ Electricity and magnetism are two sides of the EXACT same force (electromagnetism) — move a '
            'magnet near a coil of copper wire and electrons start flowing as electric current!',
            "🧲 Wrap insulated copper wire around an iron nail and connect a battery, and you've built an "
            'electromagnet — strong enough at giant scale to lift whole cars in scrapyards!',
            "🌍 Earth's liquid iron outer core spins like a giant dynamo, creating a magnetic shield (the "
            'magnetosphere) that deflects deadly solar wind and creates shimmering auroras at the poles!',
            '💡 Think of a circuit like water in pipes: Voltage is the water pressure, Current (amps) is how '
            'much water flows per second, and Resistance (ohms) is how narrow the pipe is!',
            '🔋 In 1800, Italian physicist Alessandro Volta invented the very first electric battery (the '
            "'voltaic pile') by stacking alternating discs of zinc, copper, and saltwater-soaked cardboard!",
            "🐦 Migratory birds like robins and sea turtles can actually sense Earth's magnetic field to "
            'navigate thousands of kilometres across oceans without a compass!'],
  'reveals': [('Why do magnets always have BOTH a North and a South pole?',
               "If you snap a bar magnet in half, you don't get a separate North piece and South piece — you "
               'instantly get TWO smaller magnets, each with its own North and South pole!'),
              ("What was the 'War of the Currents'?",
               'In the 1880s, Thomas Edison pushed Direct Current (DC) while Nikola Tesla & George '
               'Westinghouse championed Alternating Current (AC) — AC won for power grids because '
               'transformers can step its voltage up to travel hundreds of kilometres efficiently!'),
              ("Why don't birds get shocked sitting on a power line?",
               "Electricity only flows when there's a voltage difference between two points. With both feet "
               "on the same wire, there's no path through the bird to the ground!")],
  'deep_dive': [("Michael Faraday's Motor (1821)",
                 "Self-taught bookbinder's apprentice Michael Faraday discovered electromagnetic induction — "
                 'the exact principle behind every wind turbine, hydro dam, and power plant generator on '
                 'Earth today!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🧲 Electromagnet &amp; Faraday Physics Lab v3.0</h2>\n'
                          '    <div class="game-controls" id="em-tabs" style="margin-bottom:6px"></div>\n'
                          '    <div class="game-controls" id="em-missions" style="margin-bottom:6px"></div>\n'
                          '    <div id="em-hud" class="periodic-detail" '
                          'style="text-align:center;margin-bottom:6px;font-weight:700"></div>\n'
                          '    <div style="text-align:center;margin:6px 0">\n'
                          '      <canvas id="em-canvas" width="640" height="340" '
                          'style="max-width:100%;border:3px solid '
                          'var(--blue);border-radius:16px;background:#0f172a;touch-action:none;cursor:grab"></canvas>\n'
                          '    </div>\n'
                          '    <div id="em-bench-ctrls">\n'
                          '      <div class="mastery-grid" style="max-width:540px;margin:8px auto">\n'
                          '        <label class="mastery-row"><span id="em-volt-l">🔋 Battery '
                          'Voltage:</span><input id="em-volt" type="range" min="0" max="12" value="6"><span '
                          'id="em-volt-v">6 V</span></label>\n'
                          '        <label class="mastery-row"><span id="em-coils-l">🌀 Copper Coil '
                          'Turns:</span><input id="em-coils" type="range" min="5" max="60" step="5" '
                          'value="25"><span id="em-coils-v">25</span></label>\n'
                          '      </div>\n'
                          '      <div class="game-controls">\n'
                          '        <button class="game-pill active" id="em-power" type="button">⚡ Power: '
                          'ON</button>\n'
                          '        <button class="game-pill active" id="em-core" type="button">🔩 Core: Iron '
                          'Nail</button>\n'
                          '        <button class="game-pill" id="em-filings" type="button">✨ Iron Filings: '
                          'OFF</button>\n'
                          '        <button class="surprise-btn" id="em-flip" type="button">🔄 Flip Polarity '
                          '(+ / −)</button>\n'
                          '      </div>\n'
                          '    </div>\n'
                          '    <div class="fact" id="em-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/electromagnet-lab.js"></script>\n'
                          '  </section>',
                  'js': ''}},
 {'slug': 'ph-reaction-lab',
  'emoji': '🧫',
  'title': 'Acid, Base & pH Simulator',
  'category': 'science',
  'tags': 'chemistry ph acid base indicator neutralization baking soda vinegar lemon lab',
  'intro_emoji': '🧫',
  'intro_title': 'Test real liquids on the 0–14 pH rainbow scale!',
  'facts': ['🌈 The pH scale runs from 0 (super strong acid) to 14 (super strong base/alkali), with pure '
            'water sitting right in the middle at neutral pH 7!',
            '🍋 Acids (pH below 7) release hydrogen ions (H⁺) and taste sour — like lemon juice (pH 2) and '
            'vinegar (pH 3). Your own stomach acid is around pH 1.5–2!',
            '🧼 Bases (pH above 7) feel slippery and include baking soda (pH 8.5) and soapy water (pH 10)!',
            '🌋 Mix an acid (vinegar) with a base (baking soda) and they NEUTRALIZE each other — shifting pH '
            'back toward 7 while erupting with fizzy carbon dioxide (CO₂) bubbles!',
            '🥬 Red cabbage juice is a real natural pH indicator! It turns bright pink in acids, purple in '
            'neutral water, and teal-green or yellow in bases!',
            '📈 The pH scale is logarithmic: each single step is TEN TIMES stronger! So pH 2 is 10 times more '
            'acidic than pH 3 — and 100 times more acidic than pH 4!'],
  'reveals': [("What does 'pH' actually stand for?",
               "'Power of Hydrogen' (or potential of hydrogen) — it measures how many free hydrogen ions are "
               'swimming in a liquid!'),
              ('Why do antacid tablets calm a sour tummy?',
               "They're mild bases (like calcium carbonate) that chemically neutralize extra stomach acid "
               'into harmless water and salt!'),
              ('Can bases be just as dangerous as acids?',
               'YES! Super strong bases (like pH 13 drain cleaner) are just as corrosive as strong battery '
               'acid — chemists treat BOTH ends of the pH scale with goggles and respect!')],
  'deep_dive': [('Ocean Acidification',
                 "Earth's oceans are naturally slightly basic (~pH 8.1). As seawater absorbs extra CO₂ from "
                 'the atmosphere, it forms weak carbonic acid, slowly nudging ocean pH down — making it '
                 'harder for corals and shellfish to build calcium carbonate shells!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🧫 Interactive pH &amp; Neutralization Beaker</h2>\n'
                          '    <p style="margin-bottom:10px">Add real liquids to your beaker to watch the pH '
                          'strip change — mix an acid + base to neutralize it! Complete the 3 Lab Challenges '
                          'for a ⭐ star!</p>\n'
                          '    <div class="game-controls" id="ph-drops">\n'
                          '      <button class="game-pill" type="button" data-ph="1.0" data-name="🔋 Battery '
                          'Acid">🔋 Battery Acid (1)</button>\n'
                          '      <button class="game-pill" type="button" data-ph="2.2" data-name="🍋 Lemon '
                          'Juice">🍋 Lemon (2.2)</button>\n'
                          '      <button class="game-pill" type="button" data-ph="3.0" data-name="🍶 '
                          'Vinegar">🍶 Vinegar (3)</button>\n'
                          '      <button class="game-pill" type="button" data-ph="7.0" data-name="💧 Pure '
                          'Water">💧 Water (7)</button>\n'
                          '      <button class="game-pill" type="button" data-ph="8.5" data-name="🧁 Baking '
                          'Soda">🧁 Baking Soda (8.5)</button>\n'
                          '      <button class="game-pill" type="button" data-ph="10.5" data-name="🧼 Soap">🧼 '
                          'Soap (10.5)</button>\n'
                          '      <button class="game-pill" type="button" data-ph="13.0" data-name="🧪 Strong '
                          'Alkali">🧪 Alkali (13)</button>\n'
                          '      <button class="mini-btn" type="button" id="ph-empty">🧹 Empty</button>\n'
                          '    </div>\n'
                          '    <div id="ph-strip" class="ph-strip">pH 7.0 — Neutral (Pure Water)</div>\n'
                          '    <div class="fact" id="ph-log" style="text-align:center;margin-top:8px">Beaker '
                          'holds: Pure Water (pH 7.0)</div>\n'
                          '    <div class="quiz-score" id="ph-score" aria-live="polite" '
                          'style="margin-top:10px">Goal 1: Make a strong ACID (pH under 3.5)!</div>\n'
                          '  </section>',
                  'js': '(function(){\n'
                        '  var drops=[],goalsDone=0;\n'
                        '  var '
                        'strip=document.getElementById("ph-strip"),logEl=document.getElementById("ph-log"),scEl=document.getElementById("ph-score");\n'
                        '\n'
                        '  function phColor(ph){\n'
                        '    if(ph<3)return "#e03131";\n'
                        '    if(ph<5)return "#f76707";\n'
                        '    if(ph<6.5)return "#fab005";\n'
                        '    if(ph<=7.5)return "#40c057";\n'
                        '    if(ph<9.5)return "#15aabf";\n'
                        '    if(ph<11.5)return "#228be6";\n'
                        '    return "#7048e8";\n'
                        '  }\n'
                        '  function label(ph){\n'
                        '    if(ph<3.5)return "Strong Acid!";\n'
                        '    if(ph<6.5)return "Mild Acid";\n'
                        '    if(ph<=7.5)return "Neutral!";\n'
                        '    if(ph<10.5)return "Mild Base";\n'
                        '    return "Strong Base!";\n'
                        '  }\n'
                        '\n'
                        '  function render(){\n'
                        '    var ph=7.0;\n'
                        '    if(drops.length){\n'
                        '      var sum=0;\n'
                        '      drops.forEach(function(d){sum+=d.ph;});\n'
                        '      ph=sum/drops.length;\n'
                        '    }\n'
                        '    var hasAcid=drops.some(function(d){return d.ph<6;});\n'
                        '    var hasBase=drops.some(function(d){return d.ph>8;});\n'
                        '    strip.style.background=phColor(ph);\n'
                        '    strip.textContent="pH "+ph.toFixed(1)+" — "+label(ph)+(hasAcid&&hasBase?" 🫧 '
                        'FIZZ! Neutralizing!":"");\n'
                        '    logEl.textContent=drops.length?"Beaker mix: "+drops.map(function(d){return '
                        'd.name;}).join(" + "):"Beaker holds: Pure Water (pH 7.0)";\n'
                        '\n'
                        '    if(goalsDone===0&&ph<3.5){\n'
                        '      goalsDone=1;\n'
                        '      scEl.textContent="✅ Goal 1 Done! Now Goal 2: Make a strong BASE (pH above '
                        '10.5)!";\n'
                        '    }else if(goalsDone===1&&ph>10.5){\n'
                        '      goalsDone=2;\n'
                        '      scEl.textContent="✅ Goal 2 Done! Final Goal 3: Mix an ACID + a BASE so the '
                        'beaker neutralizes back between pH 6.5 and 7.5!";\n'
                        '    }else if(goalsDone===2&&hasAcid&&hasBase&&ph>=6.5&&ph<=7.5){\n'
                        '      goalsDone=3;\n'
                        '      scEl.textContent="🏆 ALL 3 CHEMISTRY LAB GOALS COMPLETE! Neutralization '
                        'mastered! 🌟 Star earned!";\n'
                        '      '
                        'if(window.HodderNet){window.HodderNet.markStar("ph-reaction-lab");window.HodderNet.celebrate();}\n'
                        '    }\n'
                        '  }\n'
                        '\n'
                        '  document.getElementById("ph-drops").addEventListener("click",function(e){\n'
                        '    var btn=e.target.closest("[data-ph]");\n'
                        '    if(!btn)return;\n'
                        '    if(drops.length>=8)drops.shift();\n'
                        '    drops.push({ph:Number(btn.dataset.ph),name:btn.dataset.name});\n'
                        '    render();\n'
                        '  });\n'
                        '  '
                        'document.getElementById("ph-empty").addEventListener("click",function(){drops=[];render();});\n'
                        '  render();\n'
                        '})();'}},
 {'slug': 'equation-balancer',
  'emoji': '⚖️',
  'title': 'Chemical Equation Balancer',
  'category': 'science',
  'tags': 'chemistry equations balance atoms conservation mass molecules reactions math lab',
  'intro_emoji': '⚖️',
  'intro_title': 'Count every atom — matter can never vanish!',
  'facts': ['⚖️ The Law of Conservation of Mass says atoms are NEVER created or destroyed in a chemical '
            'reaction — every atom on the left side MUST show up on the right side!',
            '🧱 Balancing a chemical equation is just like taking apart a LEGO spaceship and rebuilding a '
            'LEGO car: you must end up with the EXACT same count of every brick!',
            '💧 Water is H₂O (2 hydrogens + 1 oxygen), while oxygen gas floats in pairs (O₂) — so to make '
            'water cleanly with no leftover atoms, you need 2 H₂ + 1 O₂ → 2 H₂O!',
            '🔢 Big numbers in FRONT of a formula (coefficients) multiply the WHOLE molecule — never change '
            "the tiny subscript numbers, or you'd invent a totally different chemical!",
            '🔥 Burning methane gas (CH₄) in oxygen (O₂) rearranges the exact same Carbon, Hydrogen, and '
            'Oxygen atoms into carbon dioxide (CO₂) and water vapour (H₂O)!',
            '🧪 French chemist Antoine Lavoisier proved conservation of mass in the 1780s by weighing sealed '
            'glass flasks before and after burning substances inside them!'],
  'reveals': [("Why does O₂ have a tiny '2' after it?",
               'Oxygen atoms are unstable alone, so two oxygen atoms always pair up into a twin molecule '
               "(O₂) — chemists call these 'diatomic' molecules (H₂, N₂, O₂, F₂, Cl₂)!"),
              ('What happens if you change H₂O to H₂O₂?',
               "You didn't balance water — you accidentally turned harmless drinking water into Hydrogen "
               "Peroxide (bleach/antiseptic)! That's why we only change the big numbers in front!"),
              ('How do real chemists balance tricky equations?',
               'Start with the rarest element (like Carbon or Iron), balance Hydrogen next, and save lonely '
               'O₂ for very last!')],
  'deep_dive': [('Stoichiometry in Rocket Engines',
                 'NASA rocket engineers use balanced chemical equations (2 H₂ + O₂ → 2 H₂O) to calculate the '
                 'EXACT ratio of liquid hydrogen to liquid oxygen tanks so neither fuel runs out early '
                 'during liftoff!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>⚖️ Visual Atom Equation Balancer v2.0 (6 Kid-Friendly Levels!)</h2>\n'
                          '    <div class="game-controls" id="eq-levels" style="margin-bottom:6px"></div>\n'
                          '    <div class="card-head" style="margin-bottom:6px">\n'
                          '      <h3 id="eq-title" style="color:var(--pink-dark);margin:0"></h3>\n'
                          '      <div style="display:flex;gap:6px;flex-wrap:wrap">\n'
                          '        <button class="mini-btn" type="button" id="eq-prev">⬅️ Prev</button>\n'
                          '        <button class="mini-btn" type="button" id="eq-next">Next ➡️</button>\n'
                          '        <button class="game-pill" type="button" id="eq-hint">💡 Chemist '
                          'Hint</button>\n'
                          '        <button class="mini-btn" type="button" id="eq-reset">🔄 Reset</button>\n'
                          '      </div>\n'
                          '    </div>\n'
                          '    <div style="text-align:center;margin:6px 0">\n'
                          '      <canvas id="eq-canvas" width="640" height="260" '
                          'style="max-width:100%;border:3px solid '
                          'var(--pink);border-radius:16px;background:#0f172a"></canvas>\n'
                          '    </div>\n'
                          '    <div id="eq-row" class="logic-bench"></div>\n'
                          '    <div id="eq-counts" class="fact" '
                          'style="text-align:center;margin-top:6px"></div>\n'
                          '    <div class="quiz-score" id="eq-score" aria-live="polite" '
                          'style="margin-top:8px"></div>\n'
                          '    <script src="../../assets/equation-balancer-lab.js"></script>\n'
                          '  </section>',
                  'js': ''}},
 {'slug': 'states-of-matter',
  'emoji': '💧',
  'title': 'States of Matter Chamber',
  'category': 'science',
  'tags': 'chemistry physics states matter solid liquid gas plasma temperature molecules absolute zero',
  'intro_emoji': '🌡️',
  'intro_title': 'Heat up molecules from Absolute Zero to Plasma!',
  'facts': ['❄️ At Absolute Zero (−273.15°C or 0 Kelvin), atoms lose almost all thermal motion — it is the '
            'coldest temperature physically possible in the entire universe!',
            '🧊 In a SOLID, molecules are locked neatly in place, vibrating back and forth like kids dancing '
            'on their own floor tiles.',
            '💧 Heat a solid past its melting point and molecules break free to slide past each other — '
            'becoming a LIQUID that takes the shape of its container!',
            '💨 Heat a liquid past its boiling point and molecules shoot apart at hundreds of metres per '
            'second — becoming an invisible GAS!',
            '⚡ Heat a gas to extreme temperatures (thousands of degrees, like inside lightning or the Sun!) '
            'and electrons rip off atoms, creating glowing electrically charged PLASMA — the 4th state of '
            'matter!',
            '✨ Over 99% of all visible matter in the entire universe is PLASMA — because stars and nebulae '
            'are made of it!'],
  'reveals': [('What is sublimation?',
               'When a solid skips the liquid stage and turns straight into a gas — like dry ice (frozen '
               'CO₂) turning directly into spooky white fog!'),
              ('Why does iron melt at 1,538°C while water melts at 0°C?',
               'Different atoms hold onto each other with different bond strengths! Metallic bonds in iron '
               'are vastly stronger than the hydrogen bonds holding ice crystals together.'),
              ('Is there a 5th state of matter?',
               "YES! Near Absolute Zero, certain atoms merge into a single quantum 'super-atom' called a "
               'Bose-Einstein Condensate (predicted by Satyendra Nath Bose and Albert Einstein in 1924)!')],
  'deep_dive': [('Triple Point of Water',
                 'At one exact temperature (0.01°C) and super-low pressure (0.006 atmospheres), water can '
                 'exist as SOLID ice, LIQUID water, and GAS vapour ALL AT THE EXACT SAME TIME — boiling and '
                 'freezing together!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🌡️ States of Matter &amp; Piston Pressure Chamber v2.0</h2>\n'
                          '    <div class="game-controls" id="som-subs" style="margin-bottom:8px"></div>\n'
                          '    <div id="som-phase" '
                          'style="text-align:center;font-weight:800;margin-bottom:6px" '
                          'aria-live="polite"></div>\n'
                          '    <div style="text-align:center;margin:6px 0">\n'
                          '      <canvas id="som-canvas" width="620" height="300" '
                          'style="max-width:100%;border:3px solid '
                          'var(--purple);border-radius:16px;background:#0f172a"></canvas>\n'
                          '    </div>\n'
                          '    <div class="mastery-grid" style="max-width:520px;margin:8px auto">\n'
                          '      <label class="mastery-row"><span id="som-temp-l">🌡️ '
                          'Temperature:</span><input id="som-temp" type="range" min="-60" max="180" '
                          'value="-20"><span id="som-temp-v">-20 °C</span></label>\n'
                          '      <label class="mastery-row"><span id="som-vol-l">🗜️ Chamber Volume '
                          '(Piston):</span><input id="som-vol" type="range" min="45" max="100" '
                          'value="100"><span id="som-vol-v">100%</span></label>\n'
                          '    </div>\n'
                          '    <div class="game-controls">\n'
                          '      <button class="game-pill" id="som-cool" type="button">❄️ Cool</button>\n'
                          '      <button class="game-pill" id="som-heat" type="button">🔥 Heat</button>\n'
                          '    </div>\n'
                          '    <div class="quiz-score" id="som-hud" style="text-align:center" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/states-matter-lab.js"></script>\n'
                          '  </section>',
                  'js': ''}},
 {'slug': 'rocket-launch-sim',
  'emoji': '🛰️',
  'title': 'Rocket Orbit Simulator',
  'category': 'science',
  'tags': 'rocket orbit simulator physics gravity launch kerbal space trajectory astronomy',
  'intro_emoji': '🛰️',
  'intro_title': 'Fire a rocket into orbit using real gravity physics!',
  'facts': ['🎯 Isaac Newton imagined a giant cannon on top of a tall mountain: fire a ball slowly and it '
            'hits the ground; fire it fast enough sideways and it falls ALL THE WAY AROUND Earth in orbit!',
            '📐 Launch angle matters! Real rockets start straight up to punch through thick lower air, then '
            "pitch sideways ('gravity turn') to build huge orbital speed.",
            '🌀 Every orbit is an ellipse (a slightly stretched oval) with the planet sitting at one focus — '
            'discovered by Johannes Kepler in 1609!',
            '⚡ At the closest point of an orbit (perigee), a satellite speeds up; at the farthest point '
            '(apogee), gravity slows it down!',
            '🚀 Too little thrust → splashdown back on Earth. Just-right sideways speed → stable orbit! Even '
            'faster → escape velocity into deep space!',
            '🛰️ There are over 10,000 active satellites orbiting Earth right now — helping with GPS '
            'navigation, weather forecasts, and space science!'],
  'reveals': [("What is a 'geostationary' orbit?",
               'At 35,786 km above the Equator, a satellite takes exactly 24 hours to orbit Earth — matching '
               "Earth's spin so it hovers over the exact same spot all day!"),
              ('Why do rockets launch near the Equator?',
               'Earth spins fastest at the Equator (~1,670 km/h eastward!), giving rockets launched eastward '
               'a free speed boost!'),
              ('What happens if you fire retro-rockets backwards in orbit?',
               "Slowing down drops the opposite side of your orbit into Earth's atmosphere so astronauts can "
               'safely splash down!')],
  'deep_dive': [('Hohmann Transfer Orbits',
                 'To fly from Earth to Mars using the least fuel, NASA fires a rocket into an elliptical '
                 "transfer orbit that touches Earth's orbit at one end and Mars's orbit at the other — "
                 'taking about 7 to 9 months!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🛰️ Rocket Orbit &amp; Lunar Flyby Simulator v2.0</h2>\n'
                          '    <div class="game-controls" id="orb-missions" '
                          'style="margin-bottom:6px"></div>\n'
                          '    <p id="orb-desc" style="text-align:center;margin:4px 0 8px"></p>\n'
                          '    <div id="orb-hud" class="periodic-detail" '
                          'style="text-align:center;margin-bottom:6px;font-weight:700"></div>\n'
                          '    <div style="text-align:center;margin:6px 0">\n'
                          '      <canvas id="orb-canvas" width="640" height="380" '
                          'style="max-width:100%;border:3px solid '
                          'var(--blue);border-radius:16px;background:#060b18"></canvas>\n'
                          '    </div>\n'
                          '    <div class="game-controls">\n'
                          '      <label style="font-weight:bold"><span id="orb-ang-lbl">📐 Angle:</span> '
                          '<span id="orb-ang-v">0°</span> <input id="orb-ang" type="range" min="-40" '
                          'max="40" value="0"></label>\n'
                          '      <label style="font-weight:bold"><span id="orb-spd-lbl">🔥 Launch '
                          'Speed:</span> <span id="orb-spd-v">2.3</span> <input id="orb-spd" type="range" '
                          'min="1.5" max="5.4" step="0.1" value="2.3"></label>\n'
                          '    </div>\n'
                          '    <div class="game-controls">\n'
                          '      <button class="surprise-btn" type="button" id="orb-launch">🔥 Launch '
                          'Rocket!</button>\n'
                          '      <button class="game-pill" type="button" id="orb-boost">⚡ +Prograde '
                          'Boost</button>\n'
                          '      <button class="game-pill" type="button" id="orb-retro">🛑 -Retro '
                          'Brake</button>\n'
                          '      <button class="mini-btn" type="button" id="orb-reset">🔄 Reset Pad</button>\n'
                          '    </div>\n'
                          '    <div class="quiz-score" id="orb-status" style="text-align:center" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/rocket-orbit-lab.js"></script>\n'
                          '  </section>',
                  'js': ''}},
 {'slug': 'laser-optics',
  'emoji': '🔦',
  'title': 'Laser & Mirror Optics Lab',
  'category': 'science',
  'tags': 'laser light mirrors optics reflection prism beam splitter physics puzzle photons science',
  'intro_emoji': '✨',
  'intro_title': 'Bounce Light Like a Quantum Physicist!',
  'facts': ['⚡ Light travels at an astonishing 299,792 kilometres per second in empty space — fast enough to '
            'circle the entire Earth 7.5 times in a single second!',
            '🪞 The Law of Reflection is beautifully simple: the angle a light beam hits a mirror ALWAYS '
            'equals the angle it bounces off — which is why a 45° mirror turns a laser beam by exactly 90°!',
            '🔦 LASER is actually an acronym: Light Amplification by Stimulated Emission of Radiation — every '
            'photon in a laser marches in lockstep at the exact same wavelength and direction!',
            '💎 A beam splitter is a half-silvered mirror or crystal prism that reflects half of the incoming '
            'light and lets the other half pass straight through!',
            '🌐 High-speed fibre-optic internet cables work by bouncing laser pulses inside hair-thin glass '
            'threads thousands of times per metre using Total Internal Reflection!',
            '🌕 Apollo astronauts placed special corner-cube mirrors on the Moon — scientists on Earth still '
            "bounce lasers off them today to measure the Moon's exact distance to the millimetre!",
            '🌈 Ordinary white flashlight beams spread out and contain all rainbow colours mixed together, '
            'whereas a laser beam stays razor-tight and usually emits one pure colour!',
            '🔭 Giant space telescopes like the James Webb Space Telescope use 18 gold-coated hexagonal '
            'mirrors to focus faint infrared light from galaxies billions of light-years away!',
            '🐱 Never shine a real laser pointer at eyes (humans or pets!) — because all the energy is '
            'focused into a tiny dot, even a small laser can hurt delicate retinas!',
            "🧪 Scientists use lasers cooled with magnets ('optical tweezers') to pick up and move single "
            'microscopic living cells without ever touching them!'],
  'reveals': [('Why does a 45° mirror bounce a horizontal laser straight up or down?',
               'Because the incoming beam meets the mirror at 45° and bounces off at 45° on the other side — '
               '45° + 45° = a crisp 90° right-angle turn!'),
              ("Why can't you see a laser beam from the side in completely clean air?",
               'Because light only reaches your eyes when something scatters it toward you — like tiny dust '
               "specks, fog, or mist floating in the beam's path!"),
              ('How does a prism or beam splitter create two beams from one?',
               'At the quantum level, each photon has a 50/50 probability of reflecting or passing through '
               'the crystal surface — so trillions of photons split cleanly into two equal beams!'),
              ("What is the 'speed of light' inside glass or water?",
               'Light actually slows down to about 200,000 km/s inside glass (about 66% of its vacuum '
               'speed), which is why light bends (refracts) when entering water or lenses!'),
              ('What real-world machines use lasers every day?',
               'Barcode scanners at the grocery store, fibre-optic internet, 3D laser cutters, eye surgery '
               'tools, self-driving car LiDAR, and Blu-ray players!')],
  'deep_dive': [("Fermat's Principle of Least Time",
                 "French mathematician Pierre de Fermat discovered that light doesn't just bounce randomly — "
                 'between any two points, a light ray ALWAYS takes the path that requires the shortest '
                 "travel time! The Law of Reflection and Snell's Law of Refraction both fall straight out of "
                 'that single elegant rule.'),
                ('How LIGO Uses 4-Kilometre Lasers to Detect Gravity Waves',
                 'The LIGO observatory splits a powerful laser down two 4-kilometre vacuum tunnels and '
                 'bounces it between ultra-smooth mirrors hundreds of times. When a gravitational wave from '
                 'colliding black holes passes Earth, it stretches one tunnel by less than 1/10,000th the '
                 'width of a proton — and the laser interference pattern detects it!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🔦 Interactive Laser &amp; Mirror Optics Puzzle Lab</h2>\n'
                          '    <p style="margin-bottom:10px">Tap any empty square to place a '
                          '<strong>/</strong> mirror, tap again to rotate to <strong>\\</strong>, or tap a '
                          '3rd time to remove! Light up every <strong>💎 Target Sensor</strong> across 8 '
                          'levels (solve 3+ for a ⭐ star)!</p>\n'
                          '    <div class="game-controls">\n'
                          '      <button class="game-pill active" type="button" data-las-lvl="0">1</button>\n'
                          '      <button class="game-pill" type="button" data-las-lvl="1">2</button>\n'
                          '      <button class="game-pill" type="button" data-las-lvl="2">3</button>\n'
                          '      <button class="game-pill" type="button" data-las-lvl="3">4</button>\n'
                          '      <button class="game-pill" type="button" data-las-lvl="4">5</button>\n'
                          '      <button class="game-pill" type="button" data-las-lvl="5">6</button>\n'
                          '      <button class="game-pill" type="button" data-las-lvl="6">7</button>\n'
                          '      <button class="game-pill" type="button" data-las-lvl="7">8</button>\n'
                          '    </div>\n'
                          '    <div class="game-controls">\n'
                          '      <button class="mini-btn" type="button" id="las-hint">💡 Hint</button>\n'
                          '      <button class="mini-btn" type="button" id="las-clear">🧹 Clear '
                          'Mirrors</button>\n'
                          '      <button class="surprise-btn" type="button" id="las-next" hidden>➡️ Next '
                          'Level!</button>\n'
                          '    </div>\n'
                          '    <div id="las-hud" class="periodic-detail" '
                          'style="text-align:center;margin-bottom:8px"></div>\n'
                          '    <div style="text-align:center;margin:6px 0">\n'
                          '      <canvas id="laser-canvas" width="540" height="420" '
                          'style="max-width:100%;border:3px solid '
                          'var(--blue);border-radius:16px;cursor:pointer;touch-action:none"></canvas>\n'
                          '    </div>\n'
                          '    <div class="quiz-score" id="las-status" style="text-align:center" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/laser-optics.js"></script>\n'
                          '  </section>',
                  'js': ''}},
 {'slug': 'energy-power-grid',
  'emoji': '⚡',
  'title': 'Energy Sources & Power Grid',
  'category': 'science',
  'tags': 'energy electricity solar wind hydro nuclear fossil fuels coal natural gas power grid transformers '
          'green renewable',
  'intro_emoji': '🔋',
  'intro_title': 'From Sunlight, Wind & Dams Straight to Your Wall Outlet!',
  'facts': ['⚡ Almost every power plant on Earth — whether wind, hydro, nuclear, coal, or natural gas — '
            'makes electricity the SAME way: by spinning a magnet inside a coil of copper wire (a '
            'generator)!',
            '☀️ Solar panels are the cool exception! They have NO moving parts — instead, silicon '
            'photovoltaic cells knock electrons loose directly when sunlight photons hit them!',
            '💧 Hydroelectric dams use gravity and rushing river water to spin giant underwater turbines — '
            'Canada generates about 60% of ALL its electricity from clean hydro power!',
            '💨 Wind turbines are giant airplane wings on a tower: moving air pushes the blades to spin a '
            'gearbox and generator, creating zero-emission electricity!',
            '⚛️ Nuclear power plants split uranium atoms (fission) to boil water into steam that spins '
            'turbines — producing huge 24/7 zero-carbon electricity with zero smoke (those big clouds are '
            'pure water vapour)!',
            '🪨 Traditional fossil fuels (coal, oil, and natural gas) are stored ancient sunlight from plants '
            'and ocean plankton buried and compressed underground for 100–300 million years!',
            '🌍 Burning fossil fuels releases trapped carbon dioxide (CO₂) into the atmosphere, which traps '
            "extra heat like a blanket around Earth — that's why engineers are rapidly building greener "
            'grids!',
            '🔌 After electricity leaves a power plant, a Step-Up Transformer boosts its voltage to 230,000+ '
            'Volts so it can travel hundreds of kilometres across tall steel transmission towers with '
            'minimal energy loss!',
            '🏘️ Near your neighbourhood, a Substation Transformer steps that huge voltage back down to safe '
            'levels (and a pole or green box transformer steps it down again to 120 Volts for your wall '
            'outlets)!',
            '🔋 Because the sun sets and wind calms down, modern power grids use giant Grid-Scale Batteries '
            'and Pumped-Hydro dams to store extra daytime green energy for evening and nighttime!'],
  'reveals': [('Why do transmission lines carry hundreds of thousands of Volts?',
               'Because higher voltage lets the grid push the same electrical power using LESS current '
               "(Amps) — and less current means the long wires don't heat up and waste electricity!"),
              ("What is 'Baseload Power' vs. 'Intermittent Power'?",
               'Baseload power (like hydro, nuclear, or geothermal) runs steadily 24/7 rain or shine; '
               'intermittent power (like solar and wind) changes with the weather and time of day, so grids '
               'pair them with batteries!'),
              ('Why does electricity have to be balanced every single second?',
               'Because the electrical grid has almost no built-in storage in the wires themselves — if a '
               'city turns on a million kettles and air conditioners at 6 PM, power plants must instantly '
               'match that exact demand or lights flicker!'),
              ('Is natural gas cleaner than coal?',
               'Burning natural gas releases about half as much CO₂ as burning coal for the same electricity '
               'and can ramp up fast during evening rushes, though it is still a fossil fuel that emits '
               'greenhouse gases.'),
              ('How do birds sit on high-voltage power lines without getting shocked?',
               'Electricity only flows when there is a voltage DIFFERENCE between two points! Since both of '
               "the bird's feet touch the same single wire, no current flows through its body.")],
  'deep_dive': [('Why High Voltage Saves Power: The P = I²R Law',
                 'Electrical power equals Voltage × Current (P = V × I), while heat wasted in a transmission '
                 'wire equals Current² × Resistance (P_loss = I²R). If a Step-Up Transformer multiplies '
                 "Voltage by 10×, the Current drops by 10× — which slashes wasted heat by 10² = 100×! That's "
                 "why Nikola Tesla's Alternating Current (AC) won the 'War of the Currents'."),
                ("The 'Duck Curve' & Grid-Scale Storage",
                 'In sunny places with lots of solar panels, daytime electricity demand from traditional '
                 "plants dips down like a duck's belly — then spikes steeply like a duck's neck at sunset "
                 'right when everyone gets home, cooks dinner, and solar drops to zero! Giant '
                 'lithium-iron-phosphate (LFP) batteries and pumped-hydro reservoirs flatten that spike '
                 'cleanly.')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>⚡ Interactive City Power Grid &amp; Transmission Lab v2.0</h2>\n'
                          '    <p style="margin-bottom:10px">Test <strong>120 V vs. 230 kV</strong> '
                          'transmission losses, tap any station on the diagram to inspect it, trigger live '
                          'weather events, and hit <strong>▶️ Run 24h Day</strong> to survive a full '
                          'day/night cycle with real Battery charging &amp; low CO₂ for a ⭐ star!</p>\n'
                          '    <div class="game-controls">\n'
                          '      <button class="surprise-btn" type="button" id="grid-play-24h">▶️ Run 24h '
                          'Day</button>\n'
                          '      <button class="game-pill active" type="button" data-grid-time="noon">☀️ '
                          'Noon</button>\n'
                          '      <button class="game-pill" type="button" data-grid-time="evening">🌅 '
                          'Evening</button>\n'
                          '      <button class="game-pill" type="button" data-grid-time="night">🌙 '
                          'Night</button>\n'
                          '      <button class="mini-btn" type="button" id="grid-weather-btn">🌩️ Weather '
                          'Event</button>\n'
                          '    </div>\n'
                          '    <div class="game-controls">\n'
                          '      <span style="font-weight:bold;font-size:0.88rem">⚡ Line Voltage:</span>\n'
                          '      <button class="game-pill" type="button" data-grid-volt="120">🔥 120 V '
                          '(Hot!)</button>\n'
                          '      <button class="game-pill active" type="button" data-grid-volt="12000">⚡ 12 '
                          'kV</button>\n'
                          '      <button class="game-pill" type="button" data-grid-volt="230000">🗼 230 kV '
                          '(Best)</button>\n'
                          '    </div>\n'
                          '    <div style="text-align:center;margin:8px 0">\n'
                          '      <canvas id="grid-canvas" width="600" height="255" '
                          'style="max-width:100%;border:3px solid '
                          'var(--blue);border-radius:16px;cursor:pointer"></canvas>\n'
                          '    </div>\n'
                          '    <div id="grid-inspect" class="fact" '
                          'style="text-align:center;margin-bottom:8px;font-size:0.9rem">🔍 Tap Plants, '
                          'Step-Up Transformer, 230 kV Towers, Substation, or City Homes above to see how '
                          'each step works!</div>\n'
                          '    <div id="grid-hud" class="periodic-detail" '
                          'style="text-align:center;margin-bottom:8px"></div>\n'
                          '    <div class="mastery-grid" style="max-width:520px;margin:0 auto 10px">\n'
                          '      <label class="mastery-row"><span>☀️ Solar</span><input id="gr-solar" '
                          'type="range" min="0" max="100" value="20"><span id="gr-solar-v">20 '
                          'MW</span></label>\n'
                          '      <label class="mastery-row"><span>💨 Wind</span><input id="gr-wind" '
                          'type="range" min="0" max="100" value="15"><span id="gr-wind-v">10 '
                          'MW</span></label>\n'
                          '      <label class="mastery-row"><span>💧 Hydro / ⚛️</span><input id="gr-hydro" '
                          'type="range" min="0" max="100" value="30"><span id="gr-hydro-v">30 '
                          'MW</span></label>\n'
                          '      <label class="mastery-row"><span>🔥 Fossil Fuel</span><input id="gr-fossil" '
                          'type="range" min="0" max="120" value="75"><span id="gr-fossil-v">75 '
                          'MW</span></label>\n'
                          '    </div>\n'
                          '    <div class="quiz-score" id="grid-status" style="text-align:center" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/power-grid-sim.js"></script>\n'
                          '  </section>',
                  'js': ''}},
 {'slug': 'moon-phases-lab',
  'emoji': '🌘',
  'title': 'Moon Phases & Eclipses',
  'category': 'science',
  'tags': 'moon phases lunar solar eclipse blood moon corona orbit space astronomy simulator',
  'intro_emoji': '🌕',
  'intro_title': 'Why the Moon changes shape every night — and how eclipses happen!',
  'facts': ["🌕 The Moon doesn't make its own light — it shines like a giant mirror reflecting sunlight! Its "
            'phases change as we see different angles of its sunlit half during its 29.5-day orbit!',
            '🌑 A New Moon happens when the Moon is between Earth and the Sun — its sunlit side faces away '
            'from us!',
            '🌘 A TOTAL SOLAR ECLIPSE happens when the Moon lines up directly in front of the Sun: by an '
            'amazing cosmic coincidence, the Sun is 400× wider than the Moon AND 400× farther away, so they '
            'look the exact same size in our sky!',
            "🩸 During a Total Lunar Eclipse ('Blood Moon'), Earth's atmosphere bends red sunset light into "
            "Earth's shadow — painting the Full Moon coppery red!",
            "📐 Why don't we get eclipses every single month? Because the Moon's orbit is tilted about 5° "
            "compared to Earth's orbit, so most months its shadow misses Earth!"],
  'reveals': [("What does 'waxing' vs. 'waning' mean?",
               "'Waxing' means the lit part of the Moon is GROWING bigger toward Full Moon; 'Waning' means "
               'the lit part is SHRINKING back toward New Moon!'),
              ("Is there really a 'dark side of the Moon'?",
               "Not permanently! The Moon's 'far side' (facing away from Earth) gets just as much sunlight "
               'as the near side — during a New Moon, the far side is in full bright daylight!'),
              ('Why do we always see the same face of the Moon?',
               "Because the Moon is 'tidally locked': it spins once on its axis in the exact same time "
               '(~27.3 days) it takes to orbit Earth!')],
  'deep_dive': [('Umbra vs. Penumbra Shadows',
                 "During a solar eclipse, only observers inside the Moon's tiny central shadow cone (the "
                 'UMBRA, ~150 km wide) see Totality and the glowing solar corona. Everyone in the wider '
                 'outer shadow (the PENUMBRA) sees a partial crescent Sun!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🌘 Moon Phases &amp; Solar/Lunar Eclipse Simulator</h2>\n'
                          '    <div id="moon-hud" class="periodic-detail" '
                          'style="text-align:center;margin-bottom:6px;font-weight:700"></div>\n'
                          '    <div style="text-align:center;margin:6px 0">\n'
                          '      <canvas id="moon-canvas" width="660" height="310" '
                          'style="max-width:100%;border:3px solid '
                          'var(--blue);border-radius:16px;background:#060b18"></canvas>\n'
                          '    </div>\n'
                          '    <div class="mastery-grid" style="max-width:540px;margin:8px auto">\n'
                          '      <label class="mastery-row"><span id="moon-day-l">🌙 Lunar Cycle '
                          'Day:</span><input id="moon-day" type="range" min="0" max="29.5" step="0.1" '
                          'value="4"><span id="moon-day-v">4.0 / 29.5</span></label>\n'
                          '    </div>\n'
                          '    <div class="game-controls">\n'
                          '      <button class="game-pill" id="moon-play" type="button">▶️ Animate '
                          'Orbit</button>\n'
                          '      <button class="game-pill" id="moon-ecl" type="button">📐 Orbit Tilt: 5° '
                          '(Normal)</button>\n'
                          '      <button class="surprise-btn" id="moon-check" type="button">✅ Check '
                          'Challenge!</button>\n'
                          '    </div>\n'
                          '    <div class="fact" id="moon-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/moon-phases-lab.js"></script>\n'
                          '  </section>',
                  'js': ''}},
 {'slug': 'sound-waves-lab',
  'emoji': '🔊',
  'title': 'Sound Waves & Oscilloscope',
  'category': 'science',
  'tags': 'sound waves acoustics frequency hertz pitch amplitude oscilloscope interference beats physics',
  'intro_emoji': '〰️',
  'intro_title': 'See and hear the hidden math inside every sound wave!',
  'facts': ['〰️ Sound is an invisible pressure wave vibrating through air, water, or solid objects — in air, '
            'sound travels at about 343 metres per second (~1,235 km/h)!',
            '🎵 FREQUENCY (measured in Hertz, Hz) is how many waves vibrate every second: low frequencies '
            'like 110 Hz sound deep and bassy, while high frequencies like 880 Hz sound bright and squeaky!',
            '🔊 AMPLITUDE is the height of a sound wave: taller waves carry more energy and sound LOUDER!',
            '🎹 Doubling any frequency jumps up by exactly ONE MUSICAL OCTAVE — A4 is 440 Hz and A5 is 880 '
            'Hz!',
            '🌊 When two slightly different frequencies play together (like 440 Hz and 445 Hz), they take '
            "turns boosting and canceling each other — creating rhythmic 'wobbles' called ACOUSTIC BEATS!"],
  'reveals': [('Why do a flute and a retro video game sound different on the exact same note?',
               'Because of their WAVEFORM! A flute is close to a smooth Sine wave, while a retro NES synth '
               'uses a sharp-cornered Square wave packed with extra overtones (harmonics)!'),
              ("What sounds can dogs and bats hear that humans can't?",
               'Humans hear roughly 20 Hz to 20,000 Hz. Dogs hear up to 45,000 Hz, and bats use ultrasonic '
               'sonar squeaks above 100,000 Hz to hunt moths in the dark!'),
              ('Can sound travel through outer space?',
               'No! Sound waves need molecules to bump into each other. Since space is a near-vacuum, sound '
               'cannot travel there!')],
  'deep_dive': [('Constructive & Destructive Wave Interference',
                 'Noise-canceling headphones work using destructive interference: tiny microphones listen to '
                 'airplane engine noise, flip the sound wave upside-down (180° out of phase), and play the '
                 'inverted wave so the peaks and valleys cancel out to silence!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🔊 Sound Waves &amp; Live Oscilloscope Lab</h2>\n'
                          '    <div class="game-controls" id="snd-wf" style="margin-bottom:6px"></div>\n'
                          '    <div style="text-align:center;margin:6px 0">\n'
                          '      <canvas id="snd-canvas" width="640" height="260" '
                          'style="max-width:100%;border:3px solid '
                          'var(--green);border-radius:16px;background:#06111c"></canvas>\n'
                          '    </div>\n'
                          '    <div class="mastery-grid" style="max-width:540px;margin:8px auto">\n'
                          '      <label class="mastery-row"><span id="snd-freq-l">🎵 Frequency '
                          '(Pitch):</span><input id="snd-freq" type="range" min="110" max="880" step="2" '
                          'value="440"><span id="snd-freq-v">440 Hz (A4)</span></label>\n'
                          '      <label class="mastery-row"><span id="snd-amp-l">🔊 Amplitude '
                          '(Loudness):</span><input id="snd-amp" type="range" min="10" max="100" '
                          'value="50"><span id="snd-amp-v">50%</span></label>\n'
                          '    </div>\n'
                          '    <div class="game-controls">\n'
                          '      <button class="surprise-btn" id="snd-play" type="button">🔊 Play '
                          'Tone</button>\n'
                          '      <button class="game-pill" id="snd-w2" type="button">🌊 Add Wave #2 '
                          '(Beats)</button>\n'
                          '      <button class="game-pill" id="snd-ch" type="button">🎯 Match Mystery '
                          'Pitch!</button>\n'
                          '      <button class="surprise-btn" id="snd-check" type="button" '
                          'style="display:none">✅ Check Pitch Match!</button>\n'
                          '    </div>\n'
                          '    <div class="fact" id="snd-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/sound-waves-lab.js"></script>\n'
                          '  </section>',
                  'js': ''}}]
