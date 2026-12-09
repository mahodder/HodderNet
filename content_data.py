# HodderNet content data — single source of truth rendered by build.py
CATEGORIES = [
    dict(id="builders", emoji="🧱", label="Building, Coding & Tech"),
    dict(id="science", emoji="🔬", label="Science, Space & Chemistry"),
    dict(id="history", emoji="🏛️", label="History & World"),
    dict(id="math", emoji="🔢", label="Math & Logic Games"),
    dict(id="animals", emoji="🦁", label="Animals & Nature"),
    dict(id="fun", emoji="🎨", label="Fun, Facts & Culture"),
    dict(id="people", emoji="💛", label="People & Feelings"),
]

SITES = []

SITES.append(dict(
    slug="farm-animals", emoji="🚜", title="Farm Animals",
    category='animals', tags='farm cow pig sheep chicken horse tractor barn',
    intro_title="Meet the animals",
    facts=[
        "🐄 Cows are very friendly — they have best friends and get grumpy when they are separated!",
        "🐖 Pigs are super smart — smarter than most dogs — and they are very clean animals.",
        "🐑 A group of sheep is called a 'flock', and a baby sheep is called a lamb.",
        "🐓 Hens can recognise more than 100 different faces, including their own kids!",
        "🐎 Horses can sleep standing up because their legs have a special locking mechanism.",
        "🐐 Goats have rectangular pupils that give them almost 360-degree eyesight!",
    ],
    reveals=[
        ("Why do chickens peck the ground?", "Chickens peck to explore the world — their beaks are like fingers! They swallow small stones to help grind up their food."),
        ("How do cows say hello?", "Cows have regional 'accents' in their moos! Cows in different countries actually sound a little bit different."),
        ("Do farm animals have feelings?", "Yes! Sheep feel scared or happy, pigs laugh and play, and cows enjoy being brushed like a giant hairbrush."),
    ],
    quiz=[
        ('What do cows say?', ['Moo', 'Meow', 'Quack'], 0),
        ('What is a baby sheep called?', ['A calf', 'A lamb', 'A foal'], 1),
        ('Which animal has rectangular pupils?', ['Horse', 'Pig', 'Goat'], 2),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🚜 Farmyard Care &amp; Soundboard</h2>
    <div class="game-controls" id="frm-grid" style="margin-bottom:8px"></div>
    <div class="fact" id="frm-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/farm-animals-lab.js"></script>
  </section>''',
        js=""
    ),
))

SITES.append(dict(
    slug="ocean-creatures", emoji="🐋", title="Ocean Creatures",
    category='animals', tags='sea ocean whale dolphin shark fish turtle',
    intro_title="Deep and wonderful sea friends",
    facts=[
        "🐋 The blue whale is the biggest animal that has EVER lived — its heart alone is the size of a small car!",
        "🐬 Dolphins sleep with one half of their brain at a time, so they never fully stop breathing.",
        "🐙 An octopus has three hearts and blue blood!",
        "🐢 Sea turtles can live longer than 100 years and remember where they were born.",
        "🦈 Sharks existed before trees! They have swum the oceans for about 450 million years.",
        "🪼 A group of fish is called a 'school' — they swim in groups for protection.",
    ],
    reveals=[
        ("What do whales eat?", "Baleen whales eat tiny animals called krill — they gulp huge mouthfuls of water and strain out the food with plates in their mouths."),
        ("Why do fish not get wet?", "Fish are covered in slimy scales that keep water off their skin and help them swim smoothly."),
        ("How deep is the ocean?", "The deepest part, the Mariana Trench, is deeper than Mount Everest is tall. A submarine could sit at the bottom and Everest's peak would still be far away above!"),
    ],
    quiz=[
        ('What is the biggest animal in the world?', ['Elephant', 'Blue whale', 'Giraffe'], 1),
        ('How many hearts does an octopus have?', ['One', 'Two', 'Three'], 2),
        ('What do we call a group of fish?', ['A school', 'A herd', 'A flock'], 0),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🪸 Coral Reef Builder &amp; Whale Call Synth</h2>
    <canvas id="ocn-canvas" width="560" height="220" style="width:100%;max-width:560px;display:block;margin:0 auto 10px;border-radius:14px;border:2px solid var(--border)"></canvas>
    <div class="game-controls" id="ocn-add" style="margin-bottom:8px"></div>
    <div class="game-controls" id="ocn-calls" style="margin-bottom:8px"></div>
    <div class="fact" id="ocn-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/ocean-reef-lab.js"></script>
  </section>''',
        js=""
    ),
    deep_dive=[
        ("Hydrothermal Vents & Chemosynthesis", "Miles below sunlight, giant tube worms and yeti crabs thrive around 400°C volcanic sea-floor vents using bacteria that turn hydrogen sulfide into food — proving life doesn't even need sunlight!"),
    ],
))
SITES.append(dict(
    slug="dinosaurs", emoji="🦖", title="Dinosaurs",
    category='animals', tags='dino trex fossil jurassic stegosaurus triceratops',
    intro_title="Stomping through time",
    facts=[
        "🦖 The word 'dinosaur' means 'fearfully great lizard' — it was named in 1842.",
        "🦕 Brachiosaurus had a long neck and could eat leaves from trees taller than a house!",
        "🦴 Most dinosaurs laid eggs — some egg fossils were found with baby dinosaurs inside!",
        "🌋 Dinosaurs roamed Earth for about 165 million years — humans have only been here a tiny fraction of that time.",
        "🐦 Modern birds ARE dinosaurs! Scientists believe small feathered dinosaurs and today's birds are family.",
        "🔍 The first dinosaur fossil ever recognised was Iguanodon, found way back in 1822.",
    ],
    reveals=[
        ("What did Triceratops eat?", "Triceratops was a plant-muncher! Its parrot-like beak was perfect for snipping ferns and tough plants."),
        ("How big was a dinosaur?", "Some were longer than three tennis courts. Others, like Microraptor, were only the size of a crow!"),
        ("Why did the dinosaurs die out?", "About 66 million years ago a giant asteroid hit Earth. Dust in the sky made it cold and dark, and most dinosaurs vanished — but birds survived."),
    ],
    quiz=[
        ("What does 'dinosaur' mean?", ['Fearfully great lizard', 'Giant bird', 'Old dragon'], 0),
        ('What did Triceratops eat?', ['Meat', 'Plants', 'Rocks'], 1),
        ("Which modern animal is a dinosaur's relative?", ['Frog', 'Snake', 'Bird'], 2),
        ('How long ago did the Chicxulub asteroid hit Earth?', ['About 66 million years ago', 'About 1 million years ago', 'About 10,000 years ago'], 0),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🦴 Fossil Dig Site &amp; Dinosaur Size Comparator</h2>
    <div class="game-controls" id="dino-btns" style="margin-bottom:8px"></div>
    <canvas id="dino-canvas" width="560" height="240" style="width:100%;max-width:560px;display:block;margin:0 auto 10px;border-radius:14px;border:2px solid var(--border);touch-action:none"></canvas>
    <div class="fact" id="dino-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/dinosaurs-fossil-lab.js"></script>
  </section>''',
        js=""
    ),
    deep_dive=[
        ("Stegosaurus vs. T. rex Time Gap", "Stegosaurus lived about 150 million years ago, and T. rex lived about 66 million years ago — which means T. rex lived closer in time to US than to Stegosaurus!"),
        ("Iridium Clues in the Rock", "Scientists proved an asteroid ended the dinosaur era by finding a thin worldwide layer of iridium — a rare metal that is super common in asteroids!"),
    ],
))

SITES.append(dict(
    slug="bugs", emoji="🐞", title="Bugs & Insects",
    category='animals', tags='insects bug beetle butterfly bee ant spider',
    intro_title="Six legs, lots of surprises",
    facts=[
        "🦋 A caterpillar completely rebuilds itself inside a chrysalis and comes out a butterfly!",
        "🐜 Ants can carry up to 50 times their own body weight.",
        "🐝 A honeybee visits up to 5,000 flowers in one day — it even does a waggle dance to share directions!",
        "🪲 Beetles are the biggest animal group on Earth — there are more kinds of beetles than anything else.",
        "🦗 Grasshoppers taste food with their FEET!",
        "🕷️ Spiders aren't insects — they have eight legs, and insects only have six.",
    ],
    reveals=[
        ("Do insects sleep?", "Yes! Fireflies actually flash their lights when they are dozing off."),
        ("Why are ladybirds red and black?", "Bright colours are a 'keep away' sign — bugs think red and black means I might taste yucky!"),
        ("What is a dragonfly's superpower?", "Dragonflies fly backwards, upside down and hover — and they spot movement from every direction!"),
    ],
    quiz=[
        ('How many legs does an insect have?', ['Six', 'Eight', 'Four'], 0),
        ('Who can carry 50 times its body weight?', ['Spider', 'Ant', 'Butterfly'], 1),
        ('Who tastes with its feet?', ['Beetle', 'Bee', 'Grasshopper'], 2),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🦋 Butterfly Metamorphosis Explorer</h2>
    <div class="game-controls" id="bug-stages" style="margin-bottom:8px"></div>
    <canvas id="bug-canvas" width="560" height="220" style="width:100%;max-width:560px;display:block;margin:0 auto 10px;border-radius:14px;border:2px solid var(--border)"></canvas>
    <div class="fact" id="bug-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/bugs-metamorphosis-lab.js"></script>
  </section>''',
        js=""
    ),
    deep_dive=[
        ("The Square-Cube Law (Why Ants Are So Strong)", "Muscle strength scales with cross-sectional area (width²), while weight scales with volume (width³). Shrinking down to ant-size makes strength-to-weight ratio skyrocket — if an ant were elephant-sized, its legs would collapse!"),
    ],
))
SITES.append(dict(
    slug="birds", emoji="🦅", title="Amazing Birds",
    category='animals', tags='birds eagle owl penguin falcon feathers flight',
    intro_title="Feathers, flight and amazing tricks",
    facts=[
        "🦅 A peregrine falcon can dive faster than a race car — over 300 km/h!",
        "🐧 Emperor penguins propose with a pebble: the male finds a smooth, perfect stone as a gift.",
        "🦉 Owls swallow prey whole and later cough up a fluffy ball called a pellet.",
        "🐦 Hummingbirds are the only birds that fly backwards — their wings spin in a figure of eight!",
        "🦜 Parrots can learn hundreds of words and even understand what they mean.",
        "🪶 An ostrich's eye is bigger than its brain! Its long neck helps it see far across the savannah.",
    ],
    reveals=[
        ("Why don't birds fall off branches when they sleep?", "Special tendons in their feet lock their toes around the branch automatically — no muscles needed!"),
        ("How high can birds fly?", "A bar-headed goose once flew over Mount Everest — 8,800 metres up, higher than most planes fly!"),
        ("Can all birds fly?", "No! Penguins, kiwis and ostriches can't fly, but they are brilliant swimmers or runners."),
    ],
    quiz=[
        ('Which bird flies backwards?', ['Owl', 'Hummingbird', 'Eagle'], 1),
        ('What do male emperor penguins give their mate?', ['A fish', 'A pebble', 'A leaf'], 1),
        ('Which bird has an eye bigger than its brain?', ['Ostrich', 'Parrot', 'Penguin'], 0),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🦅 Bird Beak &amp; Adaptation Matcher</h2>
    <div id="brd-prompt" class="periodic-detail" style="text-align:center;font-weight:800;margin-bottom:10px"></div>
    <div class="game-controls" id="brd-choices" style="margin-bottom:8px"></div>
    <div class="fact" id="brd-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/birds-beak-lab.js"></script>
  </section>''',
        js=""
    ),
    deep_dive=[
        ("Hollow Bones & One-Way Lungs", "Flying birds have hollow bones reinforced with internal criss-cross struts (just like airplane wings!) AND a super-efficient one-way air-sac lung system that lets geese fly over Mount Everest!"),
    ],
))

SITES.append(dict(
    slug="pets", emoji="🐶", title="Pets & How They Think",
    category='animals', tags='pets dog cat hamster rabbit guinea pig care',
    intro_title="Our fluffy housemate friends",
    facts=[
        "🐶 A dog's nose is like a fingerprint — every nose has a different pattern of bumps!",
        "🐱 Cats sleep for 16–18 hours a day. That's why they're so good at napping!",
        "🐹 A hamster's cheeks are called 'cache pouches' — it stashes food there to carry home.",
        "🐰 Rabbits show happiness by 'binkying' — leaping and twisting in the air!",
        "🐕 Dogs wag their tails when they're excited — and they wag more to the RIGHT when they're happy.",
        "🐈 A cat's purr can even help heal bones — it vibrates at a special healing frequency.",
    ],
    reveals=[
        ("Can dogs see in colour?", "Not like we do — dogs see mostly blues and yellows, so their world is less colourful than yours!"),
        ("Why does a dog curl up in a ball?", "It's an old instinct — ancestors slept curled up to keep warm and protect their tummies."),
        ("Why do goldfish keep eating?", "Goldfish have no stomachs, so they nibble tiny bits almost constantly — they feel hungry often."),
    ],
    quiz=[
        ('What is like a fingerprint for a dog?', ['Its ear', 'Its nose', 'Its paw'], 1),
        ('How do rabbits show happiness?', ['By binky-leaping', 'By sleeping', 'By growling'], 0),
        ("What helps a cat's bones heal?", ['Its whiskers', 'Its purr', 'Its tail'], 1),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🐾 Dog &amp; Cat Body-Language Translator</h2>
    <div id="pet-prompt" class="periodic-detail" style="text-align:center;font-weight:800;margin-bottom:10px"></div>
    <div class="game-controls" id="pet-choices" style="margin-bottom:8px"></div>
    <div class="fact" id="pet-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/pets-translator-lab.js"></script>
  </section>''',
        js=""
    ),
))
SITES.append(dict(
    slug="endangered", emoji="🐼", title="Endangered Animals",
    category='animals', tags='endangered pandas tigers rhinos conservation save habitat',
    intro_title="Friends who need our help",
    facts=[
        "🐼 Giant pandas were almost lost forever, but breeding programmes helped bring their numbers back up — hope in action!",
        "🦏 White rhinos are the most numerous rhinos left in the wild — and they have wide, square lips for grazing.",
        "🐯 Only about 4,000 tigers remain in the wild — every one has its own stripes, like a fingerprint.",
        "🦧 Orangutans share 97% of our DNA — we are close cousins!",
        "🐘 African elephants live in family groups called herds, led by the oldest and wisest female.",
        "🌍 An animal becomes 'endangered' when there are so few left that they might disappear forever.",
    ],
    reveals=[
        ("What does 'extinct' mean?", "Extinct means the last one of its kind has died. The dodo bird went extinct in the 1600s — we only know it from pictures and bones."),
        ("How can kids help endangered animals?", "By protecting habitats, not littering, and spreading the word — just like you're doing right now!"),
        ("Why are panda babies so tiny?", "A newborn panda is about the size of a stick of butter — roughly 1/900th of its mum's size!"),
    ],
    quiz=[
        ('Which animal is about the size of a stick of butter at birth?', ['Tiger', 'Panda', 'Elephant'], 1),
        ('How much DNA do orangutans share with us?', ['97%', '50%', '10%'], 0),
        ("What does 'endangered' mean?", ['Very rare and needing protection', 'Very fast', 'Very hungry'], 0),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🌍 Wildlife Conservation Ranger Mission</h2>
    <div id="end-prompt" class="periodic-detail" style="text-align:center;font-weight:800;margin-bottom:10px"></div>
    <div class="game-controls" id="end-choices" style="margin-bottom:8px"></div>
    <div class="fact" id="end-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/endangered-ranger-lab.js"></script>
  </section>''',
        js=""
    ),
))

SITES.append(dict(
    slug="sea-monsters", emoji="🦕", title="Prehistoric Sea Monsters",
    category='animals', tags='prehistoric sea monsters mosasaur plesiosaur pliosaur ancient ocean',
    intro_title="Creatures from the ancient deep",
    facts=[
        "🦕 Mosasaurs were giant sea lizards — some grew longer than a school bus, over 15 metres!",
        "🐚 Ammonites were spiral-shelled animals related to modern squid, swimming the seas for 300 million years.",
        "🦈 Megalodon was a giant shark with teeth as big as your hand.",
        "🌊 Plesiosaurs had long necks and four flippers — like the Loch Ness Monster in real life!",
        "💎 These sea reptiles' fossils are now found on mountainsides, left behind by ancient shallow seas.",
        "🫧 Mosasaurs breathed air like dolphins and had to surface to breathe.",
    ],
    reveals=[
        ("Was the Loch Ness Monster real?", "Probably a seal! But the famous 1933 photo showed something long and humped — scientists still debate it."),
        ("What did mosasaurs eat?", "Almost anything! Fossils show them munching fish, smaller reptiles and even other mosasaurs."),
        ("What happened to the sea monsters?", "About 66 million years ago, the same asteroid disaster that ended the dinosaurs wiped out the big sea reptiles too."),
    ],
    quiz=[
        ('What kind of animal was a mosasaur?', ['A giant sea lizard', 'A whale', 'A shark'], 0),
        ("How big were megalodon's teeth?", ['About the size of your hand', 'Tiny', 'Bigger than a car'], 0),
        ('What do plesiosaur fossils remind people of?', ['The Loch Ness Monster', 'Dragons', 'Cats'], 0),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🦈 Prehistoric Sea Monsters Size Scale</h2>
    <div class="game-controls" id="sm-btns" style="margin-bottom:8px"></div>
    <canvas id="sm-canvas" width="560" height="215" style="width:100%;max-width:560px;display:block;margin:0 auto 10px;border-radius:14px;border:2px solid var(--border)"></canvas>
    <div class="fact" id="sm-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/sea-monsters-lab.js"></script>
  </section>''',
        js=""
    ),
))
SITES.append(dict(
    slug="solar-system", emoji="🪐", title="The Solar System",
    category='science', tags='space planets sun moon mars jupiter rocket stars',
    intro_title="Our neighbourhood in space",
    facts=[
        "☀️ The Sun is so big that 1.3 million Earths could fit inside it!",
        "🪐 Jupiter is the biggest planet — it's a giant ball of gas with a storm called the Great Red Spot that has raged for hundreds of years.",
        "🌙 One day on Venus lasts longer than one year on Venus — it spins very slowly and backwards!",
        "🚀 Astronauts on the Moon had to bounce around because gravity there is much weaker than Earth's.",
        "❄️ There is a frozen dwarf planet called Pluto — and another dwarf planet called Eris that is even further away.",
        "🌟 Light from the Sun takes 8 minutes to reach Earth — but it travels at 300,000 kilometres per second!",
    ],
    reveals=[
        ("Why is Mars red?", "Mars is covered in rusty dust — iron rust gives the whole planet its reddish colour."),
        ("What is the Milky Way?", "Our galaxy! It contains hundreds of billions of stars, and our Sun is just one of them."),
        ("Could you weigh less on other planets?", "Yes! On Jupiter you would weigh 2.5 times more, but on the Moon only one-sixth of your Earth weight."),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🔭 Interactive Solar System Orrery v2.0</h2>
    <p style="text-align:center;margin:0 0 8px">Tap any planet on the canvas or bar to inspect it, calculate your <strong>Age &amp; Weight</strong> on other worlds, or play <strong>Planet Detective</strong> for a ⭐ star!</p>
    <div class="game-controls" id="orr-planets"></div>
    <div id="orr-quiz-box" class="quiz-score" style="display:none;text-align:center;margin:6px 0" aria-live="polite"></div>
    <div style="text-align:center;margin:8px 0">
      <canvas id="orr-canvas" width="640" height="410" style="max-width:100%;border:3px solid var(--blue);border-radius:16px;background:#070b1d;cursor:pointer"></canvas>
    </div>
    <div class="game-controls">
      <label style="font-weight:bold"><span id="orr-speed-lbl">⏱️ Time Warp:</span> <input id="orr-speed" type="range" min="0" max="6" step="0.5" value="2"></label>
      <button class="mini-btn" type="button" id="orr-pause">⏸️ Pause</button>
      <button class="game-pill" type="button" id="orr-quiz-btn">🔎 Planet Detective Challenge</button>
      <span id="orr-years" style="font-weight:700;font-size:0.9rem"></span>
    </div>
    <div class="fact" id="orr-info" style="text-align:center;margin:8px 0"></div>
    <div class="game-controls" style="margin:6px 0">
      <label style="font-weight:bold"><span id="orr-age-lbl">Your Earth Age:</span> <input id="orr-age" type="number" min="1" max="120" value="9" style="width:62px;padding:4px;border-radius:8px;border:2px solid var(--blue)"></label>
      <label style="font-weight:bold"><span id="orr-wt-lbl">Your Weight (kg):</span> <input id="orr-wt" type="number" min="5" max="200" value="30" style="width:66px;padding:4px;border-radius:8px;border:2px solid var(--blue)"></label>
    </div>
    <div class="periodic-detail" id="orr-calc" style="text-align:center;font-weight:700"></div>
    <script src="../../assets/solar-orrery-lab.js"></script>
  </section>''',
        js=""
    ),
    deep_dive=[
        ("Diamond Rain on Ice Giants", "Deep inside Uranus and Neptune, the pressure is so extreme that scientists think carbon atoms get crushed into literal diamonds that rain down toward the core!"),
        ("Why Space Is Completely Silent", "Sound needs air or matter to travel as vibration waves. Because space is a near-vacuum, even an exploding star would make zero sound if you floated nearby."),
    ],
))

SITES.append(dict(
    slug="weather", emoji="⛈️", title="Weather & Storms",
    category='science', tags='weather rain storm clouds snow rainbow tornado',
    intro_title="What makes the sky grumpy?",
    facts=[
        "⛈️ A single thunderstorm has enough energy to power a whole city for a day!",
        "🌈 A rainbow is actually a circle — we usually only see the top half because of where we stand.",
        "❄️ Snowflakes always have six sides, and no two are ever exactly the same.",
        "🌪️ A tornado can pick up a house and put it somewhere else entirely — scientists have followed one with radar!",
        "☁️ A cloud looks fluffy but it's actually made of billions of tiny water droplets packed together.",
        "⚡ Lightning is five times hotter than the surface of the Sun!",
    ],
    reveals=[
        ("How does rain happen?", "Water evaporates from lakes and oceans, rises, cools and forms clouds. When droplets bump together and get heavy, they fall as rain!"),
        ("Why does thunder rumble?", "Thunder is the sound of air rapidly heated by lightning. It rumbles because the sound bounces off clouds and hills."),
        ("What is the eye of a storm?", "A big hurricane has a calm, often clear centre called the eye — the wildest weather is in the ring around it."),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>⛈️ Weather, Lightning &amp; Storm Simulator</h2>
    <div class="game-controls" id="wx-missions" style="margin-bottom:8px"></div>
    <div style="text-align:center;margin:6px 0">
      <canvas id="wx-canvas" width="640" height="300" style="max-width:100%;border:3px solid var(--blue);border-radius:16px"></canvas>
    </div>
    <div class="mastery-grid" style="max-width:540px;margin:8px auto">
      <label class="mastery-row"><span id="wx-temp-l">🌡️ Air Temp:</span><input id="wx-temp" type="range" min="-15" max="40" value="22"><span id="wx-temp-v">22 °C</span></label>
      <label class="mastery-row"><span id="wx-hum-l">💧 Humidity:</span><input id="wx-hum" type="range" min="0" max="100" value="30"><span id="wx-hum-v">30%</span></label>
      <label class="mastery-row"><span id="wx-wind-l">💨 Wind Shear:</span><input id="wx-wind" type="range" min="0" max="120" value="15"><span id="wx-wind-v">15 km/h</span></label>
    </div>
    <div class="game-controls">
      <button class="surprise-btn" id="wx-bolt" type="button">⚡ Flash Lightning!</button>
    </div>
    <div class="fact" id="wx-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/weather-storm-lab.js"></script>
  </section>''',
        js=""
    ),
    deep_dive=[
        ("Why Hurricanes Spin Opposite Ways", "Earth's rotation creates the Coriolis Effect, twisting hurricanes counter-clockwise in the Northern Hemisphere and clockwise in the Southern Hemisphere — and preventing hurricanes from ever crossing the Equator!"),
    ],
))
SITES.append(dict(
    slug="human-body", emoji="🫀", title="The Human Body",
    category='science', tags='body bones brain heart senses health five',
    intro_title="The amazing machine that is YOU",
    facts=[
        "🫀 Your heart beats about 100,000 times a day without you ever having to ask it to.",
        "🦴 Babies are born with about 300 bones, but grown-ups have only 206 — some fuse together as you grow!",
        "🧠 Your brain uses about 20% of your energy, even while you sleep.",
        "👆 No two fingerprints are alike — even identical twins have different ones!",
        "👁️ Your eyes send messages to your brain faster than a blink of an eye.",
        "💪 Your bones are stronger than steel by weight!",
    ],
    reveals=[
        ("Why do we blush?", "When we feel embarrassed, blood vessels in our cheeks widen — that's the blush! It's automatic and we can't control it."),
        ("How do taste buds work?", "Taste buds detect sweet, salty, sour and bitter — but most of what we 'taste' is actually smell!"),
        ("What is a hiccup?", "A spasm of the diaphragm, the muscle under your lungs. Scientists don't fully know why we get them!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🫀 Interactive Human Body Systems Lab</h2>
    <div class="game-controls" id="hb-systems" style="margin-bottom:6px"></div>
    <div class="game-controls" id="hb-activity" style="margin-bottom:6px"></div>
    <div id="hb-hud" class="periodic-detail" style="text-align:center;margin-bottom:6px;font-weight:700"></div>
    <div style="text-align:center;margin:6px 0">
      <canvas id="hb-canvas" width="640" height="340" style="max-width:100%;border:3px solid var(--pink, #f06595);border-radius:16px;background:#0f172a"></canvas>
    </div>
    <div class="game-controls">
      <button class="surprise-btn" id="hb-doc-btn" type="button">🩺 Junior Doctor Quiz</button>
    </div>
    <div class="fact" id="hb-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/human-body-lab.js"></script>
  </section>''',
        js=""
    ),
    deep_dive=[
        ("Your Brain's Electrical Speed", "Your brain contains ~86 billion neurons connected by over 100 trillion synapses — firing electrical signals up to 400 km/h while running on only about 20 watts of power (less than a dim lightbulb)!"),
    ],
))

SITES.append(dict(
    slug="plants", emoji="🌱", title="Plants & Growing",
    category='science', tags='plants seeds growing flowers roots photosynthesis garden',
    intro_title="Quiet wonders that grow",
    facts=[
        "🌻 Young sunflowers follow the Sun across the sky — a behaviour called heliotropism.",
        "🌳 The oldest living tree is a bristlecone pine over 4,800 years old — alive when the pyramids were being built!",
        "🥜 Peanuts don't grow on trees — they grow UNDERGROUND!",
        "🎋 Bamboo grows nearly a metre in a single day — the fastest grower on Earth.",
        "🌱 A seed has been found that can still sprout after 30,000 years!",
        "🍎 Apples are relatives of roses, pears and almonds.",
    ],
    reveals=[
        ("How do plants 'eat'?", "Plants make their own food from sunlight, water and air — photosynthesis! They breathe out the oxygen we breathe in."),
        ("Why do plants bend towards light?", "A hormone called auxin makes the shaded side of the stem grow faster, so the plant bends towards the light."),
        ("What is a seed?", "A seed is like a lunchbox with a baby plant inside and packed food for the journey up to the sun."),
    ],
    quiz=[
        ('Where do peanuts grow?', ['Underground', 'On trees', 'In the sea'], 0),
        ('What is the fastest growing plant?', ['Bamboo', 'Sunflower', 'Rose'], 0),
        ('What do plants breathe out that we need?', ['Oxygen', 'Carbon dioxide', 'Nitrogen'], 0),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🌱 Photosynthesis &amp; Plant Growth Lab</h2>
    <canvas id="plt-canvas" width="560" height="250" style="width:100%;max-width:560px;display:block;margin:0 auto 10px;border-radius:14px;border:2px solid var(--border)"></canvas>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;margin-bottom:10px">
      <label style="font-weight:700"><span id="plt-sun-l">☀️ Sunlight</span>: <span id="plt-sun-v">70%</span><input id="plt-sun" type="range" min="0" max="100" value="70" style="width:100%"></label>
      <label style="font-weight:700"><span id="plt-wat-l">💧 Water</span>: <span id="plt-wat-v">65%</span><input id="plt-wat" type="range" min="0" max="100" value="65" style="width:100%"></label>
      <label style="font-weight:700"><span id="plt-co2-l">💨 CO₂ Air</span>: <span id="plt-co2-v">65%</span><input id="plt-co2" type="range" min="0" max="100" value="65" style="width:100%"></label>
    </div>
    <div class="game-controls" style="margin-bottom:8px"><button class="game-pill" id="plt-reset" type="button">🔄 Reset Seed</button></div>
    <div class="fact" id="plt-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/plants-growth-lab.js"></script>
  </section>''',
        js=""
    ),
    deep_dive=[
        ("The Wood Wide Web", "Underground forests are wired together by vast networks of mycorrhizal fungi connecting tree roots — mother trees actually pump extra carbon sugars to shaded baby seedlings through this fungal internet!"),
    ],
))

SITES.append(dict(
    slug="volcanoes", emoji="🌋", title="Volcanoes & Earthquakes",
    category='science', tags='volcano lava earthquake magma eruption rocks',
    intro_title="When the ground rumbles",
    facts=[
        "🌋 There are about 1,350 potentially active volcanoes on Earth, and around 50 erupt each year.",
        "🔥 Lava can be nearly 1,200°C — far hotter than any oven.",
        "🏝️ A new volcanic island called Surtsey rose out of the sea near Iceland in 1963 and kept growing!",
        "🌍 Earthquakes happen when giant slabs of rock underground grind past each other.",
        "⛰️ Mount Everest was once under the sea — its rocks contain sea-creature fossils!",
        "🌫️ Volcanic ash makes soil so rich that farmers love it.",
    ],
    reveals=[
        ("What is inside a volcano?", "A magma chamber! Hot melted rock is pushed up through a pipe — once it erupts, we call it lava."),
        ("Can you predict an earthquake?", "Not exactly — scientists can measure where stress builds up, but the exact moment is still a surprise."),
        ("Do volcanoes ever help?", "Yes! Ash makes farming soil rich, and old volcanoes leave behind cosy hot springs."),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🌋 Plate Tectonics, Volcano &amp; Seismograph Lab v2.0</h2>
    <div class="game-controls" style="margin-bottom:8px">
      <button class="game-pill active" id="volc-b-conv" type="button">⛰️ Convergent (Collide)</button>
      <button class="game-pill" id="volc-b-div" type="button">🌊 Divergent (Pull Apart)</button>
      <button class="game-pill" id="volc-b-trans" type="button">⚡ Transform (Slide Past)</button>
      <button class="surprise-btn" id="volc-go" type="button">🌍 Move Tectonic Plates!</button>
    </div>
    <div style="text-align:center;margin:6px 0">
      <canvas id="volc-canvas" width="640" height="270" style="max-width:100%;border:3px solid var(--blue);border-radius:16px"></canvas>
    </div>
    <div id="volc-mag" style="text-align:center;font-weight:800;font-size:0.9rem;margin:4px 0">Seismograph · Magnitude: M 0.4</div>
    <div style="text-align:center;margin:4px 0 8px">
      <canvas id="volc-seis" width="640" height="76" style="max-width:100%;border-radius:12px;border:2px solid #334155"></canvas>
    </div>
    <div class="fact" id="volc-info" style="text-align:center" aria-live="polite"></div>
    <script src="../../assets/volcano-tectonics-lab.js"></script>
  </section>''',
        js=""
    ),
    deep_dive=[
        ("Real-Life Obsidian!", "When silica-rich lava cools super fast — too fast for mineral crystals to form — it turns into real volcanic glass called obsidian. Unlike in Minecraft, real obsidian is super sharp (sharper than surgical steel!) and brittle, not blast-proof!"),
        ("Olympus Mons on Mars", "The biggest volcano in our Solar System isn't on Earth — it's Olympus Mons on Mars, nearly 3 times taller than Mount Everest!"),
    ],
))
SITES.append(dict(
    slug="colors-light", emoji="🌈", title="Colors & Light",
    category='science', tags='colors rainbow light prism red blue yellow',
    intro_title="The secret life of colour",
    facts=[
        "🌈 White light is secretly made of ALL the colours mixed together — a prism splits it back apart!",
        "🎨 When you mix red and yellow paint you get orange. Mix blue and yellow and you get green.",
        "👀 Our eyes have two kinds of colour cells: cones for colour and rods for low light — that's why we see better in dim rooms after a while.",
        "🔦 Sound travels slow — light travels FAST. Light zooms at 300,000 km every second.",
        "🖤 Black is not a colour — it's what happens when almost no light bounces back to your eyes.",
        "🌊 The ocean looks blue because water absorbs the red part of sunlight and reflects the blue back at us.",
    ],
    reveals=[
        ("What is a rainbow's real shape?", "A full circle! We only see the top half because the ground gets in the way."),
        ("Why do leaves change colour in autumn?", "In spring and summer, green chlorophyll hides other colours. When days get shorter, the green fades away and the yellows and oranges show through!"),
        ("Can you see sound?", "No — but you can feel it! Big bass speakers make your chest vibrate, and some people 'see' music when they hear it — a treat called synaesthesia."),
    ],
    deep_dive=[
        ("Additive Light (RGB) vs. Subtractive Paint (RYB/CMY)", "Paint absorbs light, so mixing all paints turns muddy brown. Screens EMIT light (Red, Green, Blue) — mixing 100% Red + 100% Green + 100% Blue light creates pure blinding WHITE!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🌈 Colors, Light &amp; Optical Prism Lab v2.0</h2>
    <div class="game-controls" style="margin-bottom:8px">
      <button class="game-pill active" id="clr-m-light" type="button">🔦 RGB Light (Additive)</button>
      <button class="game-pill" id="clr-m-paint" type="button">🎨 CMY Paint (Subtractive)</button>
      <button class="game-pill" id="clr-m-prism" type="button">🔺 Glass Prism Spectrum</button>
    </div>
    <div style="text-align:center;margin:6px 0">
      <canvas id="clr-canvas" width="620" height="290" style="max-width:100%;border:3px solid var(--purple);border-radius:16px"></canvas>
    </div>
    <div class="mastery-grid" style="max-width:520px;margin:8px auto">
      <label class="mastery-row"><span id="clr-l1">🔴 Red Light:</span><input id="clr-s1" type="range" min="0" max="255" value="255"><span id="clr-v1">100%</span></label>
      <label class="mastery-row" id="clr-r2"><span id="clr-l2">🟢 Green Light:</span><input id="clr-s2" type="range" min="0" max="255" value="255"><span id="clr-v2">100%</span></label>
      <label class="mastery-row" id="clr-r3"><span id="clr-l3">🔵 Blue Light:</span><input id="clr-s3" type="range" min="0" max="255" value="255"><span id="clr-v3">100%</span></label>
    </div>
    <div class="fact" id="clr-info" style="text-align:center" aria-live="polite"></div>
    <script src="../../assets/colors-light-lab.js"></script>
  </section>''',
        js=""
    ),
))

SITES.append(dict(
    slug="five-senses", emoji="👁️", title="The Five Senses",
    category='science', tags='senses sight hearing taste smell touch brain',
    intro_title="How your body explores the world",
    facts=[
        "👁️ Your eyes can tell apart millions of different colours!",
        "👂 Your inner ear controls your balance — that's why spinning around makes you dizzy and wobbly afterwards.",
        "👃 Smell is strongly linked to memory — a certain scent can instantly transport you back to years ago.",
        "👅 Your tongue has taste zones, but actually you can taste all flavours anywhere on your tongue.",
        "✋ Your skin is the biggest organ — it covers your whole body and can feel a single butterfly landing on you!",
        "🧠 Your brain stitches all five senses together into one picture of the world — try closing your eyes and you'll rely more on the others!",
    ],
    reveals=[
        ("Which sense is strongest?", "It differs for everyone! Some people are 'super-tasters', and some dogs have 300 million smell receptors — humans only have about 6 million."),
        ("Why do you get goosebumps?", "Tiny muscles pull each hair upright — an old reflex from when our furry ancestors fluffed up to look bigger and stay warm."),
        ("What is synaesthesia?", "A rare treat where one sense triggers another — like hearing colours or tasting words! About 4% of people have it."),
    ],
    quiz=[
        ('Which sense is linked most strongly to memory?', ['Sight', 'Smell', 'Hearing'], 1),
        ('What is the biggest organ of your body?', ['Your heart', 'Your skin', 'Your brain'], 1),
        ('What does your inner ear help with?', ['Balance', 'Taste', 'Colour'], 0),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>👁️ Five Senses &amp; Brain-Trick Experiment Lab (4 Stations!)</h2>
    <div class="game-controls" id="fs-tabs" style="margin-bottom:10px"></div>

    <!-- Station 1: Optical Illusions & Stroop -->
    <div id="fs-pane-0">
      <div class="game-controls" id="fs-ill-modes" style="margin-bottom:8px"></div>
      <div style="text-align:center;margin:6px 0">
        <canvas id="fs-ill-canvas" width="600" height="240" style="max-width:100%;border:3px solid var(--purple);border-radius:16px;background:#0f172a"></canvas>
      </div>
      <div id="fs-ill-sl-wrap" class="game-controls" style="margin:6px 0">
        <label style="font-weight:bold"><span id="fs-ill-sl-l">Adjust right side until both look EQUAL:</span> <input id="fs-ill-sl" type="range" min="90" max="210" value="130"></label>
        <button class="surprise-btn" id="fs-ill-reveal" type="button">👀 Reveal Truth!</button>
      </div>
      <div id="fs-stroop-wrap" style="display:none;text-align:center;margin:12px 0">
        <div id="fs-stroop-word" style="font-size:3rem;font-weight:900;letter-spacing:3px;margin-bottom:10px">BLUE</div>
        <div class="game-controls" id="fs-stroop-btns"></div>
      </div>
      <div class="fact" id="fs-ill-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    </div>

    <!-- Station 2: Sight vs Sound Reaction Timer -->
    <div id="fs-pane-1" style="display:none">
      <div class="game-controls" style="margin-bottom:10px">
        <button class="game-pill active" id="fs-rx-sight" type="button">👁️ Sight Flash Test</button>
        <button class="game-pill" id="fs-rx-sound" type="button">👂 Sound Beep Test</button>
      </div>
      <div style="text-align:center;margin:10px 0">
        <button id="fs-rx-pad" type="button" style="width:min(460px,95%);height:140px;font-size:1.45rem;font-weight:900;border-radius:18px;border:4px solid var(--blue);cursor:pointer;transition:background 0.08s">▶️ Start Reaction Test</button>
      </div>
      <div class="fact" id="fs-rx-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    </div>

    <!-- Station 3: Taste + Smell Flavor Mixer -->
    <div id="fs-pane-2" style="display:none">
      <div class="game-controls" id="fs-tastes" style="margin-bottom:8px"></div>
      <div class="game-controls" id="fs-aromas" style="margin-bottom:8px"></div>
      <div class="game-controls" style="margin-bottom:8px">
        <button class="surprise-btn" id="fs-plug" type="button">👃 Nose: OPEN (Smelling!)</button>
      </div>
      <div class="fact" id="fs-flav-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    </div>

    <!-- Station 4: Animal Super-Senses Vision -->
    <div id="fs-pane-3" style="display:none">
      <div class="game-controls" id="fs-ani-bar" style="margin-bottom:8px"></div>
      <div style="text-align:center;margin:6px 0">
        <canvas id="fs-ani-canvas" width="600" height="250" style="max-width:100%;border:3px solid var(--green);border-radius:16px"></canvas>
      </div>
      <div class="fact" id="fs-ani-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    </div>

    <script src="../../assets/five-senses-lab.js"></script>
  </section>''',
        js=""
    ),
))
SITES.append(dict(
    slug="ancient-egypt", emoji="🐫", title="Ancient Egypt",
    category='history', tags='egypt pharaoh pyramids mummy nile hieroglyphs',
    intro_title="Pharaohs, pyramids and secrets of the sand",
    facts=[
        "🔺 The Great Pyramid of Giza was the tallest building on Earth for almost 4,000 years — and it was built with about 2.3 million stone blocks!",
        "📜 Egyptians wrote with hieroglyphs — picture symbols painted on walls and pressed into papyrus reeds.",
        "🐈 Cats were loved in Egypt! Cutting off a cat's whiskers was even against the law because it was so sad for the family.",
        "👑 King Tutankhamun became pharaoh when he was only about 9 years old — and his golden mask is famous everywhere.",
        "🌊 The Nile River flooded every year, leaving rich black soil behind — that's why Egyptians built their civilisation right beside it.",
        "🦷 Egyptians used teeth made of gold and stone in their mummies — and they were among the first to use toothpaste-like pastes!",
    ],
    reveals=[
        ("Why were mummies wrapped in bandages?", "Egyptians believed the afterlife was real, so they preserved bodies carefully with hundreds of metres of linen bandages and charms between the layers."),
        ("How tall was the Great Pyramid when it was built?", "About 148 metres — as tall as a 45-storey building! It lost its pointy cap over centuries of wind and sand."),
        ("What did Egyptians use for paper?", "Papyrus! A reed that grew along the Nile, pressed and dried into sheets — the word 'paper' comes from it."),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🏺 Hieroglyph Cartouche Writer</h2>
    <div style="text-align:center;margin-bottom:10px">
      <input id="egy-input" type="text" maxlength="10" value="PHARAOH" aria-label="Your name in hieroglyphs" style="font-size:1.1rem;font-weight:800;padding:8px 14px;border-radius:10px;border:2px solid var(--border);text-align:center;max-width:260px">
    </div>
    <canvas id="egy-canvas" width="560" height="200" style="width:100%;max-width:560px;display:block;margin:0 auto 10px;border-radius:14px;border:2px solid var(--border)"></canvas>
    <div class="fact" id="egy-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/egypt-hieroglyphs-lab.js"></script>
  </section>''',
        js=""
    ),
    quiz=[
        ("How many stone blocks are in the Great Pyramid?", ["About 2.3 million", "About 100", "About one thousand"], 0),
        ("What river did civilisation grow beside?", ["The Nile", "The Amazon", "The Thames"], 0),
        ("What were Egyptian picture symbols called?", ["Hieroglyphs", "Runes", "Braille"], 0),
    ],
    deep_dive=[
        ("Cleopatra & The Timeline Twist", "Ancient Egypt lasted SO long that Queen Cleopatra (who lived around 50 BCE) lived closer in time to the invention of the iPhone and Moon landing than to the building of the Great Pyramid (around 2560 BCE)!"),
        ("The Rosetta Stone Key", "For over 1,400 years nobody could read hieroglyphs — until soldiers found the Rosetta Stone in 1799 with the same message carved in three scripts, letting Jean-François Champollion crack the code in 1822."),
    ],
))

SITES.append(dict(
    slug="ancient-rome", emoji="🏛️", title="Ancient Rome",
    category='history', tags='rome gladiators colosseum emperor roman aqueduct',
    intro_title="Gladiators, emperors and a city of marble",
    facts=[
        "🏟️ The Colosseum could hold around 50,000 spectators — and the fights happened in the morning so people could go home by lunchtime!",
        "🛣️ The Romans built roads that lasted centuries — many of Britain's roads still follow the old Roman ones.",
        "🍕 Romans even had fast food! They ate food from street stalls and 'thermopolia' — like ancient takeaways.",
        "🏗️ Roman concrete is so good that parts of Roman harbours are still hard after 2,000 years underwater.",
        "⚔️ Gladiators weren't always fighters — some were slaves, some were prisoners, and some actually CHOSE to fight because they were famous stars!",
        "🧄 Roman soldiers were sometimes paid in salt — that's where the phrase 'not worth salt' comes from... well, nearly!",
    ],
    reveals=[
        ("Why did the Roman Empire fall?", "It got too big to govern, had lots of emperors arguing, and invasions came from all sides. It faded away slowly over hundreds of years."),
        ("What did Romans wash with?", "Bath houses! Public baths were the social hub — like a gym, cinema and lounge all in one building."),
        ("Did Romans use numbers we recognise?", "They used our numbers — but no zero! They managed fine with I, V, X and L: XIV is 14 in Roman numerals."),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🏛️ Roman Numeral Converter</h2>
    <div style="text-align:center;margin-bottom:10px">
      <input id="rom-num" type="number" min="1" max="3999" value="2026" aria-label="Number to convert" style="font-size:1.1rem;font-weight:800;padding:8px 14px;border-radius:10px;border:2px solid var(--border);text-align:center;width:140px">
    </div>
    <div id="rom-out" class="periodic-detail" style="text-align:center;font-size:1.6rem;font-weight:900;margin-bottom:10px"></div>
    <div class="game-controls" id="rom-btns" style="margin-bottom:8px"></div>
    <div class="fact" id="rom-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/rome-numerals-lab.js"></script>
  </section>''',
        js=""
    ),
    quiz=[
        ("How many people could the Colosseum hold?", ["About 50,000", "About 10", "About 5 million"], 0),
        ("What number is XIV?", ["14", "41", "24"], 0),
        ("Where did Romans eat takeaway food?", ["At thermopolia stalls", "At home", "In the Colosseum"], 0),
    ],
    deep_dive=[
        ("Self-Healing Roman Concrete", "Scientists recently discovered why Roman concrete lasts 2,000 years: Romans mixed hot quicklime with volcanic ash, leaving tiny white 'lime clasts' that dissolve in rainwater and automatically seal cracks!"),
        ("Gravity-Powered Aqueducts", "Roman aqueducts carried fresh water up to 90 km into cities using ZERO electric pumps — just a super precise gentle downward slope of a few centimetres per hundred metres."),
    ],
))
SITES.append(dict(
    slug="knights-castles", emoji="🏰", title="Knights & Castles",
    category='history', tags='knights castles medieval queens kings armour',
    intro_title="Stone walls and shining armour",
    facts=[
        "🛡️ A knight's armour was so heavy that helping him up onto his horse took two servants and a pulley!",
        "🏰 Castles had moats — but moats weren't always full of water. A dry, deep ditch worked just as well.",
        "🗝️ The drawbridge let defenders raise a bridge to cross the moat — and drop it to trap enemies outside.",
        "👑 Knights had to train from age 7: as a page, then a squire, and finally they were 'knighted' in a ceremony.",
        "🏹 The longbow could fire arrows over 200 metres — further than most knights could throw a spear!",
        "🔔 A castle's strongest room was the keep — the tower in the middle where the lord and lady lived.",
    ],
    reveals=[
        ("What did people do for fun at a castle?", "Jousting tournaments, feasts with plenty of music, and chess! Rich ladies also enjoyed board games and embroidery."),
        ("Why were castles built on hills?", "Being high up made them hard to attack — attackers had to climb uphill while defenders rained arrows down on them."),
        ("What is a siege?", "An army surrounds a castle and waits it out, cutting off food until the people inside give up. Smart generals knew patience won sieges!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🛡️ Coat of Arms Shield Designer</h2>
    <canvas id="knt-canvas" width="560" height="220" style="width:100%;max-width:560px;display:block;margin:0 auto 10px;border-radius:14px;border:2px solid var(--border)"></canvas>
    <div class="game-controls" id="knt-ctrls" style="margin-bottom:8px"></div>
    <div class="fact" id="knt-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/knights-shield-lab.js"></script>
  </section>''',
        js=""
    ),
    quiz=[
        ("How old did boys start knight training?", ["Age 7", "Age 30", "Age 16"], 0),
        ("What was the strongest room in a castle?", ["The keep", "The kitchen", "The dungeon"], 0),
        ("What was a dry ditch around a castle called?", ["A moat", "A drawbridge", "A tunnel"], 0),
    ],
    deep_dive=[
        ("Spiral Staircase Engineering", "Medieval castles deliberately built spiral staircases curving clockwise going UP — giving right-handed defenders at the top plenty of room to swing, while attackers climbing up had their sword arms cramped against the central pillar!"),
    ],
))

SITES.append(dict(
    slug="vikings", emoji="⚔️", title="The Viking Age",
    category='history', tags='vikings ships norse raiders legends horns',
    intro_title="Seafarers from the north",
    facts=[
        "⛵ Viking longships were so fast and shallow that they could sail UP rivers and land right on a beach.",
        "🧢 Vikings probably didn't wear horned helmets — that image came from 19th-century opera costumes!",
        "🗺️ Vikings reached America nearly 500 years before Christopher Columbus — their sagas tell of a land called Vinland.",
        "✍️ Vikings wrote runestones — stone monuments with messages carved in secret-looking runes.",
        "🏔️ Viking homes were often built with turf roofs, which kept families warm through icy winters.",
        "⚖️ Viking women had more rights than in many other places of the time — they could own land and divorce!",
    ],
    reveals=[
        ("Which English words come from the Vikings?", "Lots of everyday words! 'Sky', 'window', 'egg', 'cake', and even 'Thursday' (named after Thor, the Norse god of thunder) all come from Old Norse!"),
        ("How did Vikings navigate without maps?", "They watched the sun, stars, waves and even the behaviour of birds — and they told each other stories called sagas to remember the routes."),
        ("Were all Vikings raiders?", "No! Many were farmers, traders and explorers who sailed the frozen northern seas looking for new land and goods."),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🪓 Viking Rune Stone Carver</h2>
    <div style="text-align:center;margin-bottom:10px">
      <input id="vik-input" type="text" maxlength="12" value="VIKING" aria-label="Text to carve in runes" style="font-size:1.1rem;font-weight:800;padding:8px 14px;border-radius:10px;border:2px solid var(--border);text-align:center;max-width:260px">
    </div>
    <canvas id="vik-canvas" width="560" height="205" style="width:100%;max-width:560px;display:block;margin:0 auto 10px;border-radius:14px;border:2px solid var(--border)"></canvas>
    <div class="fact" id="vik-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/vikings-runes-lab.js"></script>
  </section>''',
        js=""
    ),
    quiz=[
        ("Did Vikings wear horned helmets?", ["No, that came from opera!", "Yes, always", "Only kings"], 0),
        ("What were Viking stories called?", ["Sagas", "Fables", "Myths"], 0),
        ("Which land did Vikings reach first?", ["America (Vinland)", "Australia", "Japan"], 0),
    ],
    deep_dive=[
        ("Sunstones & Polarized Light", "Viking sagas mention a magical 'sunstone' for finding the Sun on cloudy days. Scientists think it was real Iceland spar (calcite crystal), which splits polarized sunlight so sailors could locate the Sun even through fog!"),
        ("Bluetooth Is Named After a Viking King", "The Bluetooth wireless logo is actually a combination of two Norse runes (ᚼ + ᛒ) — the initials of King Harald 'Bluetooth' Gormsson, who united Denmark and Norway!"),
    ],
))
SITES.append(dict(
    slug="world-flags", emoji="🚩", title="World Flags Quiz",
    category='history', tags='flags countries geography match game world',
    intro_title="Every flag has a story",
    facts=[
        "🇯🇵 Japan's flag is called the Nisshoki — it means 'sun origin'. Japan is known as the Land of the Rising Sun!",
        "🇨🇭 Switzerland's flag is a perfect square — and it's one of only two square national flags in the world (the other is Vatican City).",
        "🇨🇦 The maple leaf on Canada's flag was chosen because maple leaves are a symbol of Canada.",
        "🇧🇷 Brazil's flag has 27 stars — one for each state of Brazil, arranged like the night sky over Rio on a special day in 1889.",
        "🇳🇵 Nepal's flag is the only one that isn't rectangular — it's made of two triangles joined together!",
        "🇦🇺 Australia's flag includes the Southern Cross constellation in the top corner.",
    ],
    reveals=[
        ("What does the Union Jack mean?", "It mixes the crosses of three patron saints — England, Scotland and Ireland — into one flag for the United Kingdom."),
        ("Why is Switzerland's flag square?", "Swiss regiments used square flags in battle, and the square shape was kept because it became beloved."),
        ("What do colours on flags mean?", "Often they don't mean much officially — but red is often bravery, blue is freedom, green is hope, and white is peace in many designs."),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🚩 Endless 32-Flag World Challenge</h2>
    <p style="margin-bottom:10px">Guess which country belongs to each flag! Get <strong>8 right</strong> to earn a ⭐ star!</p>
    <div id="flag-emoji" style="font-size:4.5rem;text-align:center;line-height:1.2;margin:8px 0"></div>
    <p id="flag-hint" style="text-align:center;font-weight:bold;color:var(--blue-dark);margin-bottom:12px"></p>
    <div class="quiz-opts" id="flag-opts" style="justify-content:center"></div>
    <div class="quiz-score" id="flag-score" style="text-align:center;margin-top:12px" aria-live="polite">Score: 0 · Streak: 0</div>
  </section>''',
        js='''(function(){
  var flags=[
    ["🇯🇵","Japan","Asia"],["🇨🇭","Switzerland","Europe"],["🇨🇦","Canada","North America"],["🇧🇷","Brazil","South America"],
    ["🇳🇵","Nepal","Asia"],["🇦🇺","Australia","Oceania"],["🇬🇧","United Kingdom","Europe"],["🇺🇸","United States","North America"],
    ["🇫🇷","France","Europe"],["🇩🇪","Germany","Europe"],["🇮🇹","Italy","Europe"],["🇪🇸","Spain","Europe"],
    ["🇲🇽","Mexico","North America"],["🇦🇷","Argentina","South America"],["🇪🇬","Egypt","Africa"],["🇿🇦","South Africa","Africa"],
    ["🇰🇪","Kenya","Africa"],["🇮🇳","India","Asia"],["🇨🇳","China","Asia"],["🇰🇷","South Korea","Asia"],
    ["🇳🇿","New Zealand","Oceania"],["🇳🇴","Norway","Europe"],["🇸🇪","Sweden","Europe"],["🇬🇷","Greece","Europe"],
    ["🇹🇷","Turkey","Europe / Asia"],["🇵🇪","Peru","South America"],["🇨🇱","Chile","South America"],["🇮🇸","Iceland","Europe"],
    ["🇮🇪","Ireland","Europe"],["🇵🇹","Portugal","Europe"],["🇹🇭","Thailand","Asia"],["🇲🇦","Morocco","Africa"]
  ];
  var fEl=document.getElementById("flag-emoji"),hEl=document.getElementById("flag-hint");
  var oEl=document.getElementById("flag-opts"),sEl=document.getElementById("flag-score");
  var score=0,streak=0,best=0,last=-1,busy=false;
  function next(){
    busy=false;
    var i;
    do{i=Math.floor(Math.random()*flags.length);}while(i===last);
    last=i;
    var ans=flags[i];
    fEl.textContent=ans[0];
    hEl.textContent="Continent hint: "+ans[2];
    var choices=[ans];
    while(choices.length<4){
      var cand=flags[Math.floor(Math.random()*flags.length)];
      if(choices.indexOf(cand)===-1)choices.push(cand);
    }
    choices.sort(function(){return Math.random()-0.5;});
    oEl.innerHTML="";
    choices.forEach(function(ch){
      var b=document.createElement("button");
      b.type="button";b.className="quiz-opt";b.textContent=ch[1];
      b.addEventListener("click",function(){
        if(busy)return;busy=true;
        oEl.querySelectorAll(".quiz-opt").forEach(function(x){
          x.disabled=true;
          if(x.textContent===ans[1])x.classList.add("correct");
        });
        if(ch[1]===ans[1]){
          score++;streak++;if(streak>best)best=streak;
          var extra="";
          if(score===8&&window.HodderNet){window.HodderNet.markStar("world-flags");window.HodderNet.celebrate();extra=" 🌟 Star earned!";}
          sEl.textContent="✅ Correct! "+ans[0]+" "+ans[1]+" · Score: "+score+" · Streak: "+streak+" (Best: "+best+")"+extra;
        }else{
          b.classList.add("wrong");streak=0;
          sEl.textContent="😅 That was "+ans[0]+" "+ans[1]+"! Score: "+score+" (Best streak: "+best+")";
        }
        setTimeout(next,1100);
      });
      oEl.appendChild(b);
    });
  }
  next();
})();'''
    ),
    deep_dive=[
        ("Why Almost No Flags Use Purple", "Until 1856, purple dye ('Tyrian purple') had to be extracted from tens of thousands of tiny Mediterranean sea snails — making it more expensive than gold! Only two national flags (Dominica and Nicaragua) include purple today."),
    ],
))

SITES.append(dict(
    slug="inventors", emoji="💡", title="Famous Inventors",
    category='history', tags='inventors invention lightbulb telephone steam engine',
    intro_title="People who changed the world",
    facts=[
        "💡 Thomas Edison tested thousands of materials before the lightbulb worked — but he said he never failed, just found 10,000 ways that didn't work.",
        "📞 The first telephone call ever made was: 'Mr Watson, come here — I want to see you!'",
        "🚂 George Stephenson built the 'Rocket' steam locomotive, which won a famous race and proved trains could go fast.",
        "🧖 Margaret Knight invented a machine that could cut and fold paper bags — she patented it while hiding her invention from a factory that didn't want women inventing things!",
        "⌨️ The QWERTY keyboard was designed to slow typists down slightly so keys wouldn't jam on early typewriters.",
        "🚗 The first 'joyriding' happened in 1895 — before cars, people rode electric taxis for fun in New York.",
    ],
    reveals=[
        ("What did the Wright brothers do?", "They were bike mechanics who built the first powered aeroplane to fly, and they filmed their first flight at Kitty Hawk in 1903 — it lasted only 12 seconds!"),
        ("Who invented the microwave?", "An engineer named Percy Spencer discovered it by accident when a chocolate bar in his pocket melted while he was testing radar equipment!"),
        ("What is a patent?", "A patent is an official document that says an invention belongs to its inventor for a number of years — like a special licence."),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>💡 Famous Inventors Workshop Matcher</h2>
    <div id="inv-prompt" class="periodic-detail" style="text-align:center;font-weight:800;margin-bottom:10px"></div>
    <div class="game-controls" id="inv-choices" style="margin-bottom:8px"></div>
    <div class="fact" id="inv-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/inventors-match-lab.js"></script>
  </section>''',
        js=""
    ),
    quiz=[
        ("What did the first telephone call say?", ["Hello?", "Mr Watson, come here!", "Goodbye"], 1),
        ("What did Edison say about his failed bulb tests?", ["He found 10,000 ways that didn't work", "He gave up", "He never tested anything"], 0),
        ("Why was QWERTY designed?", ["To slow typists so keys wouldn't jam", "To be hard to type", "By accident"], 0),
    ],
    deep_dive=[
        ("Ada Lovelace: The First Computer Programmer", "In 1843 — over 100 years before electronic computers existed — mathematician Ada Lovelace wrote the first algorithm designed for Charles Babbage's mechanical Analytical Engine, and predicted computers would one day create music and art!"),
        ("Marie Curie's Two Nobel Prizes", "Marie Curie discovered the elements polonium and radium and became the first person ever to win TWO Nobel Prizes — in two different sciences (Physics AND Chemistry)!"),
    ],
))

SITES.append(dict(
    slug="explorers", emoji="🧭", title="Early Explorers",
    category='history', tags='explorers ships sailing discovery maps voyage',
    intro_title="Sailors who crossed unknown seas",
    facts=[
        "🚢 Polynesian navigators sailed thousands of kilometres in wooden canoes, steering by the stars, waves and birds — no maps at all!",
        "🧭 An astrolabe helped sailors measure the angle of the sun and stars to figure out where they were.",
        "🗺️ Explorers often hired the best mapmakers — a good map was worth a fortune and sometimes kept secret for decades.",
        "🍋 Sailors carried sauerkraut and citrus to fight scurvy — a disease from lacking vitamin C on long voyages.",
        "⚓ Magellan's expedition was the first to sail all the way around the world, though Magellan himself didn't finish the journey.",
        "🏔️ When explorers returned with tales of new lands, kings and queens would often fund the next voyage straight away.",
    ],
    reveals=[
        ("What was a ship's log?", "A daily record written by the ship's officers: weather, distances, and anything unusual — like sea monsters (which were often just giant squid!)."),
        ("Why were ships packed with salt meat?", "Fresh food rotted quickly, so sailors lived on salted beef, hard biscuits called ship's biscuit, and beer — which was safer than water!"),
        ("How did sailors know which way was south?", "In the northern hemisphere, the night sky's North Star stays still while everything else moves — it was a natural compass."),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🧭 Compass Rose &amp; Island Navigator</h2>
    <canvas id="exp-canvas" width="560" height="225" style="width:100%;max-width:560px;display:block;margin:0 auto 10px;border-radius:14px;border:2px solid var(--border)"></canvas>
    <div class="game-controls" id="exp-dirs" style="margin-bottom:8px"></div>
    <div class="fact" id="exp-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/explorers-compass-lab.js"></script>
  </section>''',
        js=""
    ),
    quiz=[
        ("What helped sailors find their position?", ["The astrolabe", "A GPS", "A map of the sea floor"], 0),
        ("What disease did citrus fruit protect against?", ["Scurvy", "Colds", "Sea sickness"], 0),
        ("Who led the first voyage around the world?", ["Magellan's expedition", "Cook", "The Vikings"], 0),
    ],
    deep_dive=[
        ("The Longitude Prize & Marine Clocks", "Measuring north-south (latitude) from the stars was easy, but measuring east-west (longitude) at sea was impossible until self-taught clockmaker John Harrison built the H4 marine chronometer in 1759!"),
    ],
))
SITES.append(dict(
    slug="math-games", emoji="🧮", title="Math Games Playground",
    category='math', tags='maths addition subtraction multiplication numbers quiz game',
    intro_title="Numbers are fun — play and practise!",
    facts=[
        "➕ The '+' sign was first used in 1489 — before that, people wrote 'et' (Latin for 'and')!",
        "🔢 The number zero travelled to Europe from India about 1,000 years ago and changed maths forever.",
        "🎲 Dice were invented about 3,000 years ago, and loading dice with uneven sides was already a thing back then.",
        "🧮 An abacus can be FASTER than a calculator for simple addition — experts have raced them and the abacus sometimes wins!",
        "🔍 A 'perfect number' is one where adding up all its divisors gives the number itself — 6 is the first one (1+2+3=6).",
        "🎯 Roman numerals had no zero — try counting to 10 in Roman without one!",
    ],
    reveals=[
        ("What is the maths of a smile?", "Fibonacci! The spiral patterns in seashells, pinecones and sunflowers follow a number sequence where each number is the sum of the two before it."),
        ("Why is 6 interesting?", "6 is a 'perfect number' because its divisors 1, 2 and 3 add up to 6. Mathematicians have loved this ever since ancient Greece."),
        ("How did people count without numbers?", "On their fingers, with tally sticks, with knots in string, and with pebbles — counting starts with the body!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🎮 Math Challenge Machine</h2>
    <p style="margin-bottom:12px">Pick a mode and tap the right answer — get 5 in a row to earn a ⭐ star!</p>
    <div class="game-controls" id="math-modes">
      <button class="game-pill active" data-mode="add">➕ Add</button>
      <button class="game-pill" data-mode="sub">➖ Subtract</button>
      <button class="game-pill" data-mode="mul">✖️ Multiply</button>
      <button class="game-pill" data-mode="mix">🎲 Mix</button>
      <button class="game-pill" id="math-diff" data-diff="easy">🌱 Easy</button>
    </div>
    <p id="sumq" class="game-prompt"></p>
    <div class="quiz-opts" id="sumopts" style="justify-content:center"></div>
    <div class="quiz-score" id="sumscore">Ready? Tap an answer!</div>
  </section>''',
        js='''(function(){
  var q=document.getElementById("sumq"),opts=document.getElementById("sumopts"),score=document.getElementById("sumscore");
  var modeBar=document.getElementById("math-modes"),diffBtn=document.getElementById("math-diff");
  var mode="add",diff="easy",correct=0,streak=0,bestStreak=0,busy=false;
  function rand(min,max){return Math.floor(Math.random()*(max-min+1))+min;}
  function pickOp(){
    if(mode!=="mix")return mode;
    var list=["add","sub","mul"];
    return list[rand(0,2)];
  }
  function next(){
    busy=false;
    var op=pickOp(),a,b,ans,sym;
    var big=diff==="medium";
    if(op==="add"){a=rand(1,big?40:15);b=rand(1,big?40:15);ans=a+b;sym="+";}
    else if(op==="sub"){a=rand(2,big?50:20);b=rand(1,a);ans=a-b;sym="−";}
    else{a=rand(1,big?12:6);b=rand(1,big?10:6);ans=a*b;sym="×";}
    q.textContent=a+" "+sym+" "+b+" = ?";
    opts.innerHTML="";
    var seen=[ans],guard=0;
    while(seen.length<4&&guard<60){
      guard++;
      var spread=op==="mul"?Math.max(4,a):6;
      var d=ans+rand(-spread,spread);
      if(d>=0&&seen.indexOf(d)===-1)seen.push(d);
    }
    seen.sort(function(){return Math.random()-0.5;});
    seen.forEach(function(v){
      var b2=document.createElement("button");
      b2.className="quiz-opt";
      b2.type="button";
      b2.textContent=v;
      b2.addEventListener("click",function(){
        if(busy)return;
        busy=true;
        var btns=opts.querySelectorAll(".quiz-opt");
        btns.forEach(function(x){
          x.disabled=true;
          if(Number(x.textContent)===ans)x.classList.add("correct");
        });
        if(v===ans){
          correct++;streak++;
          if(streak>bestStreak)bestStreak=streak;
          var extra="";
          if(streak===5&&window.HodderNet&&window.HodderNet.markStar){
            window.HodderNet.markStar("math-games");
            extra=" 🌟 Star earned!";
          }
          score.textContent="⭐ Correct! "+correct+" right · Streak: "+streak+extra;
        }else{
          b2.classList.add("wrong");
          streak=0;
          score.textContent="😅 It was "+ans+" — try the next one! ("+correct+" right)";
        }
        setTimeout(next,700);
      });
      opts.appendChild(b2);
    });
  }
  modeBar.addEventListener("click",function(e){
    var btn=e.target.closest(".game-pill");
    if(!btn)return;
    if(btn===diffBtn){
      diff=diff==="easy"?"medium":"easy";
      diffBtn.textContent=diff==="easy"?"🌱 Easy":"🚀 Medium";
      next();
      return;
    }
    if(!btn.dataset.mode)return;
    mode=btn.dataset.mode;
    modeBar.querySelectorAll("[data-mode]").forEach(function(x){x.classList.remove("active");});
    btn.classList.add("active");
    next();
  });
  next();
})();'''
    ),
))

SITES.append(dict(
    slug="memory-match", emoji="🃏", title="Memory Matching Game",
    category='math', tags='memory matching pairs cards brain game',
    intro_title="Train your brain with pairs",
    facts=[
        "🧠 Your brain is like a muscle — puzzles and games make it stronger, just like sport makes muscles stronger!",
        "🃏 Memory games use a skill called 'working memory' — holding information in your head while you use it.",
        "⏱️ Players often get faster with practice — your brain builds patterns it can remember quickly.",
        "🎴 Matching games were popular in Victorian England with printed cards called 'pairs'.",
        "🔍 Eye-spotting training helps! Professional memory champions don't have superpowers — they use a technique called the 'memory palace'.",
        "🎯 The game is hard when cards are far apart and easy when they're close — spacing changes the challenge!",
    ],
    reveals=[
        ("How does the memory palace trick work?", "You imagine a place you know well and mentally 'put' each thing you need to remember in a different spot. Then you take a walk through it in your mind!"),
        ("Why is it easier to remember things in a story?", "Because your brain loves connections! A silly story links facts together, so pulling one out pulls the rest along with it."),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🎮 Emoji Memory Match</h2>
    <p style="margin-bottom:12px">Flip two cards to find all 6 matching pairs in as few moves as you can!</p>
    <div class="game-controls" id="mem-controls">
      <button class="game-pill active" data-theme="animals">🐾 Animals</button>
      <button class="game-pill" data-theme="space">🚀 Space</button>
      <button class="game-pill" data-theme="food">🍎 Food</button>
      <button class="game-pill" id="mem-restart">🔄 Play Again</button>
    </div>
    <div id="memgrid" class="memgrid"></div>
    <div class="quiz-score" id="memscore">Moves: 0 · Pairs: 0 / 6</div>
  </section>''',
        js='''(function(){
  var grid=document.getElementById("memgrid"),score=document.getElementById("memscore");
  var controls=document.getElementById("mem-controls"),restartBtn=document.getElementById("mem-restart");
  var themes={
    animals:["🐶","🐱","🦊","🐸","🐵","🦁"],
    space:["🪐","🚀","🌙","⭐","🛸","☄️"],
    food:["🍎","🍕","🍩","🍓","🌮","🍦"]
  };
  var theme="animals",first=null,lock=false,matched=0,moves=0;
  function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
  function start(){
    grid.innerHTML="";
    first=null;lock=false;matched=0;moves=0;
    score.textContent="Moves: 0 · Pairs: 0 / 6";
    var deck=shuffle(themes[theme].concat(themes[theme]));
    deck.forEach(function(e){
      var c=document.createElement("button");
      c.type="button";
      c.className="memcard";
      c.textContent="❓";
      c.setAttribute("aria-label","Hidden card");
      c.addEventListener("click",function(){
        if(lock||c.dataset.done||c===first)return;
        c.textContent=e;
        c.dataset.face=e;
        c.classList.add("flipped");
        c.setAttribute("aria-label","Card "+e);
        if(!first){first=c;return;}
        moves++;
        lock=true;
        var a=first,b=c;first=null;
        if(a.dataset.face===b.dataset.face){
          a.dataset.done=b.dataset.done="1";
          a.classList.add("matched");b.classList.add("matched");
          matched++;lock=false;
          if(matched===6){
            score.textContent="🏆 YOU WIN! All 6 pairs in "+moves+" moves!";
            if(window.HodderNet&&window.HodderNet.markStar)window.HodderNet.markStar("memory-match");
          }else{
            score.textContent="🎉 Pair found! Moves: "+moves+" · Pairs: "+matched+" / 6";
          }
        }else{
          score.textContent="Moves: "+moves+" · Pairs: "+matched+" / 6";
          setTimeout(function(){
            a.textContent="❓";b.textContent="❓";
            a.classList.remove("flipped");b.classList.remove("flipped");
            a.setAttribute("aria-label","Hidden card");b.setAttribute("aria-label","Hidden card");
            lock=false;
          },700);
        }
      });
      grid.appendChild(c);
    });
  }
  controls.addEventListener("click",function(e){
    var btn=e.target.closest(".game-pill");
    if(!btn)return;
    if(btn===restartBtn){start();return;}
    if(!btn.dataset.theme)return;
    theme=btn.dataset.theme;
    controls.querySelectorAll("[data-theme]").forEach(function(x){x.classList.remove("active");});
    btn.classList.add("active");
    start();
  });
  start();
})();'''
    ),
))
SITES.append(dict(
    slug="shapes-patterns", emoji="🔷", title="Shapes & Patterns",
    category='math', tags='shapes geometry patterns triangles circles squares logic',
    intro_title="Geometry hiding everywhere",
    facts=[
        "🐝 Honeycomb cells are hexagons — the shape that uses the least wax to hold the most honey!",
        "🔺 A triangle is the strongest shape — builders use triangles in bridges and towers because they can't squash flat.",
        "⚙️ Gears are circles with teeth, and they turn force into movement — clockmakers have used them for centuries.",
        "🎨 Escher the artist drew shapes that fit together with no gaps — like a puzzle that goes on forever.",
        "❄️ Snowflakes are hexagons too — six sides, every single one!",
        "🏗️ Tessellations are patterns of shapes with no gaps — think bathroom tiles and quilts.",
    ],
    reveals=[
        ("How many triangles fit in a hexagon?", "Six! Cut a hexagon from its centre and you get six triangles — bees know this without going to school."),
        ("What is symmetry?", "Symmetry is when one half is the mirror image of the other. Butterfly wings, your own face and most masks are symmetrical!"),
        ("Why do snakes and worms look like curves?", "Circles and curves roll — and rolling is the easiest way to move when you don't have legs!"),
    ],
    quiz=[
        ('Which shape is honeycomb?', ['Hexagon', 'Square', 'Circle'], 0),
        ('What is the strongest shape for bridges?', ['Triangle', 'Circle', 'Heart'], 0),
        ('What is a pattern with no gaps called?', ['A tessellation', 'A mosaic', 'A maze'], 0),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🔷 Tessellation &amp; Pattern Tile Studio</h2>
    <div class="game-controls" id="shp-tools" style="margin-bottom:8px"></div>
    <canvas id="shp-canvas" width="560" height="240" style="width:100%;max-width:560px;display:block;margin:0 auto 10px;border-radius:14px;border:2px solid var(--border);touch-action:none"></canvas>
    <div class="fact" id="shp-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/shapes-tessellation-lab.js"></script>
  </section>''',
        js=""
    ),
    deep_dive=[
        ("The Honeycomb Conjecture Proof", "Mathematician Thomas Hales finally proved in 1999 what bees knew for millions of years: a regular hexagonal grid divides a flat plane into equal areas using the absolute MINIMUM total perimeter of wax!"),
    ],
))

SITES.append(dict(
    slug="riddles", emoji="🤔", title="Riddles & Puzzles",
    category='math', tags='riddles puzzles brain teasers funny thinking game',
    intro_title="Brain ticklers and giggle-makers",
    facts=[
        "🧠 Riddles make your brain work in a special way — you have to think about words in a sneaky new way!",
        "😂 The best riddle-tellers laugh at their own jokes — laughing is part of solving!",
        "🔍 Puzzle-solving builds 'lateral thinking' — finding sideways answers that don't come straight.",
        "📚 Riddles are VERY old — some written riddles are older than 3,000 years!",
        "🎩 A riddle has two parts: the setup and the twist. The twist is the fun bit.",
    ],
    reveals=[
        ("What has keys but can't open locks?", "A piano! It has 88 keys — but no door in sight."),
        ("I speak without a mouth and hear without ears. What am I?", "An echo! Shout in a big cave and it answers you back."),
        ("What building has the most stories?", "A library! Full of stories — and it never needs a lift."),
        ("What can travel around the world while staying in a corner?", "A stamp! It stays in the corner of an envelope but travels everywhere the letter goes."),
    ],
    quiz=[
        ('What has keys but no locks?', ['A piano', 'A keychain', 'A map'], 0),
        ('What building has the most stories?', ['A library', 'A skyscraper', 'A castle'], 0),
        ('What gets wetter the more it dries?', ['A towel', 'A sponge', 'A fish'], 0),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>⚖️ Balance Scale Coin Detective</h2>
    <canvas id="rid-canvas" width="560" height="220" style="width:100%;max-width:560px;display:block;margin:0 auto 10px;border-radius:14px;border:2px solid var(--border)"></canvas>
    <div class="game-controls" id="rid-coins" style="margin-bottom:8px"></div>
    <div class="game-controls" id="rid-actions" style="margin-bottom:8px"></div>
    <div class="fact" id="rid-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/riddles-scale-lab.js"></script>
  </section>''',
        js=""
    ),
))

SITES.append(dict(
    slug="measuring", emoji="📏", title="Measuring Basics",
    category='math', tags='measuring lengths weight time money numbers units',
    intro_title="How long? How heavy? How much?",
    facts=[
        "👣 People measured with their bodies for centuries — a 'foot' really WAS a foot, and a 'cubit' was an elbow to fingertip!",
        "⚖️ A metric tonne is exactly 1,000 kilograms — that's as heavy as a small elephant.",
        "📏 A metre is just a bit longer than a yard — about as long as a big stride.",
        "🕐 The word 'second' for time comes from the Latin 'secunda minuta' — meaning a small minute-within-a-minute!",
        "🐘 Blue whale tongues weigh about as much as an elephant — that's how we measure huge things.",
        "🌡️ 37°C is normal human temperature, but a fever starts around 38°C.",
    ],
    reveals=[
        ("What is a light-year?", "A distance, not a time! It's how far light travels in one year — about 9.5 trillion kilometres. Stars are measured in light-years because numbers get too big otherwise!"),
        ("Why did people invent standard measures?", "Because trading went badly when everyone used their own hand and arm! Kings and queens made standard weights so markets could trust each other."),
        ("How big is a millimetre?", "Tiny — about the width of a pencil tip. There are 10 millimetres in a centimetre, and 100 centimetres in a metre!"),
    ],
    quiz=[
        ("What was a 'foot' originally?", ['A real foot', 'A shoe', 'A step'], 0),
        ('What is a light-year?', ['A distance', 'A time', 'A speed'], 0),
        ('How many millimetres in a centimetre?', ['10', '100', '1000'], 0),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>📏 Virtual Ruler &amp; Metric Lab</h2>
    <div class="game-controls" id="msr-objs" style="margin-bottom:8px"></div>
    <canvas id="msr-canvas" width="560" height="215" style="width:100%;max-width:560px;display:block;margin:0 auto 10px;border-radius:14px;border:2px solid var(--border)"></canvas>
    <div style="max-width:520px;margin:0 auto 10px;text-align:center">
      <div id="msr-val" style="font-weight:800;margin-bottom:4px">10 cm</div>
      <input id="msr-slide" type="range" min="1" max="30" value="10" style="width:100%">
    </div>
    <div class="game-controls" style="margin-bottom:8px"><button class="game-pill active" id="msr-check" type="button">📏 Check Measurement</button></div>
    <div class="fact" id="msr-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/measuring-lab.js"></script>
  </section>''',
        js=""
    ),
    deep_dive=[
        ("How the Metre Is Defined Today", "Today, 1 metre isn't a metal bar in a vault — it is defined by the speed of light: the exact distance light travels in a vacuum in 1 / 299,792,458th of a second!"),
    ],
))
SITES.append(dict(
    slug="feelings", emoji="💗", title="Big Feelings",
    category='people', tags='feelings big emotions happy sad angry calm brave',
    intro_title="Tools for when feelings feel HUGE",
    facts=[
        "🌬️ Slow 'box breathing' — breathe in for 4, hold for 4, breathe out for 4, hold for 4 — tells your body it is safe to calm down!",
        "🌊 Big feelings are like ocean waves: they rise up high, crest, and then always roll back down again.",
        "🦁 Being brave doesn't mean you never feel scared — it means doing something kind or important even when your tummy feels wobbly!",
        "🎨 Drawing, dancing, or squeezing a cushion are great ways to let big energy out safely.",
        "🫂 Talking to a trusted grown-up or friend cuts a worry in half — you never have to carry a big feeling all by yourself.",
        "🌱 Feeling proud of trying hard (even when you make a mistake!) helps your brain grow stronger.",
    ],
    reveals=[
        ("What can I do when I feel really angry?", "Try pressing 'pause'! Take three slow dragon breaths, step into a quiet corner, or count backwards from 10 before you speak."),
        ("Is it okay to feel shy or worried?", "Totally! Almost everyone feels shy in new places. Starting with one tiny step — like a wave or a smile — gets easier every time."),
        ("Why do mistakes feel so frustrating?", "Because you care about doing well! Every scientist, athlete and artist makes hundreds of mistakes on the way to learning something new."),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🌡️ Feelings Thermometer &amp; Reset Toolkit</h2>
    <p style="margin-bottom:10px">Tap the zone that matches how your brain &amp; body feel right now — get instant science-backed reset ideas (check off any tool you try to earn a ⭐ star!).</p>
    <div class="game-controls" id="feel-zones">
      <button class="game-pill active" type="button" data-fz="green">🟢 Calm &amp; Ready</button>
      <button class="game-pill" type="button" data-fz="yellow">🟡 Wiggly / Worried / Overloaded</button>
      <button class="game-pill" type="button" data-fz="red">🔴 Frustrated / Meltdown Zone</button>
      <button class="game-pill" type="button" data-fz="blue">🔵 Low-Battery / Tired / Sad</button>
    </div>
    <div id="feel-desc" class="fact" style="text-align:center;font-weight:bold"></div>
    <div id="feel-tools" class="factgrid" style="margin-top:10px"></div>
    <div class="quiz-score" id="feel-status" style="text-align:center;margin-top:10px" aria-live="polite"></div>
  </section>''',
        js='''(function(){
  var zones={
    green:{desc:"🟢 Green Zone — Brain feels steady, curious, and ready to build, learn, or play!",
      tools:["🚀 Tackle a tricky coding or chemistry puzzle while your focus is high!","💛 Notice one kind thing you can say or share with someone today.","📓 Jot down a cool idea in your Discovery Notebook!","💧 Grab a quick sip of water so your battery stays topped up!"]},
    yellow:{desc:"🟡 Yellow Zone — Energy is speeding up, worries are buzzing, or the room is getting too loud (sensory cup at 75%!).",
      tools:["🎧 Put on quiet headphones or step into a calmer room for 3 minutes.","💪 Do 10 wall push-ups or squeeze a pillow (proprioceptive heavy work calms nerves!).","🌬️ Try 2 rounds of Box Breathing (in 4 · hold 4 · out 4 · hold 4).","⏱️ Break whatever feels huge into ONE tiny 2-minute Side Quest!"]},
    red:{desc:"🔴 Red Zone — Big wave! Your brain's alarm bell is ringing loud. Safety first — talking can wait until the wave drops!",
      tools:["🧊 Splash cool water on your face or hold a cold glass of water (triggers instant dive reflex!).","🛑 Say or signal: 'I need 5 quiet minutes alone, then I'll talk.'","💨 Blow out 3 giant 'dragon breaths' slowly through your mouth.","🧱 Let your hands stay busy with a fidget, drawing, or sorting LEGO bricks in silence."]},
    blue:{desc:"🔵 Blue Zone — Brain battery is running low (tired, sad, bored, or post-masking crash). Be extra gentle with yourself!",
      tools:["🍎 Check your body dashboard: have you had water or a crunchy snack lately?","🛋️ Cozy recharge: dim the lights (try 🌌 Space Dark mode!) and rest for 10 minutes.","🫂 Sit next to a parent, pet, or favourite stuffed friend — no pressure to talk.","🎵 Listen to calm instrumental music or explore 5 random facts in the Fact Machine."]}
  };
  var z="green",tried={};
  var dEl=document.getElementById("feel-desc"),tEl=document.getElementById("feel-tools"),sEl=document.getElementById("feel-status");

  function render(){
    var cur=zones[z];
    dEl.textContent=cur.desc;
    tEl.innerHTML="";
    cur.tools.forEach(function(txt,i){
      var key=z+"-"+i;
      var b=document.createElement("button");
      b.type="button";
      b.className="quiz-opt"+(tried[key]?" correct":"");
      b.style.borderRadius="14px";b.style.textAlign="left";b.style.padding="10px 14px";
      b.textContent=(tried[key]?"✅ Tried: ":"✨ Try: ")+txt;
      b.addEventListener("click",function(){
        tried[key]=!tried[key];
        var cnt=Object.keys(tried).filter(function(k){return tried[k];}).length;
        if(cnt>=2&&window.HodderNet){window.HodderNet.markStar("feelings");}
        sEl.textContent=cnt?"🌟 Reset tools explored: "+cnt+" — you're building a pro emotional toolkit!":"Tap any reset tool above to mark it tried!";
        render();
      });
      tEl.appendChild(b);
    });
  }
  document.getElementById("feel-zones").addEventListener("click",function(e){
    var b=e.target.closest("[data-fz]");if(!b)return;
    z=b.dataset.fz;
    document.querySelectorAll("#feel-zones .game-pill").forEach(function(x){x.classList.remove("active");});
    b.classList.add("active");
    render();
  });
  render();
})();'''
    ),
))

SITES.append(dict(
    slug="empathy", emoji="🤝", title="Empathy & Understanding",
    category='people', tags='empathy kindness understanding others feelings care',
    intro_title="Walking in someone else's shoes",
    facts=[
        "👟 Empathy means imagining what it feels like to walk in someone else's shoes — seeing the world from their point of view!",
        "👀 People show feelings with more than words: raised eyebrows, crossed arms, or a quiet voice can all be clues.",
        "📖 Reading stories actually boosts empathy — it lets your brain practise seeing life through different characters' eyes!",
        "👂 Active listening means looking at the speaker, letting them finish, and asking a kind question about what they shared.",
        "🐕 Dogs are empathy experts too — studies show dogs often come over to comfort people who are crying.",
        "🌈 Two people can experience the exact same event and feel totally different about it — and both feelings make sense!",
    ],
    reveals=[
        ("What is the difference between sympathy and empathy?", "Sympathy is feeling sorry for someone from afar; empathy is sitting beside them and trying to truly understand how they feel."),
        ("How can you tell if a friend is feeling left out?", "Look for clues like standing off to the side or looking down. Inviting them to join your game can turn their whole day around!"),
        ("Why does reading books help build empathy?", "When you read a story, your brain lights up as if you're experiencing the character's adventure yourself — it's like a workout for understanding others."),
    ],
    quiz=[
        ('What does empathy mean?', ['Imagining how someone else feels', 'Always agreeing with everyone', "Ignoring people's feelings"], 0),
        ('Which hobby is proven to boost empathy?', ['Reading stories', 'Staring at a wall', 'Forgetting names'], 0),
        ('What is a great way to show active listening?', ['Letting someone finish and asking a kind question', 'Interrupting with your own story', 'Walking away'], 0),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>👟 Perspective-Switcher &amp; Empathy Lens</h2>
    <div class="game-controls" id="emp-nav" style="margin-bottom:8px"></div>
    <div id="emp-scene" class="periodic-detail" style="margin-bottom:10px"></div>
    <div class="game-controls" id="emp-lens" style="margin-bottom:8px"></div>
    <div class="fact" id="emp-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/empathy-lab.js"></script>
  </section>''',
        js=""
    ),
))

SITES.append(dict(
    slug="teamwork", emoji="🤝", title="Teamwork & Cooperation",
    category='people', tags='teamwork cooperation friends together sharing helping',
    intro_title="Together is better than alone",
    facts=[
        "🐜 Ants work together in supercolonies — millions of ants can cooperate on one giant nest!",
        "🦆 Geese fly in a V-formation because taking turns to lead makes the whole flock less tired.",
        "🐝 Worker bees spend their whole lives helping the queen and the colony — every single bee has a job.",
        "🏆 The best teams aren't the most talented — they're the ones that communicate and trust each other.",
        "🤝 When you cooperate, your brain releases oxytocin — the same chemical as a hug!",
        "🎯 A team with a shared goal achieves more than the sum of its parts — it's called synergy.",
    ],
    reveals=[
        ("What is the tallest structure ever built by ants?", "An ant hill in Brazil that was 8 metres tall — that's like a 3-storey house made of tiny ants!"),
        ("Why do wolves hunt in packs?", "Because a pack can take down animals much bigger than a single wolf — teamwork makes the dream work, even for wolves!"),
        ("What is the best way to learn teamwork?", "Practice! Every group game, every shared task, every 'we did it together' makes the next team mission easier."),
    ],
    quiz=[
        ('Why do geese fly in a V?', ['To take turns leading and save energy', 'Because it looks cool', 'To stay in line'], 0),
        ('What is synergy?', ['Teamwork beats individual effort', 'A type of dance', 'A feeling'], 0),
        ('What chemical does cooperation release?', ['Oxytocin', 'Adrenaline', 'Cortisol'], 0),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🤝 Teamwork Crew &amp; Brain Superpower Matcher</h2>
    <div id="tm-prompt" class="periodic-detail" style="text-align:center;font-weight:800;margin-bottom:10px"></div>
    <div class="game-controls" id="tm-crew" style="margin-bottom:8px"></div>
    <div class="fact" id="tm-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/teamwork-crew-lab.js"></script>
  </section>''',
        js=""
    ),
))

SITES.append(dict(
    slug="transport", emoji="🚂", title="Transport Machines",
    category='fun', tags='transport machines trucks trains planes cars engines',
    intro_title="From steam engines to super-fast trains — how we get around!",
    facts=[
        "🚄 The fastest train in the world reached 603 km/h — it floats on a cushion of air using magnetic levitation!",
        "🚗 The first 'horseless carriage' was slower than a horse — but it had a real advantage: no poopy breaks.",
        "✈️ A plane is made of about 3 million parts — and every single one had to be designed to work together perfectly.",
        "🚀 The Saturn V Moon rocket burned about 20 tonnes of fuel every single SECOND during liftoff!",
        "🚢 The biggest ship ever built was almost 400 metres long — bigger than 4 football pitches lined up end to end!",
        "🚲 The bicycle is the most efficient machine humans have ever invented — you can travel 100 km on the calories in one snack bar!",
    ],
    reveals=[
        ("Why don't trains have steering wheels?", "Because trains don't steer — their wheels follow the rails! The rails guide every turn, so the driver just presses buttons. That's why you can see the train coming: it can't swerve out of the way!"),
        ("How do planes stay up?", "Wings are shaped so air moves faster over the top than the bottom — that creates lift. It's the same trick as holding your hand out of a car window and feeling it push up!"),
        ("When was the first petrol-powered car built?", "Karl Benz built the first practical petrol car in 1886 — and it had only 3 wheels and a top speed of about 16 km/h!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🏁 Transport Speed Drag Race</h2>
    <canvas id="trn-canvas" width="560" height="220" style="width:100%;max-width:560px;display:block;margin:0 auto 10px;border-radius:14px;border:2px solid var(--border)"></canvas>
    <div class="game-controls" style="margin-bottom:8px"><button class="game-pill active" id="trn-go" type="button">🏁 Start Speed Race!</button></div>
    <div class="fact" id="trn-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/transport-race-lab.js"></script>
  </section>''',
        js=""
    ),
    quiz=[
        ("How fast can the fastest train go?", ["603 km/h", "300 km/h", "1,000 km/h"], 0),
        ("What is the most efficient machine ever invented?", ["The bicycle", "The car", "The plane"], 0),
        ("Why don't trains have steering wheels?", ["The rails guide every turn", "The driver steers with a button", "They don't need to"], 0),
    ],
))

SITES.append(dict(
    slug="australia", emoji="🦘", title="Australia & the Outback",
    category='fun', tags='australia outback kangaroos places maps',
    intro_title="The land down under is full of surprises",
    facts=[
        "🦘 Kangaroos can't walk backwards — they can only hop forwards, so in Aboriginal legend they were once thought to be lucky!",
        "🐨 A koala sleeps 20 hours a day — and it has fingerprints so similar to human ones that even experts can't tell them apart!",
        "🐜 The outback is so dry that some rocks look like mushrooms — they're called 'hoodoos' and they've been balancing for thousands of years.",
        "🌏 Australia is both a country AND a continent — the only place in the world that's both at the same time.",
        "🐦 The symbol on Australia's 10-cent coin is a superb lyrebird — an amazing bird that can copy the sounds of other birds, cameras and even car alarms!",
        "🐧 Little penguins are the smallest penguins in the world — about the size of a rubber duck, and they come ashore at dusk.",
    ],
    reveals=[
        ("Why are kangaroos such good hoppers?", "Their big back legs work like springs — they store energy with every hop, so the faster they go, the less energy they use. A kangaroo can hop at 55 km/h without getting tired!"),
        ("What is the outback like?", "The outback is the remote heart of Australia — red dirt, flat horizons and tiny towns. It covers 70% of the continent and has more kangaroos than people!"),
        ("What do Aboriginal and Torres Strait Islander peoples call Australia?", "There are over 250 First Nations language groups across Australia, each with their own name for their Country! Their stories and cultures are the oldest continuous cultures on Earth — over 60,000 years old."),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🦘 Interactive Australia &amp; Outback Explorer</h2>
    <div class="game-controls" id="aus-btns" style="margin-bottom:8px"></div>
    <canvas id="aus-canvas" width="560" height="230" style="width:100%;max-width:560px;display:block;margin:0 auto 10px;border-radius:14px;border:2px solid var(--border)"></canvas>
    <div class="fact" id="aus-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/australia-map-lab.js"></script>
  </section>''',
        js=""
    ),
    quiz=[
        ("What animal can't walk backwards?", ["The kangaroo", "The koala", "The emu"], 0),
        ("How many hours a day does a koala sleep?", ["20 hours", "12 hours", "8 hours"], 0),
        ("What is Australia's national animal?", ["The kangaroo", "The koala", "The emu"], 0),
    ],
    deep_dive=[
        ("Australia Moves 7 cm Every Year!", "Because the Indo-Australian tectonic plate is the fastest-moving continental plate on Earth, Australia drifts north-northeast by ~7 centimetres per year — forcing Australia to update its GPS coordinates in 2016 by 1.5 metres!"),
    ],
))
SITES.append(dict(
    slug="jobs", emoji="👩‍🚒", title="Jobs & Helpers",
    category='people', tags='jobs helpers firefighters doctors teachers community',
    intro_title="People who help — and what they do!",
    facts=[
        "🚒 A firefighter's suit protects them from heat of over 1,000°C — but they still feel warm inside!",
        "👩‍🔬 A marine biologist studies sea creatures — they might dive with whales or study deep-sea fish.",
        "🍳 A chef's knife skills come from practice — a real chef can chop vegetables faster than you can blink!",
        "🚀 An astronaut trains for YEARS before going to space — they practise floating in giant water tanks.",
        "📚 A librarian doesn't just shush — they help people find stories, information and adventure.",
        "🔧 Mechanics fix cars, but they also have to be detectives — following clues to find what's wrong!",
    ],
    reveals=[
        ("What does a doctor do all day?", "They diagnose and treat illness — but a huge part of the job is listening. Doctors say the most important tool they use is their ears!"),
        ("Why do some people change jobs?", "Because interests change! A scientist might become a teacher, or a pilot might become an author — life is long and interesting."),
        ("What is the oldest job in the world?", "Farming! People have been growing food for about 10,000 years — longer than any other job."),
    ],
    quiz=[
        ('What does a marine biologist study?', ['Sea creatures', 'Stars', 'Rocks'], 0),
        ('How long does an astronaut train?', ['Years', 'Days', 'Hours'], 0),
        ('What is the oldest job?', ['Farming', 'Doctor', 'Teacher'], 0),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🚨 Community Helper Dispatch Center</h2>
    <div id="job-prompt" class="periodic-detail" style="text-align:center;font-weight:800;margin-bottom:10px"></div>
    <div class="game-controls" id="job-choices" style="margin-bottom:8px"></div>
    <div class="fact" id="job-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/jobs-helpers-lab.js"></script>
  </section>''',
        js=""
    ),
))

SITES.append(dict(
    slug="kindness", emoji="💝", title="Kindness Corner",
    category='people', tags='kindness being kind friends sharing helping',
    intro_title="Small acts, big feelings",
    facts=[
        "💛 Being kind makes YOUR brain happy too — scientists call it the 'helper's high'.",
        "🐒 Chimpanzees comfort each other after a fight — they hug and kiss to make up.",
        "🤗 Hugging releases oxytocin, the 'cuddle chemical' that makes you feel safe.",
        "👶 Babies as young as 1 year old help adults pick up dropped things — kindness starts early!",
        "🌊 Kindness spreads like a wave — one person being kind makes it more likely others will be kind too.",
        "🗣️ Listening carefully is a form of kindness — it tells someone they matter.",
    ],
    reveals=[
        ("What is the golden rule?", "Treat other people the way you'd like to be treated. Almost every culture in the world has a version of this rule!"),
        ("Why do people help each other?", "Because helping feels good — your brain gives you a little reward when you help. We're built to be kind!"),
        ("Can kindness be learned?", "Yes! Every small act of kindness is like a practice rep — the more you do it, the more natural it becomes."),
    ],
    quiz=[
        ('What is the golden rule?', ['Treat others as you want to be treated', 'Eat your vegetables', 'Go to bed early'], 0),
        ('What chemical does a hug release?', ['Oxytocin', 'Adrenaline', 'Melatonin'], 0),
        ('How old are the earliest helpers?', ['1 year old', '5 years old', '10 years old'], 0),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>💛 Kindness Ripple Effect Garden</h2>
    <div class="game-controls" id="kind-actions" style="margin-bottom:8px"></div>
    <div style="text-align:center;margin:6px 0">
      <canvas id="kind-canvas" width="600" height="240" style="max-width:100%;border:3px solid var(--pink, #f06595);border-radius:16px"></canvas>
    </div>
    <div class="game-controls">
      <button class="surprise-btn" id="kind-quest" type="button">🎲 Real-Life Kindness Quest!</button>
    </div>
    <div class="fact" id="kind-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/kindness-ripple-lab.js"></script>
  </section>''',
        js=""
    ),
))
SITES.append(dict(
    slug="emotions", emoji="😊", title="Feelings & Emotions",
    category='people', tags='emotions feelings happy sad angry calm vocabulary',
    intro_title="All feelings are welcome here",
    facts=[
        "😢 Crying releases 'stress tears' that are chemically different from regular tears — they can actually calm you down!",
        "😄 Laughter is social glue — babies start laughing at around 3-4 months, before they even talk.",
        "😤 Anger is a signal, not a flaw — it tells you something important matters to you.",
        "🤗 Hugging releases oxytocin, the 'cuddle chemical' that makes you feel safe and connected.",
        "😴 Sleep helps feelings — a good night's sleep makes big emotions feel more manageable the next day.",
        "🗣️ Naming your feelings makes them smaller — scientists call it 'name it to tame it'.",
    ],
    reveals=[
        ("Why do we get butterflies in our tummy when nervous?", "Your brain and gut are connected by a superhighway called the vagus nerve — nervous feelings travel straight to your stomach!"),
        ("What are the 'five basic feelings'?", "Scientists often list happy, sad, angry, scared and surprised — though feelings mix together in lots of ways!"),
        ("Can you catch yawns and feelings?", "Sort of! Mirror neurons in your brain make you feel what you see — that's why watching someone yawn makes you want to yawn too."),
    ],
    quiz=[
        ('What does a hug release?', ['Oxytocin', 'Adrenaline', 'Melatonin'], 0),
        ('What is it called to name your feelings?', ['Name it to tame it', 'Feel it to feel it', 'Say it to slay it'], 0),
        ('Why do we get butterflies when nervous?', ['Brain-gut connection', 'Eating too much', 'Being cold'], 0),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🎭 Emotion Detective &amp; Face Expression Studio</h2>
    <div class="game-controls" id="emo-presets" style="margin-bottom:8px"></div>
    <div style="text-align:center;margin:6px 0">
      <canvas id="emo-canvas" width="420" height="230" style="max-width:100%;border:3px solid var(--yellow);border-radius:16px;background:#0f172a"></canvas>
    </div>
    <div class="mastery-grid" style="max-width:500px;margin:8px auto">
      <label class="mastery-row"><span id="emo-brow-l">🤨 Eyebrows:</span><input id="emo-brow" type="range" min="-25" max="25" value="10"><span></span></label>
      <label class="mastery-row"><span id="emo-eye-l">👀 Eyes:</span><input id="emo-eye" type="range" min="4" max="22" value="12"><span></span></label>
      <label class="mastery-row"><span id="emo-mouth-l">👄 Mouth:</span><input id="emo-mouth" type="range" min="-25" max="30" value="26"><span></span></label>
    </div>
    <div class="game-controls">
      <button class="surprise-btn" id="emo-quiz" type="button">🕵️ Play Emotion Detective!</button>
    </div>
    <div class="fact" id="emo-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/emotion-studio-lab.js"></script>
  </section>''',
        js=""
    ),
))

SITES.append(dict(
    slug="recycling", emoji="♻️", title="Recycle & Our Planet",
    category='people', tags='recycle planet earth nature helpers green environment',
    intro_title="Our Earth deserves a second chance",
    facts=[
        "♻️ A glass bottle can take over a MILLION years to break down — but recycling it saves energy and keeps it out of landfill.",
        "📦 About 1/3 of all food produced in the world is wasted — that's enough to feed 2 billion people.",
        "🐢 Sea turtles mistake plastic bags for jellyfish — they've been eating them for decades!",
        "🌍 The Earth has one moon, one atmosphere, and one ocean system — there's no 'Planet B'!",
        "🔋 Recycling one aluminium can saves enough energy to power a TV for 3 hours.",
        "🌱 Planting trees helps fight climate change — a single tree can absorb about 22kg of carbon dioxide per year.",
    ],
    reveals=[
        ("What happens to a plastic bottle if you recycle it?", "It gets cleaned, shredded, melted and turned into new fibres — which can become fleeces, carpets or even new bottles!"),
        ("Why is food waste a problem?", "Because wasted food also wastes the water, land and energy used to grow it — plus it sends methane to landfill where it traps heat."),
        ("What can you do to help the planet today?", "Small things add up! Pick up litter, reuse something, walk or cycle, and tell a friend about it."),
    ],
    quiz=[
        ('How long does a glass bottle take to break down?', ['Over a million years', '100 years', '10 years'], 0),
        ('What do sea turtles mistake for jellyfish?', ['Plastic bags', 'Fish', 'Rocks'], 0),
        ('What does recycling one aluminium can save?', ['Enough energy to power a TV for 3 hours', "A whole day's electricity", 'Nothing'], 0),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>♻️ Recycling &amp; Compost Conveyor Sorter</h2>
    <div id="rec-hud" class="periodic-detail" style="text-align:center;margin-bottom:6px;font-weight:800"></div>
    <div style="text-align:center;margin:6px 0">
      <canvas id="rec-canvas" width="600" height="220" style="max-width:100%;border:3px solid var(--green);border-radius:16px;background:#0f172a"></canvas>
    </div>
    <div class="game-controls" id="rec-bins" style="margin-top:8px"></div>
    <div class="fact" id="rec-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/recycling-sorter-lab.js"></script>
  </section>''',
        js=""
    ),
))
SITES.append(dict(
    slug="holidays", emoji="🎊", title="Holidays Around the World",
    category='people', tags='holidays festivals around world celebrations christmas diwali',
    intro_title="Celebrations from every corner of the globe",
    facts=[
        "🏮 China's Lantern Festival ends Chinese New Year — millions of paper lanterns light up the night sky.",
        "🦃 Thanksgiving in America is about giving thanks and sharing food with the people you love.",
        "🎉 Diwali is the 'festival of lights' — families light oil lamps and share sweets with neighbours.",
        "🎄 Christmas in Australia happens in SUMMER — families often have barbecue on Christmas Eve!",
        "🥚 Easter in Europe has strange traditions — in France, bells fly to Rome and leave chocolate eggs behind!",
        "🌸 Hanami is the Japanese festival of cherry blossom — friends and families picnic under the pink trees.",
    ],
    reveals=[
        ("Why do we celebrate the same holidays in different ways?", "Because each country adds its own traditions — holidays are like recipes that families pass down and change over time."),
        ("What is the most celebrated holiday in the world?", "Christmas is celebrated by over 2 billion people — but there are hundreds of other holidays too, from Ramadan to Diwali to Nowruz."),
        ("What do different cultures do to welcome the new year?", "Japan rings a bell 108 times, Spain eats 12 grapes at midnight, and Denmark throws plates at your front door!"),
    ],
    quiz=[
        ('What festival lights up millions of lanterns?', ['Lantern Festival', 'Christmas', 'Easter'], 0),
        ("What does 'Diwali' mean?", ['Festival of lights', 'Winter feast', 'Spring picnic'], 0),
        ('Where do people have barbecue at Christmas?', ['Australia', 'Norway', 'Russia'], 0),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🎆 Global Holidays &amp; Celebrations Wheel</h2>
    <div style="text-align:center;margin:6px 0">
      <canvas id="hol-canvas" width="440" height="270" style="max-width:100%;border:3px solid var(--purple);border-radius:16px;background:#0f172a"></canvas>
    </div>
    <div class="game-controls" style="margin-bottom:8px">
      <button class="surprise-btn" id="hol-spin" type="button">🎡 Spin the Celebrations Wheel!</button>
    </div>
    <div class="game-controls" id="hol-list"></div>
    <div class="fact" id="hol-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/holidays-wheel-lab.js"></script>
  </section>''',
        js=""
    ),
))

SITES.append(dict(
    slug="art", emoji="🎨", title="Art for Kids",
    category='fun', tags='art painting famous artists colours creativity',
    intro_title="Everyone's an artist — even you",
    facts=[
        "🖌️ Van Gogh only sold ONE painting while he was alive — now his paintings sell for millions!",
        "🎨 Blue has been the hardest colour to make — before the 1800s, blue paint was rare and expensive.",
        "🖼️ The Sistine Chapel ceiling took 4 years to paint — Michelangelo stood on scaffolding and craned his neck for every single day.",
        "✋ Your handprint is unique — nobody in the world has ever made the exact same handprint you would make.",
        "🌈 Picasso could draw like a master by age 9 — but he spent the rest of his life trying to draw like a child.",
        "🏛️ The earliest cave paintings are over 40,000 years old — made with charcoal, ochre and spit!",
    ],
    reveals=[
        ("What is abstract art?", "Art that doesn't try to look exactly like real life — it uses shapes and colours to express feelings. Does it make you feel something? Then it's working!"),
        ("Why did Michelangelo paint the ceiling upside down?", "Actually, he stood and bent his neck back — he painted looking UP at the ceiling. His neck still hurts from the memory of it!"),
        ("Is art supposed to be 'good'?", "Art is supposed to be honest. The best art isn't the most perfect — it's the most brave. So grab a pencil and make something only you could make."),
    ],
    quiz=[
        ('How many paintings did Van Gogh sell in his lifetime?', ['One', 'Ten', 'A hundred'], 0),
        ('What is abstract art?', ['Art that expresses feelings with shapes and colours', 'A type of painting', 'A famous artist'], 0),
        ('How old are the earliest cave paintings?', ['Over 40,000 years', '1,000 years', '100 years'], 0),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🎨 Magic Art Studio: Kaleidoscope, Famous Brushes &amp; Warhol Pop-Art</h2>
    <div class="game-controls" id="art-syms" style="margin-bottom:6px"></div>
    <div class="game-controls" id="art-brushes" style="margin-bottom:6px"></div>
    <div style="display:flex;justify-content:center;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
      <div class="game-controls" id="art-palette" style="margin:0"></div>
      <input id="art-custom-col" type="color" value="#38bdf8" aria-label="Custom paint color" style="width:32px;height:28px;border:2px solid var(--blue);border-radius:6px;cursor:pointer">
      <label style="font-weight:bold;font-size:0.86rem"><span id="art-size-l">🖌️ Size:</span> <input id="art-size" type="range" min="2" max="24" value="8" style="width:86px;vertical-align:middle"> <span id="art-size-v">8 px</span></label>
    </div>
    <div style="text-align:center;margin:6px 0">
      <canvas id="art-canvas" width="580" height="370" style="max-width:100%;border:3px solid var(--purple);border-radius:16px;cursor:crosshair;touch-action:none"></canvas>
    </div>
    <div class="game-controls" style="margin-top:6px">
      <button class="surprise-btn" id="art-pop" type="button">💥 Warhol Pop-Art 4-Panel!</button>
      <button class="game-pill" id="art-paper" type="button">🌙 Paper: Night</button>
      <button class="mini-btn" id="art-undo" type="button">↩️ Undo</button>
      <button class="mini-btn" id="art-clear" type="button">🧹 Clear</button>
      <button class="game-pill" id="art-save" type="button">💾 Save PNG</button>
    </div>
    <div class="fact" id="art-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/art-studio-lab.js"></script>
  </section>''',
        js=""
    ),
))
SITES.append(dict(
    slug="music", emoji="🎵", title="Music Basics",
    category='fun', tags='music instruments rhythm sounds notes',
    intro_title="Every kid is a musician waiting to happen",
    facts=[
        "🎸 The electric guitar was invented in 1931 — before that, guitarists had to shout over a whole orchestra!",
        "🥁 Drumming is the oldest musical tradition — archaeologists have found drums that are 40,000 years old.",
        "🎹 A piano has 88 keys — 52 white keys and 36 black keys — covering more than seven octaves of musical notes!",
        "🎤 Singing in the shower sounds better because the hard walls bounce the sound back at you, making your voice richer.",
        "🐝 Bees can be trained to recognise musical pitch — they do a little waggle dance to show which note they like.",
        "🌙 Music can slow your heartbeat and calm your nerves — doctors now use 'music therapy' for patients recovering from illness.",
    ],
    reveals=[
        ("Why do some songs make you want to dance?", "Because your brain is wired to feel rhythm — research shows that even babies bounce to a beat. Your body hears music before your brain does."),
        ("What is the difference between music and noise?", "Music has patterns — regular beats, repeated melodies, recognisable structure. Your brain loves patterns, which is why music feels so good."),
        ("Can animals make music?", "Some can! Birds sing complex songs, whales sing across hundreds of kilometres of ocean, and elephants hum at frequencies too low for human ears to hear."),
    ],
    deep_dive=[
        ("The Math of Musical Octaves", "Musical notes are sound waves vibrating in Hertz (Hz). Middle A vibrates at 440 Hz. Double the frequency to 880 Hz and you hear the exact same note ONE OCTAVE higher — Pythagoras discovered musical ratios on vibrating strings over 2,500 years ago!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🎹 Offline Synth Piano &amp; Melody Challenge v2.0</h2>
    <p style="margin-bottom:10px">Tap the keys (or keyboard <strong>A S D F G H J K</strong>) to jam, switch synth voices, learn a guided song, record your own melody, or play the <strong>🎵 Melody Game</strong> at Slow / Medium / Fast speed!</p>
    <div class="game-controls">
      <select id="piano-voice" class="mini-select" aria-label="Synth voice">
        <option value="triangle" selected>🎹 Soft Piano</option>
        <option value="square">🎮 8-Bit Chiptune</option>
        <option value="sine">🔔 Crystal Bell</option>
        <option value="sawtooth">🎸 Synth Lead</option>
      </select>
      <select id="piano-speed" class="mini-select" aria-label="Melody speed">
        <option value="950" selected>🐢 Slow (Relaxed)</option>
        <option value="740">🚶 Medium</option>
        <option value="560">⚡ Fast</option>
      </select>
      <select id="piano-song" class="mini-select" aria-label="Learn a guided song">
        <option value="">🎼 Learn a Song...</option>
        <option value="twinkle">⭐ Twinkle Twinkle</option>
        <option value="ode">🎉 Ode to Joy</option>
        <option value="mary">🐑 Mary's Lamb</option>
        <option value="space">🚀 Space Fanfare</option>
      </select>
    </div>
    <div style="text-align:center;margin:8px 0">
      <canvas id="piano-wave" width="440" height="68" style="max-width:100%;border:2px solid var(--purple);border-radius:12px;background:#0f172a"></canvas>
    </div>
    <div id="melody-dots" style="text-align:center;font-size:1.1rem;min-height:1.4em;margin-bottom:6px"></div>
    <div class="piano-keys" id="piano-keys"></div>
    <div class="game-controls" style="margin-top:12px">
      <button class="surprise-btn" type="button" id="melody-start">🎵 Play Melody Game</button>
      <button class="mini-btn" type="button" id="melody-replay" hidden>🔁 Replay Pattern</button>
      <button class="mini-btn" type="button" id="piano-rec">🔴 Record</button>
      <button class="mini-btn" type="button" id="piano-play-rec" hidden>▶️ Play Recording</button>
    </div>
    <div class="quiz-score" id="piano-status" style="text-align:center" aria-live="polite">Free-play mode! Tap any key to hear real sound waves.</div>
    <script src="../../assets/synth-piano.js"></script>
  </section>''',
        js=""
    ),
))

SITES.append(dict(
    slug="legends", emoji="🐉", title="Mythical Creatures",
    category='fun', tags='mythical legends dragons unicorns stories myths',
    intro_title="Dragons, unicorns and creatures that never were",
    facts=[
        "🐉 Dragon myths appear in almost EVERY culture on Earth — from Europe to China to South America.",
        "🦄 The word 'unicorn' comes from the Latin 'unicornis' meaning 'one-horn' — early sailors thought narwhal tusks were unicorn horns!",
        "🐲 Chinese dragons are friendly — they bring rain and control rivers, unlike the fire-breathing dragons of European legends.",
        "🦅 The phoenix rises from its ashes — a symbol of rebirth and renewal that's been around for 3,000 years.",
        "🧜‍♀️ Mermaid legends may have come from sightings of manatees — slow, gentle sea cows that surface like they're watching you.",
        "🐉 The earliest known dragon legend is carved into a stone tablet over 4,000 years old — in ancient Mesopotamia.",
    ],
    reveals=[
        ("Why do dragons appear in so many different cultures?", "Because humans everywhere look up at the sky and wonder — maybe dragons are our way of making sense of storms, volcanoes and the unknown."),
        ("What is a kraken?", "A legendary sea monster from Scandinavian folklore — said to be so big it could pull a whole ship down with its tentacles. Real giant squid weren't confirmed until the 2000s!"),
        ("Are there real animals that inspired mythical creatures?", "Yes! The one-horned rhinoceros inspired the unicorn, giant octopuses inspired the kraken, and dinosaur bones inspired dragon legends all over the world."),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🐉 Mythical Creature Mashup Creator</h2>
    <div id="leg-preview" class="periodic-detail" style="text-align:center;margin-bottom:10px"></div>
    <div class="game-controls" id="leg-ctrls" style="margin-bottom:8px"></div>
    <div class="fact" id="leg-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/legends-mashup-lab.js"></script>
  </section>''',
        js=""
    ),
    quiz=[
        ("What was a narwhal tusk thought to be?", ["A unicorn horn", "A dragon tooth", "A mermaid's comb"], 0),
        ("Where do dragon legends come from?", ["Almost every culture on Earth", "Only Europe", "Only Asia"], 0),
        ("What does a phoenix symbolise?", ["Rebirth and renewal", "Good luck", "Speed"], 0),
    ],
))
SITES.append(dict(
    slug="wordplay", emoji="🗣️", title="Silly Wordplay",
    category='fun', tags='words rhymes puns language funny silly',
    intro_title="Words are playful — and puns are serious fun",
    facts=[
        "🤣 The longest known English pun is over 200 words long — it's a riddle about a riddle, and it goes on and on and on!",
        "🔤 A 'palindrome' reads the same backwards — like 'racecar' and 'level'. People have even written whole palindrome poems thousands of words long!",
        "🗣️ English has over 170,000 words — and about 10 new ones are added every day. You're speaking a living, breathing language!",
        "🎭 A 'portmanteau' is when two words smash together — like 'smog' (smoke + fog) or 'brunch' (breakfast + lunch).",
        "😂 The Oxford Dictionary says the most punny English word is 'pun' itself — because a pun is a word that plays on words!",
        "🐝 The word 'wordplay' was first used in print in the 1500s — people have been making up silly puns for 500 years.",
    ],
    reveals=[
        ("What's the difference between a pun and a joke?", "A pun plays with words — a joke plays with situations. A good pun makes you groan AND smile at the same time."),
        ("Why do people love dad jokes?", "Because they're the most predictable kind of humour — and that's exactly why they're so good. You know the punchline is coming, and you laugh anyway!"),
        ("Can you invent your own word?", "Yes! Linguists call it a 'neologism'. In fact, 'podcast', 'blog' and 'meme' all started as someone's silly invention."),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🪞 Palindrome Mirror &amp; Wordplay Lab</h2>
    <div style="text-align:center;margin-bottom:10px">
      <input id="wrd-in" type="text" maxlength="24" value="RACECAR" aria-label="Word to test" style="font-size:1.1rem;font-weight:800;padding:8px 14px;border-radius:10px;border:2px solid var(--border);text-align:center;max-width:300px">
    </div>
    <div class="game-controls" id="wrd-btns" style="margin-bottom:8px"></div>
    <div class="fact" id="wrd-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/wordplay-lab.js"></script>
  </section>''',
        js=""
    ),
    quiz=[
        ("What is a palindrome?", ["A word that reads the same backwards", "A type of poem", "A silly name"], 0),
        ("What is a portmanteau?", ["Two words smashed into one", "A type of pun", "A long word"], 0),
        ("How many new words are added to English every day?", ["About 10", "About 100", "About 1,000"], 0),
    ],
))

SITES.append(dict(
    slug="how-things-made", emoji="🏭", title="How Things Are Made",
    category='fun', tags='how things are made chocolate paper factories making',
    intro_title="From raw materials to finished objects — follow the journey!",
    facts=[
        "🍫 A single chocolate bar travels about 2,000 kilometres from cocoa tree to your hand.",
        "📄 A paper bag uses about 20% less energy than a plastic bag — but it takes 1 month to break down in landfill.",
        "🚗 A car is made of about 30,000 individual parts — and every single one has a job to do.",
        "🛢️ It takes millions of years for oil to form underground from ancient plants and sea creatures — which is why we need to look after Earth's resources!",
        "👟 A pair of trainers has over 250 parts — laces, eyelets, soles, cushioning and more.",
        "🪑 A wooden chair goes through 30+ steps from forest to furniture — each one done by a different craftsman.",
    ],
    reveals=[
        ("How is paper made?", "Wood is chipped, boiled, bleached and pressed into giant sheets. The fastest way to recycle paper is to make it into new paper — but after 5-7 times, the fibres get too short to reuse."),
        ("Why is glass so special for recycling?", "Because glass can be recycled over and over and over again — it never wears out. A jar can become a bottle can become a jar forever!"),
        ("What is the hardest thing to recycle?", "Plastic bags and film — they tangle in recycling machines and ruin the process. So next time, make sure your plastic is clean, dry and in the right bin!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🏭 Mini Factory Assembly Line</h2>
    <div class="game-controls" id="fac-prods" style="margin-bottom:8px"></div>
    <div class="game-controls" id="fac-steps" style="margin-bottom:8px"></div>
    <div class="fact" id="fac-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/factory-line-lab.js"></script>
  </section>''',
        js=""
    ),
    quiz=[
        ("How far does a chocolate bar travel from tree to hand?", ["About 2,000 km", "About 100 km", "About 10,000 km"], 0),
        ("How many parts are in a pair of trainers?", ["Over 250", "About 50", "About 1,000"], 0),
        ("What material can be recycled forever?", ["Glass", "Plastic", "Paper"], 0),
    ],
))
SITES.append(dict(
    slug="time-calendars", emoji="🕰️", title="Time & Calendars",
    category='fun', tags='time calendars days months history of clocks',
    intro_title="How humans learned to count the days",
    facts=[
        "📅 The ancient Egyptians invented the first calendar based on the sun and the stars — about 4,000 years ago!",
        "⏰ A day is exactly 24 hours long — but the Earth used to spin faster, so a day used to be shorter!",
        "🗓️ The Roman calendar had only 10 months — January and February were added later, which is why July is named after Julius Caesar!",
        "🕰️ The first mechanical clocks were huge — they were the size of a room and could only tell the time to the hour!",
        "🌙 A month is based on the Moon's cycle — 'month' and 'moon' come from the same ancient word!",
        "⏳ An hour has 60 minutes because the ancient Babylonians counted in 60s — a number system they invented over 4,000 years ago!",
    ],
    reveals=[
        ("Why does a leap year have 366 days?", "Because the Earth actually takes about 365.25 days to orbit the sun — so every 4 years we add an extra day to catch up!"),
        ("Who invented the clock?", "No one person did — clocks evolved over thousands of years, from sundials and water clocks to the first mechanical clocks in European monasteries around 1300."),
        ("Why do we have different time zones?", "Because the Earth spins! When it's noon in London it's midnight in Australia — so we divide the world into 24 zones, each one hour apart."),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🌍 World Time Zones &amp; Day/Night Lab</h2>
    <div style="max-width:460px;margin:0 auto 12px;text-align:center">
      <label style="font-weight:700">🕒 Rotate Earth (UTC Hour)<input id="tz-utc" type="range" min="0" max="23" value="15" style="width:100%"></label>
    </div>
    <div id="tz-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(95px,1fr));gap:8px;margin-bottom:10px"></div>
    <div class="fact" id="tz-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/time-zones-lab.js"></script>
  </section>''',
        js=""
    ),
    quiz=[
        ("How many days are in a leap year?", ["366", "365", "364"], 0),
        ("Why do we count 60 minutes in an hour?", ["The ancient Babylonians counted in 60s", "Because of fingers", "It's random"], 0),
        ("What is a month based on?", ["The Moon's cycle", "The sun", "A star"], 0),
    ],
    deep_dive=[
        ("The Missing 10 Days of 1582", "When Europe switched from the Julian calendar to the more accurate Gregorian calendar in October 1582, Thursday October 4 was immediately followed by Friday October 15 — 10 calendar days vanished overnight to fix seasonal drift!"),
    ],
))


# ==================== NEW SITES: BUILDING, CHEMISTRY, SCIENCE, HISTORY & WILD FACTS ====================

SITES.append(dict(
    slug="minecraft-science", emoji="⛏️", title="Minecraft & Real Science",
    category="builders", tags="minecraft blocks obsidian redstone diamond creeper netherite physics biomes geology",
    intro_emoji="⛏️", intro_title="The real-world science hidden inside Minecraft!",
    facts=[
        "🖤 Real obsidian IS volcanic glass formed when lava cools super fast — it's sharper than surgical steel, though unlike Minecraft it shatters easily instead of being blast-proof!",
        "🐷 The Creeper was born from a coding accident in 2009: creator Markus 'Notch' Persson accidentally swapped a pig's height and length numbers, creating a tall green monster!",
        "💎 Real diamonds form 150+ kilometres underground under crushing heat and pressure — pure carbon atoms locked into one of the hardest crystal structures in nature.",
        "⚡ Redstone circuits work just like real computer logic gates (NOT, AND, OR, XOR) — players have even built working 8-bit CPUs and calculators inside Minecraft!",
        "🧊 In Minecraft, a single bucket of water spreads out endlessly — in real life, water is one of the weirdest chemicals on Earth because solid ice is LESS dense than liquid water, so it floats!",
        "🌋 Netherite is fictional, but its real-world cousin is Tungsten Carbide — an ultra-dense metal alloy with the highest melting point of any pure metal (3,422°C)!",
    ],
    reveals=[
        ("Could a real person carry a full Minecraft inventory of gold blocks?", "No way! One cubic metre of solid gold weighs 19,300 kg (about 3 elephants). A full inventory of 64-stacks of gold blocks would weigh over 44 MILLION kilograms — heavier than a cruise ship!"),
        ("How big is a Minecraft world compared to Earth?", "A Minecraft Java world is 60,000 km × 60,000 km — a surface area of 3.6 billion square kilometres, which is roughly 7 TIMES the entire surface area of planet Earth!"),
        ("Why does real TNT explode?", "TNT (trinitrotoluene) is a chemical molecule packed with nitrogen and oxygen atoms. When triggered, it breaks apart in microseconds into super-hot expanding gases!"),
    ],
    deep_dive=[
        ("Turing Completeness in Redstone", "Because Redstone can build NOT and OR gates (plus memory latches), Minecraft is mathematically 'Turing complete' — meaning anything a real computer can calculate, a giant Redstone machine can theoretically calculate too!"),
        ("Biome Science", "Minecraft's biomes (taiga, savanna, mesa/badlands, mangrove swamp) mirror real climate zones driven by latitude, rainfall, and elevation — real 'mesa' stripes are sedimentary rock layers millions of years old."),
    ],
    quiz=[
        ('How was the Minecraft Creeper originally invented?', ["A coding typo swapping a pig's height and length", 'Inspired by a real lizard', 'Designed for a Halloween contest'], 0),
        ('What element are real diamonds made of?', ['Pure carbon', 'Compressed iron', 'Frozen quartz'], 0),
        ("Roughly how many times bigger than Earth's surface is a Minecraft world?", ['About 7 times bigger', 'About half as big', 'The exact same size'], 0),
        ('Which real-world property makes real obsidian different from Minecraft obsidian?', ['It is super sharp volcanic glass, but brittle', 'It floats on water', 'It is magnetic'], 0),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>⛏️ Minecraft vs. Real-World Physics Lab</h2>
    <div class="game-controls" id="mcs-blocks" style="margin-bottom:8px"></div>
    <canvas id="mcs-canvas" width="560" height="220" style="width:100%;max-width:560px;display:block;margin:0 auto 10px;border-radius:14px;border:2px solid var(--border)"></canvas>
    <div class="game-controls" id="mcs-tests" style="margin-bottom:8px"></div>
    <div class="fact" id="mcs-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/minecraft-science-lab.js"></script>
  </section>''',
        js=""
    ),
))

SITES.append(dict(
    slug="lego-engineering", emoji="🧱", title="LEGO & Engineering",
    category="builders", tags="lego bricks engineering gears technic plastic math combinations space juno",
    intro_emoji="🧱", intro_title="Tiny bricks, giant engineering!",
    facts=[
        "🤯 Six standard 2×4 LEGO bricks of the same colour can be combined in 915,103,765 different ways — mathematically proven by a computer scientist in 2004!",
        "🔬 LEGO moulds are machined to a precision of 0.002 millimetres (2 micrometres) — thinner than a human red blood cell — so bricks from 1958 still snap cleanly onto bricks made today!",
        "🧪 Most LEGO bricks are made from ABS plastic (Acrylonitrile Butadiene Styrene), chosen because it is glossy, tough, non-toxic, and keeps its 'clutch power' for decades.",
        "🚀 Three custom aluminium LEGO minifigures (Galileo, Juno, and Jupiter) actually flew to Jupiter aboard NASA's Juno spacecraft in 2011!",
        "🏗️ A single 2×2 LEGO brick can support over 420 kilograms (about 950 pounds) before crushing — you could stack roughly 375,000 bricks on top of one before the bottom brick gives up!",
        "⚙️ LEGO Technic uses real mechanical engineering principles: gear ratios trade speed for torque (turning power), and triangles brace bridges so they don't wobble.",
    ],
    reveals=[
        ("Where does the name 'LEGO' come from?", "From the Danish words 'leg godt', which mean 'play well'! Founder Ole Kirk Christiansen started making wooden toys in Billund, Denmark in 1932."),
        ("Why do LEGO minifigure heads have a tiny hole in the top?", "Safety engineering! The tiny holes allow air to pass through if a piece were ever accidentally swallowed."),
        ("How do gear ratios work in LEGO Technic?", "If a small 8-tooth gear turns a big 24-tooth gear, the big gear spins 3 times slower — but with 3 times MORE turning force (torque) to climb ramps or lift heavy loads!"),
    ],
    deep_dive=[
        ("The 915 Million Brick Proof", "For decades people guessed 6 2×4 bricks had 102,981,500 combinations (counting only towers of height 6). Mathematician Søren Eilers wrote a computer program in 2004 that checked all shapes and proved the true number is 915,103,765!"),
        ("Why Triangles Beat Squares in Bridges", "A square made of 4 Technic beams can shear into a diamond when pushed from the side. Adding one diagonal beam splits it into two triangles, locking the angles completely rigid — that's called a truss!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>⚙️ LEGO Technic Gear Ratio, Compound Gearbox &amp; Torque Lab v2.0</h2>
    <p style="margin-bottom:10px">Build <strong>Single</strong>, <strong>3-Gear Idler</strong>, or <strong>Compound 2-Stage Gearboxes</strong> with real LEGO Technic tooth sizes! Test your gearbox on the live Hill Climber, Drag Strip, or Crane Winch and complete the 8 engineering missions!</p>
    <div class="game-controls">
      <button class="game-pill active" type="button" data-gear-mode="single">⚙️ Single (2 Gears)</button>
      <button class="game-pill" type="button" data-gear-mode="idler">🔁 Idler (3 Gears)</button>
      <button class="game-pill" type="button" data-gear-mode="compound">⛓️ Compound (2-Stage)</button>
    </div>
    <div class="game-controls">
      <label style="font-weight:bold">Driver A:
        <select id="gear-a" class="mini-select"><option value="8" selected>8T</option><option value="12">12T</option><option value="16">16T</option><option value="20">20T</option><option value="24">24T</option><option value="40">40T</option></select>
      </label>
      <label id="gear-m-wrap" style="font-weight:bold" hidden>Idler M:
        <select id="gear-m" class="mini-select"><option value="8">8T</option><option value="12">12T</option><option value="16" selected>16T</option><option value="20">20T</option><option value="24">24T</option><option value="40">40T</option></select>
      </label>
      <label style="font-weight:bold">Driven B:
        <select id="gear-b" class="mini-select"><option value="8">8T</option><option value="12">12T</option><option value="16">16T</option><option value="20">20T</option><option value="24" selected>24T</option><option value="40">40T</option></select>
      </label>
      <span id="gear-s2-wrap" style="display:inline-flex;gap:8px;align-items:center;flex-wrap:wrap" hidden>
        <label style="font-weight:bold">Stage 2 C:
          <select id="gear-c" class="mini-select"><option value="8" selected>8T</option><option value="12">12T</option><option value="16">16T</option><option value="20">20T</option><option value="24">24T</option><option value="40">40T</option></select>
        </label>
        <label style="font-weight:bold">Output D:
          <select id="gear-d" class="mini-select"><option value="8">8T</option><option value="12">12T</option><option value="16">16T</option><option value="20">20T</option><option value="24" selected>24T</option><option value="40">40T</option></select>
        </label>
      </span>
    </div>
    <div class="game-controls">
      <button class="game-pill active" type="button" data-gear-bench="hill">🏔️ Hill Climber</button>
      <button class="game-pill" type="button" data-gear-bench="drag">🏎️ Drag Strip</button>
      <button class="game-pill" type="button" data-gear-bench="crane">🏗️ Crane Winch</button>
      <button class="mini-btn" type="button" id="gear-rev">↻ Motor: CW</button>
      <button class="mini-btn" type="button" id="gear-pause">⏸️ Pause</button>
      <label style="font-weight:bold;font-size:0.88rem">⚡ <span id="gear-rpm-out">60 RPM</span> <input id="gear-rpm" type="range" min="20" max="140" value="60" style="width:85px"></label>
    </div>
    <div style="text-align:center;margin:8px 0"><canvas id="gear-canvas" width="580" height="255" style="max-width:100%;border:3px solid var(--blue);border-radius:16px;background:var(--surface-alt)"></canvas></div>
    <div class="fact" id="gear-readout" style="text-align:center;font-weight:bold"></div>
    <div class="periodic-detail" id="gear-studs" style="text-align:center;margin-top:6px"></div>
    <div class="fact" id="gear-mission" style="text-align:center;margin-top:8px"></div>
    <div class="game-controls" style="margin-top:8px">
      <button class="surprise-btn" type="button" id="gear-test">🔧 Test Mission Build!</button>
    </div>
    <div class="quiz-score" id="gear-score" aria-live="polite" style="text-align:center">Missions completed: 0 / 8</div>
    <script src="../../assets/lego-gears.js"></script>
  </section>''',
        js=""
    ),
))

SITES.append(dict(
    slug="chemistry-lab", emoji="🧪", title="Chemistry & Atoms",
    category="science", tags="chemistry atoms molecules reactions periodic table protons electrons water salt lab",
    intro_emoji="🧪", intro_title="Mix atoms, build molecules, unlock matter!",
    facts=[
        "⚛️ Everything you can touch — your desk, air, stars, and YOU — is made of tiny atoms. A single drop of water holds more than a sextillion (1,000,000,000,000,000,000,000) water molecules!",
        "🎈 Atoms are over 99.9999999% empty space! If an atom's nucleus were the size of a marble in the middle of a football stadium, its electrons would be specks zipping around the outer seats.",
        "🧂 Pure sodium metal explodes in water and chlorine is a toxic yellow gas — yet chemically bonded together (NaCl), they make ordinary table salt you sprinkle on chips!",
        "🔥 Exothermic reactions release heat (like a campfire or hand warmers), while endothermic reactions absorb heat and feel cold (like instant ice packs!).",
        "🍋 Acids (like lemon juice and vinegar) have a pH below 7 and taste sour; bases (like baking soda and soap) have a pH above 7 and feel slippery. Mixing them makes fizzy CO₂ gas!",
        "🌟 Every heavy element on Earth — including the iron in your blood and gold in jewellery — was forged inside ancient exploding stars (supernovas) and colliding neutron stars!",
    ],
    reveals=[
        ("What decides which element an atom is?", "Its number of protons (the atomic number)! Every atom with 1 proton is Hydrogen, 6 protons is Carbon, and 79 protons is Gold."),
        ("Why does ice float on liquid water?", "When water freezes, its H₂O molecules lock into a hexagonal crystal lattice with extra space between them — making solid ice about 9% less dense than liquid water!"),
        ("What is a noble gas?", "Elements in the far-right column of the Periodic Table (like Helium and Neon). Their outer electron shells are completely full, so they almost never react with other elements!"),
    ],
    deep_dive=[
        ("Covalent vs. Ionic Bonds", "Atoms bond to fill their outer electron shells. In ionic bonds (like NaCl salt), one atom transfers an electron to another so opposite charges attract. In covalent bonds (like H₂O water), atoms share electrons!"),
        ("Conservation of Mass", "In any chemical reaction, atoms are never created or destroyed — they just rearrange into new partners, like taking apart a LEGO model and rebuilding the exact same bricks into something new!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🧪 Visual Chemistry Molecule Maker v2.0</h2>
    <div class="game-controls" id="mol-atoms" style="margin-bottom:8px"></div>
    <div style="text-align:center;margin:6px 0">
      <canvas id="mol-canvas" width="620" height="270" style="max-width:100%;border:3px solid var(--purple);border-radius:16px;background:#0f172a"></canvas>
    </div>
    <div class="game-controls">
      <button class="surprise-btn" id="mol-react" type="button">⚗️ React &amp; Bond!</button>
      <button class="mini-btn" id="mol-clear" type="button">🧹 Clear Chamber</button>
    </div>
    <div class="fact" id="mol-info" style="text-align:center;margin:8px 0" aria-live="polite"></div>
    <div class="game-controls" id="mol-shelf"></div>
    <script src="../../assets/chemistry-molecule-lab.js"></script>
  </section>''',
        js=""
    ),
))

SITES.append(dict(
    slug="periodic-elements", emoji="⚛️", title="Extreme Elements",
    category="science", tags="periodic table elements gallium tungsten bismuth helium carbon mercury uranium chemistry",
    intro_emoji="⚛️", intro_title="Meet the wildest elements on the Periodic Table!",
    facts=[
        "💧 Gallium (Ga, #31) is a solid shiny metal on your desk — until you hold it in your hand! It melts at 29.8°C, turning into a silvery puddle from your body heat.",
        "🌈 Bismuth (Bi, #83) is a heavy metal that grows jaw-dropping rainbow 'hopper crystals' shaped like tiny Mayan pyramids when melted and cooled slowly!",
        "🔥 Tungsten (W, #74) has the highest melting point of any pure metal: 3,422°C — hotter than lava! Its symbol 'W' comes from its old name, Wolfram.",
        "🎈 Liquid Helium (He, #2) cooled near absolute zero (-271°C) turns into a 'superfluid' with zero friction — it literally climbs up and out of glass cups on its own!",
        "✏️ Carbon (C, #6) is a shape-shifter: depending on how its atoms connect, the exact same element forms soft grey pencil graphite, ultra-hard sparkling diamonds, OR football-shaped buckyballs!",
        "💥 Alkali metals like Sodium (Na), Potassium (K), and Caesium (Cs) are so soft you can slice them with a butter knife — and they fizz or explode on contact with water!",
    ],
    reveals=[
        ("Why are some element symbols totally different from their English names?", "Many come from Latin! Gold is Au (aurum), Silver is Ag (argentum), Iron is Fe (ferrum), Sodium is Na (natrium), and Lead is Pb (plumbum — where 'plumber' comes from!)."),
        ("Who invented the Periodic Table?", "Russian chemist Dmitri Mendeleev in 1869! He even left blank spaces for undiscovered elements and accurately predicted their properties before anyone found them!"),
        ("Which two elements are liquid at room temperature?", "Only Mercury (Hg, a shiny heavy metal) and Bromine (Br, a smelly reddish-brown nonmetal) are liquids at normal room temperature!"),
    ],
    deep_dive=[
        ("Island of Stability", "Scientists have created synthetic elements all the way up to #118 (Oganesson), though most decay in milliseconds. Nuclear physicists predict an 'Island of Stability' around elements 120–126 where superheavy atoms might last much longer!"),
        ("Check the Portal Tool!", "Head back to the HodderNet Home page and click '⚛️ Periodic Table' under Fun Tools to click and explore 45 elements interactively!"),
    ],
    quiz=[
        ('Which shiny metal melts right in the palm of your hand?', ['Gallium', 'Tungsten', 'Iron'], 0),
        ("Why is Gold's chemical symbol 'Au'?", ["From the Latin word 'aurum'", 'Because it was found in Australia', "From the word 'autumn'"], 0),
        ('Which element grows rainbow staircase-shaped crystals?', ['Bismuth', 'Helium', 'Carbon'], 0),
        ('Which pure metal has the highest melting point (3,422°C)?', ['Tungsten', 'Gallium', 'Sodium'], 0),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>⚛️ Extreme Elements Reactivity &amp; Melting Lab</h2>
    <div class="game-controls" id="eel-els" style="margin-bottom:8px"></div>
    <canvas id="eel-canvas" width="560" height="220" style="width:100%;max-width:560px;display:block;margin:0 auto 10px;border-radius:14px;border:2px solid var(--border)"></canvas>
    <div class="game-controls" id="eel-tests" style="margin-bottom:8px"></div>
    <div class="fact" id="eel-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/extreme-elements-lab.js"></script>
  </section>''',
        js=""
    ),
))

SITES.append(dict(
    slug="redstone-logic", emoji="⚡", title="Logic Gates & Computers",
    category="builders", tags="logic gates binary redstone computers coding boolean circuits transistors cpu math",
    intro_emoji="⚡", intro_title="How 1s, 0s, and Redstone gates think!",
    facts=[
        "0️⃣ Computers only speak binary — just two digits: 0 (OFF) and 1 (ON). Every video game, Minecraft world, song, and photo is secretly billions of 0s and 1s!",
        "🔌 A 'logic gate' is a tiny decision-maker: an AND gate only turns ON if BOTH inputs are ON; an OR gate turns ON if AT LEAST ONE input is ON!",
        "🔄 A NOT gate (inverter) flips the signal: ON becomes OFF, and OFF becomes ON — just like a Redstone torch stuck to the side of a block!",
        "🎯 An XOR ('exclusive OR') gate turns ON only when its two inputs are DIFFERENT — it's the secret ingredient computers use to add numbers together!",
        "🔬 A modern computer processor packs over 10 BILLION microscopic switches called transistors onto a silicon chip smaller than your fingernail!",
        "🧮 In binary, you count by powers of 2 (1, 2, 4, 8, 16...) instead of 10s. So the binary number 1001 equals 8 + 1 = 9!",
    ],
    reveals=[
        ("Why did computers choose binary instead of 0–9?", "Because electricity is super reliable when it only has to tell the difference between ON (high voltage) and OFF (low voltage) — no confusion from electrical noise!"),
        ("What is a 'byte'?", "8 binary digits (bits) grouped together! One byte can hold 256 different values (0 to 255) — enough to represent every letter, number, and symbol on your keyboard."),
        ("How does a computer add 1 + 1 in binary?", "With a 'Half Adder' circuit made of just ONE XOR gate and ONE AND gate! 1 + 1 in binary equals 10 (which means 2 in regular decimal)."),
    ],
    deep_dive=[
        ("NAND: The Universal Gate", "Mind-blowing computer science fact: you can build EVERY other logic gate (NOT, AND, OR, XOR) — and therefore an entire computer — using NOTHING except NAND ('NOT-AND') gates!"),
        ("Binary on One Hand", "Using binary, you can count up to 31 on just ONE hand (each finger is 1, 2, 4, 8, 16) — and up to 1,023 on two hands!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>⚡ Logic Gates &amp; CPU Circuit Lab v2.0</h2>
    <div class="game-controls" style="margin-bottom:10px">
      <button class="game-pill active" id="lg-tab-circuit" type="button">⚡ Circuit Puzzles (6 Levels)</button>
      <button class="game-pill" id="lg-tab-binary" type="button">🧮 Binary &amp; Truth Table</button>
    </div>
    <div id="lg-pane-circuit">
      <div class="game-controls" id="lg-levels" style="margin-bottom:6px"></div>
      <p id="lg-desc" style="text-align:center;margin:4px 0 8px"></p>
      <div style="text-align:center;margin:6px 0">
        <canvas id="lg-canvas" width="660" height="260" style="max-width:100%;border:3px solid var(--blue);border-radius:16px;cursor:pointer"></canvas>
      </div>
      <p id="lg-tip" style="text-align:center;font-size:0.86rem;opacity:0.85;margin:4px 0 8px"></p>
      <div style="display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
        <strong id="lg-g1-lbl">Gate 1:</strong>
        <div class="game-controls" id="lg-g1-row" style="margin:0"></div>
      </div>
      <div id="lg-g2-wrap" style="display:none;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
        <strong id="lg-g2-lbl">Gate 2:</strong>
        <div class="game-controls" id="lg-g2-row" style="margin:0"></div>
      </div>
      <div class="game-controls" style="margin-top:6px">
        <button class="game-pill active" id="lg-btn-test" type="button">✅ Test All Inputs</button>
        <button class="game-pill" id="lg-btn-next" type="button">Next Level ➡️</button>
      </div>
      <div class="quiz-score" id="lg-status" style="text-align:center" aria-live="polite"></div>
    </div>
    <div id="lg-pane-binary" style="display:none">
      <h3 id="lg-bin-title" style="color:#1971c2;margin:8px 0;text-align:center"></h3>
      <p id="lg-bin-target" class="game-prompt" style="font-size:1.45rem;margin:8px 0;text-align:center"></p>
      <div class="bin-bits" id="lg-bin-bits"></div>
      <div class="quiz-score" id="lg-bin-score" style="text-align:center" aria-live="polite"></div>
    </div>
    <script src="../../assets/logic-gates-lab.js"></script>
  </section>''',
        js=""
    ),
))

SITES.append(dict(
    slug="black-holes-quantum", emoji="🕳️", title="Black Holes & Quantum",
    category="science", tags="black holes quantum physics gravity relativity einstein neutron star space time dilation",
    intro_emoji="🌌", intro_title="Where gravity bends time and atoms break the rules!",
    facts=[
        "🕳️ A black hole's 'event horizon' is the point of no return — gravity is so intense that even light moving at 300,000 km/s cannot escape!",
        "⏰ Gravity actually slows down TIME! Thanks to Einstein's General Relativity, clocks tick slightly faster on top of a mountain than at sea level — GPS satellites have to correct for this every day!",
        "🍝 Falling feet-first into a stellar black hole would pull your feet much harder than your head, stretching you like a noodle — astronomers genuinely call this 'spaghettification'!",
        "⭐ A neutron star (the crushed core of an exploded giant star) is so dense that a single teaspoon of it would weigh about a BILLION tonnes — heavier than Mount Everest!",
        "🌊 In the quantum world, tiny particles like electrons and photons act like BOTH solid particles AND spread-out waves at the same time!",
        "📸 In 2019, scientists linked radio telescopes across the entire Earth to snap the very first real image of a supermassive black hole (M87*, 55 million light-years away)!",
    ],
    reveals=[
        ("Do black holes suck up everything in space like a vacuum cleaner?", "Nope! If our Sun magically turned into a black hole of the same mass, Earth would stay in the exact same orbit (though it would get very dark and freezing cold!)."),
        ("What is Hawking Radiation?", "Physicist Stephen Hawking calculated that quantum effects right at a black hole's edge cause it to slowly leak tiny amounts of energy — so over trillions of years, black holes actually evaporate!"),
        ("What is quantum entanglement?", "Two tiny particles can become linked so measuring one instantly tells you the state of its partner, even light-years away — Einstein famously called it 'spooky action at a distance'!"),
    ],
    deep_dive=[
        ("Sagittarius A*", "Right at the centre of our Milky Way galaxy sits a supermassive black hole called Sagittarius A* with the mass of about 4 million Suns — don't worry, we're safely 26,000 light-years away!"),
        ("Double-Slit Experiment", "When scientists fire single electrons one at a time through two tiny slits, they still create a wave interference pattern on the screen — as if each single electron went through BOTH slits at once!"),
    ],
    quiz=[
        ('What do astronomers call the stretching effect near a black hole?', ['Spaghettification', 'Noodling', 'Gravity-tug'], 0),
        ('How much would a single teaspoon of a neutron star weigh?', ['About a billion tonnes', 'About 10 kilograms', 'About as much as a car'], 0),
        ('What happens to time near super-strong gravity?', ['Time slows down', 'Time speeds up', 'Time runs backwards'], 0),
        ('What is the name of the point of no return around a black hole?', ['The event horizon', 'The dark ring', 'The gravity wall'], 0),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🕳️ Black Hole Relativity &amp; Quantum Physics Lab (3 Experiments!)</h2>
    <div class="game-controls" id="bhq-tabs" style="margin-bottom:10px"></div>

    <!-- Tab 1: Black Hole Light Bending & Time Dilation -->
    <div id="bhq-pane-0">
      <div id="bh-hud" class="periodic-detail" style="text-align:center;margin-bottom:6px;font-weight:700"></div>
      <div style="text-align:center;margin:6px 0">
        <canvas id="bh-canvas" width="620" height="290" style="max-width:100%;border:3px solid var(--purple);border-radius:16px;background:#050814"></canvas>
      </div>
      <div class="mastery-grid" style="max-width:540px;margin:6px auto">
        <label class="mastery-row"><span id="bh-aim-l">🔦 Photon Aim:</span><input id="bh-aim" type="range" min="-110" max="110" value="72"><span id="bh-aim-v">72 px</span></label>
        <label class="mastery-row"><span id="bh-dist-l">🧑‍🚀 Astronaut Distance:</span><input id="bh-dist" type="range" min="1.05" max="5.5" step="0.05" value="3.0"><span id="bh-dist-v">3.00× Rs</span></label>
      </div>
      <div class="game-controls">
        <button class="surprise-btn" id="bh-fire" type="button">🔦 Fire Photon</button>
        <button class="game-pill" id="bh-burst" type="button">✨ Fire 5 Photons</button>
      </div>
      <div class="fact" id="bh-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    </div>

    <!-- Tab 2: Quantum Double-Slit Experiment -->
    <div id="bhq-pane-1" style="display:none">
      <div style="text-align:center;margin:6px 0">
        <canvas id="ds-canvas" width="620" height="260" style="max-width:100%;border:3px solid var(--blue);border-radius:16px;background:#060b18"></canvas>
      </div>
      <div class="game-controls" style="margin-top:6px">
        <button class="game-pill" id="ds-fire1" type="button">⚡ Fire 1 Electron</button>
        <button class="surprise-btn" id="ds-fire30" type="button">🚀 Fire 30 Electrons</button>
        <button class="game-pill" id="ds-det" type="button">👁️ Slit Detector: OFF (Wave Mode)</button>
        <button class="mini-btn" id="ds-clear" type="button">🧹 Clear Screen</button>
      </div>
      <div class="fact" id="ds-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    </div>

    <!-- Tab 3: Superposition & Quantum Entanglement -->
    <div id="bhq-pane-2" style="display:none;text-align:center">
      <div id="q-box-vis" style="margin:10px auto;max-width:340px;padding:28px 16px;border-radius:18px;border:4px solid var(--purple);color:#ffffff;font-size:2rem;font-weight:900">📦 🌀 😺 / 😴 ?</div>
      <div class="game-controls" style="margin:8px 0">
        <button class="game-pill" id="q-super" type="button">🌀 Put in Superposition</button>
        <button class="surprise-btn" id="q-meas" type="button">👁️ Open Box (Measure!)</button>
        <button class="game-pill" id="q-ent" type="button">🔗 Entangle Earth ↔ Mars Pair</button>
      </div>
      <div class="fact" id="q-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
      <div class="periodic-detail" id="q-ent-vis" style="text-align:center;margin-top:6px;font-weight:700"></div>
    </div>

    <script src="../../assets/black-hole-quantum-lab.js"></script>
  </section>''',
        js=""
    ),
))

SITES.append(dict(
    slug="ancient-greece", emoji="🏺", title="Ancient Greece & Thinkers",
    category="history", tags="greece archimedes eratosthenes antikythera athens sparta olympics philosophy history",
    intro_emoji="🏺", intro_title="Ancient mathematicians, inventors, and big ideas!",
    facts=[
        "🌍 Around 240 BCE, Greek librarian Eratosthenes measured Earth's circumference using just TWO sticks, their shadows at noon, and geometry — and got within about 2% of the true answer!",
        "⚙️ The Antikythera Mechanism (found in a 2,100-year-old shipwreck) is a bronze gear-driven 'analog computer' that predicted solar eclipses and planetary positions!",
        "🛁 Mathematician Archimedes discovered how buoyancy works in his bathtub and supposedly ran through the streets shouting 'Eureka!' ('I found it!').",
        "🏅 The ancient Olympic Games began around 776 BCE in Olympia — Greek city-states even paused wars for an 'Olympic Truce' so athletes could travel safely.",
        "🎭 Ancient Greeks invented theatre (with comedy and tragedy masks), democracy (in Athens), and the word 'atom' ('atomos', meaning 'indivisible')!",
        "🦉 Archimedes also designed compound pulleys and levers, famously boasting: 'Give me a place to stand, and I shall move the Earth!'",
    ],
    reveals=[
        ("How did Eratosthenes measure Earth without leaving Egypt?", "On the summer solstice, the Sun shone straight down a well in Syene (zero shadow), while in Alexandria 800 km north it cast a 7.2° shadow — 1/50th of a full 360° circle. So 50 × 800 km = 40,000 km!"),
        ("What was the Library of Alexandria?", "The greatest library of the ancient world in Greek-ruled Egypt, holding hundreds of thousands of papyrus scrolls from across the Mediterranean."),
        ("How did Greek thinkers guess atoms existed 2,400 years ago?", "Philosopher Democritus reasoned that if you kept cutting a pebble in half forever, you'd eventually reach a tiny uncuttable building block — which he named 'atomos'!"),
    ],
    deep_dive=[
        ("Hero's Ancient Steam Engine", "Around 60 CE, Greek engineer Hero of Alexandria invented the 'aeolipile' — a spinning steam-powered sphere — 1,700 years before the Industrial Revolution!"),
        ("The Sieve of Eratosthenes", "Eratosthenes also invented a fast algorithm for finding prime numbers by crossing out multiples of 2, 3, 5, 7... — programmers still teach it today!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>⚖️ Archimedes Lever &amp; Fulcrum Physics Lab</h2>
    <canvas id="grk-canvas" width="560" height="215" style="width:100%;max-width:560px;display:block;margin:0 auto 10px;border-radius:14px;border:2px solid var(--border)"></canvas>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-bottom:10px">
      <label style="font-weight:700">🔺 Fulcrum Position<input id="grk-ful" type="range" min="18" max="78" value="50" style="width:100%"></label>
      <label style="font-weight:700">🔴 Push Weight (kg)<input id="grk-eff" type="range" min="15" max="60" value="30" style="width:100%"></label>
    </div>
    <div class="fact" id="grk-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/greece-lever-lab.js"></script>
  </section>''',
        js=""
    ),
    quiz=[
        ("How did Eratosthenes measure Earth's size in 240 BCE?", ["Using shadows and geometry", "Sailing around the world", "Using a telescope"], 0),
        ("What was the Antikythera Mechanism?", ["An ancient bronze gear computer for astronomy", "A Greek warship", "A type of chariot"], 0),
        ("What does the Greek word 'atomos' mean?", ["Indivisible (uncuttable)", "Super tiny", "Glowing"], 0),
    ],
))

SITES.append(dict(
    slug="world-war-codebreakers", emoji="🔐", title="Secret Codes & History",
    category="history", tags="codes ciphers cryptography enigma alan turing caesar cipher morse code bletchley history",
    intro_emoji="🔐", intro_title="How secret ciphers and math changed history!",
    facts=[
        "🏛️ Over 2,000 years ago, Julius Caesar sent secret military messages by shifting every letter in the alphabet 3 places forward — A became D, B became E!",
        "📡 Morse code turns letters into short dots (·) and long dashes (−). The most common English letter 'E' is just a single dot so telegraph operators could tap faster!",
        "🧠 During World War II, mathematician Alan Turing and thousands of codebreakers at Bletchley Park built electromechanical machines called Bombes to crack the Enigma cipher!",
        "🗣️ The Navajo Code Talkers created an unbroken spoken code in World War II using the Navajo language — for example, 'iron fish' meant submarine and 'hummingbird' meant fighter plane!",
        "🔍 Frequency analysis is a codebreaker's secret weapon: in English, the letters E, T, A, O, I, N show up most often, giving away simple letter-swap ciphers!",
        "🔒 Today, every secure website uses modern cryptography based on multiplying giant prime numbers that would take regular computers billions of years to factor!",
    ],
    reveals=[
        ("How many settings did the Enigma machine have?", "Over 158 quintillion (158,000,000,000,000,000,000) possible settings — and the settings changed every single midnight!"),
        ("What was the most famous Morse code distress signal?", "SOS (··· −−− ···)! It doesn't actually stand for 'Save Our Ship' — it was chosen simply because three dots, three dashes, three dots is super easy to recognise in static!"),
        ("What is the difference between a code and a cipher?", "A code replaces whole words or phrases (like 'hummingbird' = fighter plane), while a cipher scrambles individual letters (like shifting A → D)."),
    ],
    deep_dive=[
        ("The First Electronic Programmable Computer", "To crack an even harder cipher called Lorenz, engineer Tommy Flowers at Bletchley Park built Colossus in 1943 — the world's first programmable electronic digital computer!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🔐 Codebreaker Academy (23 Missions · Level 1 &amp; Level 2!)</h2>
    <p style="margin-bottom:10px">Use the <strong>Caesar Wheel</strong> below to test shifts or encode your own messages — then crack all <strong>23 secret missions</strong> across 10 real historical &amp; computer ciphers!</p>
    <div class="cipher-box">
      <input id="cipher-in" type="text" maxlength="60" value="HELLO HODDERNET" aria-label="Message to encode">
      <div class="game-controls" style="margin:10px 0">
        <label for="cipher-shift" style="font-weight:bold;color:var(--blue-dark)">Caesar Shift: <span id="shift-val">3</span></label>
        <input id="cipher-shift" type="range" min="-25" max="25" value="3">
      </div>
      <div class="fact" id="cipher-out" style="font-family:monospace;font-size:1.2rem;letter-spacing:2px;text-align:center"></div>
    </div>
    <details class="reveal" style="margin-top:12px">
      <summary>📖 Spy Decoder Cheat Sheet (A1Z26 · Atbash · Morse · Binary ASCII · Vigenère)</summary>
      <div class="cipher-ref">
        <strong>A1Z26:</strong> A=1 B=2 C=3 D=4 E=5 F=6 G=7 H=8 I=9 J=10 K=11 L=12 M=13 N=14 O=15 P=16 Q=17 R=18 S=19 T=20 U=21 V=22 W=23 X=24 Y=25 Z=26<br>
        <strong>Atbash Mirror:</strong> A↔Z B↔Y C↔X D↔W E↔V F↔U G↔T H↔S I↔R J↔Q K↔P L↔O M↔N<br>
        <strong>Morse:</strong> A ·− | C −·−· | D −·· | E · | N −· | O −−− | S ··· | T −<br>
        <strong>Binary ASCII Trick:</strong> Ignore the first 3 bits (<code>010</code>)! Convert the last 5 bits (16, 8, 4, 2, 1) to A1Z26: e.g. <code>01000001</code> → <code>00001</code> = 1 = <strong>A</strong>!<br>
        <strong>Vigenère Keyword:</strong> Each keyword letter gives a different shift (A=0, B=1, C=2... Z=25). Subtract each keyword letter's shift to decode!
      </div>
    </details>
    <hr class="soft-hr">
    <div class="card-head" style="margin-bottom:8px">
      <h3 id="mission-title" style="color:var(--pink-dark);margin:0"></h3>
      <div style="display:flex;gap:6px">
        <button class="mini-btn" type="button" id="mission-prev">⬅️ Prev</button>
        <button class="mini-btn" type="button" id="mission-next">Next ➡️</button>
      </div>
    </div>
    <p id="mission-brief" style="font-size:0.95rem;margin-bottom:8px"></p>
    <div class="fact" id="mission-code" style="font-family:monospace;font-size:1.45rem;font-weight:bold;letter-spacing:3px;text-align:center"></div>
    <form class="mission-input-row" id="mission-form">
      <input id="mission-guess" type="text" maxlength="20" placeholder="Type decoded word..." autocomplete="off" aria-label="Decoded answer">
      <button class="mini-btn" type="submit">🔓 Crack It!</button>
      <button class="mini-btn" type="button" id="mission-hint-btn">💡 Hint</button>
      <button class="mini-btn" type="button" id="mission-choices-btn">👀 Choices</button>
    </form>
    <div class="quiz-opts" id="mission-opts" style="justify-content:center;margin-top:8px" hidden></div>
    <div class="quiz-score" id="mission-score" aria-live="polite" style="margin-top:10px">Cracked: 0 / 23 (Crack 5 for a ⭐ star!)</div>
  </section>''',
        js='''(function(){
  function shiftText(str,n){
    var out="";
    for(var i=0;i<str.length;i++){
      var c=str.charCodeAt(i);
      if(c>=65&&c<=90)out+=String.fromCharCode(((c-65+n%26+26)%26)+65);
      else if(c>=97&&c<=122)out+=String.fromCharCode(((c-97+n%26+26)%26)+97);
      else out+=str[i];
    }
    return out;
  }
  var inp=document.getElementById("cipher-in"),rng=document.getElementById("cipher-shift");
  var sval=document.getElementById("shift-val"),outEl=document.getElementById("cipher-out");
  function updateCipher(){
    var s=Number(rng.value);
    sval.textContent=(s>0?"+":"")+s;
    outEl.textContent=shiftText(inp.value.toUpperCase(),s);
  }
  inp.addEventListener("input",updateCipher);
  rng.addEventListener("input",updateCipher);
  updateCipher();

  var missions=[
    {rank:"🟢 Rookie",type:"Caesar Cipher (Shift +3)",code:"GLDPRQG",plain:"DIAMOND",hint:"Shift each letter BACK 3 places (or paste into the Caesar Wheel above with shift -3!).",choices:["DIAMOND","EMERALD","REDSTONE"]},
    {rank:"🟢 Rookie",type:"Caesar Cipher (Shift +3)",code:"DWRPV",plain:"ATOMS",hint:"Shift each letter BACK 3: D→A, W→T, R→O...",choices:["ATOMS","WATER","LASER"]},
    {rank:"🟢 Rookie",type:"Reverse Cipher",code:"NAIDISBO",plain:"OBSIDIAN",hint:"Read the secret word completely backwards from right to left!",choices:["OBSIDIAN","NETHERITE","BASALT"]},
    {rank:"🔵 Agent",type:"Caesar Cipher (Shift +1)",code:"SFETUPOF",plain:"REDSTONE",hint:"Every letter moved 1 step forward in the alphabet (S→R, F→E...).",choices:["REDSTONE","REPEATER","PISTONS"]},
    {rank:"🔵 Agent",type:"Caesar Cipher (Shift +5)",code:"QJLT",plain:"LEGO",hint:"Shift every letter BACK 5 places! Q is 5 letters after L.",choices:["LEGO","GEAR","AXLE"]},
    {rank:"🔵 Agent",type:"Caesar Cipher (Shift +5)",code:"JZWJPF",plain:"EUREKA",hint:"Archimedes shouted this word! Shift each letter BACK 5 places.",choices:["EUREKA","ENIGMA","ATHENS"]},
    {rank:"🔵 Agent",type:"A1Z26 Number Code",code:"20-21-18-9-14-7",plain:"TURING",hint:"A=1, B=2, C=3... Open the Spy Cheat Sheet! 20=T, 21=U, 18=R...",choices:["TURING","ENIGMA","CIPHER"]},
    {rank:"🔵 Agent",type:"A1Z26 Number Code",code:"13-9-14-5-3-18-1-6-20",plain:"MINECRAFT",hint:"13=M, 9=I, 14=N, 5=E... A favourite block-building game!",choices:["MINECRAFT","REDSTONE","CRAFTING"]},
    {rank:"🟣 Master",type:"Atbash Mirror (A↔Z)",code:"TLOW",plain:"GOLD",hint:"Flip the alphabet like a mirror: A↔Z, B↔Y, G↔T, L↔O, D↔W!",choices:["GOLD","IRON","ZINC"]},
    {rank:"🟣 Master",type:"Atbash Mirror (A↔Z)",code:"XIZUG",plain:"CRAFT",hint:"Use the Atbash Mirror in the Cheat Sheet: X→C, I→R, Z→A...",choices:["CRAFT","BRICK","BLOCK"]},
    {rank:"🟣 Master",type:"Morse Code",code:"···  −−−  ···",plain:"SOS",hint:"The most famous distress signal in history! ··· = S, −−− = O.",choices:["SOS","TNT","DNA"]},
    {rank:"🟣 Master",type:"Morse Code",code:"−·−·  −−−  −··  ·",plain:"CODE",hint:"Check the Morse Cheat Sheet: −·−· = C, −−− = O, −·· = D, · = E!",choices:["CODE","DATA","NODE"]},
    {rank:"🟣 Master",type:"Morse Code",code:"−·  ·  −−−  −·",plain:"NEON",hint:"A glowing noble gas! −· = N, · = E, −−− = O, −· = N.",choices:["NEON","IRON","ZINC"]},
    {rank:"🏆 Genius",type:"2-Rail Fence Cipher",code:"EIM NGA",plain:"ENIGMA",hint:"The word was written in a zig-zag on 2 rows (E I M on top, N G A on bottom). Zip the two halves back together alternating: E-N-I-G-M-A!",choices:["ENIGMA","EUREKA","BINARY"]},
    {rank:"🏆 Genius",type:"ROT13 (Shift 13)",code:"DHNAGHZ",plain:"QUANTUM",hint:"ROT13 shifts by 13 — because 13+13=26, pasting DHNAGHZ into the Caesar Wheel at +13 decodes it!",choices:["QUANTUM","GRAVITY","NEUTRON"]},
    {rank:"🔥 Level 2 · Binary",type:"8-Bit Binary ASCII",code:"01001000 01001001",plain:"HI",hint:"Check the Binary ASCII trick in the Cheat Sheet! Last 5 bits: 01000=8 (H), 01001=9 (I)!",choices:["HI","GO","NO"]},
    {rank:"🔥 Level 2 · Binary",type:"8-Bit Binary ASCII",code:"01000011 01001111 01000100 01000101",plain:"CODE",hint:"Last 5 bits of each byte: 00011=3 (C), 01111=15 (O), 00100=4 (D), 00101=5 (E)!",choices:["CODE","DATA","BYTE"]},
    {rank:"🔥 Level 2 · Binary",type:"8-Bit Binary ASCII",code:"01000001 01010100 01001111 01001101",plain:"ATOM",hint:"Last 5 bits: 1 (A), 20 (T), 15 (O), 13 (M) — the building block of chemistry!",choices:["ATOM","IRON","GOLD"]},
    {rank:"🔥 Level 2 · Vigenère",type:"Vigenère Cipher (Keyword: CAT)",code:"NEZQ",plain:"LEGO",hint:"Keyword CAT repeats as C-A-T-C (shifts 2, 0, 19, 2). Subtract them: N-2=L, E-0=E, Z-19=G, Q-2=O!",choices:["LEGO","MARS","ATOM"]},
    {rank:"🔥 Level 2 · Vigenère",type:"Vigenère Cipher (Keyword: KEY)",code:"WEPC",plain:"MARS",hint:"Keyword KEY repeats as K-E-Y-K (shifts 10, 4, 24, 10). Subtract: W-10=M, E-4=A, P-24=R, C-10=S!",choices:["MARS","MOON","STAR"]},
    {rank:"🔥 Level 2 · Vigenère",type:"Vigenère Cipher (Keyword: SUN)",code:"KNNJ",plain:"STAR",hint:"Keyword SUN repeats as S-U-N-S (shifts 18, 20, 13, 18). Subtract each shift from K-N-N-J!",choices:["STAR","NOVA","LAVA"]},
    {rank:"🔥 Level 2 · Spy",type:"Hidden Acrostic Message",code:"Brave Robots Invent Clever Kinetic Structures",plain:"BRICKS",hint:"Read ONLY the very first letter of every word in the sentence!",choices:["BRICKS","ROBOTS","BLOCKS"]},
    {rank:"🔥 Level 2 · Spy",type:"QWERTY Keyboard Shift (1 key RIGHT)",code:"YTRZ",plain:"TREX",hint:"Look at a real QWERTY keyboard! Each letter was typed 1 key to the RIGHT of the true letter (Y→T, T→R, R→E, Z→X)!",choices:["TREX","DINO","FROG"]}
  ];

  var idx=0,solved={};
  var titleEl=document.getElementById("mission-title");
  var briefEl=document.getElementById("mission-brief");
  var codeEl=document.getElementById("mission-code");
  var guessEl=document.getElementById("mission-guess");
  var optsEl=document.getElementById("mission-opts");
  var scoreEl=document.getElementById("mission-score");

  function solvedCount(){return Object.keys(solved).length;}

  function checkAnswer(word){
    var m=missions[idx];
    var clean=(word||"").toUpperCase().trim();
    if(!clean)return;
    if(clean===m.plain){
      var isNew=!solved[idx];
      solved[idx]=true;
      var count=solvedCount();
      var extra="";
      if(count===5&&isNew&&window.HodderNet){
        window.HodderNet.markStar("world-war-codebreakers");
        window.HodderNet.celebrate();
        extra=" 🌟 Star earned!";
      }else if(count===missions.length&&isNew&&window.HodderNet){
        window.HodderNet.markStar("world-war-codebreakers");
        window.HodderNet.celebrate();
        extra=" 🏆 ALL 15 MISSIONS CRACKED — MASTER CODEBREAKER!";
      }
      scoreEl.textContent="🔓 CRACKED! "+m.code+" = "+m.plain+" · Cracked: "+count+" / "+missions.length+extra;
      guessEl.value="";
      renderMission(true);
    }else{
      scoreEl.textContent="🤔 Not '"+clean+"' — try again, check the Cheat Sheet, or click 💡 Hint!";
    }
  }

  function renderMission(keepScore){
    var m=missions[idx];
    var doneMark=solved[idx]?" ✅":"";
    titleEl.textContent="Mission "+(idx+1)+"/"+missions.length+" · "+m.rank+doneMark;
    briefEl.textContent="Cipher: "+m.type;
    codeEl.textContent=m.code;
    optsEl.hidden=true;
    optsEl.innerHTML="";
    var list=m.choices.slice().sort(function(){return Math.random()-0.5;});
    list.forEach(function(word){
      var b=document.createElement("button");
      b.type="button";
      b.className="quiz-opt";
      b.textContent=word;
      b.addEventListener("click",function(){checkAnswer(word);});
      optsEl.appendChild(b);
    });
    if(!keepScore){
      scoreEl.textContent="Cracked: "+solvedCount()+" / "+missions.length+(solved[idx]?" (Already cracked! ✅)":" (Crack 5 for a ⭐ star!)");
    }
  }

  document.getElementById("mission-form").addEventListener("submit",function(e){
    e.preventDefault();
    checkAnswer(guessEl.value);
  });
  document.getElementById("mission-hint-btn").addEventListener("click",function(){
    scoreEl.textContent="💡 Hint: "+missions[idx].hint;
  });
  document.getElementById("mission-choices-btn").addEventListener("click",function(){
    optsEl.hidden=!optsEl.hidden;
  });
  document.getElementById("mission-prev").addEventListener("click",function(){
    idx=(idx-1+missions.length)%missions.length;
    guessEl.value="";
    renderMission(false);
  });
  document.getElementById("mission-next").addEventListener("click",function(){
    idx=(idx+1)%missions.length;
    guessEl.value="";
    renderMission(false);
  });
  renderMission(false);
})();'''
    ),
))

SITES.append(dict(
    slug="wild-random-facts", emoji="🤯", title="Wild & Weird Facts",
    category="fun", tags="random facts trivia weird surprising mind blowing science history fun",
    intro_emoji="🤯", intro_title="Wait... is that REALLY true?! (Yes!)",
    facts=[
        "🎓 Oxford University was already teaching students in 1096 — more than 300 years BEFORE the Aztec Empire even started (1428)!",
        "🍌 Bananas are slightly radioactive because they contain natural potassium-40 — don't worry, you'd have to eat millions in one sitting to feel any effect!",
        "🍯 Real honey practically never spoils! Archaeologists have found 3,000-year-old pots of honey inside ancient Egyptian tombs that were still edible.",
        "🦈 Sharks are older than trees AND older than Saturn's rings! Sharks appeared ~450 million years ago, trees ~385 million, and Saturn's rings may be under 200 million years old.",
        "☁️ An average puffy cumulus cloud looks weightless, yet it weighs about 500,000 kilograms — roughly the weight of 100 elephants floating overhead!",
        "🐙 Wombats are the only animals in the world that make CUBE-shaped poop — which stops it from rolling off rocks when they mark their territory!",
    ],
    reveals=[
        ("Can you fold a piece of paper in half 42 times?", "Physically impossible by hand — and if you somehow could, its thickness would double 42 times and reach ALL THE WAY TO THE MOON (over 400,000 km)!"),
        ("Are there more trees on Earth or stars in the Milky Way?", "MORE TREES! Earth has roughly 3 TRILLION trees, while the Milky Way galaxy has around 100–400 billion stars!"),
        ("Why did Nintendo exist before lightbulbs were common?", "Nintendo was founded in Japan in 1889 — originally making handmade playing cards called Hanafuda!"),
    ],
    deep_dive=[
        ("Exponential Growth (The Paper Fold Math)", "Paper is about 0.1 mm thick. After 1 fold: 0.2 mm. After 10 folds: 10 cm. After 20 folds: 105 metres. After 42 folds: 0.1 mm × 2⁴² = 439,804 km — past the Moon!"),
        ("Want Even More?", "Open the '🎲 Fact Machine' tool on the HodderNet Home page for 40+ more rapid-fire random facts!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🚨 Fact or Myth Rapid-Fire Buzzer</h2>
    <div id="wld-prompt" class="periodic-detail" style="text-align:center;font-weight:800;margin-bottom:10px"></div>
    <div class="game-controls" id="wld-btns" style="margin-bottom:8px"></div>
    <div class="fact" id="wld-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/wild-facts-buzzer-lab.js"></script>
  </section>''',
        js=""
    ),
    quiz=[
        ("Which is older: Oxford University or the Aztec Empire?", ["Oxford University", "The Aztec Empire", "They started the same year"], 0),
        ("Roughly how much does an average puffy cumulus cloud weigh?", ["About 500,000 kg (100 elephants)", "About 5 kilograms", "Zero — air has no weight"], 0),
        ("Which food has been found still edible in 3,000-year-old Egyptian tombs?", ["Honey", "Cheese", "Bread"], 0),
        ("Are there more trees on Earth or stars in our Milky Way galaxy?", ["More trees on Earth (~3 trillion)", "More stars in the Milky Way", "About the same"], 0),
    ],
))

SITES.append(dict(
    slug="medieval-inventions", emoji="⚙️", title="History's Wild Inventions",
    category="history", tags="inventions printing press compass gunpowder trebuchet medieval history science engineering",
    intro_emoji="⚙️", intro_title="Clever machines that reshaped the world!",
    facts=[
        "🖨️ Johannes Gutenberg's movable-type printing press (around 1440) let books be printed thousands of times faster — kicking off a worldwide explosion of science and learning!",
        "🧭 The magnetic compass was first invented in Han Dynasty China over 2,000 years ago using naturally magnetic lodestone — originally for alignment before sailors used it at sea!",
        "🎆 Gunpowder was invented by Chinese alchemists around the 9th century while searching for a potion of immortality — instead, they accidentally invented fireworks!",
        "🏰 A medieval trebuchet wasn't a giant slingshot — it used a massive falling counterweight and a sling lever to hurl boulders over 300 metres using pure gravity physics!",
        "👓 Eyeglasses were invented in northern Italy around 1286 — before that, scholars with blurry eyesight couldn't easily read tiny handwriting once they got older!",
        "🌬️ Windmills first appeared in Persia (modern Iran) over 1,000 years ago to grind grain and pump water — the earliest clean wind energy!",
    ],
    reveals=[
        ("Why did Gutenberg's printing press matter so much?", "Before 1440, every book had to be copied by hand by scribes — taking months for one copy. Within 50 years of the press, over 20 million books had been printed across Europe!"),
        ("How did ancient sailors know which way North was with a lodestone?", "Earth itself acts like a giant bar magnet! A floating magnetized needle automatically aligns with Earth's magnetic field lines."),
        ("Why is a trebuchet more powerful than a simple seesaw catapult?", "Its long throwing arm plus a hinged sling creates a 'whip effect' that doubles the launch speed of the projectile right at release!"),
    ],
    deep_dive=[
        ("Chain Reactions of Invention", "Notice how inventions unlock each other: eyeglasses let older scholars read longer → printing presses spread books cheaply → scientists shared experiments across countries → the Scientific Revolution began!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>⚙️ Medieval Waterwheel Power Lab</h2>
    <canvas id="med-canvas" width="560" height="220" style="width:100%;max-width:560px;display:block;margin:0 auto 10px;border-radius:14px;border:2px solid var(--border)"></canvas>
    <div style="max-width:420px;margin:0 auto 10px;text-align:center">
      <label style="font-weight:700">🌊 River Flow Speed<input id="med-flow" type="range" min="0" max="10" value="5" style="width:100%"></label>
    </div>
    <div class="fact" id="med-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/medieval-machines-lab.js"></script>
  </section>''',
        js=""
    ),
    quiz=[
        ("What were Chinese alchemists looking for when they accidentally invented gunpowder?", ["A potion of immortality", "A way to make gold", "A stronger glue"], 0),
        ("What powered a medieval trebuchet?", ["A heavy falling counterweight and gravity", "Giant rubber bands", "Steam pressure"], 0),
        ("Around what year did Gutenberg's printing press spark a book revolution?", ["1440", "1940", "500 BCE"], 0),
    ],
))


# ==================== WAVE 2: INTERACTIVE PUZZLE & SANDBOX LABS ====================

SITES.append(dict(
    slug="number-sequences", emoji="🧩", title="Sequence & Pattern Cracker",
    category="math", tags="math patterns sequences fibonacci primes squares binary logic puzzles brain",
    intro_emoji="🧩", intro_title="Spot the hidden rule behind every number pattern!",
    facts=[
        "🌻 The Fibonacci sequence (1, 1, 2, 3, 5, 8, 13, 21...) is built by adding the previous two numbers — and appears in sunflower spirals, pinecones, and nautilus shells!",
        "🔢 Prime numbers (2, 3, 5, 7, 11, 13...) can ONLY be divided evenly by 1 and themselves. The largest known prime has over 41 MILLION digits!",
        "💻 Powers of 2 (1, 2, 4, 8, 16, 32, 64...) are the heartbeat of computers — notice how Minecraft item stacks max out at 64 (2⁶)!",
        "🔺 Triangular numbers (1, 3, 6, 10, 15, 21...) count how many bowling pins or dots form a neat triangle — add 1+2+3+4+5 and you get 15!",
        "📦 Square numbers (1, 4, 9, 16, 25...) have a secret shortcut: the gap between each square is always the next ODD number (+3, +5, +7, +9...)!",
        "❗ Factorials (1!, 2!, 3!, 4!, 5! = 1, 2, 6, 24, 120) grow astonishingly fast — 5! is how many ways you can line up 5 LEGO minifigures (120 ways)!",
    ],
    reveals=[
        ("Why do Minecraft stacks stop at 64?", "Because 64 = 2⁶ is a clean power of 2 in binary (1000000), making inventory math super tidy for computers!"),
        ("What is the Collatz Conjecture?", "Pick ANY positive whole number: if it's even, divide by 2; if it's odd, multiply by 3 and add 1. Repeat! Every number ever tested eventually reaches 1 — yet nobody in history has proved WHY!"),
        ("How do you add 1 + 2 + 3 + ... + 100 in 5 seconds?", "Young Carl Friedrich Gauss paired them up: (1+100) + (2+99) + ... = 50 pairs of 101 = 5,050!"),
    ],
    deep_dive=[
        ("Pascal's Triangle Secrets", "Start with 1 at the top; each number below is the sum of the two numbers above it (1 / 1 1 / 1 2 1 / 1 3 3 1 / 1 4 6 4 1). Hidden inside it are powers of 2 (row sums), triangular numbers, AND Fibonacci numbers!"),
        ("The Golden Ratio (φ ≈ 1.618)", "Divide any big Fibonacci number by the one before it (like 89 ÷ 55 or 144 ÷ 89) and you zoom right in on φ = 1.6180339..., the Golden Ratio!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🧩 Pattern Sequence Cracker (12 Levels!)</h2>
    <p style="margin-bottom:10px">Find the hidden math rule and type the next number in the sequence — solve 5 for a ⭐ star or crack all 12!</p>
    <div class="card-head" style="margin-bottom:8px">
      <h3 id="seq-title" style="color:var(--pink-dark);margin:0"></h3>
      <div style="display:flex;gap:6px">
        <button class="mini-btn" type="button" id="seq-prev">⬅️ Prev</button>
        <button class="mini-btn" type="button" id="seq-next">Next ➡️</button>
      </div>
    </div>
    <div class="fact" id="seq-prompt" style="font-family:monospace;font-size:1.5rem;font-weight:bold;text-align:center;letter-spacing:2px"></div>
    <form class="mission-input-row" id="seq-form">
      <input id="seq-guess" type="number" placeholder="Next number?" autocomplete="off" aria-label="Next number in sequence">
      <button class="mini-btn" type="submit">✅ Check</button>
      <button class="mini-btn" type="button" id="seq-hint">💡 Hint</button>
      <button class="mini-btn" type="button" id="seq-choices-btn">👀 Choices</button>
    </form>
    <div class="quiz-opts" id="seq-opts" style="justify-content:center;margin-top:8px" hidden></div>
    <div class="quiz-score" id="seq-score" aria-live="polite" style="margin-top:10px">Solved: 0 / 12 (Solve 5 for a ⭐ star!)</div>
  </section>''',
        js='''(function(){
  var puzzles=[
    {rank:"🟢 Warm-Up",seq:"2, 4, 6, 8, 10, ?",ans:12,hint:"Add 2 each step!",choices:[11,12,14]},
    {rank:"🟢 Warm-Up",seq:"5, 10, 15, 20, 25, ?",ans:30,hint:"Count by 5s!",choices:[28,30,35]},
    {rank:"🟢 Warm-Up",seq:"1, 2, 4, 8, 16, ?",ans:32,hint:"Powers of 2 — double the number each time!",choices:[24,30,32]},
    {rank:"🔵 Clever",seq:"1, 4, 9, 16, 25, ?",ans:36,hint:"Square numbers: 1×1, 2×2, 3×3, 4×4, 5×5, 6×6!",choices:[32,36,42]},
    {rank:"🔵 Clever",seq:"1, 1, 2, 3, 5, 8, 13, ?",ans:21,hint:"Fibonacci! Add the previous two numbers together (8 + 13).",choices:[19,20,21]},
    {rank:"🔵 Clever",seq:"1, 3, 6, 10, 15, ?",ans:21,hint:"Triangular numbers: the gap grows by 1 each time (+2, +3, +4, +5, +6)!",choices:[20,21,22]},
    {rank:"🔵 Clever",seq:"2, 3, 5, 7, 11, 13, ?",ans:17,hint:"Prime numbers! What is the next number after 13 divisible only by 1 and itself?",choices:[15,17,19]},
    {rank:"🟣 Tricky",seq:"1, 8, 27, 64, ?",ans:125,hint:"Cube numbers! 1³, 2³, 3³, 4³, 5³ (5×5×5)!",choices:[100,125,128]},
    {rank:"🟣 Tricky",seq:"3, 6, 12, 24, 48, ?",ans:96,hint:"Multiply by 2 every step (48 × 2)!",choices:[72,84,96]},
    {rank:"🟣 Tricky",seq:"100, 95, 85, 70, 50, ?",ans:25,hint:"Subtract 5, then 10, then 15, then 20, then 25!",choices:[20,25,30]},
    {rank:"🏆 Genius",seq:"1, 2, 6, 24, 120, ?",ans:720,hint:"Factorials! Multiply by 2, then ×3, then ×4, then ×5, then ×6 (120 × 6)!",choices:[240,600,720]},
    {rank:"🏆 Genius",seq:"2, 5, 11, 23, 47, ?",ans:95,hint:"Each step: double the number and add 1! (47 × 2 + 1)",choices:[94,95,96]}
  ];
  var idx=0,solved={};
  var titleEl=document.getElementById("seq-title"),promptEl=document.getElementById("seq-prompt");
  var guessEl=document.getElementById("seq-guess"),optsEl=document.getElementById("seq-opts"),scoreEl=document.getElementById("seq-score");

  function countSolved(){return Object.keys(solved).length;}
  function check(val){
    var n=Number(val);
    if(isNaN(n)||val==="")return;
    var p=puzzles[idx];
    if(n===p.ans){
      var isNew=!solved[idx];
      solved[idx]=true;
      var c=countSolved();
      var extra="";
      if(c===5&&isNew&&window.HodderNet){window.HodderNet.markStar("number-sequences");window.HodderNet.celebrate();extra=" 🌟 Star earned!";}
      else if(c===puzzles.length&&isNew&&window.HodderNet){window.HodderNet.markStar("number-sequences");window.HodderNet.celebrate();extra=" 🏆 ALL 12 PATTERNS CRACKED!";}
      scoreEl.textContent="🎉 Spot on! Answer = "+p.ans+" · Solved: "+c+" / "+puzzles.length+extra;
      guessEl.value="";
      render(true);
    }else{
      scoreEl.textContent="🤔 Not "+n+" — look closely at how each step changes, or click 💡 Hint!";
    }
  }
  function render(keepScore){
    var p=puzzles[idx];
    titleEl.textContent="Level "+(idx+1)+"/"+puzzles.length+" · "+p.rank+(solved[idx]?" ✅":"");
    promptEl.textContent=p.seq;
    optsEl.hidden=true;
    optsEl.innerHTML="";
    p.choices.slice().sort(function(){return Math.random()-0.5;}).forEach(function(num){
      var b=document.createElement("button");
      b.type="button";b.className="quiz-opt";b.textContent=num;
      b.addEventListener("click",function(){check(num);});
      optsEl.appendChild(b);
    });
    if(!keepScore)scoreEl.textContent="Solved: "+countSolved()+" / "+puzzles.length+(solved[idx]?" (Already solved! ✅)":" (Solve 5 for a ⭐ star!)");
  }
  document.getElementById("seq-form").addEventListener("submit",function(e){e.preventDefault();check(guessEl.value);});
  document.getElementById("seq-hint").addEventListener("click",function(){scoreEl.textContent="💡 Hint: "+puzzles[idx].hint;});
  document.getElementById("seq-choices-btn").addEventListener("click",function(){optsEl.hidden=!optsEl.hidden;});
  document.getElementById("seq-prev").addEventListener("click",function(){idx=(idx-1+puzzles.length)%puzzles.length;guessEl.value="";render(false);});
  document.getElementById("seq-next").addEventListener("click",function(){idx=(idx+1)%puzzles.length;guessEl.value="";render(false);});
  render(false);
})();'''
    ),
))

SITES.append(dict(
    slug="minecraft-crafting", emoji="⚒️", title="Crafting & Materials Lab",
    category="builders", tags="minecraft crafting grid recipes iron smelting glass compass metallurgy engineering",
    intro_emoji="⚒️", intro_title="Real-world material science behind crafting!",
    facts=[
        "🔥 Real iron smelting works a bit like a Minecraft furnace: you heat iron ore (iron oxide) with carbon-rich charcoal or coke so the carbon steals the oxygen away, leaving pure liquid iron!",
        "🏜️ Real glass really IS made by melting silica sand — at around 1,700°C! Adding tiny amounts of metal oxides colours it (cobalt makes blue, gold makes ruby red!).",
        "⚔️ Mixing pure iron with a tiny pinch of carbon (about 0.2%–2%) transforms it into STEEL — way harder and less brittle than raw iron!",
        "🧭 Real compasses work because Earth's spinning liquid-iron outer core generates a giant magnetic field that aligns magnetized steel needles north-south!",
        "🧱 Charcoal and diamonds are both carbon — burning wood with almost zero oxygen drives off water and gases, leaving lightweight black charcoal that burns hotter than wood!",
        "⚙️ Real gears, pistons, and levers convert motion from one direction to another — engineers call them 'simple machines' and every complex factory is built from them!",
    ],
    reveals=[
        ("Why can't you craft a diamond pickaxe in real life?", "Real diamonds are the hardest natural mineral for scratching, BUT they are brittle along crystal planes — whack a rock hard with a solid diamond hammer and it would shatter!"),
        ("How hot is a real blast furnace?", "Over 1,500°C — hot enough to melt iron into glowing orange liquid!"),
        ("What is an alloy?", "A recipe of two or more metals (or a metal + carbon) melted together to invent a brand-new material stronger than any ingredient alone — like bronze (copper + tin) or steel (iron + carbon)!"),
    ],
    deep_dive=[
        ("The Bronze Age → Iron Age Leap", "Early humans made bronze by melting copper (melts at 1,085°C) with tin. Iron melts much hotter (1,538°C), so humans had to invent better bellows and hotter furnaces before the Iron Age could begin around 1200 BCE!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>⚒️ 3×3 Crafting Table Puzzle Lab</h2>
    <p style="margin-bottom:10px">Pick an ingredient below, click squares on the 3×3 grid, and hit <strong>⚒️ Craft!</strong> Discover 5 recipes to earn a ⭐ star!</p>
    <div class="game-controls" id="craft-inv">
      <button class="game-pill active" type="button" data-item="W">🪵 Wood</button>
      <button class="game-pill" type="button" data-item="S">🦯 Stick</button>
      <button class="game-pill" type="button" data-item="C">🪨 Stone</button>
      <button class="game-pill" type="button" data-item="I">⚙️ Iron</button>
      <button class="game-pill" type="button" data-item="D">💎 Diamond</button>
      <button class="game-pill" type="button" data-item="R">⚡ Redstone</button>
      <button class="game-pill" type="button" data-item="K">🔥 Coal</button>
      <button class="game-pill" type="button" data-item="">🧽 Erase</button>
    </div>
    <div class="craft-grid" id="craft-grid"></div>
    <div class="game-controls">
      <button class="surprise-btn" type="button" id="craft-go">⚒️ Craft!</button>
      <button class="mini-btn" type="button" id="craft-clear">🗑️ Clear Grid</button>
      <button class="mini-btn" type="button" id="craft-hint">📖 Recipe Hint</button>
    </div>
    <div class="quiz-score" id="craft-status" aria-live="polite">Discovered: 0 / 8 recipes</div>
    <div class="chem-log" id="craft-log"></div>
  </section>''',
        js='''(function(){
  var icons={W:"🪵",S:"🦯",C:"🪨",I:"⚙️",D:"💎",R:"⚡",K:"🔥","":""};
  var recipes=[
    {id:"torch",name:"🔥 Torch",grid:".K..S....",alt:"....K..S.",hint:"Put 🔥 Coal right above a 🦯 Stick in the middle column!"},
    {id:"sword",name:"💎 Diamond Sword",grid:".D..D..S.",hint:"Middle column top-to-bottom: 💎 Diamond, 💎 Diamond, 🦯 Stick!"},
    {id:"pickaxe",name:"⛏️ Iron Pickaxe",grid:"III.S..S.",hint:"Top row all ⚙️ Iron (3 across), then two 🦯 Sticks down the middle!"},
    {id:"dpick",name:"⛏️ Diamond Pickaxe",grid:"DDD.S..S.",hint:"Top row all 💎 Diamond (3 across), then two 🦯 Sticks down the middle!"},
    {id:"chest",name:"📦 Wooden Chest",grid:"WWWW.WWWW",hint:"Ring of 8 🪵 Wood all around the edges with the centre empty!"},
    {id:"furnace",name:"🔥 Stone Furnace",grid:"CCCC.CCCC",hint:"Ring of 8 🪨 Stone all around the edges with the centre empty!"},
    {id:"compass",name:"🧭 Compass",grid:".I.IRI.I.",hint:"4 ⚙️ Iron in a plus/cross shape (top, bottom, left, right) with ⚡ Redstone in the exact centre!"},
    {id:"dblock",name:"💠 Block of Diamond",grid:"DDDDDDDDD",hint:"Fill all 9 squares with 💎 Diamond!"}
  ];
  var cells=["","","","","","","","",""];
  var selected="W",found={},hintIdx=0;
  var gridEl=document.getElementById("craft-grid"),statusEl=document.getElementById("craft-status"),logEl=document.getElementById("craft-log");

  function renderGrid(){
    gridEl.innerHTML="";
    cells.forEach(function(val,i){
      var b=document.createElement("button");
      b.type="button";
      b.className="craft-slot"+(val?" filled":"");
      b.textContent=icons[val]||"";
      b.setAttribute("aria-label","Grid slot "+(i+1));
      b.addEventListener("click",function(){
        cells[i]=selected;
        renderGrid();
      });
      gridEl.appendChild(b);
    });
  }
  function renderLog(){
    logEl.innerHTML=Object.keys(found).map(function(k){
      return '<div class="fact">✅ Crafted <strong>'+found[k].name+'</strong>!</div>';
    }).join("");
  }
  document.getElementById("craft-inv").addEventListener("click",function(e){
    var btn=e.target.closest("[data-item]");
    if(!btn)return;
    selected=btn.dataset.item;
    document.querySelectorAll("#craft-inv .game-pill").forEach(function(x){x.classList.remove("active");});
    btn.classList.add("active");
  });
  document.getElementById("craft-clear").addEventListener("click",function(){
    cells=["","","","","","","","",""];
    renderGrid();
  });
  document.getElementById("craft-hint").addEventListener("click",function(){
    var unfound=recipes.filter(function(r){return !found[r.id];});
    var pool=unfound.length?unfound:recipes;
    var r=pool[hintIdx%pool.length];
    hintIdx++;
    statusEl.textContent="📖 Hint for "+r.name+": "+r.hint;
  });
  document.getElementById("craft-go").addEventListener("click",function(){
    var sig=cells.map(function(x){return x||".";}).join("");
    var hit=null;
    recipes.forEach(function(r){if(r.grid===sig||r.alt===sig)hit=r;});
    if(hit){
      var isNew=!found[hit.id];
      found[hit.id]=hit;
      var count=Object.keys(found).length;
      var extra="";
      if(count===5&&isNew&&window.HodderNet){window.HodderNet.markStar("minecraft-crafting");window.HodderNet.celebrate();extra=" 🌟 Star earned!";}
      else if(count===recipes.length&&isNew&&window.HodderNet){window.HodderNet.markStar("minecraft-crafting");window.HodderNet.celebrate();extra=" 🏆 MASTER CRAFTER!";}
      statusEl.textContent=(isNew?"🎉 NEW RECIPE CRAFTED: ":"✨ Crafted again: ")+hit.name+" ("+count+" / "+recipes.length+")"+extra;
      renderLog();
      cells=["","","","","","","","",""];
      renderGrid();
    }else{
      statusEl.textContent="🤔 Hmm, nothing crafted from that pattern — click 📖 Recipe Hint for a clue!";
    }
  });
  renderGrid();
})();'''
    ),
))

SITES.append(dict(
    slug="timeline-detective", emoji="⏳", title="History Timeline Detective",
    category="history", tags="history timeline dates overlaps ancient modern detective quiz trivia",
    intro_emoji="⏳", intro_title="History overlaps in ways that will blow your mind!",
    facts=[
        "🦣 When ancient Egyptians finished the Great Pyramid of Giza (~2560 BCE), woolly mammoths were STILL alive on Wrangel Island in the Arctic (until ~2000 BCE)!",
        "🎮 Nintendo was founded in 1889 — 14 years BEFORE the Wright brothers ever flew an aeroplane (1903)!",
        "📠 The first electric fax machine was patented in 1843 — while samurai warriors were STILL active in Japan (until the 1870s)!",
        "🎓 Oxford University began teaching around 1096 — over 330 years BEFORE the Aztec Empire was founded (1428)!",
        "🚂 The first passenger steam railway opened in 1825 — BEFORE the first bicycle with pedals was invented (1860s)!",
        "🌌 Harvard University (founded 1636) is older than Isaac Newton's theory of gravity (1687) — early students couldn't even study calculus yet!",
    ],
    reveals=[
        ("How do scientists know how old ancient objects are?", "Radiocarbon dating! Living things absorb tiny amounts of radioactive Carbon-14. After they die, it decays at a steady clockwork rate (half-life = 5,730 years), letting scientists read the age!"),
        ("What is stratigraphy?", "Reading layers of rock and soil like pages in a book — unless an earthquake flips them, deeper layers are older than the layers stacked on top!"),
        ("Why do timelines trick our brains?", "Because we usually study 'Ancient Egypt' in one chapter and 'Woolly Mammoths' in another, our brains forget they overlapped in real time!"),
    ],
    deep_dive=[
        ("Dendrochronology (Tree-Ring Clocks)", "Trees grow one ring per year — wide in wet years, narrow in dry years. By matching overlapping ring patterns from living trees and ancient wooden beams, scientists built an unbroken year-by-year calendar going back over 12,000 years!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>⏳ Which Happened FIRST? History Duel</h2>
    <p style="margin-bottom:12px">Tap whichever event happened <strong>EARLIER in history</strong>! Get a 6-in-a-row streak to earn a ⭐ star!</p>
    <div class="duel-wrap" id="duel-wrap"></div>
    <div class="quiz-score" id="duel-score" aria-live="polite" style="margin-top:12px">Streak: 0 · Best: 0</div>
  </section>''',
        js='''(function(){
  var pairs=[
    [{t:"🎓 Oxford University starts teaching",y:1096},{t:"🏛️ Aztec Empire founded",y:1428}],
    [{t:"🔺 Great Pyramid of Giza built",y:-2560},{t:"🦣 Last woolly mammoths disappear",y:-2000}],
    [{t:"🎮 Nintendo founded in Japan",y:1889},{t:"✈️ Wright brothers' first flight",y:1903}],
    [{t:"🖨️ Gutenberg printing press",y:1440},{t:"🏔️ Machu Picchu built by the Inca",y:1450}],
    [{t:"📠 First fax machine patented",y:1843},{t:"⚔️ End of the Samurai era in Japan",y:1877}],
    [{t:"🚂 First public steam railway",y:1825},{t:"🚲 First pedal bicycle invented",y:1861}],
    [{t:"🧭 Magnetic compass invented in China",y:-200},{t:"🏛️ Roman Colosseum opens",y:80}],
    [{t:"📖 Harvard University founded",y:1636},{t:"🍎 Newton publishes laws of gravity",y:1687}],
    [{t:"🧱 First plastic LEGO bricks made",y:1949},{t:"🚀 First satellite Sputnik launched",y:1957}],
    [{t:"🦈 First sharks swim Earth's oceans",y:-450000000},{t:"🌳 First trees appear on Earth",y:-385000000}],
    [{t:"🦕 Stegosaurus roams Earth",y:-150000000},{t:"🦖 T. rex roams Earth",y:-66000000}],
    [{t:"⚡ First electric battery (Volta)",y:1800},{t:"📸 First permanent photograph taken",y:1826}],
    [{t:"📜 Paper invented in Han China",y:105},{t:"⛵ Viking raid on Lindisfarne",y:793}],
    [{t:"🌍 Eratosthenes measures Earth",y:-240},{t:"👑 Queen Cleopatra born",y:-69}],
    [{t:"💻 Ada Lovelace writes first algorithm",y:1843},{t:"📞 First telephone call made",y:1876}],
    [{t:"⚛️ Mendeleev's Periodic Table",y:1869},{t:"💡 Edison's practical lightbulb",y:1879}]
  ];
  function fmtYear(y){
    if(y<=-1000000)return Math.abs(y/1000000)+" million BCE";
    return y<0?Math.abs(y)+" BCE":String(y)+" CE";
  }
  var wrap=document.getElementById("duel-wrap"),scoreEl=document.getElementById("duel-score");
  var streak=0,best=0,last=-1,busy=false;
  function next(){
    busy=false;
    var i;
    do{i=Math.floor(Math.random()*pairs.length);}while(i===last&&pairs.length>1);
    last=i;
    var pair=pairs[i].slice();
    if(Math.random()<0.5)pair.reverse();
    wrap.innerHTML="";
    pair.forEach(function(item,idx){
      var other=pair[1-idx];
      var b=document.createElement("button");
      b.type="button";
      b.className="duel-btn";
      b.textContent=item.t;
      b.addEventListener("click",function(){
        if(busy)return;
        busy=true;
        var win=item.y<other.y;
        b.classList.add(win?"correct":"wrong");
        if(win){
          streak++;if(streak>best)best=streak;
          var extra="";
          if(streak===6&&window.HodderNet){window.HodderNet.markStar("timeline-detective");window.HodderNet.celebrate();extra=" 🌟 Star earned!";}
          scoreEl.textContent="✅ YES! "+item.t+" ("+fmtYear(item.y)+") beat "+other.t+" ("+fmtYear(other.y)+") · Streak: "+streak+" (Best: "+best+")"+extra;
        }else{
          streak=0;
          scoreEl.textContent="🤯 Plot twist! "+other.t+" ("+fmtYear(other.y)+") came BEFORE "+item.t+" ("+fmtYear(item.y)+")! (Best streak: "+best+")";
        }
        setTimeout(next,2200);
      });
      wrap.appendChild(b);
    });
  }
  next();
})();'''
    ),
))


# ==================== WAVE 3: 6 NEW HIGH-DEPTH SITES ====================

SITES.append(dict(
    slug="rockets-orbits", emoji="🚀", title="Rockets & Orbital Mechanics",
    category="science", tags="rockets space orbit gravity apollo jwst saturn v escape velocity jump weight",
    intro_emoji="🚀", intro_title="How rockets escape Earth and stay in orbit!",
    facts=[
        "🔥 Rockets work in the empty vacuum of space because of Newton's Third Law: pushing super-hot exhaust gas backwards at thousands of km/h pushes the rocket forwards — no air needed!",
        "🌍 To escape Earth's gravity completely, a spacecraft needs to reach 'escape velocity': about 11.2 kilometres EVERY SECOND (over 40,000 km/h)!",
        "🛰️ Astronauts on the International Space Station float NOT because there is zero gravity — Earth's gravity up there is still ~90% as strong! They're actually falling AROUND Earth so fast they keep missing it!",
        "🚀 Rockets drop empty fuel tanks in 'stages' on the way up so they don't waste precious fuel carrying dead metal into orbit — SpaceX boosters even fly back down and land themselves!",
        "🔭 The James Webb Space Telescope (JWST) orbits a special gravitational balance point called L2, 1.5 million kilometres past Earth, shielded from the Sun by a tennis-court-sized sunshield!",
        "🌙 The Saturn V Moon rocket stood 111 metres tall (taller than the Statue of Liberty!) and generated more power during liftoff than 85 Hoover Dams!",
    ],
    reveals=[
        ("Why do rockets curve sideways instead of flying straight up?", "Going straight up just makes you fall straight back down! To stay in orbit, a rocket must accelerate sideways to ~28,000 km/h so its curved fall matches Earth's round horizon!"),
        ("What is a gravity assist ('slingshot')?", "Spacecraft fly close behind a moving planet to steal a tiny bit of its orbital momentum, speeding up for free without burning a single drop of extra rocket fuel!"),
        ("Why do returning capsules glow orange-hot?", "Slamming into Earth's atmosphere at 28,000 km/h compresses the air in front of the heat shield so hard it heats up to over 1,600°C!"),
    ],
    deep_dive=[
        ("The Tyranny of the Rocket Equation", "Russian teacher Konstantin Tsiolkovsky proved in 1903 why rockets are ~90% fuel by mass: to carry extra fuel, you need even MORE fuel just to lift that extra fuel — exponential math!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🌌 Solar System Gravity &amp; Jump Lab</h2>
    <p style="margin-bottom:10px">Enter any weight and jump height on Earth to see how heavy you'd feel and how high you'd jump across the cosmos!</p>
    <div class="game-controls">
      <label style="font-weight:bold">Weight (kg): <input id="grav-w" type="number" min="1" max="500" value="30" class="mini-select" style="width:86px"></label>
      <label style="font-weight:bold">Earth Jump (cm): <input id="grav-j" type="number" min="5" max="300" value="40" class="mini-select" style="width:86px"></label>
    </div>
    <div id="grav-bars" class="factgrid"></div>
    <div class="quiz-score" id="grav-note" style="margin-top:10px"></div>
  </section>''',
        js='''(function(){
  var worlds=[
    {name:"🌕 The Moon",g:0.165,color:"#94a3b8"},
    {name:"❄️ Pluto",g:0.063,color:"#74c0fc"},
    {name:"🔴 Mars",g:0.38,color:"#ff6b6b"},
    {name:"🌍 Earth",g:1.0,color:"#51cf66"},
    {name:"🪐 Jupiter (cloud tops)",g:2.53,color:"#f59f00"},
    {name:"⭐ Neutron Star",g:100000000000,color:"#b197fc"}
  ];
  var wEl=document.getElementById("grav-w"),jEl=document.getElementById("grav-j");
  var bars=document.getElementById("grav-bars"),note=document.getElementById("grav-note");
  var starred=false;

  function render(){
    var w=Math.max(1,Number(wEl.value)||30);
    var j=Math.max(5,Number(jEl.value)||40);
    bars.innerHTML="";
    worlds.forEach(function(p){
      var row=document.createElement("div");
      row.className="fact";
      if(p.g>1000){
        row.innerHTML="<strong>"+p.name+"</strong> — Weight: <strong>"+(w*100).toLocaleString()+" BILLION kg!</strong> · Jump: 0.0000000004 cm (instant pancake!)";
      }else{
        var nw=(w*p.g).toFixed(1);
        var nj=Math.round(j/p.g);
        var pct=Math.min(100,Math.max(4,Math.round((nj/(j/0.063))*100)));
        row.innerHTML=
          "<strong>"+p.name+"</strong> ("+p.g+"× Earth gravity) — Weight: <strong>"+nw+" kg</strong> · Jump: <strong>"+nj+" cm</strong> ("+(nj/100).toFixed(2)+" m)"+
          '<div class="progress-track" style="height:10px;margin-top:6px"><div class="progress-fill" style="width:'+pct+'%;background:'+p.color+'"></div></div>';
      }
      bars.appendChild(row);
    });
    note.textContent="🚀 On Pluto you'd jump "+((j/0.063)/100).toFixed(1)+" metres — right over a house!";
  }
  function onEdit(){
    render();
    if(!starred&&window.HodderNet){
      starred=true;
      window.HodderNet.markStar("rockets-orbits");
    }
  }
  wEl.addEventListener("input",onEdit);
  jEl.addEventListener("input",onEdit);
  render();
})();'''
    ),
))

SITES.append(dict(
    slug="rocks-minerals", emoji="💎", title="Rocks, Minerals & Gems",
    category="science", tags="rocks minerals gems mohs hardness diamond emerald quartz obsidian geology minecraft mining",
    intro_emoji="💎", intro_title="Real-world geology & the Mohs hardness scale!",
    facts=[
        "⛏️ Geologists measure mineral scratch-hardness on the Mohs Scale from 1 to 10: Talc is 1 (you can scratch it with a fingernail!), Quartz is 7, Emerald is 8, and Diamond is 10!",
        "🔥 Rocks constantly recycle in the Rock Cycle: Igneous rocks cool from magma (like basalt & granite), Sedimentary rocks press from sand/mud (like sandstone), and Metamorphic rocks transform under heat & pressure (like marble)!",
        "💎 Rubies and sapphires are actually the EXACT same mineral (corundum, Mohs 9) — tiny traces of chromium turn it ruby-red, while iron and titanium turn it sapphire-blue!",
        "🪨 Pumice is a volcanic igneous rock so packed with trapped gas bubbles that it actually FLOATS on water!",
        "⚡ Quartz crystals are 'piezoelectric' — squeeze a quartz crystal and it generates a tiny spark of electricity! That's why tiny vibrating quartz crystals keep wristwatches accurate!",
        "💜 Amethyst geodes form inside hollow gas bubbles trapped in ancient lava flows, where mineral-rich water slowly grows purple quartz crystals over millions of years!",
    ],
    reveals=[
        ("What is the difference between a rock and a mineral?", "A mineral is a single pure crystal recipe (like quartz or gold), while a rock (like granite) is a chunky mixture of several different minerals baked together!"),
        ("Where does real emerald get its green colour?", "Emeralds are crystals of the mineral beryl tinted vivid green by trace atoms of chromium or vanadium."),
        ("Why does fool's gold (pyrite) trick people?", "Pyrite is iron sulfide (FeS₂) that grows in shiny brass-gold cubes — you can tell it from real gold because pyrite leaves a greenish-black streak on unglazed tile, while real gold leaves a gold streak!"),
    ],
    deep_dive=[
        ("Why Mohs Isn't Linear", "Diamond (Mohs 10) isn't just slightly harder than Corundum (Mohs 9) — on an absolute hardness scale, diamond is roughly FOUR TIMES harder than corundum and over 1,500 times harder than talc!"),
    ],
    quiz=[
        ('Which mineral sits at the very top (10) of the Mohs hardness scale?', ['Diamond', 'Quartz', 'Talc'], 0),
        ('Which volcanic rock is so full of gas bubbles that it floats on water?', ['Pumice', 'Granite', 'Obsidian'], 0),
        ('Rubies and sapphires are both varieties of which mineral?', ['Corundum', 'Quartz', 'Pyrite'], 0),
        ('What are rocks formed from cooled magma or lava called?', ['Igneous rocks', 'Sedimentary rocks', 'Metamorphic rocks'], 0),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>💎 Mohs Hardness Scratch Tester &amp; Rock Lab</h2>
    <div class="game-controls" id="rk-mins" style="margin-bottom:8px"></div>
    <canvas id="rk-canvas" width="560" height="220" style="width:100%;max-width:560px;display:block;margin:0 auto 10px;border-radius:14px;border:2px solid var(--border)"></canvas>
    <div class="game-controls" id="rk-tools" style="margin-bottom:8px"></div>
    <div class="fact" id="rk-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/rocks-mohs-lab.js"></script>
  </section>''',
        js=""
    ),
))

SITES.append(dict(
    slug="microbes-worlds", emoji="🦠", title="Microbes & Invisible Worlds",
    category="science", tags="microbes bacteria viruses cells microscope tardigrades bioluminescence immune vaccines biology",
    intro_emoji="🔬", intro_title="Billions of tiny living wonders too small to see!",
    facts=[
        "🦠 There are more bacteria living peacefully in and on your body (~38 trillion!) than human cells (~30 trillion) — most of them are helpful allies that help you digest food!",
        "🌊 Some ocean microbes called dinoflagellates glow bright electric blue when waves disturb them — a chemical light show called bioluminescence!",
        "💨 Roughly HALF of all the oxygen you breathe comes not from land trees, but from microscopic ocean phytoplankton floating near the sea surface!",
        "🧬 Viruses are 10 to 100 times smaller than bacteria — they aren't even full cells, just tiny packets of genetic instructions wrapped in a geometric protein shell!",
        "🛡️ Your immune system's white blood cells patrol your bloodstream like microscopic knights — and memory cells remember past germs so they can defeat them faster next time!",
        "🍞 Yeast is a helpful single-celled fungus that eats sugar and burps out tiny bubbles of carbon dioxide gas — making bread dough puff up light and fluffy!",
    ],
    reveals=[
        ("Who was the first person to see microbes?", "Dutch cloth merchant Antonie van Leeuwenhoek in the 1670s! He ground his own tiny glass lenses, looked at a drop of pond water, and named the wiggling critters 'animalcules'!"),
        ("How does a vaccine work?", "A vaccine shows your immune system a harmless 'wanted poster' (a weakened piece or blueprint of a germ) so your body practises building antibodies before the real germ ever arrives!"),
        ("What is the weirdest microbe habitat on Earth?", "Extremophiles live in boiling deep-sea hydrothermal vents (over 100°C!), super-salty lakes, and even inside solid rocks kilometres underground!"),
    ],
    deep_dive=[
        ("Bacteriophages: Tiny Lunar Landers", "Bacteriophages are viruses that hunt ONLY bacteria (never humans!). Under an electron microscope, they look astonishingly like miniature alien spider-robots or Apollo lunar landers!"),
    ],
    quiz=[
        ("Roughly how much of Earth's oxygen is made by microscopic ocean phytoplankton?", ['About half (50%)', 'About 1%', 'Zero'], 0),
        ('What helpful microbe makes bread dough rise with tiny CO₂ bubbles?', ['Yeast', 'Algae', 'Moss'], 0),
        ('What do we call living microbes that glow in the dark?', ['Bioluminescent', 'Magnetic', 'Volcanic'], 0),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🔬 Virtual Microscope &amp; Microbe Explorer</h2>
    <div class="game-controls" id="mic-slides" style="margin-bottom:8px"></div>
    <canvas id="mic-canvas" width="560" height="250" style="width:100%;max-width:560px;display:block;margin:0 auto 10px;border-radius:14px;border:2px solid var(--border)"></canvas>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-bottom:10px">
      <label style="font-weight:700"><span id="mic-zoom-l">🔍 Magnification</span>: <span id="mic-zoom-v">100×</span><input id="mic-zoom" type="range" min="1" max="3" step="1" value="1" style="width:100%"></label>
      <label style="font-weight:700"><span id="mic-focus-l">🎯 Focus Dial</span><input id="mic-focus" type="range" min="0" max="100" value="30" style="width:100%"></label>
    </div>
    <div class="fact" id="mic-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/microscope-lab.js"></script>
  </section>''',
        js=""
    ),
))

SITES.append(dict(
    slug="ancient-wonders", emoji="🏛️", title="Ancient Wonders & Megastructures",
    category="history", tags="ancient wonders pyramids petra angkor wat stonehenge machu picchu architecture engineering history",
    intro_emoji="🏛️", intro_title="Mind-blowing megastructures built without modern machines!",
    facts=[
        "🏔️ Machu Picchu in Peru was built by the Inca high in the Andes mountains using 'ashlar' stonework — stones carved so precisely that not even a sheet of paper fits between them, with ZERO mortar!",
        "🪨 Petra in Jordan is a 2,000-year-old desert city carved directly into solid rose-pink sandstone cliffs — complete with hidden clay pipes and dams that captured rare desert flash floods!",
        "🛕 Angkor Wat in Cambodia (built ~1150 CE) is the largest religious monument on Earth, covering 162 hectares — surrounded by a massive hand-dug moat and reservoirs!",
        "☀️ Stonehenge in England (~2500 BCE) aligns with the sunrise on the summer solstice and sunset on the winter solstice — some of its 25-tonne sarsen stones were hauled over 25 km!",
        "🗼 The Lighthouse of Alexandria in ancient Egypt stood over 100 metres tall and used a giant polished bronze mirror by day (and a roaring fire by night) to guide ships 50 km away!",
        "🌉 The Pont du Gard in France is a 3-storey Roman stone aqueduct bridge built nearly 2,000 years ago without mortar — and it's STILL standing strong today!",
    ],
    reveals=[
        ("Which of the Seven Wonders of the Ancient World is still standing?", "Only ONE: the Great Pyramid of Giza in Egypt — which is also the oldest of all seven (built around 2560 BCE)!"),
        ("Why didn't Inca stone walls collapse during earthquakes?", "Because they used interlocking trapezoidal stones with no mortar — during an earthquake, the stones dance slightly and settle right back into place!"),
        ("How did ancient builders lift multi-tonne blocks without cranes?", "Clever physics! Wooden sledges over wet sand (which cuts friction in half!), earthen ramps, wooden levers, counterweights, and lots of teamwork!"),
    ],
    deep_dive=[
        ("Wet Sand Physics at Giza", "Physicists proved in 2014 that adding the right amount of water to desert sand makes it twice as stiff and cuts sliding friction in HALF — matching an ancient Egyptian tomb painting showing a worker pouring water in front of a giant statue sledge!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🔺 Ancient Wonders Height Comparator</h2>
    <div class="game-controls" id="wnd-btns" style="margin-bottom:8px"></div>
    <canvas id="wnd-canvas" width="560" height="220" style="width:100%;max-width:560px;display:block;margin:0 auto 10px;border-radius:14px;border:2px solid var(--border)"></canvas>
    <div class="fact" id="wnd-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/wonders-scale-lab.js"></script>
  </section>''',
        js=""
    ),
    quiz=[
        ("Which of the Seven Wonders of the Ancient World is still standing today?", ["The Great Pyramid of Giza", "The Colossus of Rhodes", "The Hanging Gardens"], 0),
        ("How did the Inca hold Machu Picchu's giant stone walls together?", ["Precision interlocking stones with zero mortar", "Steel bolts", "Tree sap glue"], 0),
        ("What desert city in Jordan was carved straight into rose-pink cliffs?", ["Petra", "Pompeii", "Babylon"], 0),
    ],
))

SITES.append(dict(
    slug="electricity-magnets", emoji="🧲", title="Electricity & Magnets",
    category="science", tags="electricity magnets circuits voltage current electromagnet tesla edison faraday physics",
    intro_emoji="🧲", intro_title="The invisible force powering our modern world!",
    facts=[
        "⚡ Electricity and magnetism are two sides of the EXACT same force (electromagnetism) — move a magnet near a coil of copper wire and electrons start flowing as electric current!",
        "🧲 Wrap insulated copper wire around an iron nail and connect a battery, and you've built an electromagnet — strong enough at giant scale to lift whole cars in scrapyards!",
        "🌍 Earth's liquid iron outer core spins like a giant dynamo, creating a magnetic shield (the magnetosphere) that deflects deadly solar wind and creates shimmering auroras at the poles!",
        "💡 Think of a circuit like water in pipes: Voltage is the water pressure, Current (amps) is how much water flows per second, and Resistance (ohms) is how narrow the pipe is!",
        "🔋 In 1800, Italian physicist Alessandro Volta invented the very first electric battery (the 'voltaic pile') by stacking alternating discs of zinc, copper, and saltwater-soaked cardboard!",
        "🐦 Migratory birds like robins and sea turtles can actually sense Earth's magnetic field to navigate thousands of kilometres across oceans without a compass!",
    ],
    reveals=[
        ("Why do magnets always have BOTH a North and a South pole?", "If you snap a bar magnet in half, you don't get a separate North piece and South piece — you instantly get TWO smaller magnets, each with its own North and South pole!"),
        ("What was the 'War of the Currents'?", "In the 1880s, Thomas Edison pushed Direct Current (DC) while Nikola Tesla & George Westinghouse championed Alternating Current (AC) — AC won for power grids because transformers can step its voltage up to travel hundreds of kilometres efficiently!"),
        ("Why don't birds get shocked sitting on a power line?", "Electricity only flows when there's a voltage difference between two points. With both feet on the same wire, there's no path through the bird to the ground!"),
    ],
    deep_dive=[
        ("Michael Faraday's Motor (1821)", "Self-taught bookbinder's apprentice Michael Faraday discovered electromagnetic induction — the exact principle behind every wind turbine, hydro dam, and power plant generator on Earth today!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🧲 Electromagnet &amp; Faraday Physics Lab v3.0</h2>
    <div class="game-controls" id="em-tabs" style="margin-bottom:6px"></div>
    <div class="game-controls" id="em-missions" style="margin-bottom:6px"></div>
    <div id="em-hud" class="periodic-detail" style="text-align:center;margin-bottom:6px;font-weight:700"></div>
    <div style="text-align:center;margin:6px 0">
      <canvas id="em-canvas" width="640" height="340" style="max-width:100%;border:3px solid var(--blue);border-radius:16px;background:#0f172a;touch-action:none;cursor:grab"></canvas>
    </div>
    <div id="em-bench-ctrls">
      <div class="mastery-grid" style="max-width:540px;margin:8px auto">
        <label class="mastery-row"><span id="em-volt-l">🔋 Battery Voltage:</span><input id="em-volt" type="range" min="0" max="12" value="6"><span id="em-volt-v">6 V</span></label>
        <label class="mastery-row"><span id="em-coils-l">🌀 Copper Coil Turns:</span><input id="em-coils" type="range" min="5" max="60" step="5" value="25"><span id="em-coils-v">25</span></label>
      </div>
      <div class="game-controls">
        <button class="game-pill active" id="em-power" type="button">⚡ Power: ON</button>
        <button class="game-pill active" id="em-core" type="button">🔩 Core: Iron Nail</button>
        <button class="game-pill" id="em-filings" type="button">✨ Iron Filings: OFF</button>
        <button class="surprise-btn" id="em-flip" type="button">🔄 Flip Polarity (+ / −)</button>
      </div>
    </div>
    <div class="fact" id="em-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/electromagnet-lab.js"></script>
  </section>''',
        js=""
    ),
))

SITES.append(dict(
    slug="strategy-nim", emoji="♟️", title="Strategy, Chess & Game Theory",
    category="math", tags="chess strategy game theory nim math logic puzzles binary xor ai games",
    intro_emoji="♟️", intro_title="Think three moves ahead like a grandmaster!",
    facts=[
        "♟️ There are more possible chess games (the Shannon Number: ~10¹²⁰) than there are ATOMS in the entire observable universe (~10⁸⁰)!",
        "🧠 In 1997, IBM's Deep Blue became the first computer to defeat a reigning World Chess Champion (Garry Kasparov) in a full match!",
        "🎯 'Game Theory' is the math of strategy — scientists use it to study chess, auctions, traffic jams, and even how animals decide whether to share or compete!",
        "🔢 The ancient stone-taking game of Nim looks like guesswork, yet mathematicians proved it has a 100% unbeatable winning strategy using binary XOR!",
        "🐴 A chess Knight is the only piece that can jump over other pieces — and every single move it makes ALWAYS lands on the opposite square colour!",
        "👑 The longest possible chess game before a draw rule kicks in is over 5,000 moves, yet the fastest possible checkmate ('Fool's Mate') takes just TWO moves!",
    ],
    reveals=[
        ("What is the secret binary trick to winning Nim?", "Write the number of gems in each pile in binary and XOR them together (called the 'nim-sum'). If you leave your opponent a nim-sum of 0 (like two equal piles: 3 and 3), you can copy their moves and ALWAYS win!"),
        ("What is a 'fork' in chess?", "A sneaky tactical move where ONE piece (especially a Knight!) attacks two of your opponent's valuable pieces at the exact same time so they can only save one!"),
        ("What is the 'Prisoner's Dilemma'?", "A famous Game Theory puzzle showing why two players cooperating together beats both acting selfishly — it explains why teamwork evolved in nature!"),
    ],
    deep_dive=[
        ("Solved Games vs. Unsolved Games", "Tic-Tac-Toe and Checkers are 'solved' (a computer knows the exact optimal play from move 1). Chess and Go are so astronomically huge that even the fastest supercomputers still rely on clever search and neural networks!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>♟️ Nim Gem Strategy Duel</h2>
    <p style="margin-bottom:10px">Take <strong>1, 2, or 3 gems</strong> from any single pile on your turn. Whoever takes the <strong>VERY LAST GEM</strong> wins! Beat the AI to earn a ⭐ star!</p>
    <div id="nim-piles" class="nim-piles"></div>
    <div class="game-controls" style="margin-top:12px">
      <button class="mini-btn" type="button" id="nim-reset">🔄 New Game</button>
      <button class="mini-btn" type="button" id="nim-tip">💡 Strategy Hint</button>
    </div>
    <div class="quiz-score" id="nim-status" aria-live="polite">Your turn! Click a pile button to take gems.</div>
  </section>''',
        js='''(function(){
  var piles=[3,5,7],turn="player",over=false;
  var wrap=document.getElementById("nim-piles"),statusEl=document.getElementById("nim-status");

  function total(){return piles[0]+piles[1]+piles[2];}
  function render(){
    wrap.innerHTML="";
    piles.forEach(function(cnt,i){
      var col=document.createElement("div");
      col.className="fact";
      col.style.textAlign="center";
      var gems="";
      for(var k=0;k<cnt;k++)gems+="💎";
      col.innerHTML="<strong>Pile "+(i+1)+" ("+cnt+")</strong><div style='font-size:1.35rem;min-height:2rem;margin:6px 0'>"+(gems||"· empty ·")+"</div>";
      var btns=document.createElement("div");
      btns.className="game-controls";
      btns.style.marginBottom="0";
      [1,2,3].forEach(function(n){
        var b=document.createElement("button");
        b.type="button";b.className="mini-btn";b.textContent="-"+n;
        b.disabled=over||turn!=="player"||cnt<n;
        b.addEventListener("click",function(){playerMove(i,n);});
        btns.appendChild(b);
      });
      col.appendChild(btns);
      wrap.appendChild(col);
    });
  }

  function playerMove(pileIdx,take){
    if(over||turn!=="player"||piles[pileIdx]<take)return;
    piles[pileIdx]-=take;
    if(total()===0){
      over=true;
      statusEl.textContent="🏆 YOU BEAT THE AI! Master Strategist! 🌟 Star earned!";
      if(window.HodderNet){window.HodderNet.markStar("strategy-nim");window.HodderNet.celebrate();}
      render();
      return;
    }
    turn="ai";
    statusEl.textContent="🤖 AI is thinking...";
    render();
    setTimeout(aiMove,650);
  }

  function aiMove(){
    if(over)return;
    /* Smart-but-beatable AI: plays winning move 65% of the time, otherwise random legal move */
    var chosen=null;
    if(Math.random()<0.65){
      outer: for(var i=0;i<3;i++){
        for(var t=1;t<=Math.min(3,piles[i]);t++){
          var copy=piles.slice();copy[i]-=t;
          if((copy[0]^copy[1]^copy[2])===0){chosen=[i,t];break outer;}
        }
      }
    }
    if(!chosen){
      var nonEmpty=[0,1,2].filter(function(i){return piles[i]>0;});
      var pi=nonEmpty[Math.floor(Math.random()*nonEmpty.length)];
      var tk=Math.floor(Math.random()*Math.min(3,piles[pi]))+1;
      chosen=[pi,tk];
    }
    piles[chosen[0]]-=chosen[1];
    if(total()===0){
      over=true;
      statusEl.textContent="🤖 AI took "+chosen[1]+" from Pile "+(chosen[0]+1)+" and grabbed the last gem! Hit 🔄 New Game to outsmart it!";
    }else{
      turn="player";
      statusEl.textContent="🤖 AI took "+chosen[1]+" from Pile "+(chosen[0]+1)+". Your turn!";
    }
    render();
  }

  document.getElementById("nim-reset").addEventListener("click",function(){
    piles=[3,5,7];turn="player";over=false;
    statusEl.textContent="Your turn! Take 1, 2, or 3 gems from any pile.";
    render();
  });
  document.getElementById("nim-tip").addEventListener("click",function(){
    statusEl.textContent="💡 Pro Tip: Try to leave TWO equal piles (like 3 & 3, or 2 & 2) and 0 in the third — then mirror whatever the AI does!";
  });
  render();
})();'''
    ),
))


SITES.append(dict(
    slug="ph-reaction-lab", emoji="🧫", title="Acid, Base & pH Simulator",
    category="science", tags="chemistry ph acid base indicator neutralization baking soda vinegar lemon lab",
    intro_emoji="🧫", intro_title="Test real liquids on the 0–14 pH rainbow scale!",
    facts=[
        "🌈 The pH scale runs from 0 (super strong acid) to 14 (super strong base/alkali), with pure water sitting right in the middle at neutral pH 7!",
        "🍋 Acids (pH below 7) release hydrogen ions (H⁺) and taste sour — like lemon juice (pH 2) and vinegar (pH 3). Your own stomach acid is around pH 1.5–2!",
        "🧼 Bases (pH above 7) feel slippery and include baking soda (pH 8.5) and soapy water (pH 10)!",
        "🌋 Mix an acid (vinegar) with a base (baking soda) and they NEUTRALIZE each other — shifting pH back toward 7 while erupting with fizzy carbon dioxide (CO₂) bubbles!",
        "🥬 Red cabbage juice is a real natural pH indicator! It turns bright pink in acids, purple in neutral water, and teal-green or yellow in bases!",
        "📈 The pH scale is logarithmic: each single step is TEN TIMES stronger! So pH 2 is 10 times more acidic than pH 3 — and 100 times more acidic than pH 4!",
    ],
    reveals=[
        ("What does 'pH' actually stand for?", "'Power of Hydrogen' (or potential of hydrogen) — it measures how many free hydrogen ions are swimming in a liquid!"),
        ("Why do antacid tablets calm a sour tummy?", "They're mild bases (like calcium carbonate) that chemically neutralize extra stomach acid into harmless water and salt!"),
        ("Can bases be just as dangerous as acids?", "YES! Super strong bases (like pH 13 drain cleaner) are just as corrosive as strong battery acid — chemists treat BOTH ends of the pH scale with goggles and respect!"),
    ],
    deep_dive=[
        ("Ocean Acidification", "Earth's oceans are naturally slightly basic (~pH 8.1). As seawater absorbs extra CO₂ from the atmosphere, it forms weak carbonic acid, slowly nudging ocean pH down — making it harder for corals and shellfish to build calcium carbonate shells!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🧫 Interactive pH &amp; Neutralization Beaker</h2>
    <p style="margin-bottom:10px">Add real liquids to your beaker to watch the pH strip change — mix an acid + base to neutralize it! Complete the 3 Lab Challenges for a ⭐ star!</p>
    <div class="game-controls" id="ph-drops">
      <button class="game-pill" type="button" data-ph="1.0" data-name="🔋 Battery Acid">🔋 Battery Acid (1)</button>
      <button class="game-pill" type="button" data-ph="2.2" data-name="🍋 Lemon Juice">🍋 Lemon (2.2)</button>
      <button class="game-pill" type="button" data-ph="3.0" data-name="🍶 Vinegar">🍶 Vinegar (3)</button>
      <button class="game-pill" type="button" data-ph="7.0" data-name="💧 Pure Water">💧 Water (7)</button>
      <button class="game-pill" type="button" data-ph="8.5" data-name="🧁 Baking Soda">🧁 Baking Soda (8.5)</button>
      <button class="game-pill" type="button" data-ph="10.5" data-name="🧼 Soap">🧼 Soap (10.5)</button>
      <button class="game-pill" type="button" data-ph="13.0" data-name="🧪 Strong Alkali">🧪 Alkali (13)</button>
      <button class="mini-btn" type="button" id="ph-empty">🧹 Empty</button>
    </div>
    <div id="ph-strip" class="ph-strip">pH 7.0 — Neutral (Pure Water)</div>
    <div class="fact" id="ph-log" style="text-align:center;margin-top:8px">Beaker holds: Pure Water (pH 7.0)</div>
    <div class="quiz-score" id="ph-score" aria-live="polite" style="margin-top:10px">Goal 1: Make a strong ACID (pH under 3.5)!</div>
  </section>''',
        js='''(function(){
  var drops=[],goalsDone=0;
  var strip=document.getElementById("ph-strip"),logEl=document.getElementById("ph-log"),scEl=document.getElementById("ph-score");

  function phColor(ph){
    if(ph<3)return "#e03131";
    if(ph<5)return "#f76707";
    if(ph<6.5)return "#fab005";
    if(ph<=7.5)return "#40c057";
    if(ph<9.5)return "#15aabf";
    if(ph<11.5)return "#228be6";
    return "#7048e8";
  }
  function label(ph){
    if(ph<3.5)return "Strong Acid!";
    if(ph<6.5)return "Mild Acid";
    if(ph<=7.5)return "Neutral!";
    if(ph<10.5)return "Mild Base";
    return "Strong Base!";
  }

  function render(){
    var ph=7.0;
    if(drops.length){
      var sum=0;
      drops.forEach(function(d){sum+=d.ph;});
      ph=sum/drops.length;
    }
    var hasAcid=drops.some(function(d){return d.ph<6;});
    var hasBase=drops.some(function(d){return d.ph>8;});
    strip.style.background=phColor(ph);
    strip.textContent="pH "+ph.toFixed(1)+" — "+label(ph)+(hasAcid&&hasBase?" 🫧 FIZZ! Neutralizing!":"");
    logEl.textContent=drops.length?"Beaker mix: "+drops.map(function(d){return d.name;}).join(" + "):"Beaker holds: Pure Water (pH 7.0)";

    if(goalsDone===0&&ph<3.5){
      goalsDone=1;
      scEl.textContent="✅ Goal 1 Done! Now Goal 2: Make a strong BASE (pH above 10.5)!";
    }else if(goalsDone===1&&ph>10.5){
      goalsDone=2;
      scEl.textContent="✅ Goal 2 Done! Final Goal 3: Mix an ACID + a BASE so the beaker neutralizes back between pH 6.5 and 7.5!";
    }else if(goalsDone===2&&hasAcid&&hasBase&&ph>=6.5&&ph<=7.5){
      goalsDone=3;
      scEl.textContent="🏆 ALL 3 CHEMISTRY LAB GOALS COMPLETE! Neutralization mastered! 🌟 Star earned!";
      if(window.HodderNet){window.HodderNet.markStar("ph-reaction-lab");window.HodderNet.celebrate();}
    }
  }

  document.getElementById("ph-drops").addEventListener("click",function(e){
    var btn=e.target.closest("[data-ph]");
    if(!btn)return;
    if(drops.length>=8)drops.shift();
    drops.push({ph:Number(btn.dataset.ph),name:btn.dataset.name});
    render();
  });
  document.getElementById("ph-empty").addEventListener("click",function(){drops=[];render();});
  render();
})();'''
    ),
))

SITES.append(dict(
    slug="robot-maze", emoji="🤖", title="Robot Maze Coding Lab",
    category="builders", tags="coding robot maze algorithms loops programming logic minecraft lava diamond game",
    intro_emoji="🤖", intro_title="Program a robot with algorithms to grab the diamond!",
    facts=[
        "🤖 An 'algorithm' is just a step-by-step recipe of clear instructions that a computer or robot follows in exact order!",
        "🔁 Programmers use 'loops' to repeat actions without writing the same command 100 times — computers LOVE repeating tasks at lightning speed!",
        "🐛 When a robot bumps into a wall or turns the wrong way, finding and fixing the mistake is called 'debugging' — every real software engineer debugs every single day!",
        "🚀 NASA's Perseverance rover on Mars can't be steered with a live joystick because radio signals take up to 22 minutes — instead, engineers upload whole sequences of coded commands!",
        "🧱 LEGO Mindstorms and Spike robots use the exact same coding blocks (Move, Turn, Repeat, Sense) to navigate real-world obstacle courses!",
        "🧭 Breaking a big maze into tiny single-step moves is called 'decomposition' — one of the superpowers of computational thinking!",
    ],
    reveals=[
        ("Why do computers need super exact instructions?", "Because computers take everything 100% literally — if you forget one 'Turn Right' command, the robot happily marches straight into a wall!"),
        ("What is pathfinding?", "Algorithms like A* ('A-star') that video games (including Minecraft mobs!) use to calculate the shortest safe route around obstacles!"),
        ("How do real warehouse robots navigate?", "They read tiny QR-code stickers on the floor and follow coded grid coordinates — just like the grid maze below!"),
    ],
    deep_dive=[
        ("The Left-Hand Maze Rule", "In any simple maze whose walls are all connected to the outer boundary, keeping your left hand continuously touching the wall is a guaranteed algorithm that will ALWAYS lead you to the exit!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🤖 Robot Maze Coder v2.0 (12 Levels · F1 · Loops · IF · Maze Maker!)</h2>
    <p style="margin-bottom:10px">Write real algorithms using <strong>MAIN</strong>, a reusable <strong>🧩 F1 Function</strong>, <strong>🔁 Loop multipliers</strong>, and <strong>👁️ IF Sensors</strong>! Beat Par for <strong>⭐⭐⭐</strong>!</p>
    <div class="card-head" style="margin-bottom:6px">
      <h3 id="maze-lvl-title" style="color:var(--pink-dark);margin:0"></h3>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button class="mini-btn" type="button" id="maze-speed-btn">🐇 Normal</button>
        <button class="mini-btn" type="button" id="maze-edit-btn">🛠️ Maze Maker</button>
        <button class="mini-btn" type="button" id="maze-prev">⬅️ Prev</button>
        <button class="mini-btn" type="button" id="maze-next">Next ➡️</button>
      </div>
    </div>
    <p id="maze-par" style="text-align:center;font-weight:bold;color:var(--blue-dark);margin-bottom:8px"></p>
    <div id="maze-edit-bar" class="maze-edit-bar" hidden>
      <div class="game-controls" style="margin-bottom:6px">
        <button class="game-pill active" type="button" data-etile="#">🧱 Wall</button>
        <button class="game-pill" type="button" data-etile="L">🌋 Lava</button>
        <button class="game-pill" type="button" data-etile="D">💎 Diamond</button>
        <button class="game-pill" type="button" data-etile="K">🗝️ Key</button>
        <button class="game-pill" type="button" data-etile="G">🔒 Door</button>
        <button class="game-pill" type="button" data-etile="P">🟣 Portal</button>
        <button class="game-pill" type="button" data-etile="I">🧊 Ice</button>
        <button class="game-pill" type="button" data-etile="START">🤖 Start</button>
        <button class="game-pill" type="button" data-etile=".">🧽 Floor</button>
      </div>
      <div class="game-controls" style="margin-bottom:0">
        <select id="maze-slot" class="mini-select" aria-label="Maze slot">
          <option value="1">Maze Slot 1</option>
          <option value="2">Maze Slot 2</option>
          <option value="3">Maze Slot 3</option>
        </select>
        <button class="mini-btn" type="button" id="maze-slot-save">📥 Save</button>
        <button class="mini-btn" type="button" id="maze-slot-load">📤 Load</button>
        <button class="mini-btn" type="button" id="maze-share">📋 Copy Code</button>
        <button class="mini-btn" type="button" id="maze-import">📥 Paste Code</button>
      </div>
    </div>
    <div id="maze-grid" class="maze-grid"></div>
    <div class="game-controls" style="margin-top:10px">
      <button class="game-pill" type="button" data-rcmd="F">⬆️ Forward</button>
      <button class="game-pill" type="button" data-rcmd="L">↩️ Left</button>
      <button class="game-pill" type="button" data-rcmd="R">↪️ Right</button>
      <button class="game-pill" type="button" data-rcmd="F1">🧩 Call F1</button>
      <button class="game-pill" type="button" data-rcmd="2F1">🔁 2×F1</button>
      <button class="game-pill" type="button" data-rcmd="3F1">🔁 3×F1</button>
      <button class="game-pill" type="button" data-rcmd="4F1">🔁 4×F1</button>
      <button class="game-pill" type="button" data-rcmd="IBR">👁️ IF Blocked→R</button>
      <button class="game-pill" type="button" data-rcmd="IBL">👁️ IF Blocked→L</button>
    </div>
    <div class="code-track-wrap">
      <div class="code-track-label">▶️ MAIN Program (click box to target · click any chip to remove):</div>
      <div id="maze-main-track" class="code-track active-track"></div>
      <div class="code-track-label">🧩 F1 Function (reusable routine called by F1 / 2×F1 / 3×F1 / 4×F1):</div>
      <div id="maze-f1-track" class="code-track"></div>
    </div>
    <div class="game-controls" style="margin-top:10px">
      <button class="surprise-btn" type="button" id="maze-run">▶️ Run!</button>
      <button class="mini-btn" type="button" id="maze-step">👣 Step (Debug)</button>
      <button class="mini-btn" type="button" id="maze-reset-bot">🔄 Reset Bot</button>
      <button class="mini-btn" type="button" id="maze-clear">🧹 Clear Track</button>
    </div>
    <div class="quiz-score" id="maze-status" aria-live="polite" style="text-align:center;margin-top:8px"></div>
    <script src="../../assets/robot-maze.js"></script>
  </section>''',
        js=""
    ),
))


SITES.append(dict(
    slug="equation-balancer", emoji="⚖️", title="Chemical Equation Balancer",
    category="science", tags="chemistry equations balance atoms conservation mass molecules reactions math lab",
    intro_emoji="⚖️", intro_title="Count every atom — matter can never vanish!",
    facts=[
        "⚖️ The Law of Conservation of Mass says atoms are NEVER created or destroyed in a chemical reaction — every atom on the left side MUST show up on the right side!",
        "🧱 Balancing a chemical equation is just like taking apart a LEGO spaceship and rebuilding a LEGO car: you must end up with the EXACT same count of every brick!",
        "💧 Water is H₂O (2 hydrogens + 1 oxygen), while oxygen gas floats in pairs (O₂) — so to make water cleanly with no leftover atoms, you need 2 H₂ + 1 O₂ → 2 H₂O!",
        "🔢 Big numbers in FRONT of a formula (coefficients) multiply the WHOLE molecule — never change the tiny subscript numbers, or you'd invent a totally different chemical!",
        "🔥 Burning methane gas (CH₄) in oxygen (O₂) rearranges the exact same Carbon, Hydrogen, and Oxygen atoms into carbon dioxide (CO₂) and water vapour (H₂O)!",
        "🧪 French chemist Antoine Lavoisier proved conservation of mass in the 1780s by weighing sealed glass flasks before and after burning substances inside them!",
    ],
    reveals=[
        ("Why does O₂ have a tiny '2' after it?", "Oxygen atoms are unstable alone, so two oxygen atoms always pair up into a twin molecule (O₂) — chemists call these 'diatomic' molecules (H₂, N₂, O₂, F₂, Cl₂)!"),
        ("What happens if you change H₂O to H₂O₂?", "You didn't balance water — you accidentally turned harmless drinking water into Hydrogen Peroxide (bleach/antiseptic)! That's why we only change the big numbers in front!"),
        ("How do real chemists balance tricky equations?", "Start with the rarest element (like Carbon or Iron), balance Hydrogen next, and save lonely O₂ for very last!"),
    ],
    deep_dive=[
        ("Stoichiometry in Rocket Engines", "NASA rocket engineers use balanced chemical equations (2 H₂ + O₂ → 2 H₂O) to calculate the EXACT ratio of liquid hydrogen to liquid oxygen tanks so neither fuel runs out early during liftoff!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>⚖️ Visual Atom Equation Balancer (6 Levels!)</h2>
    <p style="margin-bottom:10px">Click <strong>+ / −</strong> to adjust the big numbers in front of each molecule until BOTH sides have the exact same atom counts! Balance 4 equations for a ⭐ star!</p>
    <div class="card-head" style="margin-bottom:8px">
      <h3 id="eq-title" style="color:var(--pink-dark);margin:0"></h3>
      <div style="display:flex;gap:6px">
        <button class="mini-btn" type="button" id="eq-prev">⬅️ Prev</button>
        <button class="mini-btn" type="button" id="eq-next">Next ➡️</button>
      </div>
    </div>
    <div id="eq-row" class="logic-bench"></div>
    <div id="eq-counts" class="fact" style="text-align:center;font-family:monospace;font-size:1.05rem"></div>
    <div class="quiz-score" id="eq-score" aria-live="polite" style="margin-top:10px">Balanced: 0 / 6 (Balance 4 for a ⭐ star!)</div>
  </section>''',
        js='''(function(){
  var levels=[
    {name:"Level 1: Make Water!",lhs:[{f:"H₂",a:{H:2}},{f:"O₂",a:{O:2}}],rhs:[{f:"H₂O",a:{H:2,O:1}}]},
    {name:"Level 2: Table Salt!",lhs:[{f:"Na",a:{Na:1}},{f:"Cl₂",a:{Cl:2}}],rhs:[{f:"NaCl",a:{Na:1,Cl:1}}]},
    {name:"Level 3: Burning Magnesium!",lhs:[{f:"Mg",a:{Mg:1}},{f:"O₂",a:{O:2}}],rhs:[{f:"MgO",a:{Mg:1,O:1}}]},
    {name:"Level 4: Ammonia Synthesis!",lhs:[{f:"N₂",a:{N:2}},{f:"H₂",a:{H:2}}],rhs:[{f:"NH₃",a:{N:1,H:3}}]},
    {name:"Level 5: Burning Methane!",lhs:[{f:"CH₄",a:{C:1,H:4}},{f:"O₂",a:{O:2}}],rhs:[{f:"CO₂",a:{C:1,O:2}},{f:"H₂O",a:{H:2,O:1}}]},
    {name:"Level 6: Iron Rusting (Boss!)",lhs:[{f:"Fe",a:{Fe:1}},{f:"O₂",a:{O:2}}],rhs:[{f:"Fe₂O₃",a:{Fe:2,O:3}}]}
  ];
  var idx=0,coeffs=[],solved={};
  var titleEl=document.getElementById("eq-title"),rowEl=document.getElementById("eq-row");
  var cntEl=document.getElementById("eq-counts"),scEl=document.getElementById("eq-score");

  function load(n){
    idx=(n+levels.length)%levels.length;
    var lv=levels[idx];
    coeffs=lv.lhs.concat(lv.rhs).map(function(){return 1;});
    render();
  }
  function sumSide(mols,offset){
    var tot={};
    mols.forEach(function(m,i){
      var c=coeffs[offset+i];
      Object.keys(m.a).forEach(function(el){tot[el]=(tot[el]||0)+m.a[el]*c;});
    });
    return tot;
  }
  function render(){
    var lv=levels[idx];
    titleEl.textContent=lv.name+(solved[idx]?" ✅":"");
    rowEl.innerHTML="";
    function addMol(m,ci,isLast,side){
      var box=document.createElement("div");
      box.className="logic-switch";
      box.style.display="inline-flex";box.style.alignItems="center";box.style.gap="6px";
      var minus=document.createElement("button");minus.type="button";minus.className="mini-btn";minus.textContent="−";
      var num=document.createElement("strong");num.textContent=coeffs[ci]+" "+m.f;num.style.fontSize="1.15rem";
      var plus=document.createElement("button");plus.type="button";plus.className="mini-btn";plus.textContent="+";
      minus.addEventListener("click",function(){if(coeffs[ci]>1){coeffs[ci]--;render();}});
      plus.addEventListener("click",function(){if(coeffs[ci]<6){coeffs[ci]++;render();}});
      box.appendChild(minus);box.appendChild(num);box.appendChild(plus);
      rowEl.appendChild(box);
      if(!isLast){
        var sep=document.createElement("strong");sep.textContent=" + ";rowEl.appendChild(sep);
      }else if(side==="lhs"){
        var arr=document.createElement("strong");arr.textContent=" ➡️ ";rowEl.appendChild(arr);
      }
    }
    lv.lhs.forEach(function(m,i){addMol(m,i,i===lv.lhs.length-1,"lhs");});
    lv.rhs.forEach(function(m,i){addMol(m,lv.lhs.length+i,i===lv.rhs.length-1,"rhs");});

    var L=sumSide(lv.lhs,0),R=sumSide(lv.rhs,lv.lhs.length);
    var els=Object.keys(L);
    var balanced=true;
    var parts=els.map(function(e){
      var ok=L[e]===R[e];
      if(!ok)balanced=false;
      return e+": "+L[e]+" vs "+R[e]+(ok?" ✅":" ❌");
    });
    cntEl.textContent="Atom Counts (Left vs Right):  "+parts.join("   |   ");
    if(balanced){
      var isNew=!solved[idx];
      solved[idx]=true;
      var sc=Object.keys(solved).length,extra="";
      if(sc===4&&isNew&&window.HodderNet){window.HodderNet.markStar("equation-balancer");window.HodderNet.celebrate();extra=" 🌟 Star earned!";}
      else if(sc===levels.length&&isNew&&window.HodderNet){window.HodderNet.markStar("equation-balancer");window.HodderNet.celebrate();extra=" 🏆 MASTER CHEMIST!";}
      scEl.textContent="⚖️ PERFECTLY BALANCED! ("+sc+" / "+levels.length+")"+extra;
      titleEl.textContent=lv.name+" ✅";
    }else{
      scEl.textContent="Balanced: "+Object.keys(solved).length+" / "+levels.length+" — adjust the + / − numbers until every atom has ✅!";
    }
  }
  document.getElementById("eq-prev").addEventListener("click",function(){load(idx-1);});
  document.getElementById("eq-next").addEventListener("click",function(){load(idx+1);});
  load(0);
})();'''
    ),
))


# ==================== V2.0 WAVE: SCIENCE SIMULATORS ====================

SITES.append(dict(
    slug="states-of-matter", emoji="💧", title="States of Matter Chamber",
    category="science", tags="chemistry physics states matter solid liquid gas plasma temperature molecules absolute zero",
    intro_emoji="🌡️", intro_title="Heat up molecules from Absolute Zero to Plasma!",
    facts=[
        "❄️ At Absolute Zero (−273.15°C or 0 Kelvin), atoms lose almost all thermal motion — it is the coldest temperature physically possible in the entire universe!",
        "🧊 In a SOLID, molecules are locked neatly in place, vibrating back and forth like kids dancing on their own floor tiles.",
        "💧 Heat a solid past its melting point and molecules break free to slide past each other — becoming a LIQUID that takes the shape of its container!",
        "💨 Heat a liquid past its boiling point and molecules shoot apart at hundreds of metres per second — becoming an invisible GAS!",
        "⚡ Heat a gas to extreme temperatures (thousands of degrees, like inside lightning or the Sun!) and electrons rip off atoms, creating glowing electrically charged PLASMA — the 4th state of matter!",
        "✨ Over 99% of all visible matter in the entire universe is PLASMA — because stars and nebulae are made of it!",
    ],
    reveals=[
        ("What is sublimation?", "When a solid skips the liquid stage and turns straight into a gas — like dry ice (frozen CO₂) turning directly into spooky white fog!"),
        ("Why does iron melt at 1,538°C while water melts at 0°C?", "Different atoms hold onto each other with different bond strengths! Metallic bonds in iron are vastly stronger than the hydrogen bonds holding ice crystals together."),
        ("Is there a 5th state of matter?", "YES! Near Absolute Zero, certain atoms merge into a single quantum 'super-atom' called a Bose-Einstein Condensate (predicted by Satyendra Nath Bose and Albert Einstein in 1924)!"),
    ],
    deep_dive=[
        ("Triple Point of Water", "At one exact temperature (0.01°C) and super-low pressure (0.006 atmospheres), water can exist as SOLID ice, LIQUID water, and GAS vapour ALL AT THE EXACT SAME TIME — boiling and freezing together!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🌡️ States of Matter &amp; Piston Pressure Chamber v2.0</h2>
    <div class="game-controls" id="som-subs" style="margin-bottom:8px"></div>
    <div id="som-phase" style="text-align:center;font-weight:800;margin-bottom:6px" aria-live="polite"></div>
    <div style="text-align:center;margin:6px 0">
      <canvas id="som-canvas" width="620" height="300" style="max-width:100%;border:3px solid var(--purple);border-radius:16px;background:#0f172a"></canvas>
    </div>
    <div class="mastery-grid" style="max-width:520px;margin:8px auto">
      <label class="mastery-row"><span id="som-temp-l">🌡️ Temperature:</span><input id="som-temp" type="range" min="-60" max="180" value="-20"><span id="som-temp-v">-20 °C</span></label>
      <label class="mastery-row"><span id="som-vol-l">🗜️ Chamber Volume (Piston):</span><input id="som-vol" type="range" min="45" max="100" value="100"><span id="som-vol-v">100%</span></label>
    </div>
    <div class="game-controls">
      <button class="game-pill" id="som-cool" type="button">❄️ Cool</button>
      <button class="game-pill" id="som-heat" type="button">🔥 Heat</button>
    </div>
    <div class="quiz-score" id="som-hud" style="text-align:center" aria-live="polite"></div>
    <script src="../../assets/states-matter-lab.js"></script>
  </section>''',
        js=""
    ),
))

SITES.append(dict(
    slug="rocket-launch-sim", emoji="🛰️", title="Rocket Orbit Simulator",
    category="science", tags="rocket orbit simulator physics gravity launch kerbal space trajectory astronomy",
    intro_emoji="🛰️", intro_title="Fire a rocket into orbit using real gravity physics!",
    facts=[
        "🎯 Isaac Newton imagined a giant cannon on top of a tall mountain: fire a ball slowly and it hits the ground; fire it fast enough sideways and it falls ALL THE WAY AROUND Earth in orbit!",
        "📐 Launch angle matters! Real rockets start straight up to punch through thick lower air, then pitch sideways ('gravity turn') to build huge orbital speed.",
        "🌀 Every orbit is an ellipse (a slightly stretched oval) with the planet sitting at one focus — discovered by Johannes Kepler in 1609!",
        "⚡ At the closest point of an orbit (perigee), a satellite speeds up; at the farthest point (apogee), gravity slows it down!",
        "🚀 Too little thrust → splashdown back on Earth. Just-right sideways speed → stable orbit! Even faster → escape velocity into deep space!",
        "🛰️ There are over 10,000 active satellites orbiting Earth right now — helping with GPS navigation, weather forecasts, and space science!",
    ],
    reveals=[
        ("What is a 'geostationary' orbit?", "At 35,786 km above the Equator, a satellite takes exactly 24 hours to orbit Earth — matching Earth's spin so it hovers over the exact same spot all day!"),
        ("Why do rockets launch near the Equator?", "Earth spins fastest at the Equator (~1,670 km/h eastward!), giving rockets launched eastward a free speed boost!"),
        ("What happens if you fire retro-rockets backwards in orbit?", "Slowing down drops the opposite side of your orbit into Earth's atmosphere so astronauts can safely splash down!"),
    ],
    deep_dive=[
        ("Hohmann Transfer Orbits", "To fly from Earth to Mars using the least fuel, NASA fires a rocket into an elliptical transfer orbit that touches Earth's orbit at one end and Mars's orbit at the other — taking about 7 to 9 months!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🛰️ Rocket Orbit &amp; Lunar Flyby Simulator v2.0</h2>
    <div class="game-controls" id="orb-missions" style="margin-bottom:6px"></div>
    <p id="orb-desc" style="text-align:center;margin:4px 0 8px"></p>
    <div id="orb-hud" class="periodic-detail" style="text-align:center;margin-bottom:6px;font-weight:700"></div>
    <div style="text-align:center;margin:6px 0">
      <canvas id="orb-canvas" width="640" height="380" style="max-width:100%;border:3px solid var(--blue);border-radius:16px;background:#060b18"></canvas>
    </div>
    <div class="game-controls">
      <label style="font-weight:bold"><span id="orb-ang-lbl">📐 Angle:</span> <span id="orb-ang-v">0°</span> <input id="orb-ang" type="range" min="-40" max="40" value="0"></label>
      <label style="font-weight:bold"><span id="orb-spd-lbl">🔥 Launch Speed:</span> <span id="orb-spd-v">2.3</span> <input id="orb-spd" type="range" min="1.5" max="5.4" step="0.1" value="2.3"></label>
    </div>
    <div class="game-controls">
      <button class="surprise-btn" type="button" id="orb-launch">🔥 Launch Rocket!</button>
      <button class="game-pill" type="button" id="orb-boost">⚡ +Prograde Boost</button>
      <button class="game-pill" type="button" id="orb-retro">🛑 -Retro Brake</button>
      <button class="mini-btn" type="button" id="orb-reset">🔄 Reset Pad</button>
    </div>
    <div class="quiz-score" id="orb-status" style="text-align:center" aria-live="polite"></div>
    <script src="../../assets/rocket-orbit-lab.js"></script>
  </section>''',
        js=""
    ),
))


# ==================== V2.0 WAVE: LOGIC & MATH ARCADE ====================

SITES.append(dict(
    slug="logic-minesweeper", emoji="💣", title="Logic Minesweeper",
    category="math", tags="minesweeper logic deduction puzzle math grid strategy brain game",
    intro_emoji="💣", intro_title="Pure deductive logic — no guessing required!",
    facts=[
        "🧠 Every number revealed in Minesweeper tells you the EXACT count of hidden mines touching that square (including diagonals — up to 8 neighbours)!",
        "🚩 Placing a flag on a square you've logically proved is a mine lets you safely clear every other neighbour around a satisfied number!",
        "💻 Minesweeper was famously bundled with Windows in 1990 partly to help people practise fast, accurate left- and right-clicking with a computer mouse!",
        "🔢 Mathematician Richard Kaye proved in 2000 that solving arbitrary giant Minesweeper boards is 'NP-complete' — connected to one of the million-dollar Millennium Prize math problems!",
        "🔍 Corner squares only have 3 neighbours, edge squares have 5, and middle squares have 8 — spotting corners and '1-2-1' wall patterns is a pro-level superpower!",
        "🎯 If a square shows '0' (blank), it has ZERO mines around it — so the game automatically flood-fills all safe neighbours in one chain reaction!",
    ],
    reveals=[
        ("What is the famous '1-2-1' pattern?", "When three squares in a row along a flat edge read 1-2-1, the two mines MUST be directly in front of the two '1's — and the square in front of the '2' is guaranteed 100% SAFE!"),
        ("Can you lose on your very first click?", "Not in HodderNet Minesweeper! Mines are placed AFTER your first click so your opening move is always safe!"),
    ],
    deep_dive=[
        ("Satisfiability & Boolean Constraints", "Every numbered tile in Minesweeper is actually a Boolean algebra equation! Computer scientists use Minesweeper to teach 'constraint satisfaction' — the exact same math used to schedule airline flights and solve Sudoku!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>💣 Logic Minesweeper</h2>
    <p style="margin-bottom:10px">Reveal every safe square without hitting a mine! Toggle <strong>🚩 Flag Mode</strong> (or right-click) to mark mines — win any board to earn a ⭐ star!</p>
    <div class="game-controls">
      <button class="game-pill active" type="button" id="ms-easy">🌱 6×6 (5 mines)</button>
      <button class="game-pill" type="button" id="ms-med">🚀 8×8 (10 mines)</button>
      <button class="mini-btn" type="button" id="ms-flag-mode">⛏️ Mode: Reveal</button>
      <button class="mini-btn" type="button" id="ms-reset">🔄 New Board</button>
    </div>
    <div id="ms-grid" class="ms-grid"></div>
    <div class="quiz-score" id="ms-status" style="text-align:center;margin-top:10px" aria-live="polite"></div>
  </section>''',
        js='''(function(){
  var N=6,MINES=5,flagMode=false,firstClick=true,over=false,board=[];
  var gridEl=document.getElementById("ms-grid"),stEl=document.getElementById("ms-status");
  var flagBtn=document.getElementById("ms-flag-mode");

  function init(){
    firstClick=true;over=false;board=[];
    for(var r=0;r<N;r++){
      board[r]=[];
      for(var c=0;c<N;c++)board[r][c]={m:false,rev:false,f:false,n:0};
    }
    stEl.textContent="Tap any square to start! Mines hidden: "+MINES;
    render();
  }
  function placeMines(safeR,safeC){
    var placed=0;
    while(placed<MINES){
      var r=Math.floor(Math.random()*N),c=Math.floor(Math.random()*N);
      if((r===safeR&&c===safeC)||board[r][c].m)continue;
      board[r][c].m=true;placed++;
    }
    for(var r2=0;r2<N;r2++){
      for(var c2=0;c2<N;c2++){
        var cnt=0;
        for(var dr=-1;dr<=1;dr++)for(var dc=-1;dc<=1;dc++){
          var nr=r2+dr,nc=c2+dc;
          if(nr>=0&&nr<N&&nc>=0&&nc<N&&board[nr][nc].m)cnt++;
        }
        board[r2][c2].n=cnt;
      }
    }
  }
  function reveal(r,c){
    if(r<0||r>=N||c<0||c>=N)return;
    var cell=board[r][c];
    if(cell.rev||cell.f)return;
    cell.rev=true;
    if(cell.n===0&&!cell.m){
      for(var dr=-1;dr<=1;dr++)for(var dc=-1;dc<=1;dc++)reveal(r+dr,c+dc);
    }
  }
  function checkWin(){
    var safeLeft=0;
    for(var r=0;r<N;r++)for(var c=0;c<N;c++)if(!board[r][c].m&&!board[r][c].rev)safeLeft++;
    if(safeLeft===0){
      over=true;
      stEl.textContent="🏆 BOARD CLEARED! Pure logical deduction! 🌟 Star earned!";
      if(window.HodderNet){window.HodderNet.markStar("logic-minesweeper");window.HodderNet.celebrate();}
    }
  }
  function render(){
    gridEl.style.gridTemplateColumns="repeat("+N+", 44px)";
    gridEl.innerHTML="";
    var flags=0;
    for(var r=0;r<N;r++)for(var c=0;c<N;c++)if(board[r][c].f)flags++;
    if(!over&&!firstClick)stEl.textContent="🚩 Flags placed: "+flags+" / "+MINES;
    for(var r2=0;r2<N;r2++){
      for(var c2=0;c2<N;c2++){
        (function(rr,cc){
          var cell=board[rr][cc];
          var b=document.createElement("button");
          b.type="button";
          b.className="ms-cell"+(cell.rev?" open":"")+(cell.rev&&cell.m?" boom":"");
          if(cell.rev)b.textContent=cell.m?"💣":(cell.n?String(cell.n):"");
          else if(cell.f)b.textContent="🚩";
          b.addEventListener("contextmenu",function(e){
            e.preventDefault();
            if(over||cell.rev)return;
            cell.f=!cell.f;render();
          });
          b.addEventListener("click",function(){
            if(over||cell.rev)return;
            if(flagMode){cell.f=!cell.f;render();return;}
            if(cell.f)return;
            if(firstClick){placeMines(rr,cc);firstClick=false;}
            if(cell.m){
              over=true;
              for(var i=0;i<N;i++)for(var j=0;j<N;j++)if(board[i][j].m)board[i][j].rev=true;
              stEl.textContent="💥 Boom! Hit a mine — hit 🔄 New Board to try again!";
              render();return;
            }
            reveal(rr,cc);
            checkWin();
            render();
          });
          gridEl.appendChild(b);
        })(r2,c2);
      }
    }
  }
  flagBtn.addEventListener("click",function(){
    flagMode=!flagMode;
    flagBtn.textContent=flagMode?"🚩 Mode: Flag":"⛏️ Mode: Reveal";
  });
  document.getElementById("ms-easy").addEventListener("click",function(){
    N=6;MINES=5;
    document.getElementById("ms-easy").classList.add("active");
    document.getElementById("ms-med").classList.remove("active");
    init();
  });
  document.getElementById("ms-med").addEventListener("click",function(){
    N=8;MINES=10;
    document.getElementById("ms-med").classList.add("active");
    document.getElementById("ms-easy").classList.remove("active");
    init();
  });
  document.getElementById("ms-reset").addEventListener("click",init);
  init();
})();'''
    ),
))

SITES.append(dict(
    slug="game-2048", emoji="🔢", title="2048 Powers of 2",
    category="math", tags="2048 powers of two binary math puzzle tiles game strategy numbers",
    intro_emoji="🔢", intro_title="Merge binary powers of 2 all the way to 2048!",
    facts=[
        "⚡ Every tile in 2048 is a pure power of 2: 2¹=2, 2²=4, 2³=8, 2⁴=16, 2⁵=32, 2⁶=64 (a Minecraft stack!), 2⁷=128, 2⁸=256, 2⁹=512, 2¹⁰=1024, 2¹¹=2048!",
        "🧠 The winning pro strategy in 2048 is the 'Corner Snake': keep your biggest tile locked in ONE corner and line up smaller tiles in descending order beside it!",
        "💻 19-year-old Italian developer Gabriele Cirulli coded the original 2048 in a single weekend in 2014 — and millions of people played it within days!",
        "📈 Because each merge doubles the value, reaching 2048 takes at least 1,024 base '2' tiles combined in a giant binary tree!",
    ],
    reveals=[
        ("What is the highest tile mathematically possible on a 4×4 board?", "131,072 (2¹⁷)! That would fill all 16 squares with 2, 4, 8, 16 ... all the way up to 65,536 merging into 131,072!"),
        ("Why does 1,024 matter in computers?", "1,024 = 2¹⁰ is 1 Kibibyte (roughly 1 kilobyte) — computers love powers of 2 because memory addresses are counted in binary!"),
    ],
    deep_dive=[
        ("Exponential Scaling in Binary", "Going from 2 to 64 takes 6 doublings. Going from 64 to 2048 takes only 5 MORE doublings — yet 2048 is 32 TIMES larger than 64!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🔢 2048 Powers-of-2 Arcade</h2>
    <p style="margin-bottom:10px">Use <strong>Arrow keys / WASD</strong> or tap the directional buttons below to slide &amp; merge matching tiles! Reach <strong>256</strong> for a ⭐ star (or <strong>2048</strong> for glory!).</p>
    <div id="g2048-hud" class="quiz-score" style="text-align:center;margin-bottom:8px">Score: 0</div>
    <div id="g2048-grid" class="g2048-grid"></div>
    <div class="game-controls" style="margin-top:12px">
      <button class="mini-btn" type="button" data-dir="left">⬅️</button>
      <button class="mini-btn" type="button" data-dir="up">⬆️</button>
      <button class="mini-btn" type="button" data-dir="down">⬇️</button>
      <button class="mini-btn" type="button" data-dir="right">➡️</button>
      <button class="mini-btn" type="button" id="g2048-reset">🔄 New Game</button>
    </div>
  </section>''',
        js='''(function(){
  var g=[],score=0,best=0,starred=false;
  var BEST_K="hoddernet-2048-best";
  try{best=Number(localStorage.getItem(BEST_K)||"0");}catch(e){}
  var gridEl=document.getElementById("g2048-grid"),hudEl=document.getElementById("g2048-hud");
  var colors={0:"#e9ecef",2:"#fff9db",4:"#ffe066",8:"#ffa94d",16:"#ff8787",32:"#fa5252",64:"#e03131",128:"#74c0fc",256:"#339af0",512:"#b197fc",1024:"#7950f2",2048:"#40c057"};

  function spawn(){
    var empty=[];
    for(var r=0;r<4;r++)for(var c=0;c<4;c++)if(g[r][c]===0)empty.push([r,c]);
    if(!empty.length)return;
    var p=empty[Math.floor(Math.random()*empty.length)];
    g[p[0]][p[1]]=Math.random()<0.9?2:4;
  }
  function reset(){
    g=[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]];score=0;
    spawn();spawn();render();
  }
  function slideRow(row){
    var arr=row.filter(function(x){return x!==0;});
    for(var i=0;i<arr.length-1;i++){
      if(arr[i]===arr[i+1]){
        arr[i]*=2;score+=arr[i];
        if(arr[i]>=256&&!starred){
          starred=true;
          if(window.HodderNet){window.HodderNet.markStar("game-2048");window.HodderNet.celebrate();}
        }
        arr.splice(i+1,1);
      }
    }
    while(arr.length<4)arr.push(0);
    return arr;
  }
  function move(dir){
    var before=JSON.stringify(g);
    if(dir==="left"){for(var r=0;r<4;r++)g[r]=slideRow(g[r]);}
    else if(dir==="right"){for(var r2=0;r2<4;r2++)g[r2]=slideRow(g[r2].slice().reverse()).reverse();}
    else if(dir==="up"){
      for(var c=0;c<4;c++){
        var col=slideRow([g[0][c],g[1][c],g[2][c],g[3][c]]);
        for(var r3=0;r3<4;r3++)g[r3][c]=col[r3];
      }
    }else if(dir==="down"){
      for(var c2=0;c2<4;c2++){
        var col2=slideRow([g[3][c2],g[2][c2],g[1][c2],g[0][c2]]).reverse();
        for(var r4=0;r4<4;r4++)g[r4][c2]=col2[r4];
      }
    }
    if(JSON.stringify(g)!==before){
      if(score>best){best=score;try{localStorage.setItem(BEST_K,String(best));}catch(e){}}
      spawn();render();
    }
  }
  function render(){
    hudEl.textContent="Score: "+score+"  ·  🏆 Best: "+best+(starred?"  ·  ⭐ Star earned!":"");
    gridEl.innerHTML="";
    for(var r=0;r<4;r++){
      for(var c=0;c<4;c++){
        var v=g[r][c],d=document.createElement("div");
        d.className="g2048-cell";
        d.style.background=colors[v]||"#2b8a3e";
        d.style.color=v>=16?"#ffffff":"#2b2b2b";
        d.textContent=v?String(v):"";
        gridEl.appendChild(d);
      }
    }
  }
  document.querySelectorAll("[data-dir]").forEach(function(b){
    b.addEventListener("click",function(){move(b.dataset.dir);});
  });
  document.getElementById("g2048-reset").addEventListener("click",reset);
  document.addEventListener("keydown",function(e){
    var map={ArrowLeft:"left",a:"left",A:"left",ArrowRight:"right",d:"right",D:"right",ArrowUp:"up",w:"up",W:"up",ArrowDown:"down",s:"down",S:"down"};
    if(map[e.key]){e.preventDefault();move(map[e.key]);}
  });
  reset();
})();'''
    ),
))

SITES.append(dict(
    slug="tower-of-hanoi", emoji="🗼", title="Tower of Hanoi",
    category="math", tags="tower of hanoi recursion math puzzle discs algorithms logic powers of two",
    intro_emoji="🗼", intro_title="The legendary recursive math puzzle!",
    facts=[
        "🗼 Invented by French mathematician Édouard Lucas in 1883, the Tower of Hanoi has just 3 simple rules: move 1 disc at a time, only move a top disc, and NEVER place a bigger disc on top of a smaller disc!",
        "⚡ The minimum number of moves for N discs is ALWAYS 2ⁿ − 1: 3 discs = 7 moves, 4 discs = 15 moves, 5 discs = 31 moves!",
        "🤯 A legend says monks in a temple move a 64-disc golden tower at 1 move per second — how long would 2⁶⁴ − 1 moves take? Over 584 BILLION YEARS (42 times the age of the universe)!",
        "💻 Computer scientists use Tower of Hanoi to teach 'recursion' — solving a giant problem by solving a slightly smaller copy of the exact same problem inside itself!",
    ],
    reveals=[
        ("What is the secret trick to solving Tower of Hanoi?", "Move the smallest disc every OTHER turn in the exact same direction (A→C→B→A for odd discs, or A→B→C→A for even discs), then make the only other legal move!"),
        ("Why is it always 2ⁿ − 1 moves?", "To move N discs, you must move the top (N−1) discs out of the way, move the bottom disc (1 move), then move the (N−1) discs back on top — doubling plus 1 every time!"),
    ],
    deep_dive=[
        ("Binary Counting Solves Tower of Hanoi!", "Count in binary: 001, 010, 011, 100, 101... Each time you add 1, look at WHICH binary bit flips from 0 to 1 — that tells you the EXACT disc to move next!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🗼 Interactive Tower of Hanoi</h2>
    <p style="margin-bottom:10px">Move the entire stack from <strong>Peg A</strong> to <strong>Peg C</strong> without EVER putting a larger disc on top of a smaller one! Click a peg to pick up, then click a peg to drop!</p>
    <div class="game-controls">
      <button class="game-pill active" type="button" data-discs="3">3 Discs (Min 7)</button>
      <button class="game-pill" type="button" data-discs="4">4 Discs (Min 15)</button>
      <button class="game-pill" type="button" data-discs="5">5 Discs (Min 31)</button>
      <button class="mini-btn" type="button" id="han-reset">🔄 Reset</button>
    </div>
    <div id="han-pegs" class="han-pegs"></div>
    <div class="quiz-score" id="han-status" style="text-align:center;margin-top:10px" aria-live="polite"></div>
  </section>''',
        js='''(function(){
  var count=3,pegs=[[],[],[]],picked=null,moves=0;
  var wrap=document.getElementById("han-pegs"),stEl=document.getElementById("han-status");
  var colors=["#e03131","#f59f00","#40c057","#339af0","#7950f2"];

  function reset(){
    pegs=[[],[],[]];picked=null;moves=0;
    for(var i=count;i>=1;i--)pegs[0].push(i);
    stEl.textContent="Moves: 0 (Optimal: "+(Math.pow(2,count)-1)+") — Click Peg A to pick up top disc!";
    render();
  }
  function clickPeg(i){
    if(picked===null){
      if(!pegs[i].length)return;
      picked=i;render();return;
    }
    if(picked===i){picked=null;render();return;}
    var src=pegs[picked],dst=pegs[i];
    var disc=src[src.length-1];
    if(dst.length&&dst[dst.length-1]<disc){
      stEl.textContent="🚫 Illegal move! Can't put a bigger disc on a smaller disc! (Moves: "+moves+")";
      picked=null;render();return;
    }
    dst.push(src.pop());picked=null;moves++;
    var opt=Math.pow(2,count)-1;
    if(pegs[2].length===count){
      stEl.textContent="🏆 SOLVED in "+moves+" moves! "+(moves===opt?"⚡ MATHEMATICALLY PERFECT ("+opt+")! ":"(Optimal is "+opt+") ")+"🌟 Star earned!";
      if(window.HodderNet){window.HodderNet.markStar("tower-of-hanoi");window.HodderNet.celebrate();}
    }else{
      stEl.textContent="Moves: "+moves+" (Optimal: "+opt+")";
    }
    render();
  }
  function render(){
    wrap.innerHTML="";
    ["Peg A","Peg B","Peg C"].forEach(function(lbl,i){
      var col=document.createElement("button");
      col.type="button";
      col.className="han-peg"+(picked===i?" selected":"");
      var stack="";
      pegs[i].slice().reverse().forEach(function(d){
        var w=36+d*22;
        stack+='<div class="han-disc" style="width:'+w+'px;background:'+colors[(d-1)%colors.length]+'">'+d+'</div>';
      });
      col.innerHTML='<div class="han-stack">'+stack+'</div><div class="han-base">'+lbl+'</div>';
      col.addEventListener("click",function(){clickPeg(i);});
      wrap.appendChild(col);
    });
  }
  document.querySelectorAll("[data-discs]").forEach(function(b){
    b.addEventListener("click",function(){
      count=Number(b.dataset.discs);
      document.querySelectorAll("[data-discs]").forEach(function(x){x.classList.remove("active");});
      b.classList.add("active");
      reset();
    });
  });
  document.getElementById("han-reset").addEventListener("click",reset);
  reset();
})();'''
    ),
))


SITES.append(dict(
    slug="world-explorer", emoji="🌍", title="Interactive World Map",
    category="history", tags="world map continents geography earth oceans landmarks rivers mountains explorer",
    intro_emoji="🌍", intro_title="Click all 7 continents to explore our planet!",
    facts=[
        "🌏 Asia is Earth's largest continent by BOTH land area and population — home to Mount Everest (8,849 m) and more than half of all humans on Earth!",
        "🌍 Africa is the second-largest continent, home to 54 countries, the Sahara Desert, the Nile River (~6,650 km), and the cradle of human evolution!",
        "🌎 South America holds the Amazon Rainforest (producing huge rainfall and hosting ~10% of all known species on Earth) and the 7,000-km Andes Mountains!",
        "🧊 Antarctica is the coldest, windiest, and DRIEST continent on Earth — technically a giant icy desert holding ~70% of the planet's fresh water!",
        "🦘 Oceania includes Australia (the only nation that spans an entire continent), New Zealand, and thousands of Pacific islands including the Great Barrier Reef!",
        "🌊 About 71% of Earth's surface is covered by ONE connected global ocean (divided into the Pacific, Atlantic, Indian, Southern, and Arctic oceans)!",
    ],
    reveals=[
        ("What was Pangaea?", "About 250 million years ago, ALL seven continents were locked together in one giant supercontinent called Pangaea — slowly drifting apart on tectonic plates ever since!"),
        ("Which ocean is the biggest?", "The Pacific Ocean! It's so gigantic that ALL seven continents on Earth could fit inside it with room left over!"),
    ],
    deep_dive=[
        ("Why Flat World Maps Distort Size (Mercator Projection)", "Peeling a round globe onto a flat rectangle stretches areas near the North and South Poles — making Greenland look as big as Africa on many maps, even though Africa is actually 14 TIMES larger than Greenland!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🗺️ Interactive World Atlas &amp; Landmarks Explorer v2.0</h2>
    <div class="game-controls" style="margin-bottom:8px">
      <button class="game-pill active" id="world-mode-explore" type="button">🗺️ Explore Atlas &amp; Landmarks</button>
      <button class="game-pill" id="world-mode-quiz" type="button">🧭 Where in the World? Quiz</button>
    </div>
    <div style="text-align:center">
      <svg id="world-svg" viewBox="0 0 760 390" style="width:100%;max-width:680px;border:3px solid var(--blue);border-radius:16px;background:#bfe6ff" role="img" aria-label="Clickable world continents map">
        <g id="cont-na" data-cont="na" style="cursor:pointer">
          <path d="M40,55 L185,40 L235,95 L195,155 L155,195 L130,190 L105,155 L55,120 Z" fill="#51cf66" stroke="#1e293b" stroke-width="3"/>
          <text id="lbl-na" x="130" y="132" font-size="13" font-weight="bold" text-anchor="middle" fill="#1e293b">North America</text>
        </g>
        <g id="cont-sa" data-cont="sa" style="cursor:pointer">
          <path d="M165,205 L235,210 L265,260 L235,340 L195,355 L175,285 Z" fill="#94d82d" stroke="#1e293b" stroke-width="3"/>
          <text id="lbl-sa" x="215" y="305" font-size="12" font-weight="bold" text-anchor="middle" fill="#1e293b">South America</text>
        </g>
        <g id="cont-eu" data-cont="eu" style="cursor:pointer">
          <path d="M335,55 L445,45 L465,105 L410,130 L345,120 L325,90 Z" fill="#ffd43b" stroke="#1e293b" stroke-width="3"/>
          <text id="lbl-eu" x="405" y="114" font-size="13" font-weight="bold" text-anchor="middle" fill="#1e293b">Europe</text>
        </g>
        <g id="cont-af" data-cont="af" style="cursor:pointer">
          <path d="M335,140 L445,140 L475,205 L435,315 L380,310 L355,225 L325,190 Z" fill="#ffa94d" stroke="#1e293b" stroke-width="3"/>
          <text id="lbl-af" x="398" y="232" font-size="15" font-weight="bold" text-anchor="middle" fill="#1e293b">Africa</text>
        </g>
        <g id="cont-as" data-cont="as" style="cursor:pointer">
          <path d="M455,45 L675,55 L700,145 L635,205 L545,215 L485,175 L465,115 Z" fill="#ff8787" stroke="#1e293b" stroke-width="3"/>
          <text id="lbl-as" x="590" y="112" font-size="16" font-weight="bold" text-anchor="middle" fill="#1e293b">Asia</text>
        </g>
        <g id="cont-oc" data-cont="oc" style="cursor:pointer">
          <path d="M585,250 L690,245 L715,310 L645,330 L580,305 Z" fill="#b197fc" stroke="#1e293b" stroke-width="3"/>
          <text id="lbl-oc" x="635" y="302" font-size="14" font-weight="bold" text-anchor="middle" fill="#1e293b">Oceania</text>
        </g>
        <g id="cont-an" data-cont="an" style="cursor:pointer">
          <path d="M130,362 L630,362 L660,384 L100,384 Z" fill="#f8f9fa" stroke="#1e293b" stroke-width="3"/>
          <text id="lbl-an" x="260" y="378" font-size="13" font-weight="bold" text-anchor="middle" fill="#1e293b">Antarctica</text>
        </g>
        <g id="world-pins"></g>
      </svg>
    </div>
    <div class="fact" id="world-info" style="margin-top:10px;text-align:center" aria-live="polite"></div>
    <script src="../../assets/world-atlas-lab.js"></script>
  </section>''',
        js=""
    ),
))


# ==================== MERGE PER-SITE CONTENT EXPANSIONS ====================
try:
    from content_expansions import EXPANSIONS as _EXPANSIONS
    for _site in SITES:
        _extra = _EXPANSIONS.get(_site["slug"])
        if not _extra:
            continue
        _site["facts"] = list(_site.get("facts", [])) + list(_extra.get("facts", []))
        _site["reveals"] = list(_site.get("reveals", [])) + list(_extra.get("reveals", []))
        _site["deep_dive"] = list(_site.get("deep_dive", [])) + list(_extra.get("deep_dive", []))
        if _site.get("quiz") and _extra.get("quiz"):
            _site["quiz"] = list(_site.get("quiz", [])) + list(_extra.get("quiz", []))
except ImportError:
    pass


# ==================== PEOPLE & FEELINGS EXPANSION (UNIVERSAL + NEURODIVERSITY-AFFIRMING) ====================

SITES.append(dict(
    slug="amazing-brains", emoji="🧠", title="Amazing Brains & Neurodiversity",
    category="people", tags="brains neurodiversity autism adhd audhd giftedness hyperfocus thinking strengths executive function",
    intro_emoji="🧠", intro_title="Every brain has its own awesome operating system!",
    facts=[
        "🌈 'Neurodiversity' is the scientific idea that human brains naturally come in many different wiring styles — just like biodiversity makes a rainforest strong, different brains make humanity creative!",
        "💻 Some brains run like Windows, some like macOS, and some like Linux — ADHD, autistic, AuDHD, and gifted brains aren't 'broken' computers, they just run a different operating system with unique superpowers!",
        "⚡ 'Hyperfocus' is a real brain superpower where an interest-driven brain locks onto a fascinating topic (like LEGO, coding, chemistry, or Minecraft) with laser-beam intensity!",
        "🔍 Autistic and AuDHD brains often excel at deep pattern recognition, noticing tiny details others miss, honest logical thinking, and building encyclopaedic knowledge about favourite topics!",
        "🎢 Having BOTH autistic and ADHD traits (often called AuDHD) can feel like having two captains in one spaceship: one loves predictable routines and deep dives, while the other craves novelty, movement, and new quests!",
        "🧬 Scientists have found that gifted brains often develop unevenly ('asynchronous development') — meaning a 9-year-old might think about black holes like a teenager while still needing normal 9-year-old breaks when frustrated!",
        "🏗️ World-famous animal scientist Temple Grandin credits her autistic 'thinking in pictures' brain for helping her design kinder, smarter farms that nobody else could imagine!",
        "🔋 Masking (working extra hard to hide your natural fidgets or pretend noisy rooms don't bother you) drains your brain battery fast — having safe places to be 100% yourself recharges it!",
        "🎯 An 'interest-based nervous system' fires up with curiosity, challenge, novelty, and urgency — which is why turning a boring chore into a timed game or curiosity puzzle works way better than just trying harder!",
        "🤝 The smartest teams in science, engineering, and NASA include many different kinds of thinkers working side by side!",
    ],
    reveals=[
        ("Why can I focus on LEGO or Minecraft for 2 hours, yet struggle to start a 5-minute worksheet?", "Because ADHD/AuDHD brains have an interest-based nervous system! When something sparks curiosity or immediate feedback, your brain releases dopamine smoothly; when a task feels boring or unclear, your brain's 'ignition switch' needs a tiny boost like a timer, music, or breaking step 1 super small!"),
        ("What does 'asynchronous development' mean?", "It means different skills grow at different speeds — like having a 15-year-old's science brain, a 9-year-old's energy, and totally normal kid feelings all at the same time. That's super common for bright kids!"),
        ("Why do fidgets or moving actually HELP some brains listen better?", "Gentle movement (like squeezing a stress ball, doodling, or rocking on a wobble stool) gives your brain just enough background stimulation so the thinking part can stay locked in!"),
        ("What is 'stimming'?", "Repetitive soothing movements or sounds — like tapping fingers, humming, spinning a pen, or pacing — that help regulate your nervous system when you're super excited, thinking hard, or feeling overloaded!"),
        ("How can you explain your brain to a friend or teacher?", "Simple and proud! For example: 'My brain notices details super fast, and headphones help me think when the room gets loud.'"),
    ],
    deep_dive=[
        ("Dopamine & The Prefrontal Cortex", "Dopamine isn't just a 'happiness' chemical — it's the brain's motivation and signal-to-noise messenger! In ADHD brains, dopamine clears out of synapses faster, which is why clear goals, novelty, movement, and bite-sized checkpoints act like rocket fuel for focus."),
        ("Monotropism (The Attention Tunnel)", "Psychologist Dinah Murray described autistic attention as 'monotropic' — like a bright spotlight beam that pours huge energy into ONE deep interest at a time (amazing for mastery!), which is also why sudden interruptions feel jarring and need a 2-minute heads-up!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🧠 Build Your Brain Owner's Manual</h2>
    <p style="margin-bottom:10px">Tap your favourite <strong>Brain Superpowers</strong> and <strong>Battery Rechargers</strong> to create your own custom Brain Owner's Manual (saved offline on this device)!</p>
    <h3 style="color:var(--blue-dark);margin:8px 0 6px">⚡ My Brain Superpowers:</h3>
    <div class="game-controls" id="brain-powers">
      <button class="game-pill" type="button" data-bp="🔍 Pattern Spotter">🔍 Pattern Spotter</button>
      <button class="game-pill" type="button" data-bp="⚡ Deep Hyperfocus">⚡ Deep Hyperfocus</button>
      <button class="game-pill" type="button" data-bp="🧱 Master Builder">🧱 Master Builder</button>
      <button class="game-pill" type="button" data-bp="📚 Fact Encyclopaedia">📚 Fact Encyclopaedia</button>
      <button class="game-pill" type="button" data-bp="🎨 Big Imagination">🎨 Big Imagination</button>
      <button class="game-pill" type="button" data-bp="💛 Deep Justice &amp; Fairness">💛 Fairness &amp; Justice</button>
      <button class="game-pill" type="button" data-bp="🧩 Problem Solver">🧩 Problem Solver</button>
    </div>
    <h3 style="color:var(--pink-dark);margin:10px 0 6px">🔋 What Recharges My Brain Battery:</h3>
    <div class="game-controls" id="brain-recharge">
      <button class="game-pill" type="button" data-br="🎧 Quiet Headphones">🎧 Quiet Headphones</button>
      <button class="game-pill" type="button" data-br="🏃 Movement / Jump Break">🏃 Movement Break</button>
      <button class="game-pill" type="button" data-br="⏱️ Visual Timer">⏱️ Visual Timer</button>
      <button class="game-pill" type="button" data-br="🧱 10-Min Build Time">🧱 10-Min Build Time</button>
      <button class="game-pill" type="button" data-br="💧 Cold Water &amp; Snack">💧 Water &amp; Snack</button>
      <button class="game-pill" type="button" data-br="⏰ 2-Min Heads-Up Before Switching">⏰ 2-Min Transition Warning</button>
      <button class="game-pill" type="button" data-br="🌌 Dim / Calm Lighting">🌌 Calm Lighting</button>
    </div>
    <div id="brain-manual" class="fact" style="margin-top:10px;text-align:center"></div>
  </section>''',
        js='''(function(){
  var KEY="hoddernet-brain-manual";
  var state={powers:["🔍 Pattern Spotter","🧱 Master Builder"],recharge:["🎧 Quiet Headphones","⏱️ Visual Timer"]};
  try{
    var s=JSON.parse(localStorage.getItem(KEY));
    if(s&&Array.isArray(s.powers)&&Array.isArray(s.recharge))state=s;
  }catch(e){}
  var out=document.getElementById("brain-manual");
  function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}}
  function render(){
    document.querySelectorAll("[data-bp]").forEach(function(b){b.classList.toggle("active",state.powers.indexOf(b.dataset.bp)!==-1);});
    document.querySelectorAll("[data-br]").forEach(function(b){b.classList.toggle("active",state.recharge.indexOf(b.dataset.br)!==-1);});
    out.innerHTML=
      "<strong>📘 MY BRAIN OWNER'S MANUAL</strong><br>"+
      "⚡ <strong>Superpowers:</strong> "+(state.powers.length?state.powers.join(" · "):"Tap any above!")+"<br>"+
      "🔋 <strong>Best Rechargers:</strong> "+(state.recharge.length?state.recharge.join(" · "):"Tap any above!");
    if(state.powers.length>=3&&state.recharge.length>=2&&window.HodderNet){
      window.HodderNet.markStar("amazing-brains");
    }
  }
  document.getElementById("brain-powers").addEventListener("click",function(e){
    var b=e.target.closest("[data-bp]");if(!b)return;
    var i=state.powers.indexOf(b.dataset.bp);
    if(i===-1)state.powers.push(b.dataset.bp);else state.powers.splice(i,1);
    save();render();
  });
  document.getElementById("brain-recharge").addEventListener("click",function(e){
    var b=e.target.closest("[data-br]");if(!b)return;
    var i=state.recharge.indexOf(b.dataset.br);
    if(i===-1)state.recharge.push(b.dataset.br);else state.recharge.splice(i,1);
    save();render();
  });
  render();
})();'''
    ),
))

SITES.append(dict(
    slug="sensory-superpowers", emoji="🎧", title="Sensory World & Calm Lab",
    category="people", tags="sensory calm breathing box breathing grounding overload headphones proprioception interoception audhd",
    intro_emoji="🎧", intro_title="Your 8 senses & science-backed calm tools!",
    facts=[
        "🌟 Humans actually have EIGHT senses, not just five! Alongside Sight, Sound, Smell, Taste, and Touch, you have Proprioception, Vestibular, and Interoception!",
        "💪 Proprioception is your 'muscle & joint GPS' — it tells you where your arms and legs are without looking, and 'heavy work' (like wall push-ups or carrying books) calms your nervous system!",
        "🌀 Your Vestibular sense lives inside your inner ear and tracks balance and spinning — some brains LOVE swinging and spinning, while others prefer keeping feet firmly on the floor!",
        "🌡️ Interoception is your 'internal dashboard' that notices hunger, thirst, needing the bathroom, or a racing heart — when you're deep in hyperfocus, it's super easy to miss these signals, so check-in breaks help!",
        "🥤 Imagine every brain has a 'Sensory Cup': bright fluorescent lights, buzzing fans, loud cafeterias, and scratchy shirt tags all pour water in. If the cup overflows, that's sensory overload — NOT bad behaviour!",
        "🎧 Noise-cancelling headphones, sunglasses, soft tagless clothes, and quiet corners aren't 'cheating' — they're smart engineering tools that keep your sensory cup from overflowing!",
        "🌬️ Exhaling slightly slower than you inhale triggers the vagus nerve, which physically slows your heart rate in under 60 seconds — astronauts and athletes use this exact trick!",
        "🧊 Splashing cool water on your face or sipping ice-cold water activates the 'mammalian dive reflex', giving an overheated nervous system an instant gentle reset!",
        "🌿 Looking at nature, soft greens, or dark-mode screens reduces visual glare on tired eyes — that's why HodderNet has Space Dark and Calm Focus themes!",
        "🛡️ Everyone has sensory quirks (even grown-ups who hate nails on a chalkboard or loud chewing!) — knowing yours is pure self-awareness!",
    ],
    reveals=[
        ("What is the difference between a 'sensory seeker' and a 'sensory avoider'?", "You can even be BOTH! A brain might AVOID loud echoing rooms and scratchy seams, while SEEKING crunchy snacks, bouncy movement, or awesome music!"),
        ("Why does box breathing (4-4-4-4) actually calm your body?", "When stressed, your brain thinks there's a saber-toothed tiger nearby and speeds up your breathing. Deliberately slowing your breath sends a direct biological message back to your brain: 'False alarm — we are safe!'"),
        ("What is the 5-4-3-2-1 Grounding trick?", "When thoughts are spinning fast, naming 5 things you see, 4 you can touch, 3 you hear, 2 you smell, and 1 thing you like pulls your brain right back into the calm present moment!"),
        ("Why do bright supermarkets or loud assemblies feel exhausting?", "Because your brain is filtering hundreds of overlapping sounds, lights, and smells at once without an automatic 'mute' button — wearing headphones or taking a 2-minute hallway reset saves huge energy!"),
        ("How can you notice when your sensory cup is getting 80% full?", "Look for early clues: shoulders getting tight, sounds feeling sharper than usual, feeling grumpy over tiny things, or wanting to cover your ears. That's the perfect time for a quick reset!"),
    ],
    deep_dive=[
        ("The Vagus Nerve & Parasympathetic Brake", "Your nervous system has a gas pedal (sympathetic: fight-or-flight) and a brake pedal (parasympathetic: rest-and-digest). Slow deep breathing and humming vibrate the vagus nerve, gently pressing the biological brake pedal!"),
        ("Sensory Gating in the Thalamus", "A deep brain hub called the thalamus acts like a mailroom sorting incoming sensory signals. In neurodivergent brains, the mailroom often lets MORE raw detail through — which fuels incredible observation AND means quiet breaks are essential maintenance!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🌬️ Guided Box Breathing &amp; 5-4-3-2-1 Calm Lab</h2>
    <p style="margin-bottom:10px">Watch the glowing circle expand and shrink to pace your breath — or check off the <strong>5-4-3-2-1 Sensory Grounding</strong> steps below!</p>
    <div style="text-align:center;margin:8px 0">
      <canvas id="br-canvas" width="280" height="220" style="max-width:100%;border:3px solid var(--blue);border-radius:18px;background:var(--surface-alt)"></canvas>
    </div>
    <div class="game-controls">
      <button class="surprise-btn" type="button" id="br-toggle">▶️ Start Box Breathing</button>
    </div>
    <hr class="soft-hr">
    <h3 style="color:var(--blue-dark);text-align:center;margin-bottom:8px">🌿 5-4-3-2-1 Grounding Check-In (Tap as you notice each one!)</h3>
    <div class="game-controls" id="ground-list">
      <button class="game-pill" type="button" data-g="5">👀 5 things I can SEE</button>
      <button class="game-pill" type="button" data-g="4">✋ 4 things I can TOUCH</button>
      <button class="game-pill" type="button" data-g="3">👂 3 things I can HEAR</button>
      <button class="game-pill" type="button" data-g="2">👃 2 things I can SMELL</button>
      <button class="game-pill" type="button" data-g="1">💛 1 thing I LIKE about today</button>
    </div>
    <div class="quiz-score" id="br-status" style="text-align:center" aria-live="polite">Ready whenever you need a calm reset!</div>
  </section>''',
        js='''(function(){
  var cv=document.getElementById("br-canvas"),ctx=cv.getContext("2d");
  var btn=document.getElementById("br-toggle"),st=document.getElementById("br-status");
  var running=false,startMs=0,cycles=0;
  var phases=[
    {name:"Breathe IN...",col:"#38bdf8",from:42,to:86},
    {name:"HOLD gently...",col:"#a78bfa",from:86,to:86},
    {name:"Breathe OUT...",col:"#34d399",from:86,to:42},
    {name:"HOLD empty...",col:"#fbbf24",from:42,to:42}
  ];

  function drawCircle(r,col,label,sec){
    ctx.clearRect(0,0,cv.width,cv.height);
    var cx=cv.width/2,cy=cv.height/2;
    ctx.fillStyle=col;ctx.globalAlpha=0.28;
    ctx.beginPath();ctx.arc(cx,cy,r+12,0,Math.PI*2);ctx.fill();
    ctx.globalAlpha=0.92;
    ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.fill();
    ctx.globalAlpha=1;
    ctx.fillStyle="#0f172a";ctx.font="bold 16px Trebuchet MS, sans-serif";ctx.textAlign="center";
    ctx.fillText(label,cx,cy-4);
    if(sec)ctx.fillText(sec,cx,cy+18);
  }

  function loop(){
    if(!running)return;
    var elapsed=(Date.now()-startMs)/1000;
    var totalPhase=Math.floor(elapsed/4);
    var pIdx=totalPhase%4;
    var frac=(elapsed%4)/4;
    var p=phases[pIdx];
    var r=p.from+(p.to-p.from)*frac;
    var secLeft=Math.ceil(4-(elapsed%4));
    drawCircle(r,p.col,p.name,String(secLeft));
    var newCycles=Math.floor(elapsed/16);
    if(newCycles>cycles){
      cycles=newCycles;
      if(cycles>=1&&window.HodderNet)window.HodderNet.markStar("sensory-superpowers");
      st.textContent="🌿 Calm cycles completed: "+cycles+" — feel your shoulders drop!";
    }
    requestAnimationFrame(loop);
  }

  btn.addEventListener("click",function(){
    running=!running;
    if(running){startMs=Date.now();btn.textContent="⏸️ Pause Breathing";loop();}
    else{btn.textContent="▶️ Start Box Breathing";drawCircle(56,"#74c0fc","Paused","Tap Start");}
  });

  var grounded={};
  document.getElementById("ground-list").addEventListener("click",function(e){
    var b=e.target.closest("[data-g]");if(!b)return;
    var k=b.dataset.g;grounded[k]=!grounded[k];
    b.classList.toggle("active",grounded[k]);
    var cnt=Object.keys(grounded).filter(function(x){return grounded[x];}).length;
    if(cnt===5){
      st.textContent="🌟 All 5 Grounding Steps Complete! Your brain is anchored & steady!";
      if(window.HodderNet){window.HodderNet.markStar("sensory-superpowers");window.HodderNet.celebrate();}
    }else{
      st.textContent="🌿 Grounding steps checked: "+cnt+" / 5";
    }
  });
  drawCircle(56,"#74c0fc","Box Breathing","4 · 4 · 4 · 4");
})();'''
    ),
))

SITES.append(dict(
    slug="friendship-decoder", emoji="💬", title="Friendship & Social Decoder",
    category="people", tags="friendship social skills conversation boundaries turn taking info dumping compromise audhd",
    intro_emoji="💬", intro_title="Clear, honest cheat-codes for awesome friendships!",
    facts=[
        "🏓 Great conversations work like a game of Ping-Pong: you share a thought, then bounce the ball back with a question (like 'What's YOUR favourite game?') so both people get turns!",
        "🚀 Want to share a super-awesome fact dump about Minecraft, history, or chemistry? Try a quick 'Info-Dump Check-In': 'Hey, want to hear 3 wild facts about black holes?' — people LOVE it when they're invited in!",
        "🛡️ Setting a boundary is actually a KINDNESS! Saying 'I'm having fun, I just need a 5-minute quiet break' protects the friendship way better than staying until you explode!",
        "🔧 Even the best friends in the world disagree sometimes — what makes a friendship strong isn't 'never arguing', it's knowing how to REPAIR ('Sorry I snapped, I was frustrated — want to restart?')!",
        "🎯 Shared-interest friendships (LEGO clubs, coding groups, chess, science, Minecraft) are some of the easiest and happiest friendships because you already speak the same language!",
        "👀 Body-language clues aren't magic: if someone is looking at the door, giving 1-word answers, or stepping back, they might be ready to switch topics or take a break — you can always just ASK politely!",
        "⚖️ 'Fair' doesn't always mean 'identical' — sometimes fair means everyone gets what they need to play happily (like taking turns picking the game rules)!",
        "🎲 Winning graciously ('Good game!') AND losing without quitting ('Whoa, nice move — rematch?') makes you the #1 person everyone wants to play with!",
        "💬 Direct, kind honesty beats guessing games: 'I didn't understand if you were joking — can you tell me?' is a totally awesome, brave question to ask!",
        "🌟 You don't need 30 friends to be happy — having 1, 2, or 3 genuine friends who like the real you is pure gold!",
    ],
    reveals=[
        ("What if a friend suddenly changes the rules of a game and it feels super unfair?", "Pause and breathe first! Then say calmly: 'Hey, I thought we agreed on Rule A — can we finish this round with Rule A and try your rule next round?'"),
        ("How do you join a group game already happening at recess?", "Watch for 20 seconds to see the rules, walk up during a natural pause, and ask clearly: 'That looks fun — can I join the next round?'"),
        ("What if someone accidentally knocks over my LEGO build or messes up my Minecraft base?", "It's 100% okay to feel a huge wave of anger! Try: 'Whoa, I worked super hard on that and I'm really upset right now — I need 2 minutes to cool off, then maybe you can help me rebuild.'"),
        ("Why do some kids say one thing when they mean another (sarcasm)?", "Sarcasm uses an exaggerated tone to mean the opposite (like saying 'Great weather!' in a downpour). If you're ever unsure, it's totally fine to ask: 'Wait, are you joking or serious?'"),
        ("What is 'parallel play'?", "Hanging out happily next to a friend while each building your own LEGO set or drawing your own picture — low-pressure, cozy, and a totally real way to be great friends!"),
    ],
    deep_dive=[
        ("The Double Empathy Problem", "Researcher Dr. Damian Milton showed that communication hiccups between autistic and non-autistic people go BOTH ways — neither side is 'broken', they just have slightly different communication dialects, so clear, direct kindness helps everyone!"),
        ("Rejection Sensitive Dysphoria (RSD)", "Many ADHD/AuDHD brains feel criticism or being left out like a sudden physical sting — way sharper than the other person intended. Pausing to ask 'Wait — did they actually mean to be mean, or were they just busy?' can cut that sting in half!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>💬 Social Adventure Simulator (6 Real-Life Scenarios!)</h2>
    <p style="margin-bottom:10px">Pick the response you think works best in each everyday scenario — see how it plays out and earn a ⭐ star after 4 scenarios!</p>
    <div class="card-head" style="margin-bottom:8px">
      <h3 id="soc-title" style="color:var(--pink-dark);margin:0"></h3>
      <div style="display:flex;gap:6px">
        <button class="mini-btn" type="button" id="soc-prev">⬅️ Prev</button>
        <button class="mini-btn" type="button" id="soc-next">Next ➡️</button>
      </div>
    </div>
    <div id="soc-prompt" class="fact" style="font-weight:bold;font-size:1.05rem"></div>
    <div id="soc-opts" class="factgrid" style="margin-top:10px"></div>
    <div class="quiz-score" id="soc-feedback" style="margin-top:10px" aria-live="polite"></div>
  </section>''',
        js='''(function(){
  var scenes=[
    {title:"Scenario 1/6 · Info-Dump Excitement",
     prompt:"You just learned 10 mind-blowing facts about black holes and your friend sits down at lunch. You're bursting to tell them!",
     opts:[
       {t:"Ask: 'Hey, want to hear 2 wild black hole facts, and then tell me what you've been playing?'",ok:true,fb:"🌟 Ping-Pong Pro! Checking in first invites them in AND gives them a turn too!"},
       {t:"Talk non-stop for 10 minutes without checking if they want a turn.",ok:false,fb:"💬 Totally understandable when excited — try sharing 2 top facts first, then bounce the ball back!"},
       {t:"Say nothing at all because you worry nobody cares.",ok:false,fb:"💛 Your curiosity is awesome! Sharing 1 or 2 cool facts with a quick check-in is a great middle ground!"}
     ]},
    {title:"Scenario 2/6 · LEGO Crash!",
     prompt:"Your sibling or friend trips and accidentally smashes the LEGO spaceship you spent an hour building.",
     opts:[
       {t:"Take 3 dragon breaths and say: 'I'm really upset! I need 2 minutes alone, then can you help me find the pieces?'",ok:true,fb:"🏆 Legend move! You expressed your real feeling honestly AND stayed safe so you can rebuild!"},
       {t:"Yell and throw the rest of the bricks across the room.",ok:false,fb:"🌋 Big feelings are totally real, and throwing pieces makes rebuilding even harder — a 2-minute pause saves the build!"},
       {t:"Pretend you don't care at all even though you're furious inside.",ok:false,fb:"💗 You're allowed to say you're upset! Honest, calm words let others know to help."}
     ]},
    {title:"Scenario 3/6 · Loud Room Overload",
     prompt:"You're at a birthday party and the music + shouting is filling your sensory cup to 95%.",
     opts:[
       {t:"Tell a grown-up or friend: 'I'm having fun, I just need a 5-minute quiet breather in the hall!'",ok:true,fb:"🎧 Brilliant self-advocacy! Taking a short reset lets you come back and enjoy the rest of the party!"},
       {t:"Force yourself to stay in the loudest spot until you melt down.",ok:false,fb:"🥤 Your sensory cup matters! Stepping out early at 80% is way smarter than waiting for 100%!"},
       {t:"Run out the door without telling anyone where you went.",ok:false,fb:"🛡️ Letting one person know ('5-min quiet break!') keeps you safe and understood."}
     ]},
    {title:"Scenario 4/6 · Rule Change Mid-Game",
     prompt:"Halfway through a board game, your friend invents a brand-new rule that helps them win.",
     opts:[
       {t:"Say calmly: 'Let's finish this round with the original rules, and next game we can try your custom rule!'",ok:true,fb:"⚖️ Master negotiator! Fair, clear, and keeps the game fun for both of you!"},
       {t:"Flip the board and storm off.",ok:false,fb:"😤 Unfair rules feel awful — using a calm compromise keeps you in control!"},
       {t:"Never play games with them ever again.",ok:false,fb:"🔧 One quick rule talk usually fixes it way faster than losing a friend!"}
     ]},
    {title:"Scenario 5/6 · Joining In",
     prompt:"Two kids are building a cool castle in Minecraft or LEGO and you'd love to join.",
     opts:[
       {t:"Watch for a moment, compliment something ('Cool tower!'), and ask: 'Can I help build the moat or wall?'",ok:true,fb:"🧱 Smooth! Noticing what they're doing and offering a helpful role makes saying 'yes' super easy!"},
       {t:"Grab pieces from their build without asking.",ok:false,fb:"😬 Asking first shows respect for their plan and opens the door to teamwork!"},
       {t:"Stand silently behind them for 10 minutes hoping they read your mind.",ok:false,fb:"💬 Most kids don't notice silent hints — a friendly compliment + question works wonders!"}
     ]},
    {title:"Scenario 6/6 · Tricky Joke?",
     prompt:"A classmate makes a sarcastic joke and you aren't 100% sure if they're being playful or teasing.",
     opts:[
       {t:"Ask casually: 'Wait — were you joking or being serious? Just checking!'",ok:true,fb:"🧠 Direct & confident! Asking straight-up clears up misunderstandings in 2 seconds!"},
       {t:"Assume they hate you and feel terrible all afternoon.",ok:false,fb:"💛 Watch out for that RSD brain trick! Checking in almost always shows it was just a goofy joke."},
       {t:"Snap back with a mean insult right away.",ok:false,fb:"⏸️ Pausing to clarify first stops accidental arguments before they start!"}
     ]}
  ];
  var idx=0,done={};
  var tEl=document.getElementById("soc-title"),pEl=document.getElementById("soc-prompt");
  var oEl=document.getElementById("soc-opts"),fbEl=document.getElementById("soc-feedback");

  function render(){
    var s=scenes[idx];
    tEl.textContent=s.title+(done[idx]?" ✅":"");
    pEl.textContent=s.prompt;
    fbEl.textContent="Pick an option above to see how it plays out! ("+Object.keys(done).length+" / "+scenes.length+" completed)";
    oEl.innerHTML="";
    var list=s.opts.slice().sort(function(){return Math.random()-0.5;});
    list.forEach(function(opt){
      var b=document.createElement("button");
      b.type="button";
      b.className="quiz-opt";
      b.style.borderRadius="16px";b.style.textAlign="left";b.style.padding="12px 16px";
      b.textContent=opt.t;
      b.addEventListener("click",function(){
        oEl.querySelectorAll(".quiz-opt").forEach(function(x){x.classList.remove("correct","wrong");});
        b.classList.add(opt.ok?"correct":"wrong");
        if(opt.ok)done[idx]=true;
        var cnt=Object.keys(done).length,extra="";
        if(cnt>=4&&window.HodderNet){window.HodderNet.markStar("friendship-decoder");extra=" 🌟 Star earned!";}
        fbEl.textContent=opt.fb+extra;
        tEl.textContent=s.title+(done[idx]?" ✅":"");
      });
      oEl.appendChild(b);
    });
  }
  document.getElementById("soc-prev").addEventListener("click",function(){idx=(idx-1+scenes.length)%scenes.length;render();});
  document.getElementById("soc-next").addEventListener("click",function(){idx=(idx+1)%scenes.length;render();});
  render();
})();'''
    ),
))

SITES.append(dict(
    slug="focus-executive-skills", emoji="🧭", title="Brain Mission Control",
    category="people", tags="executive function focus time blindness planning side quests adhd audhd organization procrastination",
    intro_emoji="🧭", intro_title="Hack your brain's Mission Control like a pro!",
    facts=[
        "🚀 'Executive Function' is the Mission Control centre right behind your forehead (the prefrontal cortex) — it handles starting tasks, switching gears, planning steps, and tracking time!",
        "🧱 Ever stare at a big task (like 'Clean your room') and feel totally frozen? Psychologists call that 'task paralysis' — your brain sees 47 tiny tasks mashed into one giant scary boss!",
        "🎮 The #1 hack for task paralysis is turning the Giant Boss into 4 tiny 'Side Quests' — e.g., Quest 1: Pick up ONLY red LEGOs; Quest 2: Put clothes in hamper!",
        "⏰ 'Time Blindness' is a real brain quirk where time only feels like TWO zones: 'RIGHT NOW' and 'NOT NOW'. Visual countdown timers (like HodderNet's Focus Timer!) make invisible time visible!",
        "👥 'Body Doubling' — simply having a parent, friend, or even a cozy pet hanging out quietly in the same room while you work — mysteriously boosts focus for ADHD & AuDHD brains!",
        "⚡ The '2-Minute Ignition Rule': tell your brain 'I only have to do this for 2 minutes, then I can stop!' Starting is 90% of the battle — once the rocket lifts off, momentum takes over!",
        "📝 Your working memory is like a tiny whiteboard that only holds ~4 things at once. Writing steps down (or using HodderNet's Discovery Notebook!) frees up RAM for creative thinking!",
        "🔄 Switching away from a super-fun activity (like Minecraft) is genuinely harder for monotropic brains — setting a 5-minute and 2-minute 'landing warning' makes transitions way smoother!",
        "🎵 Instrumental video-game soundtracks (like Minecraft's C418 music!) are scientifically designed to keep players focused without distracting lyrics!",
        "🌱 Executive function isn't fixed — it keeps growing all the way into your mid-20s, and every smart tool (checklists, timers, routines) is like power armour for your brain!",
    ],
    reveals=[
        ("Why do video games feel so easy to focus on compared to chores?", "Video games give you 3 things Mission Control loves: a crystal-clear tiny next step, a visible progress bar, and instant feedback! You can steal all 3 for real-life tasks!"),
        ("What is a 'Transition Bridge'?", "A tiny 30-second routine between activities — like saving your Minecraft world, taking 3 deep breaths, and sipping water — so your brain smoothly shifts gears instead of crashing!"),
        ("What should I do when I forget what I walked into a room to get?", "Don't stress — that's the real 'Doorway Effect'! Your brain resets its working memory at doorways. Walking back to where you started often pops the memory right back!"),
        ("Why do checklists feel so satisfying?", "Every time you check off a tiny box, your brain gets a real micro-burst of dopamine — turning momentum into a snowball!"),
        ("What if I make a mistake and want to quit immediately?", "That's perfectionism sneaking in! Remind yourself: 'Version 1 is allowed to be messy — even Minecraft started as a 6-day Cave Game prototype!'"),
    ],
    deep_dive=[
        ("The Wall of Awful", "ADHD educator Brendan Mahan coined 'The Wall of Awful' — every time a task feels frustrating, our brain stacks an emotional brick in front of it. Climbing over it doesn't require being harsh on yourself; it works best with playfulness, a tiny first step, or a helper!"),
        ("Cognitive Load Theory", "Working memory has strict biological limits. Offloading steps onto an external checklist or visual timer reduces 'extraneous cognitive load', leaving your full 100% brainpower free for deep problem-solving!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🗺️ Side-Quest Task Breaker (Turn Giant Tasks Into Tiny Wins!)</h2>
    <p style="margin-bottom:10px">Pick a preset mission or type your own big task, then check off each tiny Side Quest for XP! Complete all 4 quests to earn a ⭐ star!</p>
    <div class="game-controls" id="sq-presets">
      <button class="game-pill active" type="button" data-sq="room">🧹 Clean Room</button>
      <button class="game-pill" type="button" data-sq="hw">📚 Homework</button>
      <button class="game-pill" type="button" data-sq="morning">☀️ Morning Launch</button>
      <button class="game-pill" type="button" data-sq="custom">✏️ Custom Quest</button>
    </div>
    <form id="sq-custom-form" class="mission-input-row" hidden>
      <input id="sq-in" type="text" maxlength="45" placeholder="Add a tiny 2-min step..." style="text-transform:none;width:260px">
      <button class="mini-btn" type="submit">➕ Add Step</button>
    </form>
    <div id="sq-list" class="factgrid" style="margin-top:8px"></div>
    <div class="progress-track" style="height:14px;margin:12px 0"><div id="sq-bar" class="progress-fill" style="width:0%"></div></div>
    <div class="quiz-score" id="sq-score" style="text-align:center" aria-live="polite">XP: 0 / 100</div>
  </section>''',
        js='''(function(){
  var presets={
    room:["🧸 Scoop clothes & laundry into the hamper (2 min)","🧱 Put LEGO / toys into their bin (3 min)","🗑️ Toss any trash or wrappers (1 min)","✨ Clear one flat surface (desk or bed) (2 min)"],
    hw:["💧 Grab water, pencil & put on focus music (1 min)","👀 Read just Question #1 — ignore the rest! (2 min)","⚡ Sprint for 5 minutes with a timer (5 min)","🎉 Check your work & pack it in your bag (1 min)"],
    morning:["💧 Drink a glass of water & get dressed","🦷 Brush teeth (2-minute timer!)","🎒 Pack backpack & lunchbox","🚀 High-five — ready for liftoff!"],
    custom:["⚡ Tiny Step 1 (just 2 minutes to beat startup friction!)"]
  };
  var mode="room",items=presets.room.slice(),done={};
  var listEl=document.getElementById("sq-list"),bar=document.getElementById("sq-bar"),scEl=document.getElementById("sq-score");
  var cForm=document.getElementById("sq-custom-form"),cIn=document.getElementById("sq-in");

  function render(){
    listEl.innerHTML="";
    var cnt=0;
    items.forEach(function(txt,i){
      var isDone=!!done[i];if(isDone)cnt++;
      var b=document.createElement("button");
      b.type="button";
      b.className="quiz-opt"+(isDone?" correct":"");
      b.style.borderRadius="14px";b.style.textAlign="left";b.style.padding="10px 14px";
      b.textContent=(isDone?"✅ ":"⬜ ")+txt+" (+25 XP)";
      b.addEventListener("click",function(){
        done[i]=!done[i];render();
      });
      listEl.appendChild(b);
    });
    var pct=items.length?Math.round((cnt/items.length)*100):0;
    bar.style.width=pct+"%";
    if(items.length&&cnt===items.length){
      scEl.textContent="🏆 BOSS DEFEATED! "+cnt*25+" XP earned! 🌟 Star earned!";
      if(window.HodderNet){window.HodderNet.markStar("focus-executive-skills");window.HodderNet.celebrate();}
    }else{
      scEl.textContent="XP: "+(cnt*25)+" / "+(items.length*25)+" ("+pct+"% complete)";
    }
  }

  document.getElementById("sq-presets").addEventListener("click",function(e){
    var b=e.target.closest("[data-sq]");if(!b)return;
    mode=b.dataset.sq;
    document.querySelectorAll("#sq-presets .game-pill").forEach(function(x){x.classList.remove("active");});
    b.classList.add("active");
    items=presets[mode].slice();done={};
    cForm.hidden=(mode!=="custom");
    render();
  });
  cForm.addEventListener("submit",function(e){
    e.preventDefault();
    var v=cIn.value.trim();if(!v)return;
    items.push(v);cIn.value="";render();
  });
  render();
})();'''
    ),
))


SITES.append(dict(
    slug="game-of-life", emoji="🦠", title="Conway's Game of Life",
    category="builders", tags="conway game of life cellular automata glider gun math coding simulation emergence patterns",
    intro_emoji="🦠", intro_title="Four tiny math rules that create living digital creatures!",
    facts=[
        "🧬 Invented by British mathematician John Horton Conway in 1970, the Game of Life is a 'zero-player game' — you set up the starting pixels, hit Play, and watch math bring them to life!",
        "📏 The entire universe runs on just 4 simple rules: a live cell with 2 or 3 neighbours survives; fewer than 2 dies of loneliness; more than 3 dies of overcrowding; an empty square with EXACTLY 3 live neighbours comes alive!",
        "✈️ One of the most famous discoveries is the 'Glider' — a 5-pixel shape that crawls diagonally across the grid forever like a tiny digital insect!",
        "🔫 In 1970, programmer Bill Gosper won a $50 prize from Conway by inventing the 'Gosper Glider Gun' — a flickering pixel factory that fires an infinite stream of gliders forever!",
        "💻 Mind-blowing fact: Conway's Game of Life is 'Turing Complete' — computer scientists have actually built working digital clocks, logic gates, and even a copy of the Game of Life running INSIDE the Game of Life!",
        "🌋 Tiny starting shapes that explode into chaotic life for thousands of generations before settling down are called 'Methuselahs' — the 5-pixel 'R-pentomino' runs for 1,103 generations!",
        "🔄 Some patterns called 'Oscillators' (like the 48-cell Pulsar) pulse back and forth in hypnotic repeating rhythms forever!",
        "🧊 'Still Lifes' (like a 2×2 Block or a Beehive) are pixel shapes where every cell has 2 or 3 neighbours, so they stay frozen peacefully forever!",
        "🧠 Scientists call this 'Emergence': when super-simple local rules combine to create astonishingly complex, lifelike behaviour — just like ant colonies, bird flocks, and real brain neurons!",
        "🎲 John Conway originally tested patterns by hand on a giant Go board using black and white stones before computers were fast enough to animate them!",
    ],
    reveals=[
        ("Why did Conway call it 'Life'?", "Because the pixel rules mimic real ecosystems: isolated cells die out, overcrowded cells run out of resources, and balanced neighbourhoods grow and reproduce!"),
        ("What happens when two Gliders collide?", "Depending on the exact angle and timing, they can vanish completely, fuse into a solid 2×2 block, or even act like a real computer logic gate!"),
        ("What is a 'Spaceship' in the Game of Life?", "Any finite pattern that shifts itself across the grid and returns to its exact same shape a few generations later — like the Glider or Lightweight Spaceship (LWSS)!"),
        ("Why does our grid wrap around the edges?", "Wrapping left-to-right and top-to-bottom turns the flat rectangle into a 'torus' (a giant donut shape!) so gliders zoom cleanly off one side and reappear on the other!"),
        ("Can you invent your own pattern?", "YES! Click '🧹 Clear', paint 6–10 random pixels in the middle, and hit ▶️ Play — you might discover a brand-new oscillator or miniature explosion!"),
    ],
    deep_dive=[
        ("Universal Computation from 4 Rules", "Because Glider streams can collide to build AND, OR, and NOT gates (just like Minecraft Redstone!), any algorithm a modern laptop can run could theoretically be computed by colliding gliders on a giant Conway grid!"),
        ("The Halting Problem in Life", "Mathematicians proved there is NO shortcut formula that can predict whether an arbitrary starting pattern will eventually die out or grow forever — you literally have to run the simulation to find out!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🦠 Interactive Conway's Game of Life</h2>
    <p style="margin-bottom:10px">Click or drag on the grid to paint living cells — or load the famous <strong>🔫 Gosper Glider Gun</strong> and hit <strong>▶️ Play!</strong> Reach Generation 30 for a ⭐ star!</p>
    <div class="game-controls">
      <button class="surprise-btn" type="button" id="gol-play">▶️ Play</button>
      <button class="mini-btn" type="button" id="gol-step">👣 Step</button>
      <button class="mini-btn" type="button" id="gol-rand">🎲 Random Soup</button>
      <button class="mini-btn" type="button" id="gol-clear">🧹 Clear</button>
      <label style="font-weight:bold;font-size:0.9rem">⚡ Speed: <input id="gol-speed" type="range" min="40" max="270" value="180" style="width:95px"></label>
    </div>
    <div class="game-controls">
      <button class="game-pill" type="button" data-gol="gun">🔫 Glider Gun</button>
      <button class="game-pill" type="button" data-gol="glider">✈️ Glider</button>
      <button class="game-pill" type="button" data-gol="spaceship">🚀 Spaceship</button>
      <button class="game-pill" type="button" data-gol="pulsar">💥 Pulsar</button>
    </div>
    <div style="text-align:center;margin:8px 0">
      <canvas id="gol-canvas" style="max-width:100%;border:3px solid var(--green);border-radius:14px;cursor:crosshair;touch-action:none"></canvas>
    </div>
    <div class="quiz-score" id="gol-status" style="text-align:center" aria-live="polite"></div>
    <script src="../../assets/game-of-life.js"></script>
  </section>''',
        js=""
    ),
))

# 77. 8-Bit Chiptune Beat & Melody Sequencer
SITES.append(dict(
    slug="chiptune-synth",
    emoji="🎹",
    title="8-Bit Chiptune Sequencer",
    category="fun",
    tags="music chiptune 8bit retro synth sequencer beats melody sound waves video game audio",
    intro_emoji="🎵",
    intro_title="How Retro Video Games Made Music With Math!",
    facts=[
        "🎮 Classic 1980s consoles like the NES and Game Boy did NOT play recorded MP3 files — they had tiny sound chips that generated math waveforms in real time!",
        "📈 A Square Wave jumps sharply between high and low voltage, giving classic retro games their punchy, buzzing lead melody sound!",
        "🔺 A Triangle Wave ramps smoothly up and down like zig-zag mountains, creating a warm, hollow bass sound without needing much memory!",
        "⚡ A Sawtooth Wave climbs steadily and drops like a cliff — synthesizers love it for bright, futuristic sci-fi leads!",
        "🎹 Our sequencer uses a Pentatonic Scale (5 notes per octave: C, D, E, G, A), which is why almost ANY combination of squares you tap sounds musical!",
        "⏱️ BPM stands for Beats Per Minute — 120 BPM means exactly 2 beats per second, the sweet spot for upbeat video game levels!",
        "🥁 Early game composers invented drum sounds out of pure white noise (random static bursts) for hi-hats and rapid pitch drops for kick drums!",
        "💾 The entire iconic Super Mario Bros. overworld theme took less than 2 kilobytes of data — smaller than a single tiny emoji image today!",
        "🌊 Sound is really just air pressure vibrating back and forth — 440 vibrations per second (440 Hz) is the musical note A4!",
        "🔁 A 16-step loop divides one musical measure into 16 equal slices (sixteenth notes), letting you build catchy rhythms fast!",
    ],
    reveals=[
        ("Why does a pentatonic scale almost never sound 'wrong'?", "Because it skips the two half-step notes that clash sharply with other notes — musicians across the entire world have used pentatonic scales for thousands of years!"),
        ("How does your browser make sound with zero audio files?", "Using the built-in Web Audio API! It creates virtual oscillators that calculate sine, square, triangle, and sawtooth waves mathematically 44,100 times per second!"),
        ("What makes a Kick drum sound 'punchy'?", "A kick drum starts at a medium pitch (~145 Hz) and drops super fast down to a deep bass (~42 Hz) in just a tenth of a second!"),
        ("Why did old game music have only 3 or 4 channels?", "Because each sound channel needed its own physical transistor circuit on the console's silicon chip — composers had to be genius problem-solvers to make 4 channels sound like a full orchestra!"),
        ("What happens when you double a note's frequency (Hz)?", "You jump up by exactly ONE OCTAVE — for example, C4 is 261.6 Hz and C5 is 523.3 Hz!"),
    ],
    deep_dive=[
        ("Fourier's Secret Behind Wave Shapes", "Mathematician Joseph Fourier proved that ANY repeating wave — like a Square or Sawtooth wave — is actually built by stacking invisible pure Sine waves (called harmonics) on top of each other! Square waves contain only odd harmonics (1×, 3×, 5× frequency), which gives them their hollow, clarinet-like retro buzz."),
        ("How Digital Audio Samples Sound", "Your computer speaker moves smoothly, so to turn math into sound, it calculates the wave height 44,100 or 48,000 times every single second (the sample rate). According to the Nyquist Theorem, that's fast enough to reproduce every frequency up to 22,050 Hz — right above the highest pitch human ears can hear!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🎹 Interactive 8-Bit Chiptune Sequencer</h2>
    <p style="margin-bottom:10px">Tap squares to compose your own 16-step retro game soundtrack, switch waveforms, or try a preset — hit <strong>▶️ Play Loop</strong> with 6+ notes to earn a ⭐ star!</p>
    <div class="game-controls">
      <button class="surprise-btn" type="button" id="chip-play">▶️ Play Loop</button>
      <button class="mini-btn" type="button" id="chip-rand">🎲 Random Groove</button>
      <button class="mini-btn" type="button" id="chip-clear">🧹 Clear</button>
      <select id="chip-wave" class="mini-select" aria-label="Waveform">
        <option value="square">📈 Square (NES)</option>
        <option value="triangle">🔺 Triangle (Soft)</option>
        <option value="sawtooth">⚡ Sawtooth (Synth)</option>
      </select>
      <label style="font-weight:bold;font-size:0.9rem">⏱️ <span id="chip-bpm-out">120 BPM</span> <input id="chip-bpm" type="range" min="80" max="165" value="120" style="width:90px"></label>
    </div>
    <div class="game-controls">
      <button class="game-pill" type="button" data-chip-preset="chill">⛏️ Chill Blocks</button>
      <button class="game-pill" type="button" data-chip-preset="boss">👾 8-Bit Boss</button>
      <button class="game-pill" type="button" data-chip-preset="space">🚀 Space Pulse</button>
    </div>
    <div id="chip-grid" class="chip-grid"></div>
    <div class="quiz-score" id="chip-status" style="text-align:center;margin-top:10px" aria-live="polite"></div>
    <script src="../../assets/chiptune-lab.js"></script>
  </section>''',
        js=""
    ),
))

# 78. Bridge Builder Physics Lab
SITES.append(dict(
    slug="bridge-builder",
    emoji="🌉",
    title="Bridge Builder Physics Lab",
    category="builders",
    tags="bridge engineering truss triangles physics forces tension compression lego architecture building",
    intro_emoji="🏗️",
    intro_title="Why Triangles Are the Strongest Shape on Earth!",
    facts=[
        "🔺 A triangle is the ONLY simple polygon that CANNOT change its shape without bending or breaking one of its sides — that's why bridges, cranes, and the Eiffel Tower are packed with triangles!",
        "🟦 A rectangle or square collapses sideways into a diamond when pushed from the corner — adding just ONE diagonal brace turns it into two rock-solid triangles!",
        "↔️ Every beam in a bridge experiences either TENSION (being pulled/stretched apart) or COMPRESSION (being squeezed together)!",
        "🌉 A Warren Truss uses a row of equilateral triangles that alternate up and down, spreading heavy truck weight evenly all the way to the solid cliffs on both ends!",
        "🏛️ Ancient Roman stone arch bridges work almost purely in compression — the keystone at the very top locks all the stones tighter the heavier the load gets!",
        "🕷️ Suspension bridges like the Golden Gate Bridge hang their road deck from giant steel cables that are stretched under colossal tension!",
        "⚙️ Real structural engineers use a 'Factor of Safety' — they build bridges strong enough to hold 3 to 5 times the heaviest traffic that will ever cross them!",
        "💨 Wind can be even trickier than weight: engineers test bridge models in wind tunnels so gusts can't make the deck bounce in rhythm (resonance)!",
        "🧱 LEGO Technic builders use the exact same triangle bracing rules — a flat beam bends easily, while a triangulated truss stays rigid!",
        "🪨 The two red anchor dots on the cliffs are called ABUTMENTS — they transfer the entire weight of the bridge and truck safely into solid bedrock!",
    ],
    reveals=[
        ("Why does a flat road with no supports snap in our simulator?", "Because downward weight in the middle pulls the middle joints down, creating huge sideways stretching force on the flat beams with nothing above to redirect that load to the cliffs!"),
        ("What does green, yellow, and red mean when the truck crosses?", "It's a live stress map! Green means low stress, yellow means the beam is working hard, and red means it's right at its breaking point!"),
        ("Why is Steel more expensive than Wood/Road?", "Steel handles far more tension and compression before snapping, so smart engineers use Road only where the truck drives and Steel trusses where forces are highest!"),
        ("What is the world's longest suspension bridge?", "The 1915 Çanakkale Bridge in Türkiye, whose main central span stretches an astonishing 2,023 meters (over 1.25 miles) between two towers!"),
        ("How do engineers know if a bridge will hold before building it?", "They run computer physics simulations — just like the Verlet truss solver running right here in your browser!"),
    ],
    deep_dive=[
        ("Tension vs. Compression in a Truss", "When a heavy truck rolls across the middle of a Warren Truss, the bottom road deck is pulled outward in TENSION while the top horizontal beam is squeezed inward in COMPRESSION. The diagonal braces alternate between tension and compression, channeling the downward weight smoothly into the rocky cliff abutments!"),
        ("Why Triangles Are Statically Determinate", "By Euclid's Side-Side-Side (SSS) theorem in geometry, once you fix the lengths of a triangle's three sides, its three angles are mathematically locked forever. That geometric theorem is literally the reason real steel bridges, radio towers, and spacecraft frames don't fold up under gravity!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🌉 Interactive Bridge Builder Physics Lab v2.0</h2>
    <p style="margin-bottom:10px">Tap two dots to connect beams! An unbraced flat road will snap — add <strong>🪵 Wood</strong>, <strong>🏗️ Steel Triangles</strong>, under-deck arches, or <strong>🔗 Tension Cables</strong>, then hit <strong>🚚 Test Truck!</strong></p>
    <div class="game-controls">
      <button class="game-pill active" type="button" data-br-lvl="0">1️⃣ Creek</button>
      <button class="game-pill" type="button" data-br-lvl="1">2️⃣ Gorge</button>
      <button class="game-pill" type="button" data-br-lvl="2">3️⃣ Center Pier</button>
      <button class="game-pill" type="button" data-br-lvl="3">4️⃣ Suspension</button>
      <button class="game-pill" type="button" data-br-lvl="4">5️⃣ Convoy Boss</button>
    </div>
    <div class="game-controls">
      <button class="game-pill" type="button" data-br-mat="road">🛣️ Road ($25)</button>
      <button class="game-pill" type="button" data-br-mat="wood">🪵 Wood ($15)</button>
      <button class="game-pill active" type="button" data-br-mat="steel">🏗️ Steel ($35)</button>
      <button class="game-pill" type="button" data-br-mat="cable">🔗 Cable ($20)</button>
      <button class="game-pill" type="button" data-br-mat="erase">🗑️ Erase</button>
    </div>
    <div class="game-controls">
      <button class="surprise-btn" type="button" id="br-test">🚚 Test Truck!</button>
      <button class="mini-btn" type="button" id="br-undo">↩️ Undo</button>
      <button class="mini-btn" type="button" id="br-hint">💡 Truss Hint</button>
      <button class="mini-btn" type="button" id="br-clear">🔄 Reset</button>
    </div>
    <div id="br-hud" class="periodic-detail" style="text-align:center;margin-bottom:8px"></div>
    <div style="text-align:center;margin:6px 0">
      <canvas id="bridge-canvas" width="640" height="345" style="max-width:100%;border:3px solid var(--blue);border-radius:16px;cursor:pointer;touch-action:none"></canvas>
    </div>
    <div class="quiz-score" id="br-status" style="text-align:center" aria-live="polite"></div>
    <script src="../../assets/bridge-builder.js"></script>
  </section>''',
        js=""
    ),
))

# 79. Laser & Mirror Optics Puzzle Lab
SITES.append(dict(
    slug="laser-optics",
    emoji="🔦",
    title="Laser & Mirror Optics Lab",
    category="science",
    tags="laser light mirrors optics reflection prism beam splitter physics puzzle photons science",
    intro_emoji="✨",
    intro_title="Bounce Light Like a Quantum Physicist!",
    facts=[
        "⚡ Light travels at an astonishing 299,792 kilometres per second in empty space — fast enough to circle the entire Earth 7.5 times in a single second!",
        "🪞 The Law of Reflection is beautifully simple: the angle a light beam hits a mirror ALWAYS equals the angle it bounces off — which is why a 45° mirror turns a laser beam by exactly 90°!",
        "🔦 LASER is actually an acronym: Light Amplification by Stimulated Emission of Radiation — every photon in a laser marches in lockstep at the exact same wavelength and direction!",
        "💎 A beam splitter is a half-silvered mirror or crystal prism that reflects half of the incoming light and lets the other half pass straight through!",
        "🌐 High-speed fibre-optic internet cables work by bouncing laser pulses inside hair-thin glass threads thousands of times per metre using Total Internal Reflection!",
        "🌕 Apollo astronauts placed special corner-cube mirrors on the Moon — scientists on Earth still bounce lasers off them today to measure the Moon's exact distance to the millimetre!",
        "🌈 Ordinary white flashlight beams spread out and contain all rainbow colours mixed together, whereas a laser beam stays razor-tight and usually emits one pure colour!",
        "🔭 Giant space telescopes like the James Webb Space Telescope use 18 gold-coated hexagonal mirrors to focus faint infrared light from galaxies billions of light-years away!",
        "🐱 Never shine a real laser pointer at eyes (humans or pets!) — because all the energy is focused into a tiny dot, even a small laser can hurt delicate retinas!",
        "🧪 Scientists use lasers cooled with magnets ('optical tweezers') to pick up and move single microscopic living cells without ever touching them!",
    ],
    reveals=[
        ("Why does a 45° mirror bounce a horizontal laser straight up or down?", "Because the incoming beam meets the mirror at 45° and bounces off at 45° on the other side — 45° + 45° = a crisp 90° right-angle turn!"),
        ("Why can't you see a laser beam from the side in completely clean air?", "Because light only reaches your eyes when something scatters it toward you — like tiny dust specks, fog, or mist floating in the beam's path!"),
        ("How does a prism or beam splitter create two beams from one?", "At the quantum level, each photon has a 50/50 probability of reflecting or passing through the crystal surface — so trillions of photons split cleanly into two equal beams!"),
        ("What is the 'speed of light' inside glass or water?", "Light actually slows down to about 200,000 km/s inside glass (about 66% of its vacuum speed), which is why light bends (refracts) when entering water or lenses!"),
        ("What real-world machines use lasers every day?", "Barcode scanners at the grocery store, fibre-optic internet, 3D laser cutters, eye surgery tools, self-driving car LiDAR, and Blu-ray players!"),
    ],
    deep_dive=[
        ("Fermat's Principle of Least Time", "French mathematician Pierre de Fermat discovered that light doesn't just bounce randomly — between any two points, a light ray ALWAYS takes the path that requires the shortest travel time! The Law of Reflection and Snell's Law of Refraction both fall straight out of that single elegant rule."),
        ("How LIGO Uses 4-Kilometre Lasers to Detect Gravity Waves", "The LIGO observatory splits a powerful laser down two 4-kilometre vacuum tunnels and bounces it between ultra-smooth mirrors hundreds of times. When a gravitational wave from colliding black holes passes Earth, it stretches one tunnel by less than 1/10,000th the width of a proton — and the laser interference pattern detects it!"),
    ],
    custom_game=dict(
        html=r'''<section class="card">
    <h2>🔦 Interactive Laser &amp; Mirror Optics Puzzle Lab</h2>
    <p style="margin-bottom:10px">Tap any empty square to place a <strong>/</strong> mirror, tap again to rotate to <strong>\</strong>, or tap a 3rd time to remove! Light up every <strong>💎 Target Sensor</strong> across 8 levels (solve 3+ for a ⭐ star)!</p>
    <div class="game-controls">
      <button class="game-pill active" type="button" data-las-lvl="0">1</button>
      <button class="game-pill" type="button" data-las-lvl="1">2</button>
      <button class="game-pill" type="button" data-las-lvl="2">3</button>
      <button class="game-pill" type="button" data-las-lvl="3">4</button>
      <button class="game-pill" type="button" data-las-lvl="4">5</button>
      <button class="game-pill" type="button" data-las-lvl="5">6</button>
      <button class="game-pill" type="button" data-las-lvl="6">7</button>
      <button class="game-pill" type="button" data-las-lvl="7">8</button>
    </div>
    <div class="game-controls">
      <button class="mini-btn" type="button" id="las-hint">💡 Hint</button>
      <button class="mini-btn" type="button" id="las-clear">🧹 Clear Mirrors</button>
      <button class="surprise-btn" type="button" id="las-next" hidden>➡️ Next Level!</button>
    </div>
    <div id="las-hud" class="periodic-detail" style="text-align:center;margin-bottom:8px"></div>
    <div style="text-align:center;margin:6px 0">
      <canvas id="laser-canvas" width="540" height="420" style="max-width:100%;border:3px solid var(--blue);border-radius:16px;cursor:pointer;touch-action:none"></canvas>
    </div>
    <div class="quiz-score" id="las-status" style="text-align:center" aria-live="polite"></div>
    <script src="../../assets/laser-optics.js"></script>
  </section>''',
        js=""
    ),
))

# 80. How AI Works & History of Artificial Intelligence
SITES.append(dict(
    slug="ai-how-it-works",
    emoji="🧠",
    title="AI",
    category="builders",
    tags="ai artificial intelligence machine learning neural networks history turing llm chatbot coding tech",
    intro_emoji="🤖",
    intro_title="From 1950s Codebreakers to Modern Neural Networks!",
    facts=[
        "🕰️ In 1950, British mathematician Alan Turing asked 'Can machines think?' and invented the famous Turing Test to see if a computer could hold a convincing conversation!",
        "🎓 The name 'Artificial Intelligence' was officially invented in 1956 at a summer workshop at Dartmouth College where scientists dreamed of teaching computers to solve puzzles and learn!",
        "♟️ In 1997, IBM's supercomputer Deep Blue became the first AI to beat a reigning world chess champion (Garry Kasparov) by evaluating 200 million board positions every second!",
        "⚫⚪ In 2016, Google DeepMind's AlphaGo shocked the world by defeating Go champion Lee Sedol — Go has more possible board positions than there are atoms in the observable universe!",
        "⚡ In 2017, researchers invented the 'Transformer' architecture (the 'T' in GPT!), which lets AI look at all the words in a sentence at once using a math trick called Attention!",
        "🔢 Modern AI doesn't read words like humans do — it chops text into tiny chunks called TOKENS and converts every token into a list of numbers!",
        "🧠 Inside an AI is a 'Neural Network' made of billions of adjustable number dials called WEIGHTS — during training, the AI tweaks those dials millions of times to get better at spotting patterns!",
        "🎲 When a chatbot answers a question, it is actually predicting the most likely NEXT TOKEN one piece at a time — super fast, based on patterns from its training data!",
        "🤔 Because AI predicts likely patterns rather than truly 'knowing' facts like a human, it can sometimes invent confident-sounding mistakes called HALLUCINATIONS — always double-check important facts!",
        "🤝 AI has no feelings, consciousness, or personal goals — it is a powerful math tool built by humans to help with science, medicine, coding, translation, and creativity!",
    ],
    reveals=[
        ("Does AI actually 'think' or have feelings like a human?", "No! Even though modern AI can write stories and answer tricky questions, underneath it is doing lightning-fast matrix multiplication and probability math — it has zero feelings or awareness."),
        ("How does an AI learn during 'training'?", "Just like practicing free throws! The AI makes a guess, compares its guess to the right answer, measures the error, and nudges its internal number weights slightly so it does better next time — billions of times!"),
        ("What is 'Temperature' in an AI language model?", "Temperature controls how adventurous the AI's word choices are: low temperature always picks the safest, most predictable next word; high temperature lets rarer, wilder, more creative words win!"),
        ("Why did early 1960s–1980s AI struggle with recognizing a cat in a photo?", "Because early 'rule-based' AI tried to hand-code rules like 'pointy ears + whiskers = cat'. Modern Machine Learning instead shows a neural network thousands of cat photos and lets it discover the visual patterns itself!"),
        ("How is AI helping real scientists today?", "AI models like AlphaFold predicted the 3D shapes of over 200 million proteins in a single year — a puzzle that used to take biologists months or years for just ONE protein!"),
    ],
    deep_dive=[
        ("Gradient Descent: Walking Downhill in a Billion Dimensions", "Imagine being blindfolded on a foggy mountain and wanting to reach the lowest valley (the lowest error). You feel which way the ground slopes under your feet and take a step downhill. Neural networks do the exact same calculus trick — called Backpropagation & Gradient Descent — across billions of weights at once!"),
        ("Attention & Transformers: Why Context Matters", "In the sentence 'The bat flew out of the cave' vs. 'He swung the baseball bat', the word 'bat' means two totally different things! A Transformer's Self-Attention mechanism calculates math links between 'bat' and surrounding words ('flew'/'cave' vs. 'swung'/'baseball') so the AI understands the exact meaning in context."),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🧠 Interactive AI Lab v2.0 (Neural Net, LLM, Vision AI &amp; Fact-Checker!)</h2>
    <p style="margin-bottom:10px">Explore 4 real AI superpowers offline: watch synapses grow on a live <strong>Neural Net</strong>, generate multi-word stories + <strong>Tokens</strong>, train a <strong>7×7 Vision AI</strong>, and catch <strong>AI Hallucinations</strong>!</p>
    <div class="game-controls">
      <button class="game-pill active" type="button" data-ai-tab="train">🧠 Neural Net</button>
      <button class="game-pill" type="button" data-ai-tab="llm">💬 LLM &amp; Tokens</button>
      <button class="game-pill" type="button" data-ai-tab="vision">👁️ Vision AI</button>
      <button class="game-pill" type="button" data-ai-tab="hallu">🕵️ Hallucinations</button>
    </div>
    <div id="ai-tab-train">
      <div class="game-controls" id="ai-feat-btns"></div>
      <div style="text-align:center;margin:6px 0">
        <canvas id="ai-net-canvas" width="540" height="210" style="max-width:100%;border:3px solid var(--blue);border-radius:14px;background:#0f172a"></canvas>
      </div>
      <div class="fact" id="ai-train-out" style="text-align:center;font-weight:bold"></div>
      <div class="game-controls" style="margin-top:8px">
        <button class="surprise-btn" type="button" id="ai-train-rocket">🚀 Train Rocket</button>
        <button class="surprise-btn" type="button" id="ai-train-dino">🦖 Train Dinosaur</button>
        <button class="mini-btn" type="button" id="ai-train-mystery">🧪 Mystery Test</button>
        <button class="mini-btn" type="button" id="ai-train-reset">🧹 Reset</button>
      </div>
    </div>
    <div id="ai-tab-llm" hidden>
      <div class="game-controls">
        <select id="ai-llm-prompt" class="mini-select" aria-label="Story prompt">
          <option value="space">🚀 Space Adventure</option>
          <option value="minecraft">⛏️ Underground Mine</option>
        </select>
        <label style="font-weight:bold;font-size:0.9rem">🌡️ Temp: <span id="ai-llm-temp-out">Predictable (0.2)</span>
          <input id="ai-llm-temp" type="range" min="1" max="3" step="1" value="1" style="width:85px">
        </label>
        <button class="surprise-btn" type="button" id="ai-llm-roll">🎲 Auto-Roll Token</button>
        <button class="mini-btn" type="button" id="ai-llm-reset">🔄 Reset</button>
      </div>
      <div class="fact" id="ai-llm-sentence" style="text-align:center;font-size:1.12rem"></div>
      <div class="game-controls" id="ai-llm-choices" style="margin-top:8px"></div>
      <hr class="soft-hr">
      <div style="font-weight:bold;font-size:0.92rem;text-align:center;margin-bottom:6px">🔢 Live Tokenizer — See how AI chops text into chunks:</div>
      <input id="ai-tok-input" class="timer-quest" type="text" value="Astronauts build extraordinary spaceships!" aria-label="Text to tokenize" style="margin-bottom:8px">
      <div id="ai-tok-output" style="text-align:center"></div>
    </div>
    <div id="ai-tab-vision" hidden>
      <div style="text-align:center;margin:6px 0">
        <canvas id="ai-vis-canvas" width="210" height="210" style="border:3px solid var(--purple);border-radius:14px;cursor:crosshair;touch-action:none"></canvas>
      </div>
      <div class="fact" id="ai-vis-out" style="text-align:center;font-weight:bold"></div>
      <div class="game-controls" style="margin-top:8px">
        <button class="game-pill" type="button" data-vis-train="O">⭕ Train O</button>
        <button class="game-pill" type="button" data-vis-train="X">❌ Train X</button>
        <button class="game-pill" type="button" data-vis-train="P">➕ Train +</button>
        <button class="mini-btn" type="button" id="ai-vis-heat">👁️ Brain Map</button>
        <button class="mini-btn" type="button" id="ai-vis-clear">🧹 Clear</button>
      </div>
    </div>
    <div id="ai-tab-hallu" hidden>
      <div id="ai-hallu-box"></div>
    </div>
    <div class="quiz-score" id="ai-status" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/ai-trainer-lab.js"></script>
  </section>''',
        js=""
    ),
))

# 81. Energy Sources & How the Power Grid Works
SITES.append(dict(
    slug="energy-power-grid",
    emoji="⚡",
    title="Energy Sources & Power Grid",
    category="science",
    tags="energy electricity solar wind hydro nuclear fossil fuels coal natural gas power grid transformers green renewable",
    intro_emoji="🔋",
    intro_title="From Sunlight, Wind & Dams Straight to Your Wall Outlet!",
    facts=[
        "⚡ Almost every power plant on Earth — whether wind, hydro, nuclear, coal, or natural gas — makes electricity the SAME way: by spinning a magnet inside a coil of copper wire (a generator)!",
        "☀️ Solar panels are the cool exception! They have NO moving parts — instead, silicon photovoltaic cells knock electrons loose directly when sunlight photons hit them!",
        "💧 Hydroelectric dams use gravity and rushing river water to spin giant underwater turbines — Canada generates about 60% of ALL its electricity from clean hydro power!",
        "💨 Wind turbines are giant airplane wings on a tower: moving air pushes the blades to spin a gearbox and generator, creating zero-emission electricity!",
        "⚛️ Nuclear power plants split uranium atoms (fission) to boil water into steam that spins turbines — producing huge 24/7 zero-carbon electricity with zero smoke (those big clouds are pure water vapour)!",
        "🪨 Traditional fossil fuels (coal, oil, and natural gas) are stored ancient sunlight from plants and ocean plankton buried and compressed underground for 100–300 million years!",
        "🌍 Burning fossil fuels releases trapped carbon dioxide (CO₂) into the atmosphere, which traps extra heat like a blanket around Earth — that's why engineers are rapidly building greener grids!",
        "🔌 After electricity leaves a power plant, a Step-Up Transformer boosts its voltage to 230,000+ Volts so it can travel hundreds of kilometres across tall steel transmission towers with minimal energy loss!",
        "🏘️ Near your neighbourhood, a Substation Transformer steps that huge voltage back down to safe levels (and a pole or green box transformer steps it down again to 120 Volts for your wall outlets)!",
        "🔋 Because the sun sets and wind calms down, modern power grids use giant Grid-Scale Batteries and Pumped-Hydro dams to store extra daytime green energy for evening and nighttime!",
    ],
    reveals=[
        ("Why do transmission lines carry hundreds of thousands of Volts?", "Because higher voltage lets the grid push the same electrical power using LESS current (Amps) — and less current means the long wires don't heat up and waste electricity!"),
        ("What is 'Baseload Power' vs. 'Intermittent Power'?", "Baseload power (like hydro, nuclear, or geothermal) runs steadily 24/7 rain or shine; intermittent power (like solar and wind) changes with the weather and time of day, so grids pair them with batteries!"),
        ("Why does electricity have to be balanced every single second?", "Because the electrical grid has almost no built-in storage in the wires themselves — if a city turns on a million kettles and air conditioners at 6 PM, power plants must instantly match that exact demand or lights flicker!"),
        ("Is natural gas cleaner than coal?", "Burning natural gas releases about half as much CO₂ as burning coal for the same electricity and can ramp up fast during evening rushes, though it is still a fossil fuel that emits greenhouse gases."),
        ("How do birds sit on high-voltage power lines without getting shocked?", "Electricity only flows when there is a voltage DIFFERENCE between two points! Since both of the bird's feet touch the same single wire, no current flows through its body."),
    ],
    deep_dive=[
        ("Why High Voltage Saves Power: The P = I²R Law", "Electrical power equals Voltage × Current (P = V × I), while heat wasted in a transmission wire equals Current² × Resistance (P_loss = I²R). If a Step-Up Transformer multiplies Voltage by 10×, the Current drops by 10× — which slashes wasted heat by 10² = 100×! That's why Nikola Tesla's Alternating Current (AC) won the 'War of the Currents'."),
        ("The 'Duck Curve' & Grid-Scale Storage", "In sunny places with lots of solar panels, daytime electricity demand from traditional plants dips down like a duck's belly — then spikes steeply like a duck's neck at sunset right when everyone gets home, cooks dinner, and solar drops to zero! Giant lithium-iron-phosphate (LFP) batteries and pumped-hydro reservoirs flatten that spike cleanly."),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>⚡ Interactive City Power Grid &amp; Transmission Lab v2.0</h2>
    <p style="margin-bottom:10px">Test <strong>120 V vs. 230 kV</strong> transmission losses, tap any station on the diagram to inspect it, trigger live weather events, and hit <strong>▶️ Run 24h Day</strong> to survive a full day/night cycle with real Battery charging &amp; low CO₂ for a ⭐ star!</p>
    <div class="game-controls">
      <button class="surprise-btn" type="button" id="grid-play-24h">▶️ Run 24h Day</button>
      <button class="game-pill active" type="button" data-grid-time="noon">☀️ Noon</button>
      <button class="game-pill" type="button" data-grid-time="evening">🌅 Evening</button>
      <button class="game-pill" type="button" data-grid-time="night">🌙 Night</button>
      <button class="mini-btn" type="button" id="grid-weather-btn">🌩️ Weather Event</button>
    </div>
    <div class="game-controls">
      <span style="font-weight:bold;font-size:0.88rem">⚡ Line Voltage:</span>
      <button class="game-pill" type="button" data-grid-volt="120">🔥 120 V (Hot!)</button>
      <button class="game-pill active" type="button" data-grid-volt="12000">⚡ 12 kV</button>
      <button class="game-pill" type="button" data-grid-volt="230000">🗼 230 kV (Best)</button>
    </div>
    <div style="text-align:center;margin:8px 0">
      <canvas id="grid-canvas" width="600" height="255" style="max-width:100%;border:3px solid var(--blue);border-radius:16px;cursor:pointer"></canvas>
    </div>
    <div id="grid-inspect" class="fact" style="text-align:center;margin-bottom:8px;font-size:0.9rem">🔍 Tap Plants, Step-Up Transformer, 230 kV Towers, Substation, or City Homes above to see how each step works!</div>
    <div id="grid-hud" class="periodic-detail" style="text-align:center;margin-bottom:8px"></div>
    <div class="mastery-grid" style="max-width:520px;margin:0 auto 10px">
      <label class="mastery-row"><span>☀️ Solar</span><input id="gr-solar" type="range" min="0" max="100" value="20"><span id="gr-solar-v">20 MW</span></label>
      <label class="mastery-row"><span>💨 Wind</span><input id="gr-wind" type="range" min="0" max="100" value="15"><span id="gr-wind-v">10 MW</span></label>
      <label class="mastery-row"><span>💧 Hydro / ⚛️</span><input id="gr-hydro" type="range" min="0" max="100" value="30"><span id="gr-hydro-v">30 MW</span></label>
      <label class="mastery-row"><span>🔥 Fossil Fuel</span><input id="gr-fossil" type="range" min="0" max="120" value="75"><span id="gr-fossil-v">75 MW</span></label>
    </div>
    <div class="quiz-score" id="grid-status" style="text-align:center" aria-live="polite"></div>
    <script src="../../assets/power-grid-sim.js"></script>
  </section>''',
        js=""
    ),
))

SITES.append(dict(
    slug="ecosystem-food-web",
    emoji="🌿",
    title="Ecosystem & Food Web Lab",
    category="animals",
    tags="ecosystem food web animals nature wolves rabbits foxes grass seasons biology simulator",
    intro_emoji="🐺",
    intro_title="How every plant, prey, and predator keeps nature in balance!",
    facts=[
        "🌱 Every food web starts with PRODUCERS (plants & algae) that capture sunlight to make food through photosynthesis — without plants, no animal could survive!",
        "🐇 Herbivores like rabbits, deer, and caterpillars are PRIMARY CONSUMERS: they turn plant energy into animal energy, and they reproduce fast!",
        "🦊 Predators like foxes and owls are SECONDARY CONSUMERS that keep herbivore populations from eating every leaf in the forest!",
        "🐺 APEX PREDATORS like wolves and eagles sit at the top of the food web — even a small pack of wolves can protect an entire valley!",
        "🌊 In 1995, scientists reintroduced wolves to Yellowstone National Park. Fewer elk overgrazed the riverbanks, trees regrew, beavers returned, and the RIVERS actually changed course — a real 'trophic cascade'!",
        "🍄 DECOMPOSERS like mushrooms, worms, and bacteria are nature's recycling crew: they break down dead leaves and animals back into rich soil for new plants!",
        "📉 Only about 10% of energy moves up each step of a food pyramid — that's why an ecosystem always has LOTS of grass, medium rabbits, fewer foxes, and only a handful of wolves!",
        "📈 Predator and prey populations naturally rise and fall in waves: more rabbits mean more foxes next season, which lowers rabbits, which then lowers foxes!",
    ],
    reveals=[
        ("What happens if all the wolves disappear from a forest?",
         "Without apex predators, herbivores like rabbits or deer multiply out of control and eat almost all the grass and saplings — eventually starving themselves too!"),
        ("Why is a 'food web' a better name than a 'food chain'?",
         "Because most animals eat MORE than one thing! Foxes eat rabbits, mice, and berries, and wolves hunt both rabbits and foxes — linking everything into a criss-crossing web!"),
        ("What is a 'keystone species'?",
         "A species that holds an entire ecosystem together — like wolves in Yellowstone, sea otters in kelp forests, or bees pollinating wildflowers!"),
        ("How do droughts and winter freezes test an ecosystem?",
         "When grass stops growing during a drought or deep freeze, an ecosystem with too many herbivores crashes fast — while a balanced food web has enough reserves to bounce back!"),
    ],
    deep_dive=[
        ("The 10% Energy Rule (Trophic Pyramid)",
         "When a rabbit eats 1,000 calories of grass, it uses about 900 calories just to stay warm, hop around, and breathe — only about 100 calories (~10%) becomes new rabbit tissue available to a fox. That physics limit explains why food webs rarely have more than 4 or 5 levels!"),
        ("Lotka-Volterra Population Waves",
         "Mathematicians Alfred Lotka and Vito Volterra discovered differential equations showing why predator and prey numbers oscillate in repeating sine-like waves — exactly like the live population graph running right below our meadow simulator!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🌿 Interactive Ecosystem &amp; Food Web Simulator</h2>
    <p style="text-align:center;margin-top:0">Balance Grass, Rabbits, Foxes &amp; Wolves to survive all <strong>4 Seasons (120 Days)</strong> — including a Summer Drought &amp; Winter Freeze! (Warning: the unbalanced starting meadow crashes if you don't fix it!)</p>
    <div class="game-controls" style="margin-bottom:8px">
      <button class="game-pill active" id="eco-btn-run" type="button">▶️ Run 4-Season Challenge</button>
      <button class="game-pill" id="eco-btn-reset" type="button">↺ Reset Unbalanced Start</button>
      <button class="game-pill" id="eco-btn-rain" type="button">🌧️ Rain Boost</button>
      <button class="game-pill" id="eco-btn-drought" type="button">☀️ Drought</button>
      <button class="game-pill" id="eco-btn-freeze" type="button">❄️ Freeze</button>
    </div>
    <div style="display:flex;justify-content:center;gap:14px;flex-wrap:wrap;font-weight:800;margin-bottom:6px">
      <span id="eco-stat-season">🌸 Spring</span>
      <span id="eco-stat-day">Day 0/120</span>
      <span id="eco-stat-biodiv">Biodiversity: 50%</span>
    </div>
    <div id="eco-banner" class="quiz-score" style="text-align:center;margin-bottom:8px;padding:8px 12px;border-radius:12px" aria-live="polite"></div>
    <div style="text-align:center;margin:6px 0">
      <canvas id="eco-canvas" width="680" height="240" style="max-width:100%;border:3px solid var(--green);border-radius:16px"></canvas>
    </div>
    <div style="text-align:center;margin:4px 0 8px">
      <canvas id="eco-chart" width="680" height="96" style="max-width:100%;border-radius:12px;border:2px solid #334155"></canvas>
    </div>
    <div class="mastery-grid" style="max-width:540px;margin:0 auto 10px">
      <label class="mastery-row"><span>🌿 Grass</span><input id="eco-sl-grass" type="range" min="0" max="100" value="45"><span id="eco-val-grass">45%</span></label>
      <label class="mastery-row"><span>🐇 Rabbits</span><input id="eco-sl-rabbits" type="range" min="0" max="80" value="58"><span id="eco-val-rabbits">58</span></label>
      <label class="mastery-row"><span>🦊 Foxes</span><input id="eco-sl-foxes" type="range" min="0" max="30" value="2"><span id="eco-val-foxes">2</span></label>
      <label class="mastery-row"><span>🐺 Wolves</span><input id="eco-sl-wolves" type="range" min="0" max="15" value="1"><span id="eco-val-wolves">1</span></label>
    </div>
    <div class="game-controls" style="margin-bottom:6px">
      <button class="game-pill" type="button" data-eco-role="grass">🌿 Producer</button>
      <button class="game-pill" type="button" data-eco-role="rabbits">🐇 Herbivore</button>
      <button class="game-pill" type="button" data-eco-role="foxes">🦊 Predator</button>
      <button class="game-pill" type="button" data-eco-role="wolves">🐺 Apex</button>
    </div>
    <div id="eco-inspect" class="fact" style="text-align:center;font-size:0.9rem">🔍 Tap any species above to see its role in the Food Web!</div>
    <script src="../../assets/ecosystem-sim.js"></script>
  </section>''',
        js=""
    ),
))

SITES.append(dict(
    slug="ocean-depth-lab",
    emoji="🌊",
    title="Ocean Depth & Deep-Sea Lab",
    category="animals",
    tags="ocean deep sea mariana trench submarine squid anglerfish bioluminescence pressure marine animals",
    intro_emoji="🦑",
    intro_title="Dive 11,000 metres down into Earth's mysterious deep ocean!",
    facts=[
        "☀️ The Sunlight Zone (0–200 m) is where 90% of marine life lives because sunlight lets ocean plants and phytoplankton grow!",
        "🌅 Below 200 m is the Twilight Zone, where sunlight fades to deep blue and giant squid & lanternfish swim up every night to feed!",
        "🌑 Below 1,000 m is the Midnight Zone: ZERO sunlight ever reaches here, water is near-freezing (~2–4°C), and over 75% of deep-sea animals make their own glowing light (bioluminescence)!",
        "📏 Water pressure increases by 1 full atmosphere every 10 metres you dive — at the bottom of the Mariana Trench (~10,935 m), pressure is over 1,080 times sea level!",
        "🌋 Deep hydrothermal vents blast 350°C mineral-rich water out of the seafloor — giant tube worms thrive there using bacteria that eat chemicals instead of sunlight (chemosynthesis)!",
        "🐟 The Mariana Snailfish has been filmed swimming peacefully at 8,336 metres down — the deepest fish ever discovered!",
    ],
    reveals=[
        ("Why don't deep-sea fish get squished by 1,000× ocean pressure?",
         "They don't have air-filled swim bladders or hollow lungs! Their bodies are filled with squishy water and special protective molecules (like TMAO) that balance the pressure inside and out!"),
        ("How do anglerfish glow in pitch-black water?",
         "Their dangling forehead lure is packed with millions of friendly bioluminescent bacteria that glow blue-green to attract curious prey!"),
        ("Is Mount Everest taller than the Mariana Trench is deep?",
         "Nope! If you dropped Mount Everest (8,849 m) into the Mariana Trench (10,935 m), its snowy peak would STILL be more than 2 kilometres underwater!"),
    ],
    deep_dive=[
        ("Chemosynthesis vs. Photosynthesis",
         "On land and in shallow seas, life runs on sunlight (photosynthesis). At deep-sea hydrothermal vents, zero sunlight exists — instead, specialized bacteria oxidize hydrogen sulfide gas pouring out of Earth's crust to build food from scratch, proving life can exist on dark ocean moons like Europa & Enceladus!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🌊 Deep-Sea Submersible &amp; Ocean Depth Explorer v2.0</h2>
    <div class="game-controls" id="oce-hulls" style="margin-bottom:6px"></div>
    <div class="game-controls" id="oce-zones" style="margin-bottom:6px"></div>
    <div id="oce-hud" class="periodic-detail" style="text-align:center;margin-bottom:6px;font-weight:700"></div>
    <div style="text-align:center;margin:6px 0">
      <canvas id="oce-canvas" width="660" height="360" style="max-width:100%;border:3px solid var(--blue);border-radius:16px;cursor:pointer"></canvas>
    </div>
    <div class="mastery-grid" style="max-width:540px;margin:6px auto">
      <label class="mastery-row"><span id="oce-depth-lbl">🔽 Depth:</span><input id="oce-depth" type="range" min="0" max="11000" step="20" value="45"><span id="oce-depth-v">45 m</span></label>
    </div>
    <div class="game-controls">
      <button class="game-pill" id="oce-up" type="button">⬆️ Up</button>
      <button class="game-pill" id="oce-down" type="button">⬇️ Dive</button>
      <button class="game-pill active" id="oce-light" type="button">🔦 Spotlight: ON</button>
      <button class="surprise-btn" id="oce-sonar" type="button">📡 Sonar Ping</button>
      <button class="game-pill" id="oce-claw" type="button">🦾 Collect Sample</button>
    </div>
    <div class="fact" id="oce-info" style="text-align:center;margin:8px 0" aria-live="polite"></div>
    <div class="game-controls" id="oce-guide" style="margin-top:4px"></div>
    <script src="../../assets/ocean-depth-lab.js"></script>
  </section>''',
        js=""
    ),
))

SITES.append(dict(
    slug="turtle-fractals",
    emoji="🐢",
    title="Turtle Graphics & Fractals Lab",
    category="math",
    tags="turtle logo coding geometry angles polygons stars fractals koch sierpinski math art",
    intro_emoji="❄️",
    intro_title="Turn angles, loops, and recursion into glowing mathematical art!",
    facts=[
        "🐢 Turtle Graphics was invented in 1967 by Wally Feurzeig, Seymour Papert, and Cynthia Solomon for the Logo programming language so kids could SEE math come alive!",
        "📐 Total Turtle Trip Theorem: To draw ANY closed regular polygon with N sides, the turtle turns by exactly 360° ÷ N at each corner (90° for a square, 120° for a triangle, 60° for a hexagon)!",
        "⭐ Turning 144° five times makes a perfect 5-pointed star because 5 × 144° = 720° (two full 360° spins)!",
        "❄️ A FRACTAL is a never-ending pattern that repeats its own shape at smaller and smaller scales — like snowflakes, ferns, broccoli (Romanesco), lightning bolts, and coastlines!",
        "🌲 Real trees grow like recursive fractal code: a trunk splits into 2 branches, each branch splits into 2 smaller branches, and so on!",
        "🌀 Adding just +3 or +4 pixels to the forward step on every turn transforms a simple polygon into a mesmerizing geometric spiral!",
    ],
    reveals=[
        ("Why do you turn 120° instead of 60° to draw an equilateral triangle?",
         "Because the turtle turns the EXTERIOR angle! Inside the triangle each corner is 60°, so to swing around from straight ahead (180°), the turtle turns 180° − 60° = 120°!"),
        ("What is recursion in coding and fractals?",
         "Recursion is when a rule calls ITSELF on a smaller version of the same problem — like drawing a tree branch that draws two smaller tree branches at its tip!"),
        ("Can a Koch Snowflake have infinite perimeter inside a finite area?",
         "YES! Every time you add bumps to the snowflake, its outer edge gets 4/3 times longer (heading toward infinity!), yet the whole snowflake still fits neatly inside a circle!"),
    ],
    deep_dive=[
        ("Fractal Dimension (Between 1D and 2D!)",
         "A straight line is 1-dimensional and a flat square is 2-dimensional — but mathematician Benoit Mandelbrot showed that crinkly fractals like the Koch Curve actually have a fractional dimension of log(4)/log(3) ≈ 1.26D!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🐢 Turtle Graphics &amp; Fractal Geometry Studio v3.0</h2>
    <div class="game-controls" id="tur-tabs" style="margin-bottom:6px"></div>
    <div class="game-controls" id="tur-ch-bar" style="margin-bottom:6px"></div>
    <div id="tur-status" class="quiz-score" style="text-align:center;margin-bottom:6px" aria-live="polite"></div>
    <div style="text-align:center;margin:6px 0">
      <canvas id="tur-canvas" width="640" height="360" style="max-width:100%;border:3px solid var(--purple);border-radius:16px;background:#090d1f;cursor:crosshair"></canvas>
    </div>
    <div id="tur-code" class="periodic-detail" style="text-align:center;font-family:monospace;font-weight:700;margin-bottom:8px"></div>
    <div id="tur-pane-loop">
      <div class="mastery-grid" style="max-width:540px;margin:0 auto 8px">
        <label class="mastery-row"><span id="tur-rep-l">🔁 Repeat:</span><input id="tur-rep" type="range" min="1" max="72" value="5"><span id="tur-rep-v">5</span></label>
        <label class="mastery-row"><span id="tur-len-l">📏 Forward:</span><input id="tur-len" type="range" min="10" max="150" value="80"><span id="tur-len-v">80 px</span></label>
        <label class="mastery-row"><span id="tur-ang-l">↪️ Turn Angle:</span><input id="tur-ang" type="range" min="1" max="179" value="72"><span id="tur-ang-v">72°</span></label>
        <label class="mastery-row"><span id="tur-grow-l">🌀 Spiral Grow:</span><input id="tur-grow" type="range" min="-2" max="8" value="0"><span id="tur-grow-v">+0</span></label>
      </div>
    </div>
    <div id="tur-pane-frac" style="display:none">
      <div class="game-controls" style="margin-bottom:6px">
        <button class="game-pill active" id="tur-p-koch" type="button">❄️ Koch Snowflake</button>
        <button class="game-pill" id="tur-p-tree" type="button">🌳 Fractal Tree</button>
        <button class="game-pill" id="tur-p-sierp" type="button">🔺 Sierpinski</button>
        <button class="game-pill" id="tur-p-dragon" type="button">🐉 Dragon Curve</button>
        <button class="game-pill" id="tur-p-spiro" type="button">🌀 Spirograph</button>
        <button class="game-pill" id="tur-p-mandel" type="button">🌌 Mandelbrot Zoom</button>
      </div>
      <div class="mastery-grid" style="max-width:540px;margin:0 auto 8px">
        <label class="mastery-row"><span id="tur-dep-l">🔍 Recursion Depth:</span><input id="tur-dep" type="range" min="1" max="6" value="3"><span id="tur-dep-v">3</span></label>
        <label class="mastery-row"><span id="tur-fang-l">🌿 Branch Angle:</span><input id="tur-fang" type="range" min="10" max="65" value="28"><span id="tur-fang-v">28°</span></label>
      </div>
    </div>
    <div id="tur-pane-code" style="display:none;max-width:600px;margin:0 auto 10px">
      <div class="game-controls" id="tur-chips" style="margin-bottom:6px"></div>
      <textarea id="tur-editor" rows="3" aria-label="Turtle code editor" style="width:100%;font-family:monospace;font-size:0.95rem;padding:8px;border-radius:10px;border:2px solid var(--border);background:var(--card);color:var(--text)">REPEAT 5 [ FD 90 RT 144 ]</textarea>
      <div id="tur-cheat" style="font-size:0.82rem;opacity:0.82;text-align:center;margin:4px 0 8px"></div>
      <div class="game-controls" id="tur-examples" style="margin-bottom:8px"></div>
      <div class="game-controls" id="tur-slots" style="margin-top:4px"></div>
    </div>
    <div class="game-controls">
      <button class="surprise-btn" id="tur-run" type="button">▶️ Draw!</button>
      <button class="game-pill" id="tur-speed" type="button">🐢 Speed: Walk</button>
      <button class="game-pill" id="tur-sym" type="button">🐢 Turtles: 1×</button>
      <button class="game-pill" id="tur-pal" type="button">🌈 Rainbow</button>
      <button class="game-pill active" id="tur-glow" type="button">✨ Neon: ON</button>
      <button class="game-pill active" id="tur-save" type="button">📸 Save PNG</button>
      <button class="mini-btn" id="tur-clear" type="button">🧹 Clear</button>
    </div>
    <script src="../../assets/turtle-fractal-lab.js"></script>
  </section>''',
        js=""
    ),
))

SITES.append(dict(
    slug="canada-explorer",
    emoji="🍁",
    title="Interactive Canada Map",
    category="history",
    tags="canada provinces territories capitals ottawa quebec ontario atlantic arctic geography map",
    intro_emoji="🍁",
    intro_title="Explore all 10 Provinces and 3 Territories from coast to coast to coast!",
    facts=[
        "🍁 Canada is the 2nd-largest country on Earth by land area (~9.98 million km²) and borders THREE oceans: Pacific, Atlantic, and Arctic!",
        "🌊 Canada has the longest coastline of any country in the world (over 243,000 km) and holds MORE lakes than the rest of the world combined!",
        "🏛️ Canada has 10 Provinces and 3 Northern Territories (Yukon, Northwest Territories, and Nunavut), with Ottawa as the national capital!",
        "🗣️ Canada has two official languages — English and French — alongside more than 70 Indigenous languages spoken across First Nations, Inuit, and Métis communities!",
        "🥞 Quebec produces more than 70% of the ENTIRE world's maple syrup every spring!",
        "🌊 The Bay of Fundy (between New Brunswick and Nova Scotia) has the highest ocean tides on Earth — rising up to 16 metres (as tall as a 5-storey building)!",
    ],
    reveals=[
        ("What is the difference between a Canadian province and a territory?",
         "Provinces have their own constitutional powers written directly into Canada's Constitution, while Territories receive their powers from the federal Parliament of Canada!"),
        ("Which Canadian territory is the newest?",
         "Nunavut! It was officially created on April 1, 1999, and its name means 'Our Land' in Inuktitut!"),
        ("Where did the name 'Canada' come from?",
         "From the St. Lawrence Iroquoian word 'kanata', meaning 'village' or 'settlement' — shared with explorer Jacques Cartier in 1535!"),
    ],
    deep_dive=[
        ("The Canadian Shield (Ancient 4-Billion-Year-Old Rock!)",
         "A gigantic horseshoe of exposed Precambrian bedrock called the Canadian Shield covers nearly half of Canada — containing some of the oldest known rocks on Earth (over 4 billion years old!) carved into thousands of lakes by Ice Age glaciers!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🍁 Interactive Canada Provinces &amp; Territories Map</h2>
    <div class="game-controls" style="margin-bottom:8px">
      <button class="game-pill active" id="can-mode-explore" type="button">🍁 Explore All 13 Regions</button>
      <button class="game-pill" id="can-mode-quiz" type="button">🧭 Find the Province/Capital Quiz</button>
    </div>
    <div style="text-align:center">
      <svg id="can-svg" viewBox="0 0 760 400" style="width:100%;max-width:700px;border:3px solid var(--red, #e03131);border-radius:16px;background:#dbeafe" role="img" aria-label="Clickable map of Canadian provinces and territories">
        <!-- Territories (Top Row) -->
        <g data-prov="yt" style="cursor:pointer">
          <path d="M55,75 L135,55 L155,175 L85,175 Z" fill="#a78bfa" stroke="#1e293b" stroke-width="2.5"/>
          <text id="can-lbl-yt" x="112" y="135" font-size="14" font-weight="bold" text-anchor="middle" fill="#1e293b">YT</text>
        </g>
        <g data-prov="nt" style="cursor:pointer">
          <path d="M135,55 L295,60 L295,185 L155,175 Z" fill="#60a5fa" stroke="#1e293b" stroke-width="2.5"/>
          <text id="can-lbl-nt" x="220" y="135" font-size="14" font-weight="bold" text-anchor="middle" fill="#1e293b">NT</text>
        </g>
        <g data-prov="nu" style="cursor:pointer">
          <path d="M295,40 L485,35 L505,120 L435,195 L295,185 Z" fill="#38bdf8" stroke="#1e293b" stroke-width="2.5"/>
          <text id="can-lbl-nu" x="392" y="120" font-size="15" font-weight="bold" text-anchor="middle" fill="#1e293b">NU</text>
        </g>
        <!-- Western & Prairie Provinces -->
        <g data-prov="bc" style="cursor:pointer">
          <path d="M75,175 L165,175 L155,320 L80,310 L55,245 Z" fill="#4ade80" stroke="#1e293b" stroke-width="2.5"/>
          <text id="can-lbl-bc" x="115" y="255" font-size="15" font-weight="bold" text-anchor="middle" fill="#1e293b">BC</text>
        </g>
        <g data-prov="ab" style="cursor:pointer">
          <path d="M165,175 L235,180 L230,325 L155,320 Z" fill="#86efac" stroke="#1e293b" stroke-width="2.5"/>
          <text id="can-lbl-ab" x="195" y="255" font-size="15" font-weight="bold" text-anchor="middle" fill="#1e293b">AB</text>
        </g>
        <g data-prov="sk" style="cursor:pointer">
          <path d="M235,180 L300,185 L300,328 L230,325 Z" fill="#fde047" stroke="#1e293b" stroke-width="2.5"/>
          <text id="can-lbl-sk" x="266" y="258" font-size="15" font-weight="bold" text-anchor="middle" fill="#1e293b">SK</text>
        </g>
        <g data-prov="mb" style="cursor:pointer">
          <path d="M300,185 L378,190 L372,332 L300,328 Z" fill="#fbbf24" stroke="#1e293b" stroke-width="2.5"/>
          <text id="can-lbl-mb" x="338" y="262" font-size="15" font-weight="bold" text-anchor="middle" fill="#1e293b">MB</text>
        </g>
        <!-- Central Canada -->
        <g data-prov="on" style="cursor:pointer">
          <path d="M378,195 L488,225 L500,348 L455,372 L420,340 L372,332 Z" fill="#fb923c" stroke="#1e293b" stroke-width="2.5"/>
          <text id="can-lbl-on" x="438" y="295" font-size="16" font-weight="bold" text-anchor="middle" fill="#1e293b">ON</text>
        </g>
        <g data-prov="qc" style="cursor:pointer">
          <path d="M488,165 L590,155 L615,245 L575,335 L500,348 L488,225 Z" fill="#f87171" stroke="#1e293b" stroke-width="2.5"/>
          <text id="can-lbl-qc" x="546" y="262" font-size="16" font-weight="bold" text-anchor="middle" fill="#1e293b">QC</text>
        </g>
        <!-- Atlantic Canada -->
        <g data-prov="nl" style="cursor:pointer">
          <path d="M590,155 L665,148 L705,215 L655,245 L615,235 Z" fill="#c084fc" stroke="#1e293b" stroke-width="2.5"/>
          <text id="can-lbl-nl" x="652" y="204" font-size="14" font-weight="bold" text-anchor="middle" fill="#1e293b">NL</text>
        </g>
        <g data-prov="nb" style="cursor:pointer">
          <path d="M582,285 L635,280 L640,335 L588,338 Z" fill="#f472b6" stroke="#1e293b" stroke-width="2.5"/>
          <text id="can-lbl-nb" x="611" y="314" font-size="13" font-weight="bold" text-anchor="middle" fill="#1e293b">NB</text>
        </g>
        <g data-prov="pe" style="cursor:pointer">
          <rect x="642" y="268" width="44" height="26" rx="8" fill="#fb7185" stroke="#1e293b" stroke-width="2.5"/>
          <text id="can-lbl-pe" x="664" y="286" font-size="12" font-weight="bold" text-anchor="middle" fill="#1e293b">PE</text>
        </g>
        <g data-prov="ns" style="cursor:pointer">
          <path d="M645,302 L718,295 L708,350 L646,348 Z" fill="#2dd4bf" stroke="#1e293b" stroke-width="2.5"/>
          <text id="can-lbl-ns" x="680" y="328" font-size="13" font-weight="bold" text-anchor="middle" fill="#1e293b">NS</text>
        </g>
      </svg>
    </div>
    <div class="fact" id="can-info" style="margin-top:10px;text-align:center" aria-live="polite"></div>
    <script src="../../assets/canada-atlas-lab.js"></script>
  </section>''',
        js=""
    ),
))

SITES.append(dict(
    slug="pixel-art-studio",
    emoji="🎨",
    title="Pixel Art & Sprite Studio",
    category="fun",
    tags="pixel art sprite animation drawing retro game art 8bit creative studio png",
    intro_emoji="👾",
    intro_title="How retro video games turned tiny colored squares into living characters!",
    facts=[
        "👾 Every screen you look at is made of millions of tiny squares called PIXELS ('picture elements') — classic 1980s game characters like Mario were drawn on tiny 16×16 grids!",
        "🎬 Animation works by flipping slightly different still pictures ('frames') fast — even just 2 to 4 frames can make a spaceship flicker or an alien dance!",
        "🪞 Mirror symmetry is a game artist's secret weapon: drawing just the left half of a rocket, helmet, or robot automatically builds a crisp balanced sprite!",
        "🎮 Early Nintendo NES sprites could only use 3 colors plus transparent per character — that's why Mario wears overalls, a hat, and a mustache so his face and arms stayed readable!",
        "💾 A 16×16 sprite has only 256 pixels total — tiny enough to fit in less than a single kilobyte of memory!",
    ],
    reveals=[
        ("Why do retro pixel games still look awesome today?",
         "Because working with a small grid forces super clear silhouettes and bold colors — your imagination fills in the rest!"),
        ("What does FPS mean in animation?",
         "Frames Per Second! Classic cartoons run at 12–24 FPS, modern video games run at 60 FPS, and cozy retro sprite loops look great at 4–8 FPS!"),
        ("Can you save your pixel art?",
         "YES! Click '💾 Save PNG' right below your preview to download your finished sprite directly to your computer or tablet!"),
    ],
    deep_dive=[
        ("Raster Pixels vs. Vector Graphics",
         "Pixel art is 'raster' art (a fixed grid of colored squares that looks blocky when zoomed in). Logos and our interactive maps use 'vector' math (lines & curves that stay razor-sharp at ANY size)!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🎨 16×16 Pixel Art &amp; 12-Frame Sprite Studio v2.0</h2>
    <div class="game-controls" style="margin-bottom:6px">
      <button class="game-pill active" id="px-t-draw" type="button">✏️ Draw</button>
      <button class="game-pill" id="px-t-fill" type="button">🪣 Bucket</button>
      <button class="game-pill" id="px-t-pick" type="button">💉 Pick</button>
      <button class="game-pill" id="px-t-erase" type="button">🧽 Erase</button>
      <button class="game-pill active" id="px-mirror" type="button">🪞 Mirror: ON</button>
      <button class="game-pill active" id="px-onion" type="button">👻 Onion Skin: ON</button>
      <button class="mini-btn" id="px-undo" type="button">↩️ Undo</button>
      <button class="mini-btn" id="px-redo" type="button">↪️ Redo</button>
    </div>
    <div style="display:flex;justify-content:center;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:8px">
      <div class="game-controls" id="px-palette" style="margin:0"></div>
      <input id="px-custom-col" type="color" value="#3b82f6" aria-label="Custom color" style="width:32px;height:28px;border:2px solid var(--blue);border-radius:6px;cursor:pointer">
    </div>
    <div style="display:flex;justify-content:center;align-items:center;gap:18px;flex-wrap:wrap;margin:6px 0">
      <canvas id="px-canvas" width="320" height="320" style="max-width:100%;border:3px solid var(--purple);border-radius:12px;cursor:crosshair;touch-action:none"></canvas>
      <div style="text-align:center">
        <canvas id="px-preview" width="128" height="128" style="border:3px solid var(--blue);border-radius:12px;image-rendering:pixelated"></canvas>
        <div class="game-controls" style="margin-top:6px">
          <button class="surprise-btn" id="px-play" type="button">⏸️ Pause</button>
          <button class="mini-btn" id="px-fps" type="button">⚡ 6 FPS</button>
        </div>
        <div class="game-controls" style="margin-top:4px">
          <button class="mini-btn" type="button" data-px-nudge="-1,0" aria-label="Shift Left">⬅️</button>
          <button class="mini-btn" type="button" data-px-nudge="0,-1" aria-label="Shift Up">⬆️</button>
          <button class="mini-btn" type="button" data-px-nudge="0,1" aria-label="Shift Down">⬇️</button>
          <button class="mini-btn" type="button" data-px-nudge="1,0" aria-label="Shift Right">➡️</button>
        </div>
        <div style="margin-top:6px">
          <button class="game-pill" id="px-test-btn" type="button">🕹️ Test-Drive Sprite!</button>
        </div>
      </div>
    </div>
    <div id="px-game-wrap" style="display:none;text-align:center;margin:10px 0;padding:10px;border:3px dashed var(--yellow);border-radius:14px">
      <div id="px-game-score" style="font-weight:800;margin-bottom:6px">⭐ Stars Collected: 0</div>
      <canvas id="px-game-canvas" width="340" height="210" style="max-width:100%;border:3px solid var(--green);border-radius:12px;touch-action:none"></canvas>
    </div>
    <div class="game-controls" id="px-frames" style="margin:6px 0"></div>
    <div class="game-controls" style="margin-top:4px">
      <button class="game-pill" id="px-add-fr" type="button">➕ Add Frame</button>
      <button class="game-pill" id="px-copy" type="button">📋 Duplicate</button>
      <button class="mini-btn" id="px-del-fr" type="button">🗑️ Delete</button>
      <button class="mini-btn" id="px-clear" type="button">🧹 Clear</button>
      <button class="game-pill" id="px-save" type="button">💾 PNG</button>
      <button class="game-pill" id="px-sheet" type="button">🎞️ Sprite Sheet</button>
    </div>
    <div class="game-controls" style="margin-top:4px">
      <button class="game-pill" id="px-p-alien" type="button">👾 Dancing Alien (4f)</button>
      <button class="game-pill" id="px-p-rocket" type="button">🚀 Blasting Rocket (4f)</button>
      <button class="game-pill" id="px-p-heart" type="button">❤️ Beating Heart (4f)</button>
    </div>
    <div class="fact" id="px-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/pixel-art-lab.js"></script>
  </section>''',
        js=""
    ),
))

SITES.append(dict(
    slug="moon-phases-lab",
    emoji="🌘",
    title="Moon Phases & Eclipses",
    category="science",
    tags="moon phases lunar solar eclipse blood moon corona orbit space astronomy simulator",
    intro_emoji="🌕",
    intro_title="Why the Moon changes shape every night — and how eclipses happen!",
    facts=[
        "🌕 The Moon doesn't make its own light — it shines like a giant mirror reflecting sunlight! Its phases change as we see different angles of its sunlit half during its 29.5-day orbit!",
        "🌑 A New Moon happens when the Moon is between Earth and the Sun — its sunlit side faces away from us!",
        "🌘 A TOTAL SOLAR ECLIPSE happens when the Moon lines up directly in front of the Sun: by an amazing cosmic coincidence, the Sun is 400× wider than the Moon AND 400× farther away, so they look the exact same size in our sky!",
        "🩸 During a Total Lunar Eclipse ('Blood Moon'), Earth's atmosphere bends red sunset light into Earth's shadow — painting the Full Moon coppery red!",
        "📐 Why don't we get eclipses every single month? Because the Moon's orbit is tilted about 5° compared to Earth's orbit, so most months its shadow misses Earth!",
    ],
    reveals=[
        ("What does 'waxing' vs. 'waning' mean?",
         "'Waxing' means the lit part of the Moon is GROWING bigger toward Full Moon; 'Waning' means the lit part is SHRINKING back toward New Moon!"),
        ("Is there really a 'dark side of the Moon'?",
         "Not permanently! The Moon's 'far side' (facing away from Earth) gets just as much sunlight as the near side — during a New Moon, the far side is in full bright daylight!"),
        ("Why do we always see the same face of the Moon?",
         "Because the Moon is 'tidally locked': it spins once on its axis in the exact same time (~27.3 days) it takes to orbit Earth!"),
    ],
    deep_dive=[
        ("Umbra vs. Penumbra Shadows",
         "During a solar eclipse, only observers inside the Moon's tiny central shadow cone (the UMBRA, ~150 km wide) see Totality and the glowing solar corona. Everyone in the wider outer shadow (the PENUMBRA) sees a partial crescent Sun!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🌘 Moon Phases &amp; Solar/Lunar Eclipse Simulator</h2>
    <div id="moon-hud" class="periodic-detail" style="text-align:center;margin-bottom:6px;font-weight:700"></div>
    <div style="text-align:center;margin:6px 0">
      <canvas id="moon-canvas" width="660" height="310" style="max-width:100%;border:3px solid var(--blue);border-radius:16px;background:#060b18"></canvas>
    </div>
    <div class="mastery-grid" style="max-width:540px;margin:8px auto">
      <label class="mastery-row"><span id="moon-day-l">🌙 Lunar Cycle Day:</span><input id="moon-day" type="range" min="0" max="29.5" step="0.1" value="4"><span id="moon-day-v">4.0 / 29.5</span></label>
    </div>
    <div class="game-controls">
      <button class="game-pill" id="moon-play" type="button">▶️ Animate Orbit</button>
      <button class="game-pill" id="moon-ecl" type="button">📐 Orbit Tilt: 5° (Normal)</button>
      <button class="surprise-btn" id="moon-check" type="button">✅ Check Challenge!</button>
    </div>
    <div class="fact" id="moon-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/moon-phases-lab.js"></script>
  </section>''',
        js=""
    ),
))

SITES.append(dict(
    slug="sound-waves-lab",
    emoji="🔊",
    title="Sound Waves & Oscilloscope",
    category="science",
    tags="sound waves acoustics frequency hertz pitch amplitude oscilloscope interference beats physics",
    intro_emoji="〰️",
    intro_title="See and hear the hidden math inside every sound wave!",
    facts=[
        "〰️ Sound is an invisible pressure wave vibrating through air, water, or solid objects — in air, sound travels at about 343 metres per second (~1,235 km/h)!",
        "🎵 FREQUENCY (measured in Hertz, Hz) is how many waves vibrate every second: low frequencies like 110 Hz sound deep and bassy, while high frequencies like 880 Hz sound bright and squeaky!",
        "🔊 AMPLITUDE is the height of a sound wave: taller waves carry more energy and sound LOUDER!",
        "🎹 Doubling any frequency jumps up by exactly ONE MUSICAL OCTAVE — A4 is 440 Hz and A5 is 880 Hz!",
        "🌊 When two slightly different frequencies play together (like 440 Hz and 445 Hz), they take turns boosting and canceling each other — creating rhythmic 'wobbles' called ACOUSTIC BEATS!",
    ],
    reveals=[
        ("Why do a flute and a retro video game sound different on the exact same note?",
         "Because of their WAVEFORM! A flute is close to a smooth Sine wave, while a retro NES synth uses a sharp-cornered Square wave packed with extra overtones (harmonics)!"),
        ("What sounds can dogs and bats hear that humans can't?",
         "Humans hear roughly 20 Hz to 20,000 Hz. Dogs hear up to 45,000 Hz, and bats use ultrasonic sonar squeaks above 100,000 Hz to hunt moths in the dark!"),
        ("Can sound travel through outer space?",
         "No! Sound waves need molecules to bump into each other. Since space is a near-vacuum, sound cannot travel there!"),
    ],
    deep_dive=[
        ("Constructive & Destructive Wave Interference",
         "Noise-canceling headphones work using destructive interference: tiny microphones listen to airplane engine noise, flip the sound wave upside-down (180° out of phase), and play the inverted wave so the peaks and valleys cancel out to silence!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🔊 Sound Waves &amp; Live Oscilloscope Lab</h2>
    <div class="game-controls" id="snd-wf" style="margin-bottom:6px"></div>
    <div style="text-align:center;margin:6px 0">
      <canvas id="snd-canvas" width="640" height="260" style="max-width:100%;border:3px solid var(--green);border-radius:16px;background:#06111c"></canvas>
    </div>
    <div class="mastery-grid" style="max-width:540px;margin:8px auto">
      <label class="mastery-row"><span id="snd-freq-l">🎵 Frequency (Pitch):</span><input id="snd-freq" type="range" min="110" max="880" step="2" value="440"><span id="snd-freq-v">440 Hz (A4)</span></label>
      <label class="mastery-row"><span id="snd-amp-l">🔊 Amplitude (Loudness):</span><input id="snd-amp" type="range" min="10" max="100" value="50"><span id="snd-amp-v">50%</span></label>
    </div>
    <div class="game-controls">
      <button class="surprise-btn" id="snd-play" type="button">🔊 Play Tone</button>
      <button class="game-pill" id="snd-w2" type="button">🌊 Add Wave #2 (Beats)</button>
      <button class="game-pill" id="snd-ch" type="button">🎯 Match Mystery Pitch!</button>
      <button class="surprise-btn" id="snd-check" type="button" style="display:none">✅ Check Pitch Match!</button>
    </div>
    <div class="fact" id="snd-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/sound-waves-lab.js"></script>
  </section>''',
        js=""
    ),
))

SITES.append(dict(
    slug="dna-genetics-lab",
    emoji="🧬",
    title="DNA & Creature Genetics",
    category="animals",
    tags="dna genetics genes punnett square heredity dominant recessive biology traits creature evolution",
    intro_emoji="🧬",
    intro_title="How tiny genetic recipes decide wings, fur, eyes, and traits!",
    facts=[
        "🧬 DNA (Deoxyribonucleic Acid) is the coiled double-helix instruction book inside almost every living cell — written using just 4 chemical letters: A, T, C, and G!",
        "👪 You inherit TWO copies of each gene (called alleles): one copy from Mom and one copy from Dad!",
        "💪 A DOMINANT allele (written as a capital letter like 'B') shows up even if you only inherit ONE copy — while a RECESSIVE allele (lowercase 'b') only shows up if you inherit TWO copies ('bb')!",
        "📊 Scientist Reginald Punnett invented the 2×2 Punnett Square in 1905 to predict the exact probability (25%, 50%, 75%, or 100%) of traits in offspring!",
        "🍌 Amazing fact: Humans share about 99.9% of their DNA with every other human — and even about 50–60% of our basic cell-building genes with bananas!",
    ],
    reveals=[
        ("How can two blue creatures hatch a golden baby?",
         "If BOTH parents are heterozygous ('Bb'), each carries a hidden recessive gold allele ('b'). There is a 1-in-4 (25%) chance the baby inherits 'b' from both parents and hatches Golden ('bb')!"),
        ("What is the difference between genotype and phenotype?",
         "GENOTYPE is the hidden letter code in your DNA (like 'Bb'). PHENOTYPE is the trait you actually see on the outside (like Blue fur)!"),
        ("Why did Gregor Mendel study 28,000 pea plants?",
         "In the 1860s, scientist Gregor Mendel carefully tracked tall vs. short and yellow vs. green pea plants — discovering the fundamental laws of dominant and recessive inheritance!"),
    ],
    deep_dive=[
        ("Base-Pairing & DNA Replication",
         "Inside the DNA double helix, Adenine (A) always pairs with Thymine (T), and Cytosine (C) always pairs with Guanine (G). Because each side is an exact mirror template of the other, cells can unzip the helix and copy 3 billion base pairs accurately every time a cell divides!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🧬 DNA &amp; Creature Genetics Punnett Lab</h2>
    <div class="game-controls" id="dna-missions" style="margin-bottom:6px"></div>
    <div style="text-align:center;margin:6px 0">
      <canvas id="dna-canvas" width="640" height="290" style="max-width:100%;border:3px solid var(--green);border-radius:16px;background:#0f172a"></canvas>
    </div>
    <div style="display:flex;justify-content:center;align-items:center;gap:8px;flex-wrap:wrap;margin:6px 0">
      <strong id="dna-p1-l">Parent 1 DNA:</strong>
      <div class="game-controls" id="dna-p1" style="margin:0"></div>
    </div>
    <div style="display:flex;justify-content:center;align-items:center;gap:8px;flex-wrap:wrap;margin:6px 0">
      <strong id="dna-p2-l">Parent 2 DNA:</strong>
      <div class="game-controls" id="dna-p2" style="margin:0"></div>
    </div>
    <div class="game-controls" style="margin-top:6px">
      <button class="surprise-btn" id="dna-hatch" type="button">🥚 Hatch Baby Creature!</button>
    </div>
    <div class="fact" id="dna-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/dna-genetics-lab.js"></script>
  </section>''',
        js=""
    ),
))

SITES.append(dict(
    slug="fractions-pizza-lab",
    emoji="🍕",
    title="Visual Fractions & Pizza Math",
    category="math",
    tags="fractions pizza math equivalent numerator denominator percent decimal ratios slices",
    intro_emoji="🍕",
    intro_title="See why 1/2, 2/4, and 4/8 are secretly the exact same amount of pizza!",
    facts=[
        "🍕 Every fraction has two numbers: the NUMERATOR on top (how many slices you have) and the DENOMINATOR on the bottom (how many equal slices the whole pizza is cut into)!",
        "✨ EQUIVALENT FRACTIONS look different on paper (like 1/2, 2/4, 3/6, and 4/8) but cover the EXACT SAME area of the pizza!",
        "📏 Making the denominator BIGGER cuts the pizza into SMALLER slices — that's why 1/8 of a pizza is much smaller than 1/3!",
        "💯 Fractions, decimals, and percentages are three languages for the exact same number: 1/4 = 0.25 = 25%, and 3/4 = 0.75 = 75%!",
        "🎵 Musicians use fractions every single second: quarter notes (1/4), eighth notes (1/8), and half notes (1/2) divide every musical bar!",
    ],
    reveals=[
        ("How do you check if two fractions are equivalent without drawing?",
         "Multiply or divide BOTH the top and bottom by the same number! For example, 1/3 × (2/2) = 2/6 — same value, twice as many slices!"),
        ("What happens when the numerator equals the denominator (like 4/4 or 6/6)?",
         "You have EVERY slice — which equals 1 WHOLE pizza (100%)!"),
        ("Why do you need a common denominator to add fractions?",
         "Because you can only add slices that are the SAME size! To add 1/2 + 1/4, slice the 1/2 into 2/4 first, then 2/4 + 1/4 = 3/4!"),
    ],
    deep_dive=[
        ("Egyptian Unit Fractions (4,000 Years Ago!)",
         "Ancient Egyptian mathematicians almost exclusively wrote fractions with '1' on top (unit fractions like 1/2, 1/3, 1/6)! Instead of writing 5/6, they wrote 1/2 + 1/3 — a clever trick that actually made sharing loaves of bread super fair!"),
    ],
    custom_game=dict(
        html='''<section class="card">
    <h2>🍕 Visual Fractions &amp; Pizza Equivalence Lab</h2>
    <div id="frc-hud" class="periodic-detail" style="text-align:center;margin-bottom:6px;font-weight:800"></div>
    <div style="text-align:center;margin:6px 0">
      <canvas id="frc-canvas" width="640" height="270" style="max-width:100%;border:3px solid var(--yellow);border-radius:16px;background:#0f172a"></canvas>
    </div>
    <div class="mastery-grid" style="max-width:560px;margin:8px auto">
      <label class="mastery-row"><span>🍕 A Slices:</span><input id="frc-an" type="range" min="0" max="12" value="1"><span id="frc-va">1 / 2</span></label>
      <label class="mastery-row"><span>🔪 A Cut Into:</span><input id="frc-ad" type="range" min="2" max="12" value="2"><span></span></label>
      <label class="mastery-row"><span>🍕 B Slices:</span><input id="frc-bn" type="range" min="0" max="12" value="2"><span id="frc-vb">2 / 4</span></label>
      <label class="mastery-row"><span>🔪 B Cut Into:</span><input id="frc-bd" type="range" min="2" max="12" value="4"><span></span></label>
    </div>
    <div class="game-controls">
      <button class="surprise-btn" id="frc-check" type="button">✅ Serve Order!</button>
    </div>
    <div class="fact" id="frc-info" style="text-align:center;margin-top:8px" aria-live="polite"></div>
    <script src="../../assets/fractions-pizza-lab.js"></script>
  </section>''',
        js=""
    ),
))
