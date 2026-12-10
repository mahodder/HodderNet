# HodderNet mini-sites for category: animals (11 sites)
# Single source of truth for this category — imported by content_data.py

SITES = [{'slug': 'farm-animals',
  'emoji': '🚜',
  'title': 'Farm Animals',
  'category': 'animals',
  'tags': 'farm cow pig sheep chicken horse tractor barn',
  'intro_title': 'Meet the animals',
  'facts': ['🐄 Cows are very friendly — they have best friends and get grumpy when they are separated!',
            '🐖 Pigs are super smart — smarter than most dogs — and they are very clean animals.',
            "🐑 A group of sheep is called a 'flock', and a baby sheep is called a lamb.",
            '🐓 Hens can recognise more than 100 different faces, including their own kids!',
            '🐎 Horses can sleep standing up because their legs have a special locking mechanism.',
            '🐐 Goats have rectangular pupils that give them almost 360-degree eyesight!'],
  'reveals': [('Why do chickens peck the ground?',
               'Chickens peck to explore the world — their beaks are like fingers! They swallow small stones '
               'to help grind up their food.'),
              ('How do cows say hello?',
               "Cows have regional 'accents' in their moos! Cows in different countries actually sound a "
               'little bit different.'),
              ('Do farm animals have feelings?',
               'Yes! Sheep feel scared or happy, pigs laugh and play, and cows enjoy being brushed like a '
               'giant hairbrush.')],
  'quiz': [('What do cows say?', ['Moo', 'Meow', 'Quack'], 0),
           ('What is a baby sheep called?', ['A calf', 'A lamb', 'A foal'], 1),
           ('Which animal has rectangular pupils?', ['Horse', 'Pig', 'Goat'], 2)],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🚜 Farmyard Care &amp; Soundboard</h2>\n'
                          '    <div class="game-controls" id="frm-grid" style="margin-bottom:8px"></div>\n'
                          '    <div class="fact" id="frm-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/farm-animals-lab.js"></script>\n'
                          '  </section>',
                  'js': ''}},
 {'slug': 'ocean-creatures',
  'emoji': '🐋',
  'title': 'Ocean Creatures',
  'category': 'animals',
  'tags': 'sea ocean whale dolphin shark fish turtle',
  'intro_title': 'Deep and wonderful sea friends',
  'facts': ['🐋 The blue whale is the biggest animal that has EVER lived — its heart alone is the size of a '
            'small car!',
            '🐬 Dolphins sleep with one half of their brain at a time, so they never fully stop breathing.',
            '🐙 An octopus has three hearts and blue blood!',
            '🐢 Sea turtles can live longer than 100 years and remember where they were born.',
            '🦈 Sharks existed before trees! They have swum the oceans for about 450 million years.',
            "🪼 A group of fish is called a 'school' — they swim in groups for protection."],
  'reveals': [('What do whales eat?',
               'Baleen whales eat tiny animals called krill — they gulp huge mouthfuls of water and strain '
               'out the food with plates in their mouths.'),
              ('Why do fish not get wet?',
               'Fish are covered in slimy scales that keep water off their skin and help them swim '
               'smoothly.'),
              ('How deep is the ocean?',
               'The deepest part, the Mariana Trench, is deeper than Mount Everest is tall. A submarine '
               "could sit at the bottom and Everest's peak would still be far away above!")],
  'quiz': [('What is the biggest animal in the world?', ['Elephant', 'Blue whale', 'Giraffe'], 1),
           ('How many hearts does an octopus have?', ['One', 'Two', 'Three'], 2),
           ('What do we call a group of fish?', ['A school', 'A herd', 'A flock'], 0)],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🪸 Coral Reef Builder &amp; Whale Call Synth</h2>\n'
                          '    <canvas id="ocn-canvas" width="560" height="220" '
                          'style="width:100%;max-width:560px;display:block;margin:0 auto '
                          '10px;border-radius:14px;border:2px solid var(--border)"></canvas>\n'
                          '    <div class="game-controls" id="ocn-add" style="margin-bottom:8px"></div>\n'
                          '    <div class="game-controls" id="ocn-calls" style="margin-bottom:8px"></div>\n'
                          '    <div class="fact" id="ocn-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/ocean-reef-lab.js"></script>\n'
                          '  </section>',
                  'js': ''},
  'deep_dive': [('Hydrothermal Vents & Chemosynthesis',
                 'Miles below sunlight, giant tube worms and yeti crabs thrive around 400°C volcanic '
                 "sea-floor vents using bacteria that turn hydrogen sulfide into food — proving life doesn't "
                 'even need sunlight!')]},
 {'slug': 'dinosaurs',
  'emoji': '🦖',
  'title': 'Dinosaurs',
  'category': 'animals',
  'tags': 'dino trex fossil jurassic stegosaurus triceratops',
  'intro_title': 'Stomping through time',
  'facts': ["🦖 The word 'dinosaur' means 'fearfully great lizard' — it was named in 1842.",
            '🦕 Brachiosaurus had a long neck and could eat leaves from trees taller than a house!',
            '🦴 Most dinosaurs laid eggs — some egg fossils were found with baby dinosaurs inside!',
            '🌋 Dinosaurs roamed Earth for about 165 million years — humans have only been here a tiny '
            'fraction of that time.',
            "🐦 Modern birds ARE dinosaurs! Scientists believe small feathered dinosaurs and today's birds "
            'are family.',
            '🔍 The first dinosaur fossil ever recognised was Iguanodon, found way back in 1822.'],
  'reveals': [('What did Triceratops eat?',
               'Triceratops was a plant-muncher! Its parrot-like beak was perfect for snipping ferns and '
               'tough plants.'),
              ('How big was a dinosaur?',
               'Some were longer than three tennis courts. Others, like Microraptor, were only the size of a '
               'crow!'),
              ('Why did the dinosaurs die out?',
               'About 66 million years ago a giant asteroid hit Earth. Dust in the sky made it cold and '
               'dark, and most dinosaurs vanished — but birds survived.')],
  'quiz': [("What does 'dinosaur' mean?", ['Fearfully great lizard', 'Giant bird', 'Old dragon'], 0),
           ('What did Triceratops eat?', ['Meat', 'Plants', 'Rocks'], 1),
           ("Which modern animal is a dinosaur's relative?", ['Frog', 'Snake', 'Bird'], 2),
           ('How long ago did the Chicxulub asteroid hit Earth?',
            ['About 66 million years ago', 'About 1 million years ago', 'About 10,000 years ago'],
            0)],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🦴 Fossil Dig Site &amp; Dinosaur Size Comparator</h2>\n'
                          '    <div class="game-controls" id="dino-btns" style="margin-bottom:8px"></div>\n'
                          '    <canvas id="dino-canvas" width="560" height="240" '
                          'style="width:100%;max-width:560px;display:block;margin:0 auto '
                          '10px;border-radius:14px;border:2px solid '
                          'var(--border);touch-action:none"></canvas>\n'
                          '    <div class="fact" id="dino-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/dinosaurs-fossil-lab.js"></script>\n'
                          '  </section>',
                  'js': ''},
  'deep_dive': [('Stegosaurus vs. T. rex Time Gap',
                 'Stegosaurus lived about 150 million years ago, and T. rex lived about 66 million years ago '
                 '— which means T. rex lived closer in time to US than to Stegosaurus!'),
                ('Iridium Clues in the Rock',
                 'Scientists proved an asteroid ended the dinosaur era by finding a thin worldwide layer of '
                 'iridium — a rare metal that is super common in asteroids!')]},
 {'slug': 'bugs',
  'emoji': '🐞',
  'title': 'Bugs & Insects',
  'category': 'animals',
  'tags': 'insects bug beetle butterfly bee ant spider',
  'intro_title': 'Six legs, lots of surprises',
  'facts': ['🦋 A caterpillar completely rebuilds itself inside a chrysalis and comes out a butterfly!',
            '🐜 Ants can carry up to 50 times their own body weight.',
            '🐝 A honeybee visits up to 5,000 flowers in one day — it even does a waggle dance to share '
            'directions!',
            '🪲 Beetles are the biggest animal group on Earth — there are more kinds of beetles than anything '
            'else.',
            '🦗 Grasshoppers taste food with their FEET!',
            "🕷️ Spiders aren't insects — they have eight legs, and insects only have six."],
  'reveals': [('Do insects sleep?', 'Yes! Fireflies actually flash their lights when they are dozing off.'),
              ('Why are ladybirds red and black?',
               "Bright colours are a 'keep away' sign — bugs think red and black means I might taste yucky!"),
              ("What is a dragonfly's superpower?",
               'Dragonflies fly backwards, upside down and hover — and they spot movement from every '
               'direction!')],
  'quiz': [('How many legs does an insect have?', ['Six', 'Eight', 'Four'], 0),
           ('Who can carry 50 times its body weight?', ['Spider', 'Ant', 'Butterfly'], 1),
           ('Who tastes with its feet?', ['Beetle', 'Bee', 'Grasshopper'], 2)],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🦋 Butterfly Metamorphosis Explorer</h2>\n'
                          '    <div class="game-controls" id="bug-stages" style="margin-bottom:8px"></div>\n'
                          '    <canvas id="bug-canvas" width="560" height="220" '
                          'style="width:100%;max-width:560px;display:block;margin:0 auto '
                          '10px;border-radius:14px;border:2px solid var(--border)"></canvas>\n'
                          '    <div class="fact" id="bug-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/bugs-metamorphosis-lab.js"></script>\n'
                          '  </section>',
                  'js': ''},
  'deep_dive': [('The Square-Cube Law (Why Ants Are So Strong)',
                 'Muscle strength scales with cross-sectional area (width²), while weight scales with volume '
                 '(width³). Shrinking down to ant-size makes strength-to-weight ratio skyrocket — if an ant '
                 'were elephant-sized, its legs would collapse!')]},
 {'slug': 'birds',
  'emoji': '🦅',
  'title': 'Amazing Birds',
  'category': 'animals',
  'tags': 'birds eagle owl penguin falcon feathers flight',
  'intro_title': 'Feathers, flight and amazing tricks',
  'facts': ['🦅 A peregrine falcon can dive faster than a race car — over 300 km/h!',
            '🐧 Emperor penguins propose with a pebble: the male finds a smooth, perfect stone as a gift.',
            '🦉 Owls swallow prey whole and later cough up a fluffy ball called a pellet.',
            '🐦 Hummingbirds are the only birds that fly backwards — their wings spin in a figure of eight!',
            '🦜 Parrots can learn hundreds of words and even understand what they mean.',
            "🪶 An ostrich's eye is bigger than its brain! Its long neck helps it see far across the "
            'savannah.'],
  'reveals': [("Why don't birds fall off branches when they sleep?",
               'Special tendons in their feet lock their toes around the branch automatically — no muscles '
               'needed!'),
              ('How high can birds fly?',
               'A bar-headed goose once flew over Mount Everest — 8,800 metres up, higher than most planes '
               'fly!'),
              ('Can all birds fly?',
               "No! Penguins, kiwis and ostriches can't fly, but they are brilliant swimmers or runners.")],
  'quiz': [('Which bird flies backwards?', ['Owl', 'Hummingbird', 'Eagle'], 1),
           ('What do male emperor penguins give their mate?', ['A fish', 'A pebble', 'A leaf'], 1),
           ('Which bird has an eye bigger than its brain?', ['Ostrich', 'Parrot', 'Penguin'], 0)],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🦅 Bird Beak &amp; Adaptation Matcher</h2>\n'
                          '    <div id="brd-prompt" class="periodic-detail" '
                          'style="text-align:center;font-weight:800;margin-bottom:10px"></div>\n'
                          '    <div class="game-controls" id="brd-choices" style="margin-bottom:8px"></div>\n'
                          '    <div class="fact" id="brd-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/birds-beak-lab.js"></script>\n'
                          '  </section>',
                  'js': ''},
  'deep_dive': [('Hollow Bones & One-Way Lungs',
                 'Flying birds have hollow bones reinforced with internal criss-cross struts (just like '
                 'airplane wings!) AND a super-efficient one-way air-sac lung system that lets geese fly '
                 'over Mount Everest!')]},
 {'slug': 'pets',
  'emoji': '🐶',
  'title': 'Pets & How They Think',
  'category': 'animals',
  'tags': 'pets dog cat hamster rabbit guinea pig care',
  'intro_title': 'Our fluffy housemate friends',
  'facts': ["🐶 A dog's nose is like a fingerprint — every nose has a different pattern of bumps!",
            "🐱 Cats sleep for 16–18 hours a day. That's why they're so good at napping!",
            "🐹 A hamster's cheeks are called 'cache pouches' — it stashes food there to carry home.",
            "🐰 Rabbits show happiness by 'binkying' — leaping and twisting in the air!",
            "🐕 Dogs wag their tails when they're excited — and they wag more to the RIGHT when they're "
            'happy.',
            "🐈 A cat's purr can even help heal bones — it vibrates at a special healing frequency."],
  'reveals': [('Can dogs see in colour?',
               'Not like we do — dogs see mostly blues and yellows, so their world is less colourful than '
               'yours!'),
              ('Why does a dog curl up in a ball?',
               "It's an old instinct — ancestors slept curled up to keep warm and protect their tummies."),
              ('Why do goldfish keep eating?',
               'Goldfish have no stomachs, so they nibble tiny bits almost constantly — they feel hungry '
               'often.')],
  'quiz': [('What is like a fingerprint for a dog?', ['Its ear', 'Its nose', 'Its paw'], 1),
           ('How do rabbits show happiness?', ['By binky-leaping', 'By sleeping', 'By growling'], 0),
           ("What helps a cat's bones heal?", ['Its whiskers', 'Its purr', 'Its tail'], 1)],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🐾 Dog &amp; Cat Body-Language Translator</h2>\n'
                          '    <div id="pet-prompt" class="periodic-detail" '
                          'style="text-align:center;font-weight:800;margin-bottom:10px"></div>\n'
                          '    <div class="game-controls" id="pet-choices" style="margin-bottom:8px"></div>\n'
                          '    <div class="fact" id="pet-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/pets-translator-lab.js"></script>\n'
                          '  </section>',
                  'js': ''}},
 {'slug': 'endangered',
  'emoji': '🐼',
  'title': 'Endangered Animals',
  'category': 'animals',
  'tags': 'endangered pandas tigers rhinos conservation save habitat',
  'intro_title': 'Friends who need our help',
  'facts': ['🐼 Giant pandas were almost lost forever, but breeding programmes helped bring their numbers '
            'back up — hope in action!',
            '🦏 White rhinos are the most numerous rhinos left in the wild — and they have wide, square lips '
            'for grazing.',
            '🐯 Only about 4,000 tigers remain in the wild — every one has its own stripes, like a '
            'fingerprint.',
            '🦧 Orangutans share 97% of our DNA — we are close cousins!',
            '🐘 African elephants live in family groups called herds, led by the oldest and wisest female.',
            "🌍 An animal becomes 'endangered' when there are so few left that they might disappear forever."],
  'reveals': [("What does 'extinct' mean?",
               'Extinct means the last one of its kind has died. The dodo bird went extinct in the 1600s — '
               'we only know it from pictures and bones.'),
              ('How can kids help endangered animals?',
               "By protecting habitats, not littering, and spreading the word — just like you're doing right "
               'now!'),
              ('Why are panda babies so tiny?',
               "A newborn panda is about the size of a stick of butter — roughly 1/900th of its mum's "
               'size!')],
  'quiz': [('Which animal is about the size of a stick of butter at birth?',
            ['Tiger', 'Panda', 'Elephant'],
            1),
           ('How much DNA do orangutans share with us?', ['97%', '50%', '10%'], 0),
           ("What does 'endangered' mean?",
            ['Very rare and needing protection', 'Very fast', 'Very hungry'],
            0)],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🌍 Wildlife Conservation Ranger Mission</h2>\n'
                          '    <div id="end-prompt" class="periodic-detail" '
                          'style="text-align:center;font-weight:800;margin-bottom:10px"></div>\n'
                          '    <div class="game-controls" id="end-choices" style="margin-bottom:8px"></div>\n'
                          '    <div class="fact" id="end-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/endangered-ranger-lab.js"></script>\n'
                          '  </section>',
                  'js': ''}},
 {'slug': 'sea-monsters',
  'emoji': '🦕',
  'title': 'Prehistoric Sea Monsters',
  'category': 'animals',
  'tags': 'prehistoric sea monsters mosasaur plesiosaur pliosaur ancient ocean',
  'intro_title': 'Creatures from the ancient deep',
  'facts': ['🦕 Mosasaurs were giant sea lizards — some grew longer than a school bus, over 15 metres!',
            '🐚 Ammonites were spiral-shelled animals related to modern squid, swimming the seas for 300 '
            'million years.',
            '🦈 Megalodon was a giant shark with teeth as big as your hand.',
            '🌊 Plesiosaurs had long necks and four flippers — like the Loch Ness Monster in real life!',
            "💎 These sea reptiles' fossils are now found on mountainsides, left behind by ancient shallow "
            'seas.',
            '🫧 Mosasaurs breathed air like dolphins and had to surface to breathe.'],
  'reveals': [('Was the Loch Ness Monster real?',
               'Probably a seal! But the famous 1933 photo showed something long and humped — scientists '
               'still debate it.'),
              ('What did mosasaurs eat?',
               'Almost anything! Fossils show them munching fish, smaller reptiles and even other '
               'mosasaurs.'),
              ('What happened to the sea monsters?',
               'About 66 million years ago, the same asteroid disaster that ended the dinosaurs wiped out '
               'the big sea reptiles too.')],
  'quiz': [('What kind of animal was a mosasaur?', ['A giant sea lizard', 'A whale', 'A shark'], 0),
           ("How big were megalodon's teeth?",
            ['About the size of your hand', 'Tiny', 'Bigger than a car'],
            0),
           ('What do plesiosaur fossils remind people of?', ['The Loch Ness Monster', 'Dragons', 'Cats'], 0)],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🦈 Prehistoric Sea Monsters Size Scale</h2>\n'
                          '    <div class="game-controls" id="sm-btns" style="margin-bottom:8px"></div>\n'
                          '    <canvas id="sm-canvas" width="560" height="215" '
                          'style="width:100%;max-width:560px;display:block;margin:0 auto '
                          '10px;border-radius:14px;border:2px solid var(--border)"></canvas>\n'
                          '    <div class="fact" id="sm-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/sea-monsters-lab.js"></script>\n'
                          '  </section>',
                  'js': ''}},
 {'slug': 'ecosystem-food-web',
  'emoji': '🌿',
  'title': 'Ecosystem & Food Web Lab',
  'category': 'animals',
  'tags': 'ecosystem food web animals nature wolves rabbits foxes grass seasons biology simulator',
  'intro_emoji': '🐺',
  'intro_title': 'How every plant, prey, and predator keeps nature in balance!',
  'facts': ['🌱 Every food web starts with PRODUCERS (plants & algae) that capture sunlight to make food '
            'through photosynthesis — without plants, no animal could survive!',
            '🐇 Herbivores like rabbits, deer, and caterpillars are PRIMARY CONSUMERS: they turn plant energy '
            'into animal energy, and they reproduce fast!',
            '🦊 Predators like foxes and owls are SECONDARY CONSUMERS that keep herbivore populations from '
            'eating every leaf in the forest!',
            '🐺 APEX PREDATORS like wolves and eagles sit at the top of the food web — even a small pack of '
            'wolves can protect an entire valley!',
            '🌊 In 1995, scientists reintroduced wolves to Yellowstone National Park. Fewer elk overgrazed '
            'the riverbanks, trees regrew, beavers returned, and the RIVERS actually changed course — a real '
            "'trophic cascade'!",
            "🍄 DECOMPOSERS like mushrooms, worms, and bacteria are nature's recycling crew: they break down "
            'dead leaves and animals back into rich soil for new plants!',
            "📉 Only about 10% of energy moves up each step of a food pyramid — that's why an ecosystem "
            'always has LOTS of grass, medium rabbits, fewer foxes, and only a handful of wolves!',
            '📈 Predator and prey populations naturally rise and fall in waves: more rabbits mean more foxes '
            'next season, which lowers rabbits, which then lowers foxes!'],
  'reveals': [('What happens if all the wolves disappear from a forest?',
               'Without apex predators, herbivores like rabbits or deer multiply out of control and eat '
               'almost all the grass and saplings — eventually starving themselves too!'),
              ("Why is a 'food web' a better name than a 'food chain'?",
               'Because most animals eat MORE than one thing! Foxes eat rabbits, mice, and berries, and '
               'wolves hunt both rabbits and foxes — linking everything into a criss-crossing web!'),
              ("What is a 'keystone species'?",
               'A species that holds an entire ecosystem together — like wolves in Yellowstone, sea otters '
               'in kelp forests, or bees pollinating wildflowers!'),
              ('How do droughts and winter freezes test an ecosystem?',
               'When grass stops growing during a drought or deep freeze, an ecosystem with too many '
               'herbivores crashes fast — while a balanced food web has enough reserves to bounce back!')],
  'deep_dive': [('The 10% Energy Rule (Trophic Pyramid)',
                 'When a rabbit eats 1,000 calories of grass, it uses about 900 calories just to stay warm, '
                 'hop around, and breathe — only about 100 calories (~10%) becomes new rabbit tissue '
                 'available to a fox. That physics limit explains why food webs rarely have more than 4 or 5 '
                 'levels!'),
                ('Lotka-Volterra Population Waves',
                 'Mathematicians Alfred Lotka and Vito Volterra discovered differential equations showing '
                 'why predator and prey numbers oscillate in repeating sine-like waves — exactly like the '
                 'live population graph running right below our meadow simulator!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🌿 Interactive Ecosystem &amp; Food Web Simulator</h2>\n'
                          '    <p style="text-align:center;margin-top:0">Balance Grass, Rabbits, Foxes &amp; '
                          'Wolves to survive all <strong>4 Seasons (120 Days)</strong> — including a Summer '
                          'Drought &amp; Winter Freeze! (Warning: the unbalanced starting meadow crashes if '
                          "you don't fix it!)</p>\n"
                          '    <div class="game-controls" style="margin-bottom:8px">\n'
                          '      <button class="game-pill active" id="eco-btn-run" type="button">▶️ Run '
                          '4-Season Challenge</button>\n'
                          '      <button class="game-pill" id="eco-btn-reset" type="button">↺ Reset '
                          'Unbalanced Start</button>\n'
                          '      <button class="game-pill" id="eco-btn-rain" type="button">🌧️ Rain '
                          'Boost</button>\n'
                          '      <button class="game-pill" id="eco-btn-drought" type="button">☀️ '
                          'Drought</button>\n'
                          '      <button class="game-pill" id="eco-btn-freeze" type="button">❄️ '
                          'Freeze</button>\n'
                          '    </div>\n'
                          '    <div '
                          'style="display:flex;justify-content:center;gap:14px;flex-wrap:wrap;font-weight:800;margin-bottom:6px">\n'
                          '      <span id="eco-stat-season">🌸 Spring</span>\n'
                          '      <span id="eco-stat-day">Day 0/120</span>\n'
                          '      <span id="eco-stat-biodiv">Biodiversity: 50%</span>\n'
                          '    </div>\n'
                          '    <div id="eco-banner" class="quiz-score" '
                          'style="text-align:center;margin-bottom:8px;padding:8px 12px;border-radius:12px" '
                          'aria-live="polite"></div>\n'
                          '    <div style="text-align:center;margin:6px 0">\n'
                          '      <canvas id="eco-canvas" width="680" height="240" '
                          'style="max-width:100%;border:3px solid '
                          'var(--green);border-radius:16px"></canvas>\n'
                          '    </div>\n'
                          '    <div style="text-align:center;margin:4px 0 8px">\n'
                          '      <canvas id="eco-chart" width="680" height="96" '
                          'style="max-width:100%;border-radius:12px;border:2px solid #334155"></canvas>\n'
                          '    </div>\n'
                          '    <div class="mastery-grid" style="max-width:540px;margin:0 auto 10px">\n'
                          '      <label class="mastery-row"><span>🌿 Grass</span><input id="eco-sl-grass" '
                          'type="range" min="0" max="100" value="45"><span '
                          'id="eco-val-grass">45%</span></label>\n'
                          '      <label class="mastery-row"><span>🐇 Rabbits</span><input id="eco-sl-rabbits" '
                          'type="range" min="0" max="80" value="58"><span '
                          'id="eco-val-rabbits">58</span></label>\n'
                          '      <label class="mastery-row"><span>🦊 Foxes</span><input id="eco-sl-foxes" '
                          'type="range" min="0" max="30" value="2"><span '
                          'id="eco-val-foxes">2</span></label>\n'
                          '      <label class="mastery-row"><span>🐺 Wolves</span><input id="eco-sl-wolves" '
                          'type="range" min="0" max="15" value="1"><span '
                          'id="eco-val-wolves">1</span></label>\n'
                          '    </div>\n'
                          '    <div class="game-controls" style="margin-bottom:6px">\n'
                          '      <button class="game-pill" type="button" data-eco-role="grass">🌿 '
                          'Producer</button>\n'
                          '      <button class="game-pill" type="button" data-eco-role="rabbits">🐇 '
                          'Herbivore</button>\n'
                          '      <button class="game-pill" type="button" data-eco-role="foxes">🦊 '
                          'Predator</button>\n'
                          '      <button class="game-pill" type="button" data-eco-role="wolves">🐺 '
                          'Apex</button>\n'
                          '    </div>\n'
                          '    <div id="eco-inspect" class="fact" '
                          'style="text-align:center;font-size:0.9rem">🔍 Tap any species above to see its '
                          'role in the Food Web!</div>\n'
                          '    <script src="../../assets/ecosystem-sim.js"></script>\n'
                          '  </section>',
                  'js': ''}},
 {'slug': 'ocean-depth-lab',
  'emoji': '🌊',
  'title': 'Ocean Depth & Deep-Sea Lab',
  'category': 'animals',
  'tags': 'ocean deep sea mariana trench submarine squid anglerfish bioluminescence pressure marine animals',
  'intro_emoji': '🦑',
  'intro_title': "Dive 11,000 metres down into Earth's mysterious deep ocean!",
  'facts': ['☀️ The Sunlight Zone (0–200 m) is where 90% of marine life lives because sunlight lets ocean '
            'plants and phytoplankton grow!',
            '🌅 Below 200 m is the Twilight Zone, where sunlight fades to deep blue and giant squid & '
            'lanternfish swim up every night to feed!',
            '🌑 Below 1,000 m is the Midnight Zone: ZERO sunlight ever reaches here, water is near-freezing '
            '(~2–4°C), and over 75% of deep-sea animals make their own glowing light (bioluminescence)!',
            '📏 Water pressure increases by 1 full atmosphere every 10 metres you dive — at the bottom of the '
            'Mariana Trench (~10,935 m), pressure is over 1,080 times sea level!',
            '🌋 Deep hydrothermal vents blast 350°C mineral-rich water out of the seafloor — giant tube worms '
            'thrive there using bacteria that eat chemicals instead of sunlight (chemosynthesis)!',
            '🐟 The Mariana Snailfish has been filmed swimming peacefully at 8,336 metres down — the deepest '
            'fish ever discovered!'],
  'reveals': [("Why don't deep-sea fish get squished by 1,000× ocean pressure?",
               "They don't have air-filled swim bladders or hollow lungs! Their bodies are filled with "
               'squishy water and special protective molecules (like TMAO) that balance the pressure inside '
               'and out!'),
              ('How do anglerfish glow in pitch-black water?',
               'Their dangling forehead lure is packed with millions of friendly bioluminescent bacteria '
               'that glow blue-green to attract curious prey!'),
              ('Is Mount Everest taller than the Mariana Trench is deep?',
               'Nope! If you dropped Mount Everest (8,849 m) into the Mariana Trench (10,935 m), its snowy '
               'peak would STILL be more than 2 kilometres underwater!')],
  'deep_dive': [('Chemosynthesis vs. Photosynthesis',
                 'On land and in shallow seas, life runs on sunlight (photosynthesis). At deep-sea '
                 'hydrothermal vents, zero sunlight exists — instead, specialized bacteria oxidize hydrogen '
                 "sulfide gas pouring out of Earth's crust to build food from scratch, proving life can "
                 'exist on dark ocean moons like Europa & Enceladus!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🌊 Deep-Sea Submersible &amp; Ocean Depth Explorer v2.0</h2>\n'
                          '    <div class="game-controls" id="oce-hulls" style="margin-bottom:6px"></div>\n'
                          '    <div class="game-controls" id="oce-zones" style="margin-bottom:6px"></div>\n'
                          '    <div id="oce-hud" class="periodic-detail" '
                          'style="text-align:center;margin-bottom:6px;font-weight:700"></div>\n'
                          '    <div style="text-align:center;margin:6px 0">\n'
                          '      <canvas id="oce-canvas" width="660" height="360" '
                          'style="max-width:100%;border:3px solid '
                          'var(--blue);border-radius:16px;cursor:pointer"></canvas>\n'
                          '    </div>\n'
                          '    <div class="mastery-grid" style="max-width:540px;margin:6px auto">\n'
                          '      <label class="mastery-row"><span id="oce-depth-lbl">🔽 Depth:</span><input '
                          'id="oce-depth" type="range" min="0" max="11000" step="20" value="45"><span '
                          'id="oce-depth-v">45 m</span></label>\n'
                          '    </div>\n'
                          '    <div class="game-controls">\n'
                          '      <button class="game-pill" id="oce-up" type="button">⬆️ Up</button>\n'
                          '      <button class="game-pill" id="oce-down" type="button">⬇️ Dive</button>\n'
                          '      <button class="game-pill active" id="oce-light" type="button">🔦 Spotlight: '
                          'ON</button>\n'
                          '      <button class="surprise-btn" id="oce-sonar" type="button">📡 Sonar '
                          'Ping</button>\n'
                          '      <button class="game-pill" id="oce-claw" type="button">🦾 Collect '
                          'Sample</button>\n'
                          '    </div>\n'
                          '    <div class="fact" id="oce-info" style="text-align:center;margin:8px 0" '
                          'aria-live="polite"></div>\n'
                          '    <div class="game-controls" id="oce-guide" style="margin-top:4px"></div>\n'
                          '    <script src="../../assets/ocean-depth-lab.js"></script>\n'
                          '  </section>',
                  'js': ''}},
 {'slug': 'dna-genetics-lab',
  'emoji': '🧬',
  'title': 'DNA & Creature Genetics',
  'category': 'animals',
  'tags': 'dna genetics genes punnett square heredity dominant recessive biology traits creature evolution',
  'intro_emoji': '🧬',
  'intro_title': 'How tiny genetic recipes decide wings, fur, eyes, and traits!',
  'facts': ['🧬 DNA (Deoxyribonucleic Acid) is the coiled double-helix instruction book inside almost every '
            'living cell — written using just 4 chemical letters: A, T, C, and G!',
            '👪 You inherit TWO copies of each gene (called alleles): one copy from Mom and one copy from '
            'Dad!',
            "💪 A DOMINANT allele (written as a capital letter like 'B') shows up even if you only inherit "
            "ONE copy — while a RECESSIVE allele (lowercase 'b') only shows up if you inherit TWO copies "
            "('bb')!",
            '📊 Scientist Reginald Punnett invented the 2×2 Punnett Square in 1905 to predict the exact '
            'probability (25%, 50%, 75%, or 100%) of traits in offspring!',
            '🍌 Amazing fact: Humans share about 99.9% of their DNA with every other human — and even about '
            '50–60% of our basic cell-building genes with bananas!'],
  'reveals': [('How can two blue creatures hatch a golden baby?',
               "If BOTH parents are heterozygous ('Bb'), each carries a hidden recessive gold allele ('b'). "
               "There is a 1-in-4 (25%) chance the baby inherits 'b' from both parents and hatches Golden "
               "('bb')!"),
              ('What is the difference between genotype and phenotype?',
               "GENOTYPE is the hidden letter code in your DNA (like 'Bb'). PHENOTYPE is the trait you "
               'actually see on the outside (like Blue fur)!'),
              ('Why did Gregor Mendel study 28,000 pea plants?',
               'In the 1860s, scientist Gregor Mendel carefully tracked tall vs. short and yellow vs. green '
               'pea plants — discovering the fundamental laws of dominant and recessive inheritance!')],
  'deep_dive': [('Base-Pairing & DNA Replication',
                 'Inside the DNA double helix, Adenine (A) always pairs with Thymine (T), and Cytosine (C) '
                 'always pairs with Guanine (G). Because each side is an exact mirror template of the other, '
                 'cells can unzip the helix and copy 3 billion base pairs accurately every time a cell '
                 'divides!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🧬 DNA &amp; Creature Genetics Punnett Lab</h2>\n'
                          '    <div class="game-controls" id="dna-missions" '
                          'style="margin-bottom:6px"></div>\n'
                          '    <div style="text-align:center;margin:6px 0">\n'
                          '      <canvas id="dna-canvas" width="640" height="290" '
                          'style="max-width:100%;border:3px solid '
                          'var(--green);border-radius:16px;background:#0f172a"></canvas>\n'
                          '    </div>\n'
                          '    <div '
                          'style="display:flex;justify-content:center;align-items:center;gap:8px;flex-wrap:wrap;margin:6px '
                          '0">\n'
                          '      <strong id="dna-p1-l">Parent 1 DNA:</strong>\n'
                          '      <div class="game-controls" id="dna-p1" style="margin:0"></div>\n'
                          '    </div>\n'
                          '    <div '
                          'style="display:flex;justify-content:center;align-items:center;gap:8px;flex-wrap:wrap;margin:6px '
                          '0">\n'
                          '      <strong id="dna-p2-l">Parent 2 DNA:</strong>\n'
                          '      <div class="game-controls" id="dna-p2" style="margin:0"></div>\n'
                          '    </div>\n'
                          '    <div class="game-controls" style="margin-top:6px">\n'
                          '      <button class="surprise-btn" id="dna-hatch" type="button">🥚 Hatch Baby '
                          'Creature!</button>\n'
                          '    </div>\n'
                          '    <div class="fact" id="dna-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/dna-genetics-lab.js"></script>\n'
                          '  </section>',
                  'js': ''}}]
