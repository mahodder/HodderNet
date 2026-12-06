# HodderNet per-site content expansions (facts, reveals, deep_dive, quiz) merged by content_data.py

EXPANSIONS = {'farm-animals': {'facts': ['🦆 Ducks have waterproof feathers because they spread oil from a gland near their tail '
                            'using their beaks — a grooming habit called preening!',
                            '🐄 A cow has one large stomach divided into four different compartments to help break down '
                            'tough grass!',
                            '🐑 Sheep have an amazing memory and can recognise up to 50 different sheep and human faces '
                            'for more than two years!',
                            '🫏 Donkeys have huge ears not just for hearing predators from kilometres away, but also to '
                            'radiate heat and cool down in warm weather!',
                            '🦃 Male turkeys have a fleshy flap over their beak called a snood that changes colour from '
                            'pale to bright red depending on their mood!'],
                  'reveals': [('How can horses run so fast on what looks like one toe?',
                               'Each horse hoof is actually a single giant toenail! Over millions of years, horses '
                               'evolved to walk on the tip of one strong middle toe, which makes their legs light and '
                               'springy.'),
                              ('Why do pigs roll in mud if they are actually clean animals?',
                               "Pigs don't have many sweat glands, so they can't sweat to cool down! Rolling in cool "
                               'mud lowers their body temperature and works like natural sunscreen.')],
                  'deep_dive': [('Ruminant Digestion & Symbiotic Microbes',
                                 "Grass is packed with tough cellulose that mammals can't digest on their own. Inside "
                                 "a cow's largest stomach chamber (the rumen), billions of helpful bacteria and "
                                 'microbes break cellulose down into nutrients — and the cow even brings up and chews '
                                 "its 'cud' a second time to help them!"),
                                ('Binocular vs. Panoramic Vision',
                                 'Predators like cats have forward-facing eyes for sharp depth perception, while prey '
                                 'animals like goats, sheep, and horses have eyes on the sides of their heads. This '
                                 'gives them nearly 360-degree panoramic vision to spot danger approaching from almost '
                                 'any angle!')],
                  'quiz': [("How many compartments does a cow's stomach have?", ['Two', 'Four', 'Six'], 1),
                           ('Why do pigs roll in mud?',
                            ['To cool down and protect their skin', 'To dig for worms', 'To polish their hooves'],
                            0)]},
 'ocean-creatures': {'facts': ['🦞 Lobsters keep growing throughout their lives and taste their food with tiny sensory '
                               'hairs on their legs!',
                               '🦭 Sea otters sometimes hold paws while floating on their backs asleep so ocean '
                               "currents don't drift them apart!",
                               "🐡 Pufferfish don't puff up with air underwater — they gulp huge amounts of water into "
                               'their stretchy stomachs to turn into a spiky ball!',
                               '🦑 Giant squid have eyes the size of dinner plates — among the largest eyes in the '
                               'animal kingdom — to catch faint glimmers of light in the deep sea!',
                               '🪸 Coral reefs look like colourful rocks, but each reef is actually built by thousands '
                               'of tiny living animals called coral polyps!'],
                     'reveals': [('How do deep-sea fish make their own light?',
                                  'Through a chemical reaction called bioluminescence! Special molecules inside their '
                                  'bodies mix with oxygen to glow blue-green, helping them lure prey or signal friends '
                                  'in the pitch-black abyss.'),
                                 ('How can a mantis shrimp punch so hard?',
                                  'Its club-like arms store energy like a coiled spring and snap out faster than a '
                                  'bullet — creating tiny shockwave bubbles that collapse with a flash of light and '
                                  'heat!')],
                     'deep_dive': [('Why Octopus Blood Is Blue (Hemocyanin)',
                                    'Human blood is red because our oxygen-carrying protein, hemoglobin, uses iron. '
                                    'Octopuses, squid, and horseshoe crabs use a copper-based protein called '
                                    'hemocyanin instead — which turns bright blue when carrying oxygen and works '
                                    'especially well in freezing, low-oxygen deep water!'),
                                   ('Echolocation in Dolphins & Whales',
                                    'Because sunlight fades quickly underwater while sound travels four times faster '
                                    'in water than in air, toothed whales send out rapid clicks and listen to the '
                                    'echoes bouncing back — building a detailed 3D sound-picture of fish hidden even '
                                    'under sand!')],
                     'quiz': [("What gives an octopus's blood its blue colour?",
                               ['Copper-based hemocyanin', 'Swallowed blue algae', 'Extra oxygen bubbles'],
                               0),
                              ('What do pufferfish fill their stomachs with to puff up underwater?',
                               ['Air bubbles', 'Sand', 'Water'],
                               2)]},
 'dinosaurs': {'facts': ['🦕 Argentinosaurus was one of the heaviest land animals ever — weighing around 70 tonnes, as '
                         'much as ten African elephants combined!',
                         '🦖 T. rex had a bite force more than three times stronger than a great white shark — powerful '
                         'enough to crush solid bone!',
                         '🦔 Ankylosaurus was like a walking tank covered in bony armour plates and swung a heavy bone '
                         'club on the end of its tail!',
                         "🪶 Real-life Velociraptor wasn't taller than a grown-up like in movies — it was about the "
                         'size of a turkey and covered in feathers!',
                         '🦶 Dinosaur footprints preserved in mud turned to stone are called trace fossils — and '
                         'spacing between steps even reveals how fast dinosaurs ran!'],
               'reveals': [("What were the plates on Stegosaurus's back for?",
                            'Scientists think the bony plates may have helped Stegosaurus show off to other dinosaurs, '
                            'look bigger to predators, or even warm up and cool down in the sun!'),
                           ('How do palaeontologists know what colour some dinosaurs were?',
                            'In rare fossils with preserved feathers, scientists used powerful microscopes to find '
                            'tiny pigment sacs called melanosomes — revealing ginger stripes on Sinosauropteryx and '
                            'shiny black feathers on Microraptor!')],
               'deep_dive': [('How Fossilisation Actually Works (Permineralisation)',
                              "Bones don't stay original bone forever! When a dinosaur is buried quickly in mud or "
                              'silt, mineral-rich groundwater slowly seeps into microscopic pores in the bone, '
                              'replacing organic tissue molecule by molecule until the fossil turns completely into '
                              'rock.'),
                             ('Warm-Blooded or Cold-Blooded? (Mesothermy)',
                              'For decades people pictured dinosaurs as sluggish cold-blooded lizards. Today, bone '
                              "growth rings and chemical clues suggest many dinosaurs were 'mesotherms' — able to "
                              'generate internal heat like tuna or leatherback turtles, letting them stay active and '
                              'grow fast!')],
               'quiz': [('About how big was a real Velociraptor?',
                         ['As tall as a giraffe', 'About the size of a turkey', 'As small as a mouse'],
                         1),
                        ('What are fossilised dinosaur footprints called?',
                         ['Trace fossils', 'Amber rocks', 'Crystal prints'],
                         0)]},
 'bugs': {'facts': ['🪰 Houseflies see the world in slow motion — their eyes process flashes of movement about four '
                    'times faster than human eyes, which is why they dodge swatters so easily!',
                    '🦋 Monarch butterflies migrate up to 4,800 kilometres from Canada to Mexico each autumn, using the '
                    "Sun and Earth's magnetic field to steer!",
                    '🐛 Silkworm caterpillars spin a single unbroken thread of silk up to 900 metres long to build '
                    'their cocoon!',
                    '🪲 Bombardier beetles defend themselves by mixing two chemicals inside their belly to blast a '
                    'boiling-hot spray at attackers!',
                    '🦟 Only female mosquitoes bite animals — they need protein from blood to make eggs, while male '
                    'mosquitoes sip only flower nectar and plant juices!'],
          'reveals': [('How do crickets make their chirping music?',
                       'Only male crickets chirp! They rub a scraper on one wing against a row of tiny teeth on the '
                       'other wing, just like running a fingernail along a comb.'),
                      ('How can water striders walk on top of a pond without sinking?',
                       'Water molecules cling tightly together at the surface like a stretchy skin called surface '
                       'tension, and water striders have thousands of tiny water-repelling hairs on their feet!')],
          'deep_dive': [("Tracheal Breathing (Why Insects Can't Grow Giant Today)",
                         "Insects don't have lungs or carry oxygen in blood like we do. Instead, tiny holes along "
                         'their sides called spiracles lead to branching air tubes (tracheae) that deliver oxygen '
                         "straight to cells — which only works well at small sizes unless Earth's air holds much more "
                         'oxygen, like 300 million years ago!'),
                        ('Complete vs. Incomplete Metamorphosis',
                         'Butterflies and beetles go through complete metamorphosis (egg, larva, pupa, adult), '
                         'dissolving most larval tissues into stem cells inside the pupa to rebuild a brand-new body! '
                         'Grasshoppers and dragonflies skip the pupa stage and shed their exoskeleton repeatedly as '
                         'growing nymphs.')],
          'quiz': [('Why do houseflies dodge fly swatters so easily?',
                    ['They process movement much faster than humans',
                     'They have ears on their wings',
                     'They can turn invisible'],
                    0),
                   ('What do male mosquitoes feed on?', ['Blood', 'Flower nectar and plant juices', 'Tree bark'], 1)]},
 'birds': {'facts': ['🐦 Arctic terns make the longest migration of any animal on Earth, flying from the Arctic to '
                     'Antarctica and back every year — over 70,000 kilometres!',
                     '🦉 Owls fly almost silently because special comb-like fringes on their wing feathers break up '
                     'rushing air into tiny quiet whispers!',
                     "🦩 Flamingos aren't born pink — they hatch with grey feathers and turn pink from pigments called "
                     'carotenoids in the algae and brine shrimp they eat!',
                     '🐦\u200d⬛ Crows and ravens are among the smartest animals alive: they craft hooked tools from '
                     'twigs, solve multi-step puzzles, and remember human faces for years!',
                     '🐧 Gentoo penguins are the fastest underwater-swimming birds, zipping through icy ocean waves at '
                     'up to 36 km/h!'],
           'reveals': [('Why do birds bob their heads back and forth when walking?',
                        "Most birds' eyes sit on the sides of their heads and can't roll smoothly like ours. Bobbing "
                        'holds their head steady in the air for a split second so their view stays crystal clear while '
                        'their body catches up!'),
                       ('How do migrating birds navigate across oceans without a map?',
                        'They combine a whole toolkit: the position of the Sun and stars, coastlines below, and '
                        "special sensors in their beaks and eyes that detect Earth's magnetic field!")],
           'deep_dive': [('Avian Magnetoreception & Quantum Physics',
                          "Scientists discovered that some songbirds may actually 'see' Earth's magnetic field! A "
                          'light-sensitive protein in their eyes called cryptochrome forms entangled pairs of '
                          'electrons whose chemical reactions shift depending on the angle of magnetic field lines.'),
                         ("Bernoulli's Principle & Wing Camber",
                          "A bird's wing isn't flat — it is curved on top and flatter underneath (an airfoil). As air "
                          'rushes over the curved top and the wing tilts slightly upward, lower pressure above and '
                          'higher pressure below create the lift that keeps birds airborne!')],
           'quiz': [('Why are flamingos pink?',
                     ['From pigments in the food they eat', 'Because of sunburn', 'From rolling in pink mud'],
                     0),
                    ('What helps owls fly almost silently?',
                     ['Tiny featherless wings',
                      'Special comb-like fringes on their feathers',
                      'Very heavy solid bones'],
                     1)]},
 'pets': {'facts': ["🐱 Cats can't taste sweetness! Unlike humans and dogs, cats are missing a working gene for sweet "
                    'taste receptors on their tongues.',
                    "🐶 Dogs have a second scent-sensing organ inside the roof of their mouth called the Jacobson's "
                    'organ, built specifically for reading chemical signals!',
                    '🦜 Pet budgies (parakeets) learn vocal calls from their flock and can even pick up distinct '
                    "neighbourhood 'dialects'!",
                    '🐢 Pet tortoises can feel gentle scratches on their shells because the shell is made of living '
                    'bone fused right to their spine and ribs!',
                    "🐕 A dog's ears are controlled by more than 18 muscles, letting them tilt, swivel, and funnel "
                    'sounds from different directions independently!'],
          'reveals': [('Why do cats have rough, sandpapery tongues?',
                       "A cat's tongue is covered in hundreds of tiny backward-facing hooks made of keratin — the same "
                       'protein as your fingernails! Those hooks comb tangles out of fur and act like tiny scoops.'),
                      ("Why do guinea pigs make a whistling 'wheek-wheek' sound?",
                       "Wild guinea pigs rarely make that sound — domestic guinea pigs developed the loud 'wheek' "
                       'especially to communicate with humans, usually when they expect tasty veggies!')],
          'deep_dive': [('How Dogs Co-Evolved With Humans (The Oxytocin Loop)',
                         'Over thousands of years living beside people, dogs evolved an extra eyebrow muscle that '
                         "wolves lack, making expressive 'puppy-dog eyes'. When a dog and its owner gaze softly at "
                         'each other, both brains release oxytocin — the same bonding hormone shared between parents '
                         'and babies!'),
                        ("How a Cat's Tapetum Lucidum Works",
                         "Ever notice a cat's eyes glowing green or gold in a dim room? Behind their retina sits a "
                         'mirror-like layer called the tapetum lucidum that bounces unabsorbed light back across the '
                         'light sensors a second time — giving cats roughly six times better night vision than '
                         'humans!')],
          'quiz': [('Which flavour can cats NOT taste?', ['Salty', 'Sweet', 'Savoury'], 1),
                   ("What is a tortoise's shell connected to inside its body?",
                    ['Its spine and ribs', 'Only its tail', 'Nothing — it rests loosely on top'],
                    0)]},
 'endangered': {'facts': ["🐢 Kemp's ridley sea turtles are the rarest sea turtles on Earth, and volunteers patrol "
                          'beaches at dawn to guard their nests from predators!',
                          '🐋 Humpback whales were once hunted close to extinction, but thanks to international '
                          'protection laws their numbers bounced back from a few thousand to over 80,000!',
                          "🦜 The kakapo of New Zealand is the world's only flightless parrot — it smells sweetly of "
                          'honey and only around 250 exist today!',
                          '🐆 Snow leopards have extra-wide furry paws that work like built-in snowshoes and thick '
                          'tails nearly as long as their bodies for balance on steep cliffs!',
                          '🌉 Wildlife bridges built over busy highways — covered in real grass and trees — let bears, '
                          'deer, and turtles cross safely without meeting traffic!'],
                'reveals': [("What is a 'flagship species'?",
                             'A well-loved animal like the giant panda or snow leopard! When people protect the huge '
                             'forests needed to save one flagship animal, thousands of smaller frogs, insects, and '
                             'plants living there get saved too.'),
                            ('Why did bald eagles bounce back from being endangered?',
                             'In the 1960s, a chemical pesticide called DDT made eagle eggshells too thin to hatch '
                             'safely. Once countries banned DDT and protected their nests, bald eagle populations '
                             'recovered dramatically!')],
                'deep_dive': [('Genetic Bottlenecks & Conservation Studbooks',
                               'When a species drops to only a tiny handful of survivors, all future babies share a '
                               'very small gene pool — called a genetic bottleneck. Conservation scientists keep '
                               "careful 'studbooks' (family trees) to match unrelated individuals across sanctuaries "
                               'so rare animals stay healthy and disease-resistant!'),
                              ('Trophic Cascades (How One Predator Can Reshape Rivers)',
                               'When wolves returned to Yellowstone National Park, elk stopped over-grazing riverbank '
                               'plants. Trees grew back, beavers returned to build dams, and even the curves of the '
                               'rivers stabilized — showing how protecting or restoring a single species supports an '
                               'entire ecosystem!')],
                'quiz': [("Which bird is the world's only flightless parrot?", ['Kakapo', 'Penguin', 'Toucan'], 0),
                         ('What helped bald eagles recover after becoming endangered in the 1960s?',
                          ['Moving them to Antarctica',
                           'Banning the chemical DDT and protecting nests',
                           'Painting their eggshells'],
                          1)]},
 'sea-monsters': {'facts': ['🐬 Ichthyosaurs were prehistoric marine reptiles that looked a lot like dolphins, gave '
                            'birth to live babies underwater, and had huge eyes for hunting in dim depths!',
                            '🐚 Cameroceras was a prehistoric relative of squid that lived over 450 million years ago '
                            'inside a straight, cone-shaped shell as long as a small bus!',
                            '🦈 Dunkleosteus was an armoured prehistoric fish with bone-crushing jaw blades instead of '
                            'teeth that could snap shut in a fraction of a second!',
                            "🦖 Spinosaurus had a giant sail on its back and dense, heavy bones like a penguin's to "
                            'help it dive and hunt giant fish in ancient rivers!',
                            "🦂 Giant sea scorpions (eurypterids) swam Earth's oceans before dinosaurs even existed, "
                            'and the largest ones grew longer than an adult human!'],
                  'reveals': [('Were mosasaurs and plesiosaurs actually dinosaurs?',
                               'No! Dinosaurs were land reptiles with legs straight beneath their bodies. Mosasaurs, '
                               'plesiosaurs, and ichthyosaurs were separate groups of marine reptiles that evolved '
                               'flippers to rule the oceans!'),
                              ('How did plesiosaurs swim using four flippers?',
                               'Unlike sea turtles that mostly power forward with two front flippers, plesiosaurs '
                               "flapped all four wing-like flippers in a rhythmic underwater 'flight'!")],
                  'deep_dive': [('Convergent Evolution (Why Ichthyosaurs Looked Like Dolphins)',
                                 'Ichthyosaurs were reptiles, dolphins are mammals, and sharks are fish — yet all '
                                 'three evolved sleek torpedo bodies, dorsal fins, and crescent tails! When unrelated '
                                 'animals face the same physics challenge (moving fast through dense water), evolution '
                                 'often arrives at the exact same engineering design.'),
                                ("How Scientists Estimate Megalodon's Size From Teeth",
                                 'Shark skeletons are made of soft cartilage, which almost never fossilises, so we '
                                 "mostly find Megalodon's hard enamel teeth and rare vertebrae. By comparing tooth "
                                 'size and shape to modern great white sharks, scientists estimate Megalodon grew '
                                 'around 15 to 20 metres long!')],
                  'quiz': [('Why do scientists mostly find Megalodon teeth instead of full skeletons?',
                            ['Its skeleton was made of soft cartilage that rarely fossilises',
                             'Megalodon had no bones anywhere in its jaw',
                             'Other sharks dissolved its bones'],
                            0),
                           ('Were plesiosaurs and mosasaurs true dinosaurs?',
                            ['Yes, they were swimming dinosaurs',
                             'No, they were marine reptiles from separate groups',
                             'They were giant prehistoric amphibians'],
                            1)]},
 'solar-system': {'facts': ['🪐 Saturn is mostly made of light hydrogen and helium gases — its average density is lower '
                            'than water, meaning in a giant enough ocean, Saturn would float!',
                            "☄️ Halley's Comet swings past Earth roughly every 76 years — skywatchers have been "
                            'recording its bright tail for over two thousand years!',
                            '🌑 Mercury has almost no atmosphere to hold heat, so its sunny side can roast at 430°C '
                            'while its dark night side plunges to -180°C!',
                            "🌋 Io, one of Jupiter's moons, is the most volcanically active world in the Solar System — "
                            "squeezed and heated by Jupiter's immense gravity!",
                            '🧊 Europa, another moon of Jupiter, hides a salty liquid ocean beneath its cracked icy '
                            "shell holding more than twice as much water as all of Earth's oceans!"],
                  'reveals': [('Why does the Sun keep shining without burning out quickly?',
                               "The Sun isn't on fire like wood! Deep in its core, crushing gravity smashes hydrogen "
                               'atoms together into helium in a reaction called nuclear fusion, releasing colossal '
                               'energy for billions of years.'),
                              ("What are Saturn's rings really made of?",
                               'Not solid hoops! They are billions of chunks of water ice and rocky dust — ranging '
                               'from tiny sand grains to boulders as big as houses — all orbiting Saturn together.')],
                  'deep_dive': [("Tidal Heating on Jupiter's Moons",
                                 "On Earth, the Moon's gravity pulls our oceans into tides. Around Jupiter, huge "
                                 'gravity pulls on the solid rock of Io and Europa, flexing and kneading them as they '
                                 'travel along slightly oval orbits — generating enough friction heat to power '
                                 "volcanoes on Io and keep an ocean liquid under Europa's ice!"),
                                ("Orbital Velocity (Why Satellites Don't Fall Down)",
                                 'Satellites in orbit ARE actually falling toward Earth because of gravity! The trick '
                                 'is they move sideways so fast — around 28,000 km/h for the International Space '
                                 "Station — that as they fall, Earth's curved surface drops away beneath them at the "
                                 'exact same rate.')],
                  'quiz': []},
 'weather': {'facts': ['🌬️ Wind is simply air rushing from high-pressure areas (where cool air sinks and packs '
                       'together) toward low-pressure areas (where warm air rises)!',
                       '🧊 Hailstones form inside tall thunderclouds when strong updrafts toss ice pellets up into '
                       'freezing air again and again, adding new icy layers like an onion!',
                       '🌫️ Fog is literally a cloud resting right on the ground, formed when moist air cools down '
                       'enough for invisible water vapour to condense into tiny floating droplets!',
                       '🌈 When sunlight bounces twice inside raindrops, a second fainter rainbow can appear above the '
                       'first — with its colours flipped upside down!',
                       '🏜️ Central Antarctica is technically the largest desert on Earth because bitterly cold air '
                       'holds almost no moisture to make snow!'],
             'reveals': [('Why do fluffy clouds look white, while storm clouds look dark grey?',
                          'Tiny cloud droplets scatter all colours of sunlight equally, making thin clouds look bright '
                          'white. Tall storm clouds are packed so thick with water and ice that much of the sunlight '
                          'gets blocked before reaching the bottom!'),
                         ('How does static electricity in a cloud create lightning?',
                          'Swirling ice crystals and hailstones inside a thundercloud collide and rub electrons loose. '
                          'Once huge opposite electrical charges build up, a giant spark leaps through the air as a '
                          'lightning bolt!')],
             'deep_dive': [('Adiabatic Cooling (Why Mountaintops Are Cold Even Though Warm Air Rises)',
                            'Warm air rises because it is less dense, so why is it freezing on high peaks? As rising '
                            'air reaches lower atmospheric pressure higher up, it expands — and expanding gas spends '
                            'energy and cools down! This cooling also forces water vapour to condense into clouds.'),
                           ('Dew Point vs. Relative Humidity',
                            'Warm air can hold far more invisible water vapour than cold air. When humid air cools '
                            "overnight down to its 'dew point' temperature, it hits 100% capacity and extra vapour "
                            'condenses into morning dew on grass — or frost if surfaces are below freezing!')],
             'quiz': [('Why does the outer rainbow in a double rainbow have its colours reversed?',
                       ['Sunlight bounces twice inside each raindrop',
                        'Wind flips the raindrops upside down',
                        'The Moon reflects the colours'],
                       0),
                      ('How do hailstones grow larger inside a storm cloud?',
                       ['They stick to snowflakes on the ground',
                        'Strong updrafts toss them up to collect more freezing layers',
                        'Lightning freezes puddles in mid-air'],
                       1)]},
 'human-body': {'facts': ['🩸 Your body builds about two million brand-new red blood cells every single second inside '
                          'your bone marrow to replace worn-out ones!',
                          '🧬 Laid end to end, all the blood vessels in an adult human body would stretch nearly '
                          '100,000 kilometres — enough to wrap around Earth more than twice!',
                          '🦷 Tooth enamel — the shiny white outer layer of your teeth — is the hardest substance in '
                          'your entire body, even harder than bone!',
                          "🫁 Your lungs aren't identical twins: your left lung is slightly smaller than your right "
                          'lung to leave extra space for your heart!',
                          '🦠 Your gut hosts trillions of helpful microbes that break down tricky fibres and make '
                          "vitamins your own cells can't produce!"],
                'reveals': [('Why does your stomach not digest itself?',
                             'Your stomach uses strong hydrochloric acid to break down food, so its inner wall '
                             'constantly coats itself in protective mucus — and replaces its lining cells every few '
                             'days!'),
                            ('Why do your fingers get wrinkly after a long bath?',
                             "It's not just water soaking in! Your nervous system actively narrows blood vessels under "
                             'wet skin to create ridges — giving your fingers better grip like rain tyres!')],
                'deep_dive': [('How Memory Cells & Vaccines Train Your Immune System',
                               'White blood cells called B-cells and T-cells learn to recognise germs by their unique '
                               'surface markers (antigens). After fighting an infection — or meeting a safe vaccine — '
                               "'memory cells' stay on patrol for years, ready to produce antibodies quickly before "
                               'you even feel sick next time!'),
                              ("Negative Feedback & Homeostasis (Your Body's Thermostat)",
                               'Human cells work best near 37°C. A brain region called the hypothalamus constantly '
                               'monitors blood temperature: if you get too hot, it widens skin blood vessels and '
                               'triggers cooling sweat; if you get too cold, it triggers tiny muscle contractions '
                               '(shivering) to generate heat!')],
                'quiz': [('What is the hardest substance in the human body?',
                          ['Bone', 'Tooth enamel', 'Fingernails'],
                          1),
                         ('Why is your left lung slightly smaller than your right lung?',
                          ['To leave room for your heart',
                           'Because you only breathe with your right lung when running',
                           'To store extra water'],
                          0)]},
 'plants': {'facts': ["🌿 Venus flytraps can count! An insect must brush the trap's tiny trigger hairs twice within "
                      'about 20 seconds before the leaves snap shut — preventing raindrops from wasting energy!',
                      '🥥 Coconuts are actually giant floating seeds — air pockets inside their tough husks let them '
                      'drift across oceans for months and sprout on distant islands!',
                      '🌺 The corpse flower (Titan arum) grows a flower spike up to 3 metres tall and smells like '
                      'rotting meat to attract pollinating flies and beetles!',
                      "🌵 Desert cacti don't have flat green leaves — their sharp spines ARE modified leaves that cut "
                      'down water loss and guard the juicy stem from thirsty animals!',
                      '🌲 Giant sequoia trees have thick, spongy bark up to 60 centimetres thick that resists '
                      "wildfires, and some cones even rely on fire's heat to pop open and release seeds!"],
            'reveals': [('How does water climb all the way to the top of a 100-metre redwood tree?',
                         "There's no pump at the roots! As water evaporates from tiny pores in the leaves, water "
                         'molecules cling to each other and pull upward in an unbroken chain through microscopic tubes '
                         'called xylem.'),
                        ('Why do dandelions turn from yellow flowers into fluffy white puffballs?',
                         'Each fluffy parachute carries a single seed. When wind catches the bristles, the seed swirls '
                         'and glides for long distances to find fresh soil away from its parent!')],
            'deep_dive': [('Stomata & Transpiration (Microscopic Leaf Doors)',
                           'On the underside of leaves sit thousands of tiny pores called stomata, each controlled by '
                           'two guard cells. Plants open them to take in carbon dioxide for photosynthesis while '
                           "releasing water vapour — and snap them shut during droughts so the plant doesn't dry out!"),
                          ("Why Plants Look Green (Chlorophyll's Light Spectrum)",
                           'Sunlight mixes every rainbow colour together. Chlorophyll molecules inside plant cells '
                           'absorb red and blue wavelengths to power sugar-making, while reflecting green light right '
                           'back to our eyes — making forests look lush green!')],
            'quiz': [("How many times must an insect touch a Venus flytrap's trigger hairs in about 20 seconds to snap "
                      'it shut?',
                      ['Once', 'Twice', 'Five times'],
                      1),
                     ('Why are most plant leaves green?',
                      ['Chlorophyll absorbs red and blue light and reflects green light',
                       'Plants absorb green paint from soil',
                       'Green light is the only colour in sunlight'],
                      0)]},
 'volcanoes': {'facts': ['🪨 Pumice is a volcanic rock so packed with trapped gas bubbles from frothy lava that it is '
                         'less dense than water and actually floats!',
                         '🌊 Most volcanic eruptions on Earth happen hidden deep underwater along giant mid-ocean '
                         'ridges where tectonic plates pull apart!',
                         '💎 Diamonds form more than 140 kilometres underground under extreme heat and pressure, and '
                         'were blasted up toward the surface by ancient volcanic pipes!',
                         "⚡ Huge volcanic eruptions can spark 'dirty thunderstorms' — real lightning bolts crackling "
                         'right inside swirling clouds of hot ash!',
                         '🏝️ The Hawaiian Islands formed one by one as the Pacific tectonic plate slowly drifted over '
                         'a stationary plume of superheated rock called a hotspot!'],
               'reveals': [('Why do some volcanoes ooze gentle lava rivers while others explode violently?',
                            'It depends on how thick the magma is and how much gas is trapped inside! Runny magma lets '
                            'gas bubbles escape calmly, while thick, sticky magma traps gas until pressure blasts it '
                            'sky-high.'),
                           ('How does a geyser like Old Faithful erupt?',
                            'Groundwater sinks deep near hot volcanic rocks, heats up under heavy underground '
                            'pressure, and suddenly flashes into steam — shooting a towering jet of hot water into the '
                            'air!')],
               'deep_dive': [('Subduction Zones & The Pacific Ring of Fire',
                              'Around the edges of the Pacific Ocean, dense oceanic tectonic plates slide underneath '
                              'lighter continental plates in a process called subduction. Water carried down by the '
                              'sinking plate lowers the melting point of the hot mantle above it, creating magma that '
                              "fuels most of Earth's explosive volcanoes!"),
                             ("P-Waves vs. S-Waves (How Earthquakes X-Ray Earth's Core)",
                              'Earthquakes send out two main seismic waves: fast P-waves that squeeze rock like a '
                              'spring and pass through solids and liquids, and slower S-waves that wiggle sideways and '
                              'CANNOT travel through liquids. Because S-waves vanish on the far side of Earth, '
                              'scientists proved Earth has a liquid outer core!')],
               'quiz': []},
 'colors-light': {'facts': ['🦋 Blue morpho butterflies look shimmering metallic blue even though their wings hold no '
                            "blue paint — microscopic wing scales bend light waves to create 'structural colour'!",
                            '🐝 Bees can see ultraviolet (UV) light that is invisible to humans, revealing secret '
                            'landing-strip patterns on flower petals pointing straight to nectar!',
                            '🌅 Sunsets glow orange and red because low sunlight passes through much more air, '
                            'scattering away short blue light waves and leaving longer red waves behind!',
                            '🪞 A flat mirror bounces light off at the exact same angle it arrives — so tilting a '
                            'mirror slightly swings the reflected beam twice as far!',
                            '🔬 Light slows down and bends whenever it passes from air into water or glass — a trick '
                            'called refraction that makes a drinking straw look bent in a glass!'],
                  'reveals': [('Why is the sky blue during the middle of the day?',
                               'Sunlight carries every rainbow colour, and tiny gas molecules in our air scatter short '
                               'blue light waves in all directions far more than longer red waves — filling the '
                               'daytime sky with blue!'),
                              ('How do glow-in-the-dark stickers work without batteries?',
                               'They contain special materials called phosphors! Phosphors soak up light energy when a '
                               'lamp is on, store it in excited electrons, and slowly release it as a gentle glow in '
                               'the dark.')],
                  'deep_dive': [('Wave-Particle Duality & Photons',
                                 'Light behaves like both a rippling wave and tiny packets of energy called photons! '
                                 'Short violet waves carry more energy per photon than long red waves — which is why '
                                 'invisible ultraviolet (UV) photons pack enough punch to cause sunburns while radio '
                                 'waves pass harmlessly right through us.'),
                                ('Thin-Film Interference (Why Soap Bubbles Shimmer)',
                                 'A soap bubble has an outer wall and an inner wall only billionths of a metre apart. '
                                 'Light waves bouncing off both surfaces overlap — some colours cancel out while '
                                 "others boost each other, creating swirling rainbows as the bubble's thickness "
                                 'changes!')],
                  'quiz': []},
 'five-senses': {'facts': ['👂 Inside each ear sit the three tiniest bones in your entire body — the hammer, anvil, and '
                           'stirrup — and the stirrup is smaller than a grain of rice!',
                           "👅 Scientists recognise five main basic tastes: sweet, salty, sour, bitter, and 'umami' — "
                           'the savoury, brothy flavour found in aged cheese and ripe tomatoes!',
                           "👁️ You actually have a small 'blind spot' in each eye where the optic nerve leaves the "
                           "retina — your brain quietly fills in the missing detail so you don't notice!",
                           '✋ Your fingertips pack touch sensors close together, which is why you can feel tiny '
                           'Braille dots with your fingers even though your elbow can barely tell them apart!',
                           "🌶️ Spicy chillies feel 'hot' and mint feels 'cool' because chemicals inside them trigger "
                           'temperature and pain receptors on your tongue rather than taste buds!'],
                 'reveals': [('Why does food taste bland when you have a stuffy nose?',
                              "Because 'flavour' is teamwork between your tongue and your nose! As you chew, food "
                              'aromas drift up the back of your throat into your nose — when mucus blocks that path, '
                              'only basic tongue tastes remain.'),
                             ("Why do your ears 'pop' on an aeroplane or mountain drive?",
                              'Air pressure outside drops as you climb higher, while air stays trapped behind your '
                              'eardrum. Swallowing or yawning opens a tiny airway from your throat to equalise the '
                              'pressure!')],
                 'deep_dive': [('The Cochlea: Turning Vibrations Into Brain Signals',
                                'Sound waves vibrate your eardrum, moving the three tiny ear bones to tap a '
                                'fluid-filled spiral tube called the cochlea. Inside, microscopic hair cells bend at '
                                'different spots depending on pitch — high notes near the entrance, low notes deep at '
                                'the tip — firing electrical messages to your brain!'),
                               ("Two-Point Discrimination & Your Brain's Sensory Map",
                                'Your brain gives way more processing space to your fingertips, lips, and tongue than '
                                'to your back or legs. Because touch sensors on your back sit centimetres apart while '
                                'fingertip sensors sit millimetres apart, your fingers feel two close pencil tips '
                                'where your back feels only one!')],
                 'quiz': [('What is the fifth main taste alongside sweet, salty, sour, and bitter?',
                           ['Spicy', 'Umami', 'Minty'],
                           1),
                          ('Where are the three tiniest bones in the human body located?',
                           ['Inside your fingers', 'Inside your nose', 'Inside your middle ear'],
                           2)]},
 'ancient-egypt': {'facts': ["🔨 The Great Pyramid wasn't built by slaves — archaeologists uncovered workers' villages "
                             'where skilled builders ate prime beef, received medical care, and painted proud team '
                             'names onto stone blocks!',
                             '🎲 Ancient Egyptians loved board games so much they buried them in tombs! One favourite '
                             'called Senet is over 5,000 years old and used flat throw-sticks instead of modern dice.',
                             '👑 Queen Hatshepsut ruled Egypt as a full pharaoh for over 20 years and even wore the '
                             'ceremonial false beard in statues so everyone recognised her royal authority!',
                             '📐 Scribes solved algebra and geometry problems on the Rhind Mathematical Papyrus nearly '
                             '3,600 years ago — including calculating the areas of triangles and volumes of round '
                             'grain silos!',
                             '⏰ Egyptians divided daytime into 12 hours using shadow clocks (sundials) and nighttime '
                             'into 12 hours using stone water clocks called clepsydras that dripped steadily in the '
                             'dark.'],
                   'reveals': [('How did Egyptian doctors treat cuts and infections?',
                                'They used honey and mouldy bread! Without knowing about bacteria or penicillin, they '
                                'stumbled on real natural antiseptics that helped stop infections.'),
                               ('Why did pharaohs wear a fake beard?',
                                'Even female pharaohs like Hatshepsut wore a strapped-on braided beard of metal or '
                                'wood because it was a sacred symbol linking the ruler to the gods.'),
                               ('How did Egyptians multiply numbers without times tables?',
                                'They used clever doubling! To multiply 13 × 24, a scribe doubled 24 repeatedly (1×, '
                                '2×, 4×, 8×) and added the rows whose multipliers summed to 13 (1 + 4 + 8).')],
                   'deep_dive': [('Egyptian Unit Fractions & The Eye of Horus',
                                  'Egyptian scribes almost only wrote fractions with 1 on top (like 1/2, 1/4, and '
                                  '1/8), writing 3/4 as 1/2 + 1/4! Later legend linked parts of the Eye of Horus '
                                  'symbol to 1/2, 1/4, 1/8, 1/16, 1/32, and 1/64 — which total 63/64.'),
                                 ('How Mummification Used Chemistry',
                                  "Embalmers didn't use plain table salt — they packed bodies in natron for about 40 "
                                  'days during a 70-day ritual. Natron is a natural mix of baking soda and washing '
                                  'soda from dry lake beds that drew out moisture and stopped bacteria.')],
                   'quiz': [('What natural mineral salt did Egyptians use to dry out mummies?',
                             ['Seaweed', 'Natron', 'Chalk'],
                             1),
                            ('Which ancient Egyptian board game used throw-sticks instead of dice?',
                             ['Senet', 'Chess', 'Checkers'],
                             0)]},
 'ancient-rome': {'facts': ['🌋 In 79 CE, Mount Vesuvius buried the Roman city of Pompeii under metres of volcanic ash, '
                            'freezing bakeries, street graffiti, and tiled mosaics like a 2,000-year-old time capsule.',
                            '🔥 Wealthy Roman houses and bathhouses had underfloor central heating called a hypocaust — '
                            'hot air from a furnace flowed beneath raised tiled floors and up hollow wall bricks!',
                            '📆 Julius Caesar reformed the Roman calendar in 45 BCE to have 365 days plus a leap day '
                            'every four years — and the month of July is still named after him!',
                            '🧼 Roman cities built stone public toilets flushed by running water channels underneath, '
                            'and laundry workers even collected recycled urine for its ammonia to clean wool clothes!',
                            '📚 Romans helped popularise the codex — stacked parchment pages bound along a spine — '
                            'which replaced bulky scrolls and became the direct ancestor of modern books!'],
                  'reveals': [('What did Roman kids write on at school?',
                               'Wooden tablets coated in soft beeswax! Students scratched letters with a pointed '
                               'stylus, then smoothed the wax flat with the blunt end to reuse the tablet.'),
                              ('Why is the month of August named like July?',
                               'July was named after Julius Caesar, and Emperor Augustus named the next month after '
                               'himself — giving August 31 days too so his summer month felt just as grand!'),
                              ('How did Romans make royal purple cloth?',
                               'From tens of thousands of crushed Murex sea snails! The dye smelled awful to make, so '
                               'workshops stayed far outside town, and only senators and emperors could afford it.')],
                  'deep_dive': [('Why the Roman Empire Split in Two',
                                 'By 285 CE, the empire stretched from Scotland to Mesopotamia — too vast for one '
                                 'ruler to defend fast enough. Emperor Diocletian split it into Western and Eastern '
                                 'halves; the West fell in 476 CE, while the Eastern (Byzantine) Empire lasted until '
                                 '1453!'),
                                ("The Roman Pocket Abacus & 'Calculi'",
                                 'With no zero digit, Roman engineers did rapid arithmetic on grooved bronze pocket '
                                 "abacuses by sliding tiny pebbles called 'calculi' — which is where our words "
                                 "'calculate' and 'calculus' come from!")],
                  'quiz': [('What was the Roman underfloor heating system called?',
                            ['A hypocaust', 'A thermopolium', 'A stylus'],
                            0),
                           ('What did Roman schoolchildren scratch their lessons onto?',
                            ['Clay pots', 'Papyrus scrolls only', 'Wax-coated wooden tablets'],
                            2)]},
 'knights-castles': {'facts': ['🎯 Medieval siege engineers built giant counterweight trebuchets that dropped a massive '
                               'box of stones to whip a sling and hurl boulders over 300 metres into castle walls!',
                               '🏹 Narrow vertical slits in stone walls — called arrow loops — widened into deep '
                               'alcoves inside so archers could aim sideways while staying protected from enemy shots.',
                               '🤸 Full steel plate armour was surprisingly flexible and well-balanced: museum tests '
                               'show a fit knight wearing properly fitted armour could still run, climb ladders, and '
                               'even do cartwheels!',
                               '🦅 Heraldry worked like a medieval sports jersey: because closed helmets hid faces in '
                               'battle, knights painted bold patterns and animals on their shields and fabric '
                               'surcoats.',
                               "🪵 Early castles weren't stone at all — Normans threw up wooden 'motte-and-bailey' "
                               'forts on man-made earth mounds in just a week or two before rebuilding them in stone '
                               'later!'],
                     'reveals': [('What was a portcullis?',
                                  'A heavy iron-spiked wooden grille hidden above the castle gatehouse that could slam '
                                  'straight down in seconds to seal the entrance passage.'),
                                 ("What were 'murder holes' above a castle gate?",
                                  'Openings in the gatehouse ceiling where defenders poured boiling water, hot sand, '
                                  'or dropped heavy stones straight down onto attackers trying to batter the door.'),
                                 ('How did a jousting tournament work?',
                                  'Two knights galloped toward each other on opposite sides of a wooden barrier called '
                                  "a tilt, aiming wooden lances at each other's shields to score points or unseat "
                                  'their rival.')],
                     'deep_dive': [('Why Square Castles Turned Into Round Towers',
                                    'Early square keeps had vulnerable corners that attackers could collapse by '
                                    'digging tunnels underneath and burning wooden supports. Castle engineers switched '
                                    'to round towers — curves all the way around — which deflected shots and resisted '
                                    'undermining!'),
                                   ('Trebuchets & Levers in Action',
                                    'Unlike springy catapults, a counterweight trebuchet works as a giant Class 1 '
                                    'lever with a sling: as a heavy stone box drops a short distance on the short arm, '
                                    'the long arm and sling multiply the throwing speed!')],
                     'quiz': [('Why did knights paint colourful patterns and animals on their shields?',
                               ['To scare horses',
                                'So people could recognise them inside closed helmets',
                                'To make shields waterproof'],
                               1),
                              ('Why did castle builders switch from square towers to round towers?',
                               ['Round walls resisted tunnelling and deflected shots better',
                                "Square stones hadn't been invented",
                                'Round rooms held more beds'],
                               0)]},
 'vikings': {'facts': ["🧼 Far from being messy brutes, Vikings bathed every Saturday — Old Norse 'laugardagr' "
                       "literally meant 'washing day', and archaeologists dig up more bone combs and tweezers than "
                       'swords!',
                       "⚔️ Archaeologists found famous Viking 'Ulfberht' swords made from crucible steel so pure and "
                       'strong it matched steel made centuries later — likely forged from ingots traded from Central '
                       'Asia!',
                       '🏛️ Viking traders sailed down eastern rivers all the way to Constantinople (modern Istanbul), '
                       'where the Byzantine Emperor hired Norse warriors as his elite Varangian Guard!',
                       "♟️ Vikings played a board game called Hnefatafl ('King's Table'), where one small group of "
                       'defenders had to escort their king safely from the centre to a corner before attackers '
                       'surrounded him.',
                       "❄️ After being exiled from Iceland, Erik the Red named an icy island 'Greenland' to attract "
                       'settlers — and his son Leif Erikson later sailed even further west to North America!'],
             'reveals': [('What did Vikings use instead of standard coins when trading?',
                          'Hacksilver! Merchants carried tiny folding balance scales and chopped up silver bracelets, '
                          'brooches, and foreign coins to pay by exact weight.'),
                         ('Why did Viking longships have removable dragon heads?',
                          "According to Icelandic law, sailors took down dragon prows near home so they wouldn't "
                          'frighten friendly land spirits, and mounted them again when raiding rivals!'),
                         ('How did archaeologists prove Vikings really reached North America?',
                          'In 1960, Helge and Anne Stine Ingstad uncovered foundations of eight Norse turf buildings, '
                          "iron nails, and a bronze cloak pin at L'Anse aux Meadows in Newfoundland, Canada!")],
             'deep_dive': [('Clinker-Built Ships: Flexible Ocean Engineering',
                            'Viking shipwrights split oak logs along the natural grain with wedges and overlapped the '
                            "planks like roof shingles ('clinker-built'). That made longships light enough to haul "
                            'overland yet flexible enough to ride huge Atlantic swells without cracking!'),
                           ('Why Silver Coins From Baghdad Turned Up in Sweden',
                            "Over 80,000 silver Islamic dirhams have been found in Sweden! Eastern Vikings (the Rus') "
                            'sailed down the Volga and Dnieper rivers trading furs and amber with Abbasid merchants '
                            'for high-purity silver.')],
             'quiz': [("What did the Old Norse word 'laugardagr' (Saturday) literally mean?",
                       ['Dragon day', 'Washing day', 'Sailing day'],
                       1),
                      ('How did Viking merchants pay when they weighed chopped silver on scales?',
                       ['With wooden tokens', 'With hacksilver', 'With seashells only'],
                       1)]},
 'world-flags': {'facts': ["🇩🇰 Denmark's red-and-white flag, the Dannebrog, has been in continuous official use since "
                           'at least the 1300s — making it the oldest state national flag still flown today!',
                           "🔄 Paraguay's national flag has two different sides! The front displays the country's coat "
                           'of arms with a star, while the back shows a lion guarding a liberty cap.',
                           '📐 The study of flags, their symbols, and their history has a real scientific name: '
                           "vexillology — from the Latin word 'vexillum', meaning a Roman cavalry banner!",
                           '🇺🇸 The United States flag has changed 27 times since 1777! Whenever a new state joins, a '
                           'star is added on the following 4th of July, while the 13 stripes honour the original 13 '
                           'colonies.',
                           "🇧🇹 Bhutan's bright yellow-and-orange flag features Druk, the 'Thunder Dragon', gripping "
                           "precious jewels in its claws to stand for the nation's wealth and protection."],
                 'reveals': [('Why do the flags of Chad and Romania look nearly identical?',
                              'Both use vertical blue, yellow, and red stripes! Chad adopted its flag in 1959 while '
                              'Romania still had a communist emblem on its flag — when Romania removed the emblem in '
                              '1989, the two flags suddenly matched!'),
                             ('Why do the Nordic countries all share a sideways cross?',
                              "Denmark, Sweden, Norway, Finland, and Iceland all use the 'Nordic cross' — shifted "
                              "toward the flagpole — inspired by Denmark's medieval Dannebrog flag."),
                             ('What did flying a flag upside down mean at sea?',
                              'Historically, hoisting a national flag upside down on a ship or fort was an urgent '
                              "distress signal meaning 'We are in danger and need help!'")],
                 'deep_dive': [('The Five Rules of Great Flag Design',
                                'Vexillologists follow five classic principles for memorable flags: keep it simple '
                                'enough a child can draw it from memory, use meaningful symbols, stick to 2 or 3 basic '
                                'colours, avoid tiny text or complex seals, and make it distinct from other flags.'),
                               ('Why Flag Colours Stay Visible From Far Away',
                                "In traditional heraldry, the 'Rule of Tincture' avoids placing dark colours (red, "
                                "blue, green) directly on other dark colours, or light 'metals' (white, yellow) on "
                                'each other — high contrast lets sailors recognise a flag miles across smoky water!')],
                 'quiz': []},
 'inventors': {'facts': ['🚦 Garrett Morgan invented a three-position traffic signal in 1923 after witnessing a serious '
                         "crash — adding a crucial warning sign between 'stop' and 'go' so drivers had time to brake!",
                         "📡 1940s film star Hedy Lamarr also co-invented 'frequency hopping', a radio trick designed "
                         'to stop enemy ships from jamming torpedoes that later helped inspire Wi-Fi and Bluetooth!',
                         '🌧️ Mary Anderson invented windscreen wipers in 1903 after riding a New York streetcar in '
                         'freezing sleet and watching the driver lean out into the cold just to clear the glass by '
                         'hand.',
                         '🖨️ Around 1440, Johannes Gutenberg combined movable metal type, oil-based ink, and a screw '
                         'press in Germany — making books hundreds of times faster to print across Europe!',
                         '🧭 Long before Gutenberg, Chinese inventor Bi Sheng created movable clay type around 1040 CE, '
                         'and Chinese craftspeople had already invented paper, magnetic compasses, and gunpowder!'],
               'reveals': [('Who invented Velcro after taking his dog for a walk?',
                            'Swiss engineer George de Mestral in 1941! He looked at prickly burdock burrs stuck to his '
                            "trousers and his dog's fur under a microscope and copied their tiny hooks."),
                           ('How did Stephanie Kwolek discover bulletproof Kevlar?',
                            'In 1965 she was trying to make lightweight fibres for car tyres. One cloudy liquid '
                            'mixture looked odd instead of clear, yet when spun into thread it turned out five times '
                            'stronger than steel by weight!'),
                           ('What did Grace Hopper find inside an early computer in 1947?',
                            "A real moth trapped in a relay switch! Her team taped it into their logbook as the 'First "
                            "actual case of bug being found' — making the word 'debugging' famous forever.")],
               'deep_dive': [("Biomimicry: Copying Nature's Engineers",
                              "Engineers call nature-inspired design 'biomimicry'. Japanese engineer Eiji Nakatsu "
                              "fixed noisy Shinkansen bullet trains by shaping the train's nose like a kingfisher's "
                              'beak, which dives into water with almost zero splash!'),
                             ('How Frequency Hopping Stops Radio Jamming',
                              'Hedy Lamarr and composer George Antheil realised that if a transmitter and receiver '
                              'both jump rapidly across 88 secret radio frequencies in sync — like notes on a '
                              "player-piano roll — an enemy can't block the signal because they don't know which "
                              'channel comes next!')],
               'quiz': [('Which natural plant inspired George de Mestral to invent Velcro?',
                         ['Prickly burdock burrs', 'Dandelion seeds', 'Maple helicopters'],
                         0),
                        ("Which bird's beak inspired the quiet nose of Japan's Shinkansen bullet train?",
                         ['A kingfisher', 'An eagle', 'A penguin'],
                         0)]},
 'explorers': {'facts': ['🐪 Moroccan scholar Ibn Battuta set off from Tangier in 1325 at age 21 and travelled roughly '
                         '117,000 kilometres over 29 years across Africa, Europe, and Asia — three times further than '
                         'Marco Polo!',
                         '🌊 In 1960, Jacques Piccard and Don Walsh descended nearly 11 kilometres to the deepest spot '
                         "in Earth's oceans — the Challenger Deep — inside the thick steel bathyscaphe Trieste!",
                         '🏔️ In 1953, Tenzing Norgay and Edmund Hillary became the first climbers confirmed to reach '
                         'the summit of Mount Everest (8,849 metres), breathing bottled oxygen in freezing winds.',
                         "❄️ Roald Amundsen's expedition became the first to reach the South Pole in December 1911, "
                         'relying on Greenland sled dogs and cold-weather clothing styles learned from Arctic Inuit '
                         'communities.',
                         '🎈 In 1999, Bertrand Piccard and Brian Jones completed the first nonstop flight around the '
                         'world in a balloon — riding high-altitude jet stream winds in the Breitling Orbiter 3!'],
               'reveals': [("Why are ship speeds measured in 'knots'?",
                            "Sailors tossed a wooden 'chip log' tied to a knotted rope off the back of the ship and "
                            'counted how many knots slipped through their hands in 28 seconds!'),
                           ('Who was Admiral Zheng He?',
                            'A Chinese explorer in the early 1400s who led huge treasure fleets across the Indian '
                            'Ocean to India, Arabia, and East Africa decades before Columbus sailed.'),
                           ("Why did Magellan name the Pacific Ocean 'Pacific'?",
                            "He called it 'Mar Pacífico' — meaning 'Peaceful Sea' — because after surviving fierce "
                            'storms around the tip of South America, his ships sailed onto surprisingly calm waters!')],
               'deep_dive': [('Dead Reckoning vs Celestial Navigation',
                              "Before GPS satellites, navigators combined two tricks: 'dead reckoning' (estimating "
                              "position from compass heading, time, and speed in knots) and 'celestial navigation' "
                              '(measuring the angle between the horizon and the Sun or North Star with a sextant).'),
                             ('Why Polar Bears Never Meet Penguins in the Wild',
                              "Polar bears live only in the Arctic north — in fact, 'Arctic' comes from Greek 'arktos' "
                              "(bear, for the Great Bear constellation), while 'Antarctic' literally means 'opposite "
                              "the bear', where penguins live!")],
               'quiz': [("Why are ship speeds still measured in 'knots'?",
                         ['Sailors counted knots on a trailing rope to measure speed',
                          'Ropes held the compass steady',
                          'After Captain Knot'],
                         0),
                        ('Who travelled roughly 117,000 km across Africa, Europe, and Asia in the 1300s?',
                         ['Ibn Battuta', 'Roald Amundsen', 'Jacques Piccard'],
                         0)]},
 'math-games': {'facts': ["🪜 Pick ANY whole number above 1: if it's even, halve it; if it's odd, triple it and add 1. "
                          'Mathematicians have checked trillions of numbers and every one drops to 1 — yet nobody '
                          'knows how to prove it always works!',
                          '🎂 In a group of just 23 random people, there is better than a 50% chance that two share a '
                          'birthday — because 23 people form 253 different pairs to compare!',
                          "🌀 A 'magic square' is a number grid where every row, column, and diagonal adds up to the "
                          "exact same sum — China's Lo Shu magic square is over 2,000 years old!",
                          '🃏 Shuffle a 52-card deck well and that exact order has almost certainly NEVER existed '
                          'before in history — there are 52! (more than 8 followed by 67 zeros) possible arrangements!',
                          '⚡ Young Carl Friedrich Gauss amazed his teacher in the 1780s by adding 1 + 2 + 3 + ... + '
                          '100 in seconds: he paired 1+100, 2+99, ..., 50+51 to get 50 pairs of 101 = 5,050!'],
                'reveals': [('How does the 1089 magic number trick work?',
                             'Pick any 3-digit number whose first and last digits differ (like 521), reverse it (125), '
                             'subtract (521 − 125 = 396), then reverse and add (396 + 693) — you ALWAYS land on '
                             '1,089!'),
                            ("Why is 6,174 called Kaprekar's Constant?",
                             'Pick almost any 4-digit number (not four identical digits), subtract its digits sorted '
                             'smallest-to-largest from largest-to-smallest, and repeat. Within at most 7 rounds, you '
                             'ALWAYS hit 6,174!'),
                            ('How can you tell in 1 second if a giant number divides evenly by 9?',
                             'Add up all of its digits! If the digit sum divides by 9 (like 7 + 4 + 2 + 5 = 18), then '
                             'the whole number (7,425) divides evenly by 9 too!')],
                'deep_dive': [('The Pigeonhole Principle',
                               'If 10 pigeons squeeze into 9 pigeonholes, at least one hole MUST hold two or more '
                               'pigeons! That simple idea lets mathematicians prove surprising facts — like why at '
                               'least two people in a big city must have the exact same number of hairs on their '
                               'head.'),
                              ('Modular Arithmetic: Clock Maths',
                               "On a 12-hour clock, 9 hours after 5 o'clock isn't 14 o'clock — it wraps around to 2 "
                               "o'clock! Mathematicians write 5 + 9 ≡ 2 (mod 12), and this 'clock maths' powers ISBN "
                               'book check digits and modern internet encryption.')],
                'quiz': []},
 'memory-match': {'facts': ['🔢 Most humans can hold only about 4 to 7 separate items in working memory at once — which '
                            'is why phone numbers and postcodes are broken into short groups!',
                            '🧩 Grouping 12 digits like 1-9-6-9-2-0-2-6-1-0-6-6 into meaningful chunks like 1969, 2026, '
                            "and 1066 is called 'chunking', and it instantly multiplies what you can recall.",
                            "😴 Your brain doesn't finish filing new memories while you're awake — during deep sleep, "
                            "your hippocampus replays the day's patterns to lock them into long-term storage!",
                            '🍋 Scents trigger vivid memories faster than sights or sounds because smell signals travel '
                            "almost directly to the brain's emotion and memory centres.",
                            '🃏 Memory champions can memorise a shuffled 52-card deck in under 15 seconds by turning '
                            'every single card into a vivid cartoon character doing a wild action!'],
                  'reveals': [("What is the 'spacing effect' for learning?",
                               'Practising 10 minutes a day across 5 days beats cramming 50 minutes in one night! Each '
                               'time your brain works to pull back a fading memory, the neural pathway gets stronger.'),
                              ('How do memory athletes turn numbers into pictures?',
                               'Using systems like PAO (Person–Action–Object)! Every two-digit number stands for a '
                               'vivid image — turning a boring string like 14-88 into a weird mini movie that sticks '
                               'easily.'),
                              ('Why do we remember the first and last items on a list best?',
                               "Psychologists call it the 'serial position effect': early items get extra rehearsal "
                               'into long-term memory, while the last items are still sitting fresh in working '
                               'memory!')],
                  'deep_dive': [("Ebbinghaus's Forgetting Curve",
                                 'In the 1880s, psychologist Hermann Ebbinghaus tested himself on thousands of '
                                 'nonsense syllables and discovered memory drops steeply right after learning — unless '
                                 'you review right as it begins to fade, which flattens the curve each time!'),
                                ('Working Memory vs Long-Term Memory',
                                 "Think of working memory as your brain's tiny workbench (holding just a handful of "
                                 'items for seconds), while long-term memory is a vast library where sleep, '
                                 'self-testing, and story links store knowledge for years.')],
                  'quiz': []},
 'shapes-patterns': {'facts': ["⚽ A classic black-and-white football isn't a smooth sphere — it's a 'truncated "
                               "icosahedron' made from 12 pentagons and 20 hexagons stitched together so it inflates "
                               'round!',
                               '🌿 Look closely at a fern leaf or Romanesco broccoli: tiny branches look like miniature '
                               'copies of the whole plant! Mathematicians call these endlessly repeating shapes '
                               "'fractals'.",
                               "🌀 Take a strip of paper, give one end a half-twist, and tape the ends together: you've "
                               'built a Möbius strip — a wild 3D loop with only ONE side and ONE edge!',
                               '🔷 Only THREE regular polygons can tile a flat floor all by themselves with zero gaps '
                               'or overlaps: equilateral triangles, squares, and regular hexagons!',
                               '💎 For any solid shape with flat faces (like a cube, pyramid, or soccer-ball '
                               "polyhedron), Euler's formula always hits the same magic number: Vertices − Edges + "
                               'Faces = 2!'],
                     'reveals': [('What happens if you cut a Möbius strip straight down the middle?',
                                  'Instead of falling into two separate rings, it turns into ONE single loop twice as '
                                  'long with two twists! Try it with paper, tape, and scissors to see the surprise.'),
                                 ('Why are manhole covers usually round instead of square?',
                                  'A circle has the exact same width in every direction, so a round lid can NEVER fall '
                                  'diagonally down into its own hole — unlike a square lid!'),
                                 ('How many Platonic solids exist in geometry?',
                                  'Only five! They are the tetrahedron (4 triangles), cube (6 squares), octahedron (8 '
                                  'triangles), dodecahedron (12 pentagons), and icosahedron (20 triangles) — ancient '
                                  'Greeks proved no sixth regular 3D solid can exist.')],
                     'deep_dive': [('Penrose Tilings: Patterns That Never Repeat',
                                    'In the 1970s, mathematician Roger Penrose discovered pairs of tile shapes '
                                    "('kites' and 'darts') that cover an infinite floor with zero gaps — yet the "
                                    'pattern NEVER repeats itself identically anywhere, unlike ordinary wallpaper!'),
                                   ("Euler's Formula (V − E + F = 2) Check",
                                    'Test a cube: 8 corners (Vertices) − 12 edges + 6 faces = 2. Test a square '
                                    'pyramid: 5 corners − 8 edges + 5 faces = 2! Leonhard Euler proved this holds true '
                                    'for every convex polyhedron.')],
                     'quiz': [('How many sides does a twisted Möbius strip have?',
                               ['One side', 'Two sides', 'Three sides'],
                               0),
                              ('Which three regular polygons can tile a flat floor by themselves with no gaps?',
                               ['Pentagons, hexagons, and octagons',
                                'Triangles, squares, and hexagons',
                                'Circles, ovals, and stars'],
                               1)]},
 'riddles': {'facts': ["🦁 One of history's most famous riddles comes from Greek myth: the Sphinx asked what walks on "
                       'four legs in the morning, two at noon, and three in the evening — a human (baby, adult, and '
                       'elder with a cane)!',
                       '📖 The Exeter Book, copied in England over 1,000 years ago, preserves more than 90 poetic Old '
                       'English riddles describing everyday things like onions, anchors, and shields.',
                       "🧙\u200d♂️ In J.R.R. Tolkien's 'The Hobbit', Bilbo Baggins and Gollum duel in a riddle contest "
                       'in the dark — inspired directly by Old Norse riddles from Viking sagas!',
                       '🔀 Many clever riddles rely on homonyms — words that sound or spell alike with two totally '
                       "different meanings, like 'bark' on a tree versus a dog's 'bark'.",
                       "⚖️ In ancient times, riddles weren't just party games — kings, poets, and scholars held riddle "
                       'contests to test quick thinking and wisdom!',
                       "💡 Psychologists found that solving 'aha!' riddles trains your brain to pause, ignore your "
                       'first obvious guess, and spot hidden connections.'],
             'reveals': [('The more you take away from me, the bigger I grow. What am I?',
                          'A hole! Every scoop of dirt you dig out makes the hole even larger.'),
                         ('I have cities without houses, mountains without trees, and water without fish. What am I?',
                          'A map! Everything is drawn on paper, with zero real buildings or waves.'),
                         ('What has a head and a tail, is brown or silver, and has no legs?',
                          'A coin! You can flip heads or tails, yet it never walks anywhere on its own.')],
             'deep_dive': [("Why 'Cognitive Fixation' Tricks Your Brain",
                            "Riddles exploit 'functional fixedness': when you hear a word like 'keys' or 'head', your "
                            'brain jumps straight to the most common meaning. The secret to cracking tough riddles is '
                            'listing every alternate meaning of each clue word!'),
                           ('Kenning Poetry: Viking Mini-Riddles',
                            "Old Norse poets hid tiny riddles inside two-word nicknames called 'kennings' — calling "
                            "the ocean 'whale-road', a ship 'wave-steed', and the sun 'sky-candle'. Every poem became "
                            'a puzzle for listeners to decode!')],
             'quiz': [('The more you take away from it, the bigger it grows. What is it?',
                       ['A snowball', 'A hole', 'A balloon'],
                       1),
                      ('What has cities without houses, mountains without trees, and water without fish?',
                       ['A map', 'A desert', 'A cloud'],
                       0)]},
 'measuring': {'facts': ["🔭 Astronomers measure distances across our solar system in 'Astronomical Units' (AU) — 1 AU "
                         'is the average distance from Earth to the Sun, roughly 150 million kilometres!',
                         "🌡️ Anders Celsius originally set 0° as water's boiling point and 100° as its freezing point "
                         'in 1742 — other scientists flipped his thermometer scale right side up a few years later!',
                         '🚀 In 1999, NASA lost a $125 million Mars orbiter because one engineering team sent thruster '
                         'force in imperial pound-seconds while the navigation team expected metric newton-seconds!',
                         "⏱️ Atomic clocks don't tick with gears or pendulums — they count 9,192,631,770 natural "
                         'vibrations of caesium atoms every single second, losing less than a second over millions of '
                         'years!',
                         '⚖️ For 130 years until 2019, the official definition of 1 kilogram was an actual '
                         "platinum-iridium metal cylinder locked under glass jars in France — nicknamed 'Le Grand K'!"],
               'reveals': [('Why are metric prefixes like kilo, centi, and milli so fast to convert?',
                            "Everything runs on powers of 10! 'Kilo' means 1,000, 'centi' means 1/100th, and 'milli' "
                            'means 1/1,000th — so converting just shifts the decimal point!'),
                           ('How do scientists weigh something tiny like a single atom?',
                            'With a mass spectrometer! They turn atoms into charged ions and bend their path through a '
                            'magnetic field — heavier atoms curve less than lighter ones, revealing their mass.'),
                           ('What is absolute zero?',
                            'The coldest possible temperature in the universe: −273.15°C (0 Kelvin), where atoms have '
                            'their absolute minimum thermal energy and barely jiggle at all.')],
               'deep_dive': [('The 2019 SI Redefinition: No More Metal Weights',
                              "In 2019, scientists retired the physical metal kilogram 'Le Grand K' forever! Today all "
                              'seven base SI units (metre, second, kilogram, ampere, kelvin, mole, candela) are '
                              "defined using unchanging constants of nature like the speed of light and Planck's "
                              'constant.'),
                             ('Dimensional Analysis: Catching Maths Bugs',
                              "Scientists check formulas using 'dimensional analysis' — keeping units attached to "
                              'numbers like algebra! If your speed calculation spits out metres × seconds instead of '
                              'metres ÷ seconds, you instantly spot an error in your equation.')],
               'quiz': [('What happened in 1999 when two teams mixed up metric and imperial units on a Mars mission?',
                         ['The spacecraft flew twice as fast',
                          'NASA lost the Mars Climate Orbiter',
                          'Astronauts landed on the wrong moon'],
                         1),
                        ('What did the official 1 kilogram standard used to be until 2019?',
                         ['A litre of frozen ice',
                          'A platinum-iridium metal cylinder in France',
                          'A gold coin in London'],
                         1)]},
 'ancient-greece': {'facts': ["📐 Euclid's textbook 'Elements', written around 300 BCE in Alexandria, explained "
                              'geometry with step-by-step proofs so clearly that students still learned from it over '
                              '2,000 years later!',
                              '🔺 Pythagoras and his followers championed the famous right-triangle rule (a² + b² = '
                              "c²), yet were stunned when it led to 'irrational' numbers like √2 that cannot be "
                              'written as fractions!',
                              '🏺 Athenian citizens voted directly on laws — and once a year could scratch a '
                              "politician's name onto broken pottery shards called 'ostraka' to banish them for 10 "
                              "years ('ostracism')!",
                              "🪝 During the siege of Syracuse, Archimedes built giant cranes ('iron claws') and "
                              'catapults that held off Roman warships for years — and modern X-rays recently revealed '
                              'his lost maths hidden under medieval prayers!',
                              '🎭 Greek potters signed their clay vases and painted scenes of school lessons, music '
                              'teachers, dolphins, and Olympic footraces right around the sides.'],
                    'reveals': [("What was the 'Claw of Archimedes'?",
                                 "A giant crane-like hook hanging over Syracuse's sea walls that snagged the front of "
                                 'attacking Roman ships, lifted them out of the sea, and dropped them crashing back '
                                 'down!'),
                                ('Did ancient Greeks actually run the 42 km marathon?',
                                 'Not as an ancient race! The 42.195 km marathon was invented for the 1896 modern '
                                 'Olympics, inspired by the legend of messenger Pheidippides running from Marathon to '
                                 'Athens in 490 BCE.'),
                                ('How did Greek actors switch characters in huge stone theatres?',
                                 'They wore big painted masks with wide mouths that helped project their voices, and '
                                 'swapped masks backstage so just three actors could play every character in a show!')],
                    'deep_dive': [('How Archimedes Trapped Pi With Polygons',
                                   'With zero calculators, Archimedes squeezed a circle between a 96-sided polygon '
                                   'inside it and a 96-sided polygon outside it — proving pi lies between 3 + 10/71 '
                                   'and 3 + 1/7 (about 3.1408 to 3.1429)!'),
                                  ('Why Irrational Numbers Shocked Ancient Greece',
                                   'Pythagoreans believed every length in nature could be written as a tidy ratio of '
                                   'whole numbers. Proving that the diagonal of a 1×1 square (√2) can NEVER equal any '
                                   'fraction broke their rulebook and launched mathematical proof by contradiction!')],
                    'quiz': [('What did Athenians scratch names onto when voting to banish someone for 10 years?',
                              ['Broken pottery shards called ostraka', 'Marble statues', 'Olive leaves'],
                              0),
                             ('How did Archimedes calculate an accurate range for pi?',
                              ['By trapping a circle between 96-sided polygons',
                               'By measuring chariot wheels',
                               'By weighing water'],
                              0)]},
 'world-war-codebreakers': {'facts': ['👩\u200d💻 Over three-quarters of the 9,000+ people working at Bletchley Park '
                                      'were women — including cryptanalysts like Joan Clarke and Wrens who ran the '
                                      'Bombe and Colossus machines in strict secrecy!',
                                      '🪞 One built-in quirk of the German Enigma machine helped crack it: because its '
                                      "electrical current bounced back through a 'reflector', a letter could NEVER "
                                      "encrypt as itself — 'A' could never become 'A'!",
                                      '🇵🇱 Years before Bletchley Park, Polish mathematicians Marian Rejewski, Jerzy '
                                      'Różycki, and Henryk Zygalski broke early Enigma codes in the 1930s and shared '
                                      'their breakthrough with the Allies in 1939!',
                                      "📰 In 1942, Britain's Daily Telegraph newspaper ran a secret crossword contest "
                                      'to spot talented thinkers for Bletchley Park — solvers who finished in under 12 '
                                      'minutes got invited to an interview!',
                                      '📦 Navajo Code Talkers carried zero codebooks into battle — they memorised over '
                                      '400 Navajo code words and spelled extra names with a phonetic alphabet so '
                                      'messages took seconds instead of half an hour!'],
                            'reveals': [('Why were German weather reports a huge gift to codebreakers?',
                                         'Weather ships broadcast daily forecasts at set times using predictable words '
                                         "like 'Wetterbericht', giving codebreakers 'cribs' (known plain words) to "
                                         'line up against scrambled Enigma messages!'),
                                        ("What is a 'one-time pad' cipher?",
                                         'A mathematically unbreakable cipher when used properly! Each letter shifts '
                                         'by a truly random key written on a sheet used just ONCE and destroyed — '
                                         'without that sheet, every message of the same length looks equally '
                                         'possible.'),
                                        ('How did Bletchley Park keep its secret for 30 years?',
                                         'Codebreakers signed the Official Secrets Act and told even their families '
                                         'they worked boring office jobs — many husbands, wives, and children had no '
                                         'idea until the 1970s!')],
                            'deep_dive': [("Why 'No Letter Encrypts to Itself' Broke Enigma",
                                           "If a codebreaker suspected the word 'WETTER' hid inside an intercepted "
                                           "Enigma message, they could slide 'WETTER' across the ciphertext and "
                                           'instantly cross out any position where W lined up with W, E with E, or T '
                                           'with T — eliminating millions of wrong guesses!'),
                                          ("Marian Rejewski's Permutation Group Breakthrough",
                                           'In 1932, Polish mathematician Marian Rejewski used abstract algebra '
                                           '(permutation group theory) to deduce the hidden internal wiring of '
                                           "Enigma's rotating wheels purely from intercepted messages — one of the "
                                           'greatest mathematical feats in history!')],
                            'quiz': []},
 'feelings': {'facts': ['🧠 Your brain has a tiny almond-shaped alarm bell called the amygdala — when you feel scared '
                        'or overwhelmed, it rings fast to protect you before your thinking brain even catches up!',
                        "🌡️ Psychologists call the sweet spot between 'too bored' and 'too overwhelmed' your 'window "
                        "of tolerance' — that's the calm zone where your brain learns and plays best.",
                        '🎧 Listening to slow, steady music at around 60 beats per minute can gently nudge your heart '
                        'rate and breathing to slow down too.',
                        '✍️ Writing or drawing about a worry for just a few minutes frees up working memory in your '
                        'brain, making it easier to focus on schoolwork or games.',
                        '🐢 Just like turtles tuck into their shells to reset, taking a sensory break in a quiet, dim '
                        'space helps calm an overloaded nervous system.'],
              'reveals': [('Why does your heart pound and your face get hot when you feel embarrassed or angry?',
                           "Your body's fight-or-flight system releases a quick burst of adrenaline, sending extra "
                           "blood to your muscles and skin so you're ready for action — even if the 'danger' is just a "
                           'tricky moment!'),
                          ('Can you feel two opposite feelings at the exact same time?',
                           "Yes! Psychologists call this 'mixed emotions' — like feeling both excited AND nervous "
                           'before your first day at a new club or before going on stage.')],
              'deep_dive': [('The Hand Model of the Brain',
                             'Neuroscientist Dr. Dan Siegel explains big feelings using your hand: tuck your thumb '
                             "inside your palm (that's your emotional amygdala) and fold your fingers over it (that's "
                             "your prefrontal cortex, the wise problem-solver). When you get super upset, you 'flip "
                             "your lid' — your fingers fly open, and calming down helps fold them back over!"),
                            ('Why Cold Water Calms a Racing Heart',
                             'Splashing cool water on your cheeks and forehead triggers the mammalian dive reflex! '
                             'Sensors in your face send a signal along the vagus nerve that naturally slows your '
                             'heartbeat and shifts your nervous system out of panic mode.')],
              'quiz': [('Which almond-shaped part of the brain acts like an emotional alarm bell?',
                        ['The amygdala', 'The cerebellum', 'The eardrum'],
                        0),
                       ('What does splashing cool water on your face trigger to slow a racing heart?',
                        ['The mammalian dive reflex', 'Box breathing', 'A growth spurt'],
                        0)]},
 'empathy': {'facts': ["🎭 Psychologists divide empathy into two superpowers: 'cognitive empathy' (figuring out what "
                       "someone thinks) and 'affective empathy' (feeling an echo of their feelings).",
                       '🐘 Elephants show remarkable empathy — when one elephant in a herd is stressed, others walk '
                       'over, touch it gently with their trunks, and make soft rumbling sounds.',
                       '👁️ Humans are the only primates with bright white sclera around our irises, making it super '
                       'easy to spot exactly where someone else is looking and what they care about!',
                       '🐭 Even lab rats show helping behaviour — in famous experiments, rats learned to open a trapped '
                       "cage-mate's door and even shared chocolate chips with them!",
                       "🌍 Different cultures teach different 'display rules' for emotions — for example, bowing, eye "
                       'contact, or how loudly people laugh can mean different things around the world.'],
             'reveals': [('How can you practise empathy when you disagree with someone?',
                          "Try the 'steel-man' trick: before answering, repeat their point back in the fairest, "
                          "kindest way you can until they say, 'Yes, that's what I mean!'"),
                         ('Why do newborn babies cry when they hear another baby crying?',
                          "Scientists call this 'emotional contagion' — humans are born wired to tune into other "
                          "people's distress, which is the earliest seed of empathy!")],
             'deep_dive': [('Cognitive vs. Affective Empathy in the Brain',
                            "Brain scans show that understanding someone's perspective ('cognitive empathy') uses "
                            'networks near the prefrontal cortex and temporal lobes, while sharing their pain '
                            "('affective empathy') lights up emotional hubs like the anterior insula. Both circuits "
                            'work together when you comfort a friend!'),
                           ('The Cooperative Eye Hypothesis',
                            "Unlike chimps or gorillas, whose eyes have dark sclera that hide where they're glancing, "
                            'humans evolved wide white sclera. Scientists think this evolved so team members could '
                            "silently follow each other's gaze during hunting, sharing, and communication!")],
             'quiz': [('Why does the white part (sclera) of human eyes help with empathy and teamwork?',
                       ['It makes it easy to see where someone is looking',
                        'It helps us see in total darkness',
                        'It blocks bright sunlight'],
                       0),
                      ("What is 'cognitive empathy'?",
                       ['Understanding what someone else is thinking or experiencing',
                        'Forgetting your own name',
                        "Copying someone's homework"],
                       0)]},
 'teamwork': {'facts': ["🐟 Huge schools of sardines swirl into giant shimmering 'bait balls' — thousands of fish "
                        'moving like one super-organism to confuse hungry predators!',
                        '🏥 Airline pilots and hospital surgery teams use short spoken checklists together before '
                        'starting — just naming who does what cuts mistakes dramatically!',
                        '🎶 In an orchestra, over 80 musicians play different instruments without a single boss yelling '
                        "orders — they stay locked together by watching the conductor's silent baton and listening to "
                        'each other.',
                        "🧩 Studies of problem-solving groups found that the smartest teams aren't the ones with the "
                        "highest test scores — they're the teams where everyone gets equal turns to speak!",
                        '🪸 Coral reefs are built by teamwork between tiny coral animals and microscopic algae called '
                        'zooxanthellae — the algae make food from sunlight while the coral gives them a safe home!'],
              'reveals': [('Why does taking turns talking make a team smarter?',
                           'When one person hogs the mic, great ideas from quieter teammates never get heard! Sharing '
                           "air time lets the whole group combine everyone's different clues."),
                          ("What is 'division of labour' in a team?",
                           'Instead of everybody doing the exact same job at once, teammates split up roles — like one '
                           'person sketching, one researching, and one building — so the whole project moves faster '
                           'and better.')],
              'deep_dive': [('Collective Intelligence: What Makes a Group Smart?',
                             'In 2010, researchers at MIT and Carnegie Mellon tested hundreds of teams on puzzles and '
                             "brainstorming. They discovered a group's 'collective intelligence' didn't depend on "
                             "having one genius — it depended on social sensitivity (reading teammates' cues) and "
                             'equal turn-taking in conversation!'),
                            ('Emergence: How Starlings Dance Without a Leader',
                             'When thousands of starlings swoop in giant twisting clouds called murmurations, there is '
                             'no lead bird! Each bird simply follows three local rules — match your closest '
                             "neighbours' speed, steer toward them, and don't bump — and dazzling teamwork emerges "
                             'automatically.')],
              'quiz': [('In MIT and Carnegie Mellon studies, what made problem-solving teams perform best?',
                        ['Taking equal turns to speak and listening to cues',
                         'Having only one person talk the entire time',
                         'Working in complete silence without sharing ideas'],
                        0),
                       ('How do thousands of starlings coordinate giant swirling murmurations?',
                        ['Each bird follows simple rules based on its nearest neighbours',
                         'A single leader bird shouts directions from the front',
                         'They follow painted arrows on the ground'],
                        0)]},
 'transport': {'facts': ["🛞 The earliest wheels weren't used for carts at all — archaeologists found 5,500-year-old "
                         "potter's wheels in Mesopotamia, and people added axles for wagons a few centuries later!",
                         "🚇 London's Underground ('the Tube') opened in 1863 as the world's first underground "
                         'passenger railway — and its earliest trains actually puffed steam underground!',
                         '🛶 Ancient Polynesian navigators sailed thousands of kilometres across the open Pacific Ocean '
                         'in double-hulled canoes using only stars, ocean swells, and bird flight paths — no compass '
                         'needed!',
                         "🔋 Modern electric trains use 'regenerative braking': when the train slows down, its motors "
                         'run in reverse like generators and send electricity back into the power lines!',
                         '🚁 Unlike aeroplanes that need long runways, helicopters create lift by spinning wing-shaped '
                         'rotor blades in a circle — letting them hover in place or land on tiny mountain ledges.'],
               'reveals': [('Why are train wheels slightly cone-shaped instead of flat cylinders?',
                            'That clever tapered shape lets the outer wheel ride on a wider part of the cone during a '
                            'curve, so the pair of rigid wheels naturally steers around bends without grinding!'),
                           ('How do giant cargo ships made of heavy steel float on water?',
                            "Even though solid steel sinks, a ship's hollow hull traps lots of air, making its overall "
                            'average density lighter than water — it pushes aside a weight of water equal to its own '
                            'weight!')],
               'deep_dive': [('The Physics of Conical Train Wheels',
                              "A train's left and right wheels are locked onto a single solid axle, so they must spin "
                              'at the exact same speed — tricky on a curve where the outer rail is longer! Engineers '
                              'solved this with conical wheels: as the axle shifts slightly outward in a turn, the '
                              'outer wheel rolls on a larger radius and covers more distance per spin.'),
                             ('Regenerative Braking: Turning Motion Back Into Power',
                              'A regular car brake wastes kinetic energy as heat in brake pads. Electric trains and '
                              'EVs flip their electric motors into generators during braking: the spinning wheels push '
                              'magnets past copper coils, creating resistance that slows the vehicle while recharging '
                              'the battery or power grid!')],
               'quiz': [("What is 'regenerative braking' in electric trains and cars?",
                         ["Turning the vehicle's motion back into electricity as it slows down",
                          'Adding extra rubber tyres to the roof',
                          'Using parachutes instead of brake pads'],
                         0),
                        ('Why did ancient Polynesian voyagers succeed across the Pacific without magnetic compasses?',
                         ['They navigated by stars, ocean swells, and seabirds',
                          'They followed underwater railway tracks',
                          'They used GPS satellites'],
                         0)]},
 'australia': {'facts': ['🦫 The platypus is one of only five living species of egg-laying mammals (monotremes) — and '
                         'it hunts underwater with its eyes shut using electroreceptors in its duck-like bill!',
                         "🏖️ K'gari (Fraser Island) off Queensland's coast is the largest sand island in the world — "
                         'over 120 kilometres long, yet tall rainforests grow right out of its sand dunes!',
                         "🪸 Stretching over 2,300 kilometres along Queensland's coast, the Great Barrier Reef is the "
                         'largest coral reef system on Earth and is even visible from space!',
                         '🪃 Traditional returning boomerangs have curved, wing-shaped arms called airfoils — spinning '
                         'them creates uneven lift and gyroscopic precession so they curve gracefully back to the '
                         'thrower!',
                         "🇦🇺 Canberra was chosen as Australia's capital city in 1908 as a peaceful compromise because "
                         'Sydney and Melbourne both wanted the honour!'],
               'reveals': [('Why do wombats produce cube-shaped poo?!',
                            "Scientists discovered a wombat's intestines have stretchy and stiff sections that squeeze "
                            'food into neat little cubes — and wombats stack them on rocks and logs as sturdy '
                            "territory markers that won't roll away!"),
                           ("What is the 'Dingo Fence' and why is it so long?",
                            'Built in the 1880s and stretching around 5,600 kilometres across southern Australia, it '
                            'is one of the longest structures in the world — originally built to protect sheep flocks '
                            'from wild dingoes.')],
               'deep_dive': [('How a Returning Boomerang Flies in a Circle',
                              'Each arm of a boomerang is shaped like a mini aeroplane wing! As it spins forward, the '
                              'top arm moves faster through the air than the bottom arm, generating extra lift on one '
                              'side. Because a spinning object resists tilting straight over — a physics effect called '
                              'gyroscopic precession — that uneven lift gently turns the boomerang in a smooth '
                              'horizontal loop.'),
                             ('Island Evolution: Why Australia Has So Many Marsupials',
                              'Tens of millions of years ago, Australia broke away from the supercontinent Gondwana '
                              'and drifted into isolation. While placental mammals dominated most other continents, '
                              "Australia's marsupials (whose tiny babies finish growing inside a pouch) evolved to "
                              'fill almost every role — from tree-dwelling koalas to hopping kangaroos!')],
               'quiz': [('How does a platypus find prey underwater with its eyes, ears, and nostrils closed?',
                         ['It senses tiny electrical signals with its bill',
                          'It shines a glowing light from its tail',
                          'It uses echolocation clicks like a bat'],
                         0),
                        ("Why was Canberra chosen to be Australia's capital city?",
                         ['As a compromise between Sydney and Melbourne',
                          'Because it has the tallest mountain in the world',
                          'Because it was the very first town built in Australia'],
                         0)]},
 'jobs': {'facts': ['🏗️ Civil engineers design the bridges, tunnels, dams, and clean water pipes we use every day — '
                    'making sure a heavy bridge can handle wind, earthquakes, and thousands of cars at once!',
                    '🎙️ Foley artists create everyday sound effects for movies and cartoons in a studio — like '
                    'snapping celery stalks for crunching footsteps or flapping leather gloves for bird wings!',
                    '🐕 Guide-dog trainers spend months teaching puppies calm focus around busy traffic and crowds so '
                    'they can safely partner with people who are blind or have low vision.',
                    '🌦️ Meteorologists gather readings from weather balloons, radar, and satellites to forecast storms '
                    'days ahead — helping farmers, pilots, and towns stay safe.',
                    '🏛️ Museum conservators are part artist, part chemist: they use microscopes and gentle swabs to '
                    'clean and repair ancient paintings, pottery, and dinosaur fossils without harming them!'],
          'reveals': [('What does an urban planner do?',
                       'They design how whole neighbourhoods fit together — deciding where parks, bike lanes, schools, '
                       'bus stops, and shops should go so cities stay safe, green, and easy to get around.'),
                      ('Why do many modern jobs require teamwork between completely different experts?',
                       'Building something like a video game or a hospital needs coders, artists, writers, engineers, '
                       'and doctors working side by side — each person brings a puzzle piece nobody else has!')],
          'deep_dive': [('Foley Art: The Secret Science of Movie Sounds',
                         'Named after sound pioneer Jack Foley in the 1920s, Foley artists record live sound effects '
                         'while watching silent movie scenes! Real microphones often miss soft rustles or make punches '
                         'sound dull, so artists invent clever stand-ins — like squishing cornstarch in a bag for '
                         'footsteps in fresh snow.'),
                        ('How Weather Satellites See Storms Before They Arrive',
                         "Geostationary weather satellites orbit 35,786 kilometres above Earth's equator, matching "
                         "Earth's spin so they hover over the exact same region 24/7. Meteorologists combine their "
                         'infrared heat maps with Doppler radar (which measures raindrop motion) to track hurricanes '
                         'and thunderstorms in real time.')],
          'quiz': [("What is a Foley artist's job in movie-making?",
                    ['Creating custom sound effects in a studio to match on-screen action',
                     'Painting giant billboards outside cinemas',
                     'Designing costumes for astronauts'],
                    0),
                   ('Which specialist uses chemistry and microscopes to repair ancient artefacts without damaging '
                    'them?',
                    ['A museum conservator', 'A meteorologist', 'An air-traffic controller'],
                    0)]},
 'kindness': {'facts': ['🔬 Harvard researchers found that spending even a small amount of money or effort on someone '
                        'else boosts happiness more than spending the exact same amount on yourself!',
                        '🦇 Vampire bats actually practise kindness too — well-fed bats share food with hungry '
                        'roost-mates who had an unlucky night, and bats remember who helped them!',
                        '💌 Writing a quick thank-you note takes just a few minutes, yet studies show people almost '
                        'always underestimate how deeply thrilled the reader will feel!',
                        "🍄 Underground mycorrhizal fungi connect forest tree roots in a 'wood wide web', helping trees "
                        'trade water, minerals, and carbon signals with neighbours!',
                        '😊 Even a brief friendly chat with a stranger crossing paths can lower loneliness — in '
                        'experiments, people who chatted with a barista felt noticeably happier than those who rushed '
                        'silently.'],
              'reveals': [("What is 'upstream reciprocity' — or paying it forward?",
                           'When someone does something kind for you, it lifts your mood and inspires you to do '
                           'something kind for a third person — creating a chain reaction that can ripple across '
                           'dozens of people!'),
                          ('Why do people sometimes hold back from giving a compliment?',
                           'We often worry our compliment might sound awkward, even though research proves people feel '
                           "genuinely brightened and never think it's weird when it's sincere!")],
              'deep_dive': [("The 'Prosocial' Ripple Effect in Networks",
                             'Social scientists James Fowler and Nicholas Christakis studied cooperation games and '
                             'discovered that generosity can spread up to three degrees of separation! When one person '
                             'acts kindly, the recipient passes it along, inspiring people the original helper has '
                             'never even met.'),
                            ('Why Humans Evolved to Cooperate',
                             "Early humans couldn't outrun lions or take down mammoths alone. Anthropologists note "
                             'that sharing food, caring for injured group members, and teaching skills helped whole '
                             "communities survive harsh winters — making kindness one of humanity's greatest survival "
                             'tools.')],
              'quiz': [('What happens in social experiments when people share a friendly chat with a shop worker or '
                        'neighbour instead of rushing silently?',
                        ['Both people tend to report feeling happier and more connected',
                         'Everyone gets stuck in traffic',
                         'People immediately forget their own names'],
                        0),
                       ("What does 'paying it forward' mean?",
                        ['Passing on kindness you received by helping someone else',
                         'Paying extra money at a library',
                         'Walking backwards down a hallway'],
                        0)]},
 'emotions': {'facts': ["🔭 Feeling 'awe' — like staring at a starry night sky, a towering waterfall, or giant "
                        'dinosaurs — actually makes people feel less stressed and more generous toward others!',
                        "🎨 People with rich 'emotional granularity' don't just say 'I feel bad' — they spot exact "
                        "words like 'disappointed', 'restless', or 'left out', which helps them solve the problem "
                        'faster!',
                        '🫀 Scientists mapped where emotions show up in the body: happiness feels warm from head to '
                        'toe, anger heats up your chest and hands, and sadness often feels heavy around the chest and '
                        'throat.',
                        '🎶 Minor chords in music often sound sad or mysterious to listeners because their sound '
                        'frequencies clash slightly more and mimic the softer, falling pitch of a sighing voice!',
                        '⏳ A pure burst of an emotional stress chemical in your bloodstream actually washes through in '
                        'about 90 seconds — after that, only replaying upset thoughts keeps the storm going.'],
              'reveals': [('Why do we sometimes cry happy tears at weddings, graduations, or sweet movie endings?',
                           "Psychologists call it a 'dimorphous expression' — when a positive feeling gets so huge and "
                           'overwhelming, your body releases the pressure valve with tears to help bring you back into '
                           'balance!'),
                          ("What is 'nostalgia' and why does it feel both happy and a tiny bit sad?",
                           'Nostalgia is a warm, bittersweet longing for treasured memories — like missing last '
                           "summer's camp. Studies show it actually boosts your mood and reminds you that you "
                           'belong!')],
              'deep_dive': [('Emotional Granularity: Why Bigger Feeling Vocabularies Help',
                             'Neuroscientist Lisa Feldman Barrett found that people who distinguish between '
                             "fine-grained emotions — telling 'frustrated' apart from 'anxious' or 'exhausted' — "
                             'bounce back from stress faster. Precise words give your brain a sharper map of what you '
                             'actually need right now!'),
                            ('Bodily Maps of Emotion Across Cultures',
                             'In a 2014 study of over 700 volunteers across Finland, Sweden, and Taiwan, people '
                             'coloured silhouettes showing where emotions felt stronger or weaker. Remarkably, '
                             'participants across different cultures drew almost identical heatmaps — proving our '
                             'bodies share a universal emotional language!')],
              'quiz': [("What is 'emotional granularity'?",
                        ['Using specific, accurate words to tell different feelings apart',
                         'Drawing pictures of grains of sand',
                         'Trying never to show any facial expressions'],
                        0),
                       ("According to psychologists, why do people sometimes cry 'happy tears'?",
                        ['Tears act as a pressure valve when positive feelings become huge',
                         'Because their eyes ran out of blink juice',
                         'Because happy music always hurts the ears'],
                        0)]},
 'recycling': {'facts': ['🥫 Aluminium can be recycled over and over forever without losing quality — and recycling it '
                         'uses around 95% less energy than mining and smelting brand-new aluminium from bauxite ore!',
                         '📱 Old phones and tablets contain tiny specks of gold, silver, and copper — one tonne of '
                         'recycled smartphones holds dozens of times more gold than a tonne of raw gold ore!',
                         '🧲 At a giant recycling sorting centre (called a MRF), powerful spinning magnets yank steel '
                         'cans right off the conveyor belt, while optical cameras blast air jets to sort plastic '
                         'bottles by colour!',
                         '🍂 Composting kitchen scraps turns banana peels and dead leaves into rich dark soil thanks to '
                         'billions of hungry microbes, fungi, and earthworms — cutting methane gas from landfills!',
                         '📄 Paper fibres get slightly shorter every time paper is pulped and flattened again, so a '
                         'sheet of paper can typically be recycled about 5 to 7 times before becoming cardboard or '
                         'tissue.'],
               'reveals': [("What is 'wishcycling', and why can it actually cause trouble?",
                            "Wishcycling is tossing something into the recycling bin hoping it's recyclable — like a "
                            'greasy pizza box or tangled garden hose. One contaminated item can jam sorting machines '
                            'or ruin a whole bale of clean paper!'),
                           ("Why do the '3 Rs' put Reduce and Reuse BEFORE Recycle?",
                            'Recycling still takes trucks, factories, and energy! Simply using less stuff (Reduce) or '
                            'using a sturdy bottle again (Reuse) saves far more resources from the very start.')],
               'deep_dive': [('Inside a MRF: How Machines Sort Your Recycling',
                              'At a Materials Recovery Facility, a single mixed stream gets sorted by clever physics! '
                              'Disc screens bounce flat cardboard over spinning stars while heavy glass drops down; '
                              "magnets grab iron and steel; 'eddy current' rotors induce magnetic fields that fling "
                              "non-magnetic aluminium cans sideways; and near-infrared lasers read each plastic's "
                              'chemical fingerprint in milliseconds!'),
                             ('Closed-Loop vs. Downcycling',
                              "In 'closed-loop' recycling, an aluminium can becomes another aluminium can "
                              "indefinitely. Many plastics, however, undergo 'downcycling': melting plastic shortens "
                              'its polymer chains, turning a rigid bottle into lower-strength fleece fibres or park '
                              'benches that eventually cannot be recycled again.')],
               'quiz': [('About how much energy does recycling aluminium save compared with making brand-new aluminium '
                         'from raw ore?',
                         ['Around 95% less energy', 'About 5% less energy', 'Zero energy saved'],
                         0),
                        ("What is 'wishcycling'?",
                         ['Putting non-recyclable items in the recycling bin hoping they can be recycled',
                          'Riding a bicycle to a wishing well',
                          'Painting old glass bottles blue'],
                         0)]},
 'holidays': {'facts': ['🌱 Nowruz — celebrated by over 300 million people across Iran, Central Asia, and beyond — '
                        'marks the New Year on the exact moment of the spring equinox in March!',
                        '🕯️ During Hanukkah, families light one extra candle each night on an eight-branched menorah '
                        '(plus a ninth helper candle called the shamash) and spin four-sided dreidels!',
                        '🌼 In Mexico, Día de los Muertos (Day of the Dead) is a joyful celebration on November 1–2 '
                        'where families decorate colourful altars called ofrendas with marigold petals and favourite '
                        'foods to honour loved ones!',
                        '🌕 Mid-Autumn Festival in East Asia celebrates the brightest full moon of the harvest season '
                        'with glowing lanterns and sweet mooncakes shared among family and friends.',
                        '🪁 Every January 14, the sky over Gujarat in India fills with thousands of colourful kites for '
                        "Uttarayan — celebrating the sun's northward journey and longer, warmer days ahead!"],
              'reveals': [('Why do some holidays like Ramadan, Easter, and Lunar New Year move to different dates each '
                           'year?',
                           'While our everyday Gregorian calendar follows the Sun, many cultural holidays follow the '
                           "Moon's 29.5-day cycles (a lunar calendar) or combine Sun and Moon cycles (lunisolar), so "
                           'their dates shift on wall calendars!'),
                          ('What is the Winter Solstice, and why did so many ancient holidays form around December?',
                           'The December solstice is the shortest day and longest night of the year in the Northern '
                           'Hemisphere. Ancient peoples threw warm feasts with evergreens and candles to celebrate the '
                           'turning point when daylight starts growing again!')],
              'deep_dive': [('Solar, Lunar, and Lunisolar Calendars',
                             'Earth takes ~365.24 days to orbit the Sun, while 12 lunar months equal only ~354 days — '
                             'an 11-day gap! Purely lunar calendars like the Islamic Hijri calendar drift earlier by '
                             '11 days each solar year, whereas lunisolar calendars (Hebrew and Chinese) add a whole '
                             "extra 'leap month' every few years to keep festivals aligned with the seasons."),
                            ('Why Light Is a Universal Festival Symbol',
                             "From Diwali's clay diyas and Hanukkah's menorah to Sweden's St. Lucia candle crowns and "
                             "China's Lantern Festival, cultures on every continent share light traditions. "
                             'Anthropologists note that gathering around flames and lanterns during dark winter nights '
                             'or full moons creates warmth, safety, and shared community focus.')],
              'quiz': [('Which New Year festival begins on the exact day of the March spring equinox?',
                        ['Nowruz', 'Thanksgiving', 'Hanami'],
                        0),
                       ('Why do lunar holidays shift to different dates on a standard wall calendar each year?',
                        ['Twelve lunar moon cycles are about 11 days shorter than one solar year',
                         'The Moon stops orbiting Earth in February',
                         'People pick a random weekend every autumn'],
                        0)]},
 'art': {'facts': ['💎 For centuries, the richest ultramarine blue paint cost more per gram than gold because artists '
                   'had to crush rare blue lapis lazuli stones mined thousands of kilometres away in Afghanistan!',
                   "👁️ Renaissance artists unlocked 3D depth on flat paper using 'linear perspective' — drawing "
                   "parallel railway tracks or tiles so they meet at one distant 'vanishing point' on the horizon.",
                   '✂️ When French artist Henri Matisse became too ill to stand at an easel in his later years, he '
                   "invented 'painting with scissors' — cutting vibrant paper shapes into joyful giant collages!",
                   "🌀 Famous artist Katsushika Hokusai created 'The Great Wave off Kanagawa' when he was around 70 "
                   'years old — using wooden printing blocks carved in reverse and pressed onto paper!',
                   '🟡 Your eyes mix tiny dots of colour automatically! Pointillist painter Georges Seurat placed '
                   "thousands of pure red, blue, and yellow dots side by side so viewers' brains blended them from "
                   'afar.'],
         'reveals': [('Why do red, yellow, and blue look different when you mix paint versus mixing coloured light?',
                      'Paint absorbs light (subtractive mixing: mix all paints and you get muddy dark brown), while '
                      'screens and spotlights add light together (additive mixing: red + green + blue light make pure '
                      'white!).'),
                     ("What is the 'rule of thirds' that photographers and painters use?",
                      'Imagine dividing your page into a 3×3 tic-tac-toe grid. Placing your main subject along one of '
                      'the lines or intersections — instead of dead centre — instantly makes a picture feel lively and '
                      'balanced!')],
         'deep_dive': [('Subtractive Paint vs. Additive Screen Light',
                        'When you mix cyan, magenta, and yellow ink (CMYK), each pigment traps different wavelengths '
                        'of light until almost none bounce back to your eye. Digital screens do the opposite using '
                        'tiny RGB (red, green, blue) sub-pixels that shine light straight at your cone cells — adding '
                        'wavelengths together to create millions of bright colours!'),
                       ("Brunelleschi's Vanishing Point Revolution",
                        'Around 1415 in Florence, architect Filippo Brunelleschi used a mirror and a painted panel of '
                        'a building to demonstrate linear perspective mathematically. By shrinking objects '
                        'proportionally toward one horizon point, flat paintings suddenly looked like open windows '
                        'into real 3D space!')],
         'quiz': [('Which rare blue stone was crushed for centuries to make expensive ultramarine paint?',
                   ['Lapis lazuli', 'Limestone', 'Obsidian'],
                   0),
                  ('What colour do you get when you mix red, green, and blue beams of LIGHT together on a screen?',
                   ['White', 'Muddy brown', 'Pitch black'],
                   0)]},
 'music': {'facts': ['🦴 The oldest known musical instruments ever found are bone and mammoth-ivory flutes over 40,000 '
                     'years old — discovered in caves in southern Germany!',
                     '🎻 Why do wooden violins sound so rich? Their curved hollow body acts like a wooden loudspeaker, '
                     'vibrating along with the strings to amplify tiny whispers into concert-hall sound!',
                     '👂 Sound travels through air at about 343 metres per second — which is why at a big stadium, you '
                     'can see a drummer hit a bass drum a split second BEFORE you hear the boom!',
                     '🎹 Almost every lullaby, folk tune, and stadium chant around the world uses the five-note '
                     "'pentatonic scale' — play just the black keys on a piano and you'll hear how naturally "
                     'harmonious it sounds!',
                     '🎙️ An earworm — a song that gets stuck looping in your head — happens when your auditory cortex '
                     'keeps replaying a catchy, predictable hook like a mental tape loop!'],
           'reveals': [('Why does a trumpet sound completely different from a flute even when both play the exact same '
                        'note?',
                        "Because of 'timbre' (tone colour)! Every instrument plays a main pitch plus a unique recipe "
                        "of higher 'overtones' vibrating at the same time — giving each instrument its own sonic "
                        'fingerprint.'),
                       ('How can a singer shatter a glass cup with just their voice?',
                        'Every glass has a natural resonant frequency — tap it to hear it! If a very loud voice sings '
                        'that exact matching pitch without wavering, sound waves pump energy into the glass until it '
                        'bends too far and cracks.')],
           'deep_dive': [('Timbre and Overtones: Why Instruments Have Unique Voices',
                          "When a guitar string vibrates, it doesn't just wobble in one big arc (the fundamental "
                          'frequency) — it also vibrates in halves, thirds, and fourths at the same time! Those extra '
                          "'harmonics' or overtones blend together in different strengths, which is why a clarinet, "
                          'violin, and human voice playing Middle C sound wonderfully distinct.'),
                         ('The Physics of Standing Waves in Pipes',
                          'Flutes, clarinets, and organ pipes make notes using trapped air columns! Shorter pipes trap '
                          'shorter sound waves that vibrate faster (higher pitch), while longer pipes hold longer '
                          'waves that vibrate slower (lower pitch). Opening finger holes effectively shortens the pipe '
                          'on the fly!')],
           'quiz': []},
 'legends': {'facts': ['🦴 Ancient travellers spotting beaked Protoceratops dinosaur fossils in Central Asian deserts '
                       'may have inspired legends of lion-bodied, eagle-beaked griffins!',
                       '🐴 In Greek mythology, the winged horse Pegasus stamped his hoof on Mount Helicon, creating a '
                       'magical spring that inspired poets and musicians!',
                       '🏔️ Stories of giant furry mountain creatures like the Himalayan Yeti and North American '
                       'Sasquatch share striking echoes with rare sightings of bears walking briefly on two hind legs!',
                       "🦊 In Japanese folklore, 'kitsune' are clever shape-shifting foxes that grow extra tails as "
                       'they gain wisdom — reaching up to nine tails after centuries of life!',
                       '🐺 Norse mythology tells of Fenrir, a colossal wolf, and Jörmungandr, a sea serpent so enormous '
                       'it coiled all the way around the world and bit its own tail!'],
             'reveals': [('How did fossilised elephant skulls inspire legends of one-eyed Cyclops giants?',
                          "An elephant skull has a huge central hole right in the middle of the forehead — that's "
                          'actually where its trunk attached, not an eye socket! Ancient Mediterranean sailors finding '
                          'these skulls on islands thought they belonged to giant one-eyed monsters.'),
                         ("What is 'folklore' and how do legends change over hundreds of years?",
                          'Folklore is the collection of traditional stories passed mouth-to-mouth before printing '
                          'existed. Just like a giant game of telephone, each storyteller adds local animals, scary '
                          'weather, or clever twists!')],
             'deep_dive': [('Geomythology: Reading History Hidden Inside Legends',
                            "Scientists called 'geomythologists' study myths to uncover real ancient disasters! For "
                            'example, vivid stories of angry sky monsters, vanished islands, or lakes suddenly turning '
                            'deadly often preserve eyewitness memories of real volcanic eruptions, tsunamis, or meteor '
                            'impacts passed down for millennia.'),
                           ('Why Trickster Figures Appear in Folklore Everywhere',
                            'From Anansi the spider in West Africa and Raven in the Pacific Northwest to Loki in Norse '
                            "myths and Coyote in North America, cultures everywhere love clever 'tricksters'. "
                            'Anthropologists think trickster tales let communities safely laugh at rule-breakers while '
                            'teaching clever problem-solving!')],
             'quiz': [('Which real animal skull has a giant central trunk opening that may have inspired legends of '
                       'one-eyed Cyclops giants?',
                       ['An ancient dwarf elephant skull', 'A dolphin skull', 'A giraffe skull'],
                       0),
                      ("In Japanese folklore, what special feature do wise 'kitsune' foxes grow over the centuries?",
                       ['Up to nine tails', 'Metallic wings', 'Twelve antlers'],
                       0)]},
 'wordplay': {'facts': ["🔤 A 'pangram' is a sentence that uses every single letter of the alphabet at least once — "
                        "like 'The quick brown fox jumps over the lazy dog' (35 letters) or the super-short 'Sphinx of "
                        "black quartz, judge my vow' (29 letters)!",
                        "🪞 An 'ambigram' is clever graphic wordplay designed so a word looks identical — or transforms "
                        'into a brand-new word — when you flip the page upside down!',
                        "🐝 A 'spoonerism' accidentally swaps the starting sounds of two words for silly results — like "
                        "saying 'tease my ears' instead of 'ease my tears', named after Oxford professor William "
                        'Spooner!',
                        "📚 Author Ernest Vincent Wright wrote an entire 50,000-word novel called 'Gadsby' in 1939 "
                        "without using the letter 'E' even once — a huge puzzle style called a 'lipogram'!",
                        "🔁 'Contranyms' are mischievous words that act as their own opposites depending on context — "
                        "for example, 'dust' can mean adding fine sugar to a cake OR wiping dust off a shelf!"],
              'reveals': [("What is an 'anagram', and what's a famous clever one?",
                           'An anagram rearranges every single letter of one word or phrase into another — like '
                           "turning 'LISTEN' into 'SILENT', or 'ASTRONOMER' into 'MOON STARER'!"),
                          ("Why do tongue twisters like 'She sells seashells' trip up your mouth so easily?",
                           "Tongue twisters cram nearly identical mouth shapes (like 's' and 'sh') right next to each "
                           "other, causing your brain's speech planner to accidentally blend their timing signals!")],
              'deep_dive': [('Garden-Path Sentences: When Your Brain Misreads Halfway Through',
                             "Linguists love 'garden-path sentences' like 'The old man the boat' or 'The horse raced "
                             "past the barn fell'. Your brain guesses the first grammar structure ('old man' = noun), "
                             "then hits the end and has to slam on the brakes and re-read 'man' as a verb meaning 'to "
                             "crew'!"),
                            ('Malapropisms & Eggcorns: How Mistakes Invent New Phrases',
                             "Mixing up similar-sounding words creates funny 'malapropisms' (like saying 'for all "
                             "intensive purposes' instead of 'for all intents and purposes'). When a misheard phrase "
                             "actually makes quirky logical sense — like 'acorn' becoming 'eggcorn' — linguists call "
                             'it an eggcorn!')],
              'quiz': [('What do linguists call a story or sentence written completely without using a chosen letter, '
                        "like the letter 'E'?",
                        ['A lipogram', 'A palindrome', 'A spoonerism'],
                        0),
                       ('Which pair of words is a true anagram (using the exact same letters rearranged)?',
                        ['LISTEN and SILENT', 'HAPPY and SAD', 'CAT and DOGHOUSE'],
                        0)]},
 'how-things-made': {'facts': ["✏️ A wooden pencil doesn't contain any lead at all! The 'lead' is actually a mixture "
                               'of graphite (pure carbon) and clay baked in a kiln at over 1,000°C — the more clay, '
                               'the harder the pencil.',
                               '📱 A single smartphone contains more than 60 different elements from the Periodic Table '
                               '— including gold, copper, lithium, silicon, and tiny amounts of rare-earth metals that '
                               'make the screen glow and the speaker vibrate!',
                               '🥫 Recycling just one aluminium drinks can saves enough electricity to run a laptop or '
                               'TV for about 3 hours, and an old can can be melted down and back on a shop shelf as a '
                               'brand-new can in roughly 60 days!',
                               '👕 Before a cotton T-shirt reaches your wardrobe, its cotton fibres are spun into yarn, '
                               'knitted at thousands of loops per minute, dyed, and stitched — using roughly 2,700 '
                               'litres of water from farm to finished shirt!',
                               '🧱 Red clay bricks get their colour and rock-hard strength inside giant tunnel kilns '
                               'heated to around 1,000°C, where extreme heat fuses clay grains together permanently '
                               'through a process called vitrification!'],
                     'reveals': [('How do factories make smooth chocolate bars instead of gritty cocoa paste?',
                                  'Giant machines called conches knead and warm the chocolate mixture for hours or '
                                  'even days! This coats every tiny sugar and cocoa particle in cocoa butter and '
                                  'drives off sour acids until it melts smoothly on your tongue.'),
                                 ('How are perfectly round glass marbles made by the millions?',
                                  'Molten glass at over 1,000°C drops through metal shears into spinning spiral '
                                  'rollers. As the glowing blobs roll down the grooved metal cylinders, they cool into '
                                  'smooth, shiny spheres!')],
                     'deep_dive': [('Silicon Chips: From Beach Sand to Microprocessors',
                                    'Computer chips start as ultra-pure silicon refined from quartz sand until fewer '
                                    'than 1 atom in a billion is an impurity! Engineers grow it into a giant crystal '
                                    'cylinder, slice it into mirror-flat wafers, and use ultraviolet light '
                                    '(photolithography) to etch billions of microscopic circuits onto it.'),
                                   ('Injection Moulding: How Identical Plastic Parts Are Born',
                                    'Ever wonder how millions of identical bricks, bottle caps, or toy parts are made? '
                                    'Plastic pellets are melted and squirted at high pressure into precision steel '
                                    'moulds, cooled in seconds, and popped out — a process called injection '
                                    'moulding.')],
                     'quiz': [("What is actually inside the 'lead' of a modern wooden pencil?",
                               ['A baked mix of graphite and clay', 'Melted metallic lead', 'Compressed black chalk'],
                               0),
                              ('About how many different elements from the Periodic Table are inside a smartphone?',
                               ['Over 60 elements', 'Only 3 elements', 'Exactly 12 elements'],
                               0)]},
 'time-calendars': {'facts': ["⚛️ The world's most accurate atomic clocks measure time using vibrating caesium-133 "
                              "atoms — they tick 9,192,631,770 times every single second and wouldn't drift by one "
                              'full second in over 100 million years!',
                              '🗓️ Ever wonder why September, October, November, and December look like the Latin '
                              'numbers 7, 8, 9, and 10? In the early Roman 10-month calendar starting in March, they '
                              'really WERE the 7th, 8th, 9th, and 10th months!',
                              '🏺 Before mechanical clocks existed, people measured time with water clocks called '
                              'clepsydras, marked burning candles, and hourglasses — ancient Greek courts even used '
                              'water clocks to limit how long speakers could talk!',
                              '🦖 During the Age of Dinosaurs around 70 million years ago, Earth spun faster, so a day '
                              "lasted only about 23.5 hours — meaning a dinosaur's year had roughly 372 days instead "
                              'of 365!',
                              '🛰️ Because GPS satellites orbit high above Earth where gravity is weaker and fly at '
                              '14,000 km/h, their atomic clocks tick about 38 microseconds faster per day than ground '
                              'clocks — engineers must correct them or GPS maps would drift by 11 km daily!'],
                    'reveals': [("Why isn't the year 2100 a leap year even though 2100 divides evenly by 4?",
                                 "Earth's orbit actually takes about 365.2422 days, not 365.25! Adding a leap day "
                                 'every 4 years slightly over-corrects, so the Gregorian rule skips leap years on '
                                 'century years (like 1900 and 2100) UNLESS they divide evenly by 400 (like 2000)!'),
                                ("What is a 'leap second'?",
                                 "Because Earth's spin wobbles slightly from ocean tides, earthquakes, and shifting "
                                 'ice, timekeepers occasionally insert 1 extra second into official atomic clocks at '
                                 'midnight (23:59:60!) so clock time stays lined up with the Sun.')],
                    'deep_dive': [('The Antikythera Mechanism: An Ancient Calendar Computer',
                                   'Divers in 1901 found a 2,100-year-old corroded bronze box in a Greek shipwreck. '
                                   'Inside were more than 30 interlocking precision gears that calculated Sun and Moon '
                                   'positions, eclipses, and even the 4-year cycle of the ancient Olympic Games!'),
                                  ('How Pendulums Changed Timekeeping Forever',
                                   'In 1583, teenager Galileo Galilei noticed a swinging cathedral lamp took the same '
                                   'time per swing regardless of how wide it swung. Christiaan Huygens used this in '
                                   '1656 to build the first pendulum clock, shrinking daily errors from 15 minutes '
                                   'down to about 15 seconds!')],
                    'quiz': [('Why is the year 2100 NOT a leap year under the Gregorian calendar?',
                              ['Century years skip leap day unless divisible by 400',
                               'The Sun stops orbiting that year',
                               'Leap years only happen in odd centuries'],
                              0),
                             ('Why do September through December sound like the Latin numbers 7 to 10?',
                              ['Early Roman calendars began in March with 10 months',
                               "Romans couldn't count past 10",
                               'They were named after 4 planets'],
                              0)]},
 'minecraft-science': {'facts': ['💚 Real emerald crystals get their vivid green colour from tiny traces of chromium or '
                                 'vanadium trapped inside a mineral called beryl — without those impurities, the exact '
                                 'same crystal is completely colourless!',
                                 '⚡ In Minecraft, lightning leaves sand untouched, but in real life a lightning bolt '
                                 'heats sand past 1,800°C and fuses it into hollow glass tubes called fulgurites — '
                                 'literally fossilized lightning!',
                                 "🍄 Mushroom Islands seem fantastical, yet real fungi are nature's master recyclers — "
                                 'the largest known living organism on Earth is an underground honey fungus network in '
                                 'Oregon spanning nearly 10 square kilometres!',
                                 '🧭 Lodestones in Minecraft let compasses point home, and real lodestone is naturally '
                                 'magnetized magnetite rock — ancient explorers discovered magnetism thanks to '
                                 'lightning strikes magnetizing iron-rich rocks!',
                                 '🟣 Amethyst geodes really exist in nature! Real amethyst is purple quartz that grows '
                                 'inside hollow gas bubbles in cooling volcanic lava when mineral-rich water slowly '
                                 'crystallizes over thousands of years.'],
                       'reveals': [('Could you actually breathe underwater in a trapped air pocket like in Minecraft?',
                                    'In real life, an upside-down diving bell or submerged dome CAN trap a breathable '
                                    'air pocket underwater because water pressure holds the air inside — as long as '
                                    'the open side faces straight down!'),
                                   ('Do any real-world minerals glow in dark caves like Redstone or Glowstone?',
                                    "Real rocks don't contain Redstone, of course, but many real minerals DO glow! "
                                    'Fluorescent minerals like fluorite and calcite absorb invisible ultraviolet light '
                                    'and emit bright neon greens, blues, and pinks.')],
                       'deep_dive': [('Perlin Noise: The Math That Builds Every Minecraft World',
                                      "Minecraft doesn't store its huge worlds on disk before you explore them — it "
                                      "generates mountains, rivers, and caves on the fly using 'Perlin noise', a "
                                      'smooth mathematical randomness invented by Ken Perlin in 1983! The same world '
                                      'seed always produces the exact same terrain.'),
                                     ("Why Real Lava Doesn't Flow Like Water",
                                      'In Minecraft, lava just moves slower than water, but real magma viscosity '
                                      'depends on silica chains! Basalt lava (low silica) flows quickly like syrup in '
                                      'Hawaii, while rhyolite magma (high silica) is sticky like peanut butter and '
                                      'traps gas until volcanoes erupt explosively.')],
                       'quiz': [("What are 'fulgurites' in real-world geology?",
                                 ['Hollow glass tubes formed when lightning melts sand',
                                  'Purple crystals found in caves',
                                  'Frozen lava bubbles in the ocean'],
                                 0),
                                ('What mathematical technique lets Minecraft generate identical landscapes from the '
                                 'same world seed?',
                                 ['Perlin noise', 'Roman numerals', 'Binary division'],
                                 0)]},
 'lego-engineering': {'facts': ['🧱 The hollow tubes underneath every LEGO brick — patented in 1958 — create '
                                "'three-point clutch power' by pinching the studs from multiple sides so tall towers "
                                'lock together firmly instead of sliding apart!',
                                '🏎️ In 2018, LEGO engineers built a full-size, drivable Bugatti Chiron from over 1 '
                                'million LEGO Technic pieces — powered by 2,304 tiny LEGO Power Functions motors, it '
                                'actually drove on a real test track at over 20 km/h!',
                                '🌉 Real suspension bridges and LEGO bridges both battle two opposite forces at once: '
                                'TENSION (pulling cables tight) and COMPRESSION (squishing pillars down into the '
                                'ground).',
                                '🚙 A LEGO Technic differential gear works just like the clever gearbox inside real '
                                'cars — it lets the outside wheel spin faster than the inside wheel when turning a '
                                "corner so the tyres don't skid!",
                                '🏭 Modern LEGO factories run around the clock using automated robots and precision '
                                'steel moulds to make tens of billions of bricks each year — with strict optical '
                                'sensors checking pieces down to thousandths of a millimetre!'],
                      'reveals': [('Why do LEGO bricks click so firmly when you press them together?',
                                   'Because the studs on top are a tiny fraction of a millimetre wider than the space '
                                   "between the tubes underneath! That deliberate tight 'interference fit' creates "
                                   'elastic friction that holds bricks steady until you pull them apart.'),
                                  ('How does a LEGO Technic worm gear stop heavy crane loads from slipping backwards?',
                                   'A worm gear looks like a spinning screw pushing a toothed wheel. The screw can '
                                   'easily turn the wheel, but the wheel cannot push the screw backwards because of '
                                   'friction — making it a built-in safety brake!')],
                      'deep_dive': [('Cantilevers: Building Out Into Thin Air',
                                     'How can a LEGO bridge or skyscraper balcony stick out sideways without a pillar '
                                     'underneath? Engineers call it a cantilever: by weighting or anchoring the back '
                                     'end heavier than the overhanging front, the centre of mass stays safely over the '
                                     'support base!'),
                                    ('Compound Gear Trains (Multiplying Ratios)',
                                     'Instead of jumping straight from an 8-tooth gear to a huge 40-tooth gear, you '
                                     'can chain three 1:3 gear pairs together on shared axles: 3 × 3 × 3 = 27× turning '
                                     'force (torque) inside a tiny compact Technic frame!')],
                      'quiz': []},
 'chemistry-lab': {'facts': ["🎆 When fireworks burst into vivid colours, you're watching electrons jump! Heating metal "
                             'salts excites electrons, and as they drop back down they emit specific light '
                             'wavelengths: strontium glows red, copper glows blue, and barium glows green.',
                             '⚡ A real lightning bolt heats the air around it to roughly 30,000°C — five times hotter '
                             'than the surface of the Sun — snapping oxygen molecules apart so they recombine into '
                             'sharp-smelling O₃ gas called ozone!',
                             "🧬 Catalysts are chemistry's master matchmakers: they speed up chemical reactions "
                             'dramatically by lowering the energy barrier needed to start, yet emerge completely '
                             'unchanged at the end so they can work over and over!',
                             '🫧 Elephant toothpaste foam erupts because a catalyst (like yeast or potassium iodide) '
                             'rapidly breaks hydrogen peroxide (H₂O₂) into water and oxygen gas — while dish soap '
                             'traps the rushing oxygen in thousands of warm bubbles!',
                             "🌟 Glow sticks shine using 'chemiluminescence': snapping the plastic tube breaks a tiny "
                             'glass vial inside, mixing two liquids that excite dye molecules into glowing brightly '
                             'for hours without producing heat!'],
                   'reveals': [('What is the difference between a physical change and a chemical reaction?',
                                'In a physical change (like melting ice or dissolving sugar), the molecules stay the '
                                'same and can usually be reversed. In a chemical reaction (like baking a cake or '
                                'rusting iron), atoms break old bonds and rearrange into brand-new substances!'),
                               ('Why does slicing an onion make your eyes water?',
                                'Cutting onion cells lets enzymes react with sulfur compounds to release an airborne '
                                'gas. When that gas reaches your eyes, it forms a tiny trace of mild acid that '
                                'triggers tear glands to wash it away!')],
                   'deep_dive': [('States of Matter Beyond Solid, Liquid, and Gas',
                                  'Heat a gas high enough and electrons break free from atoms, creating PLASMA — the '
                                  'glowing stuff inside stars, lightning, and neon signs! Cool certain atoms down near '
                                  'absolute zero (-273.15°C) and they merge into a Bose-Einstein Condensate, behaving '
                                  'like one giant quantum super-atom.'),
                                 ('Polymer Chains: From Slime to Kevlar',
                                  'Polymers are giant chain molecules built by linking thousands of identical small '
                                  'molecules (monomers) end-to-end. Mixing PVA glue with borate ions cross-links '
                                  'polymer chains into stretchy slime, while tightly aligned polymer chains create '
                                  'bulletproof Kevlar!')],
                   'quiz': []},
 'periodic-elements': {'facts': ['☀️ Helium (He, #2) is the ONLY element discovered in space BEFORE it was found on '
                                 'Earth! Astronomers spotted its bright yellow spectral fingerprint in sunlight during '
                                 'an 1868 solar eclipse — 27 years before chemists isolated it on Earth.',
                                 '🧪 Phosphorus (P, #15) was discovered in 1669 by German alchemist Hennig Brand while '
                                 'boiling down thousands of litres of human urine hoping to make gold — instead, he '
                                 'got a waxy element that glowed eerily in the dark!',
                                 '🧲 Only three elements on the entire Periodic Table are strongly magnetic at room '
                                 'temperature: Iron (Fe, #26), Cobalt (Co, #27), and Nickel (Ni, #28) — and they sit '
                                 'right next to each other in Row 4!',
                                 '💍 Platinum (Pt, #78) is so rare and unreactive that all the platinum ever mined in '
                                 'human history could fit inside an average living room, yet tiny coatings of it power '
                                 'catalytic converters that clean car exhaust!',
                                 '🔋 Lithium (Li, #3) is the lightest solid metal on Earth — it is literally less dense '
                                 'than water and even floats on oil, which is why lightweight rechargeable batteries '
                                 'in phones and electric cars rely on it!'],
                       'reveals': [('Why is the Periodic Table shaped like a castle with gaps instead of a plain '
                                    'rectangle?',
                                    'Every new row adds a fresh shell of electrons. Elements stacked in the same '
                                    'vertical column share the same number of outer electrons, so they act like '
                                    'chemical cousins with matching reactions!'),
                                   ('Which element was named after a living scientist — and which after Pluto?',
                                    'Oganesson (#118) was named in 2016 in honour of nuclear physicist Yuri Oganessian '
                                    'while he was alive! And Plutonium (#94) was named after Pluto, following Uranium '
                                    '(#92, Uranus) and Neptunium (#93, Neptune).')],
                       'deep_dive': [('Spectroscopy: Reading Starlight Barcodes',
                                      'Every element absorbs and emits unique wavelengths of light like a fingerprint '
                                      'barcode. By splitting starlight through a prism, astronomers can tell that a '
                                      'star 10 billion light-years away contains hydrogen, helium, and iron without '
                                      'ever touching it!'),
                                     ('Radioactive Half-Life: Atomic Clocks Inside Rocks',
                                      'Unstable isotopes like Uranium-238 decay at an exact statistical rate: after '
                                      "one 'half-life' (4.47 billion years for U-238), half the atoms have transformed "
                                      'into Lead. Measuring the uranium-to-lead ratio tells geologists Earth is about '
                                      '4.54 billion years old!')],
                       'quiz': [("Which element was discovered in the Sun's light during an eclipse before anyone "
                                 'found it on Earth?',
                                 ['Helium', 'Oxygen', 'Neon'],
                                 0),
                                ('Which three elements sit side-by-side as the only strongly magnetic elements at room '
                                 'temperature?',
                                 ['Iron, Cobalt, and Nickel',
                                  'Gold, Silver, and Copper',
                                  'Sodium, Potassium, and Lithium'],
                                 0)]},
 'redstone-logic': {'facts': ['🔁 To remember a single 1 or 0 even after a button is released, circuits use a '
                              "'flip-flop' (SR latch): two cross-coupled gates feed their outputs back into each "
                              "other's inputs so the bit stays locked in memory!",
                              '⏱️ Inside every computer CPU, a crystal clock ticks billions of times per second (3 GHz '
                              '= 3 billion ticks per second!) so millions of logic gates march in lockstep instead of '
                              'tripping over each other.',
                              '🔤 Computers store text using number codes like ASCII and Unicode — in ASCII, capital '
                              "'A' is 65 (01000001 in binary), 'B' is 66, and every emoji is simply a larger binary "
                              'number!',
                              '🎨 Every pixel on your screen mixes Red, Green, and Blue (RGB) light using three 8-bit '
                              'numbers (0–255 each) — giving 256 × 256 × 256 = 16,777,216 possible colours from pure '
                              'binary!',
                              '➕ A Full Adder upgrades a Half Adder by adding THREE bits at once (A + B + a Carry-In '
                              'bit from the column to its right), letting chains of adders calculate huge 64-bit '
                              'numbers in a single clock tick!'],
                    'reveals': [("What is De Morgan's Law, and why do Redstone builders love it?",
                                 'Mathematician Augustus De Morgan proved that NOT(A AND B) equals (NOT A) OR (NOT B)! '
                                 'In Minecraft, that means you can replace bulky AND gates with simple inverted '
                                 'Redstone torches feeding into one wire!'),
                                ('How do computers represent negative numbers using only 0s and 1s?',
                                 "Using 'Two's Complement'! The leftmost bit carries a negative value (for example "
                                 '-128 in an 8-bit number), which lets the exact same adder hardware perform both '
                                 'addition and subtraction seamlessly!')],
                    'deep_dive': [('Finite State Machines: How Automatic Doors & Boss AI Think',
                                   'A Finite State Machine (FSM) combines memory flip-flops with logic gates so a '
                                   'system chooses what to do based on BOTH current inputs AND its past state — just '
                                   'like a vending machine remembering how many coins you already inserted!'),
                                  ("Hexadecimal: The Programmer's Shortcut for Binary",
                                   'Writing 32 ones and zeros is exhausting, so programmers group 4 binary bits into '
                                   "one 'nibble' using base-16 (0–9 then A–F). That's why colour codes look like "
                                   '#FF8800 instead of 111111111000100000000000!')],
                    'quiz': []},
 'black-holes-quantum': {'facts': ['🌊 When two black holes spiral together and collide, they ripple the fabric of '
                                   'space-time itself — in 2015, the LIGO observatory detected gravitational waves '
                                   'that stretched laser arms by less than one-thousandth the width of a proton!',
                                   '🍩 In 2022, the Event Horizon Telescope unveiled the first direct portrait of '
                                   'Sagittarius A*, the supermassive black hole at the heart of our Milky Way — '
                                   'glowing like a fiery orange ring 26,000 light-years away!',
                                   "🐱 In quantum mechanics, particles exist in 'superposition' — a mathematical blend "
                                   'of multiple possible states at once — until a measurement interacts with them. '
                                   'Erwin Schrödinger invented his famous thought-experiment cat to show how strange '
                                   'that seems!',
                                   '🧱 Quantum tunnelling sounds like a video-game glitch: subatomic particles can '
                                   "occasionally pass straight through an energy barrier they shouldn't have enough "
                                   "energy to cross — without it, the Sun couldn't fuse hydrogen to shine!",
                                   "📏 Heisenberg's Uncertainty Principle proves nature has a built-in limit on "
                                   "precision: the more accurately you pin down a tiny particle's exact position, the "
                                   'less certain you can ever be about its momentum!'],
                         'reveals': [('If black holes trap all light, why do telescope pictures show a bright glowing '
                                      'ring around them?',
                                      'The black hole itself is pitch dark inside the event horizon. What glows '
                                      "brightly is its 'accretion disk' — a swirling superheated whirlpool of gas and "
                                      'dust rubbing together at near light-speed right outside the edge!'),
                                     ('Could a real wormhole exist in space?',
                                      "Einstein's equations allow mathematical shortcuts connecting two regions of "
                                      'space-time, called wormholes — but physicists calculate they would snap shut '
                                      "instantly unless propped open by 'exotic matter' with negative energy, which "
                                      'has never been observed.')],
                         'deep_dive': [('The Schwarzschild Radius: Shrinking Earth Into a Black Hole',
                                        "If you could crush ALL of Earth's mass (6 sextillion tonnes!) into a ball "
                                        'just 9 millimetres in radius — smaller than a marble — surface gravity would '
                                        'become so extreme that escape velocity reaches the speed of light, turning '
                                        'Earth into a black hole!'),
                                       ('Quantum Computers and Qubits',
                                        "Classical bits are strictly 0 or 1, whereas a quantum bit ('qubit') uses "
                                        'superposition to hold a combination of 0 and 1 at the same time — allowing '
                                        'quantum algorithms to tackle certain huge math and chemistry puzzles far '
                                        'faster than ordinary chips.')],
                         'quiz': [('How did the LIGO observatory make history in 2015?',
                                   ['It detected gravitational waves from two colliding black holes',
                                    'It landed a probe inside a black hole',
                                    'It built the first wormhole'],
                                   0),
                                  ('Roughly how small would you have to squeeze the entire Earth to turn it into a '
                                   'black hole?',
                                   ['About the size of a marble (9 mm radius)',
                                    'About the size of the Moon',
                                    'About the size of a school bus'],
                                   0)]},
 'wild-random-facts': {'facts': ['🐙 An octopus has THREE hearts, NINE brains (one central brain plus a mini-brain '
                                 'controlling each arm!), and bright BLUE copper-based blood instead of red iron-based '
                                 'blood!',
                                 "🍓 Strawberries aren't technically berries in botany — yet bananas, watermelons, and "
                                 'pumpkins ARE! Botanists define a true berry as a fleshy fruit produced from a single '
                                 'flower ovary with seeds embedded inside.',
                                 '🪐 A single day on Venus (one full spin) takes 243 Earth days, which is LONGER than '
                                 "Venus's entire 225-day year around the Sun — and Venus spins backwards compared to "
                                 'almost every other planet!',
                                 '❄️ Every snowflake starts around a tiny speck of dust or pollen inside a freezing '
                                 'cloud, and grows six-sided arms because water molecules lock together in hexagonal '
                                 '120° crystal patterns!',
                                 '🦐 The peacock mantis shrimp punches its club-like claws at over 80 km/h — fast '
                                 'enough to create underwater cavitation bubbles that collapse with a flash of light '
                                 "and temperatures briefly hotter than the Sun's surface!"],
                       'reveals': [('Why is the sky blue at noon, yet fiery red and orange at sunset?',
                                    'Sunlight holds every rainbow colour, and air molecules scatter short blue '
                                    'wavelengths sideways across the sky (Rayleigh scattering). At sunset, sunlight '
                                    'travels through far more air, scattering away the blue and leaving reds and '
                                    'oranges!'),
                                   ('How can a tiny flea jump more than 100 times its own body length?',
                                    'Instead of relying only on muscle speed, fleas wind up a springy rubber-like '
                                    'protein called resilin inside their legs like a catapult and release all that '
                                    'stored elastic energy in under a millisecond!')],
                       'deep_dive': [('The Birthday Paradox: Why 23 People Beat 365 Days',
                                      'How many people need to be in a room for a better than 50% chance two share a '
                                      'birthday? Not 183 — just 23! Because you compare EVERY pair of people (23 × 22 '
                                      '÷ 2 = 253 pairs!), not just matches with one person.'),
                                     ('Supercooled Water: Liquid Below Freezing',
                                      'Ultra-pure, still water in a smooth bottle can stay liquid below 0°C (down to '
                                      "around -40°C in labs!) if there's no dust speck or scratch for an ice crystal "
                                      'to start on — tap the bottle once and the whole thing flashes into slush!')],
                       'quiz': [('How many hearts does an octopus have?',
                                 ['Three hearts', 'One heart', 'Eight hearts'],
                                 0),
                                ('In a room of randomly chosen people, how many do you need for a >50% chance that two '
                                 'share a birthday?',
                                 ['Just 23 people', '183 people', '366 people'],
                                 0)]},
 'medieval-inventions': {'facts': ['🏛️ Medieval Gothic builders invented flying buttresses — stone arches propped '
                                   'outside the walls like a stone exoskeleton — allowing cathedrals to soar taller '
                                   'with giant stained-glass windows instead of thick dark walls!',
                                   '🐴 The padded horse collar, spreading into Europe around the 10th century from '
                                   "Asia, shifted pulling weight onto a horse's shoulders instead of choking its "
                                   'windpipe — letting farmers plough heavy soil far faster!',
                                   '🌊 Long before steam engines, medieval engineers built coastal tidal mills that '
                                   'trapped high-tide seawater behind sluice gates and used the falling tide to turn '
                                   'giant millstones twice a day!',
                                   '🕰️ The mechanical escapement — developed in European clock towers around the late '
                                   '1200s — used a rocking lever to keep falling weights from spinning out of control, '
                                   "creating the steady 'tick-tock' beat of clocks!",
                                   '📜 Around 105 CE in Han Dynasty China, court official Cai Lun improved papermaking '
                                   'using mulberry bark, hemp, and old rags — a lightweight technology that spread '
                                   'along the Silk Road centuries before European printing presses!'],
                         'reveals': [('How did medieval builders lift multi-tonne stone blocks 40 metres up without '
                                      'petrol cranes?',
                                      'With human-powered treadwheel cranes! Workers literally walked inside giant '
                                      'wooden hamster wheels connected to ropes and pulleys, trading extra walking '
                                      'distance for huge lifting power.'),
                                     ('Why was the medieval heavy wheeled plough (carruca) a game-changer for European '
                                      'farming?',
                                      'Its iron blade sliced deep into thick, wet northern European clay soil and '
                                      'turned it over into raised ridges — turning tough land into productive fields '
                                      'that helped towns grow!')],
                         'deep_dive': [('The House of Wisdom in Baghdad (8th–13th Century)',
                                        "During the Islamic Golden Age, Baghdad's House of Wisdom gathered scholars "
                                        'from across Eurasia. Mathematician Al-Khwarizmi wrote foundational books on '
                                        "algebra (from 'al-jabr') and helped spread Hindu-Arabic numerals (0–9) — the "
                                        'digits we use today!'),
                                       ('Water-Powered Trip Hammers and Blast Furnaces',
                                        'By attaching bumps called cams onto spinning waterwheel axles, medieval '
                                        'ironworkers automated huge leather bellows and giant hammers — reaching '
                                        'higher temperatures and forging stronger tools far faster than hand '
                                        'hammering.')],
                         'quiz': [('How did flying buttresses transform medieval Gothic cathedrals?',
                                   ['They braced the walls from outside so builders could add tall stained-glass '
                                    'windows',
                                    'They helped knights climb castle towers',
                                    'They pumped rainwater into underground cisterns'],
                                   0),
                                  ('What mathematical word comes from the title of a book written by Baghdad scholar '
                                   'Al-Khwarizmi?',
                                   ["Algebra (and 'algorithm' comes from his name!)", 'Geometry', 'Fraction'],
                                   0)]},
 'number-sequences': {'facts': ['🧊 Cube numbers (1, 8, 27, 64, 125...) count how many 1×1×1 blocks build larger cubes '
                                '— and 64 is doubly special because it is BOTH a square number (8²) AND a cube number '
                                '(4³)!',
                                '🎯 The Sieve of Eratosthenes — invented over 2,200 years ago by the Greek scholar who '
                                "also calculated Earth's circumference — finds prime numbers fast by simply crossing "
                                'out multiples of 2, 3, 5, and 7!',
                                '🗣️ The Look-and-Say sequence (1, 11, 21, 1211, 111221...) literally reads the '
                                "previous term aloud ('one 1' → 11, 'two 1s' → 21), and mathematician John Conway "
                                'proved no digit larger than 3 ever appears!',
                                '🌀 Lucas numbers (2, 1, 3, 4, 7, 11, 18...) follow the exact same add-the-last-two '
                                'rule as Fibonacci numbers just with different starting numbers — yet dividing '
                                'adjacent terms STILL zooms straight toward the Golden Ratio φ!',
                                '✨ Perfect numbers equal the sum of all their smaller factors: 6 = 1 + 2 + 3, and 28 = '
                                '1 + 2 + 4 + 7 + 14! Every even perfect number ever discovered matches a prime-number '
                                'formula proved by Euclid 2,300 years ago.'],
                      'reveals': [('Why is 1 NOT considered a prime number by mathematicians?',
                                   'Because of the Fundamental Theorem of Arithmetic! Every whole number above 1 '
                                   'breaks into ONE unique recipe of prime factors (like 12 = 2 × 2 × 3). If 1 were '
                                   'prime, 12 could be 1 × 2 × 2 × 3 or 1 × 1 × 2 × 2 × 3 — ruining uniqueness!'),
                                  ("What is a 'twin prime'?",
                                   'A pair of prime numbers separated by just 2, like (3, 5), (11, 13), (17, 19), and '
                                   '(29, 31). Mathematicians strongly believe there are infinitely many twin primes, '
                                   "yet proving it remains one of maths' most famous open problems!")],
                      'deep_dive': [("Benford's Law: Why '1' Starts More Real-World Numbers Than '9'",
                                     'Check an almanac of river lengths, city populations, or street addresses and '
                                     'about 30% of numbers begin with the digit 1, while under 5% start with 9! '
                                     'Numbers growing by multiplication spend far longer passing through the 100s than '
                                     'the 900s.'),
                                    ('Catalan Numbers (1, 1, 2, 5, 14, 42, 132...)',
                                     'This sneaky sequence pops up everywhere in computer science and geometry: it '
                                     'counts how many ways you can slice a polygon into triangles, how many valid ways '
                                     'to nest matching brackets like (()), and how many binary trees have n nodes!')],
                      'quiz': []},
 'minecraft-crafting': {'facts': ['🪨 Real flint-knapping — how Stone Age crafters shaped arrowheads and stone blades — '
                                  'works because glassy rocks like flint and obsidian break in curved ripples called '
                                  "'conchoidal fractures', leaving razor-sharp edges!",
                                  '🕯️ In a real beeswax candle, melted wax climbs up the woven cotton wick by '
                                  'capillary action (the same force pulling water up tree trunks), turns into hot '
                                  'vapour, and feeds the glowing flame!',
                                  '⚗️ Real potion brewing and plant-dye making rely on distillation and solvents: '
                                  'gently boiling a mixture separates liquids with different boiling points so pure '
                                  'scents or clean water condense and drip out first!',
                                  '🪵 Turning tree trunks into planks and paper pulp depends on cellulose — tough, '
                                  'stringy sugar-chain polymers built by plants that give wood remarkable pulling '
                                  'strength for its weight!',
                                  '🧲 Wrapping copper wire around an iron nail hooked to a battery crafts a real '
                                  'electromagnet — cut the current and the magnetism vanishes instantly, which is how '
                                  'scrapyard cranes drop heavy steel beams!'],
                        'reveals': [("Why does dunking red-hot steel into cold water ('quenching') make tools harder?",
                                     'Heating steel lets iron and carbon atoms arrange into a tight grid, and rapid '
                                     'cooling freezes that strained crystal structure in place — making the blade much '
                                     'harder instead of soft and bendy!'),
                                    ('How do real-world piston machines in diggers and car brakes multiply force?',
                                     'Through hydraulics! Liquids like oil cannot be compressed easily, so pushing a '
                                     'small piston a long distance forces liquid through a pipe to push a giant heavy '
                                     'piston with massive force!')],
                        'deep_dive': [('Hardness vs. Toughness on the Mohs Scale',
                                       'Video games treat material strength as one number, but real engineers balance '
                                       'TWO properties: hardness (resisting scratches, where Diamond scores 10/10) and '
                                       'toughness (resisting shattering on impact). Tough steel alloys make far better '
                                       'hammers than brittle diamond!'),
                                      ('How Real Concrete Hardens Underwater',
                                       'Just like concrete powder solidifying on contact with water in Minecraft, real '
                                       "Portland cement doesn't 'dry out' — it undergoes a chemical reaction called "
                                       'hydration where water locks permanently inside microscopic mineral crystals!')],
                        'quiz': []},
 'timeline-detective': {'facts': ['🦖 Tyrannosaurus rex lived closer in time to YOU (about 66 million years ago) than '
                                  'to Stegosaurus (about 150 million years ago) — more time separated those two '
                                  'dinosaurs than separates T. rex from today!',
                                  '👑 Cleopatra, the last ruler of ancient Egypt, lived closer in time to the 1969 Moon '
                                  'landing and the first smartphone than she did to the construction of the Great '
                                  'Pyramid of Giza (~2560 BCE)!',
                                  '⚡ When the famous Wild West shootout at the O.K. Corral took place in Arizona in '
                                  'October 1881, parts of London already had electric streetlamps and artist Pablo '
                                  'Picasso had already been born!',
                                  '🏔️ Machu Picchu, the famous Inca stone citadel high in the Andes mountains, was '
                                  'built around 1450 CE — making it YOUNGER than Oxford University and roughly the '
                                  "same age as Gutenberg's printing press!",
                                  "🦕 When British scientist Richard Owen coined the word 'Dinosauria' in 1842, early "
                                  'photography had already been invented and steam locomotives were already carrying '
                                  'passengers across Britain!'],
                        'reveals': [('How do geologists date dinosaur rocks when Carbon-14 only works back about '
                                     '50,000 years?',
                                     'They use much slower radioactive clocks like Potassium-Argon or Uranium-Lead '
                                     'dating! Because Uranium-238 has a half-life of 4.47 billion years, scientists '
                                     'can date volcanic ash layers around dinosaur bones and even Moon rocks!'),
                                    ("What is an 'anachronism' when detectives check historical clues?",
                                     'Something placed in the wrong era — like a medieval movie knight wearing a '
                                     'digital wristwatch, or a cartoon showing cavemen dodging T. rex (when non-bird '
                                     'dinosaurs went extinct 66 million years before humans existed!).')],
                        'deep_dive': [('Ice Cores: Frozen Time Capsules in Antarctica',
                                       'Drilling 3 kilometres down into Antarctic ice pulls up cylinders of ancient '
                                       'snow layered year by year for up to 800,000 years! Tiny air bubbles sealed '
                                       "inside trap real samples of prehistoric Earth's atmosphere — like smelling Ice "
                                       'Age air!'),
                                      ("Doing the Math on Ancient Egypt's Mind-Bending Span",
                                       'Great Pyramid finished: ~2560 BCE. Cleopatra born: 69 BCE (2,491 years '
                                       'later!). Apollo 11 Moon landing: 1969 CE (only 2,038 years after Cleopatra!). '
                                       'Ancient Egyptian civilization lasted so long that the pyramids were already '
                                       'ancient ruins to Cleopatra!')],
                        'quiz': []},
 'rockets-orbits': {'facts': ["📡 Geostationary satellites orbit 35,786 kilometres above Earth's equator so each lap "
                              "takes 24 hours — matching Earth's rotation so they appear parked over the exact same "
                              'spot for weather and TV dishes!',
                              "🔵 Ion thrusters don't burn fire at all — they zap xenon gas with electricity and shoot "
                              'glowing blue ions out the back! Their gentle push feels lighter than a sheet of paper, '
                              'yet running nonstop for months they reach blazing speeds.',
                              "🪐 Astronomer Johannes Kepler proved in 1609 that planets don't move in perfect circles "
                              '— they follow stretched ovals called ellipses, speeding up as they swoop closer to the '
                              'Sun and slowing down farther out!',
                              "🛰️ Low Earth Orbit holds over 30,000 tracked pieces of 'space junk' larger than a "
                              'softball — racing at ~28,000 km/h, even a tiny fleck of paint hits with the punch of a '
                              'bowling ball at 100 km/h!',
                              '⚖️ There are FIVE special gravitational balance points around the Sun-Earth system '
                              'called Lagrange Points (L1–L5), where gravity and orbital motion balance out so space '
                              'telescopes can stay in station with tiny fuel bursts!'],
                    'reveals': [('Why do most rockets launch from near the equator and curve toward the EAST?',
                                 'Earth spins eastward fastest at the equator — roughly 1,670 km/h! Launching eastward '
                                 'gives the rocket a huge free running start toward orbital speed.'),
                                ('What is a Hohmann transfer orbit?',
                                 'The most fuel-efficient highway between two orbits! Instead of steering straight '
                                 'toward Mars, a spacecraft fires one burn into an oval orbit whose near edge touches '
                                 'Earth and whose far edge meets Mars months later.')],
                    'deep_dive': [('The Oberth Effect: Why Rockets Fire Engines at Top Speed',
                                   'Surprisingly, a rocket engine adds way more kinetic energy when the spacecraft is '
                                   'already moving fast! Firing engines at the lowest, fastest point of an orbit '
                                   '(periapsis) squeezes maximum orbital boost out of every drop of fuel.'),
                                  ('Specific Impulse (Isp): Miles Per Gallon for Rockets',
                                   'Rocket engineers measure engine efficiency using Specific Impulse (in seconds): '
                                   "solid rocket boosters score ~250s, liquid hydrogen-oxygen engines like Saturn V's "
                                   'upper stages hit ~450s, and electric ion thrusters soar past 3,000 seconds!')],
                    'quiz': []},
 'rocks-minerals': {'facts': ['🌋 Obsidian is natural volcanic glass! It forms when lava cools so fast that crystals '
                              "don't have time to grow, creating edges sharper than surgical steel.",
                              '🦴 Fossils almost always hide inside sedimentary rocks like limestone and shale — fiery '
                              'magma would melt bones and shells inside igneous rock!',
                              '🧂 Table salt is actually an edible mineral called halite (NaCl) whose atoms stack '
                              'together to grow naturally as tiny perfect cubes!',
                              '🧲 Magnetite is a naturally magnetic iron mineral — ancient sailors shaped magnetized '
                              "chunks of it (called lodestones) into the world's first compasses!",
                              "💎 Diamonds aren't formed from squished coal! Most natural diamonds crystallized deep in "
                              "Earth's mantle (140–190 km down) billions of years ago before coal even existed, and "
                              'shot upward in volcanic kimberlite pipes.',
                              "🌈 Opal isn't a true crystal — it's packed with millions of microscopic silica spheres "
                              'arranged in neat grids that bend light into flashing rainbow colours!'],
                    'reveals': [('Why does limestone fizz when you drop vinegar on it?',
                                 'Limestone is made of calcite (calcium carbonate), which reacts with weak acids to '
                                 'release tiny bubbles of carbon dioxide gas — geologists carry little acid dropper '
                                 'bottles in the field to spot it!'),
                                ('What is the giant cave of crystals in Mexico?',
                                 "Naica's Cave of the Crystals holds selenite (gypsum) crystal beams up to 11 metres "
                                 'long! They grew over hundreds of thousands of years in hot, mineral-rich underground '
                                 'water.'),
                                ('How do caves and stalactites form in rock?',
                                 'Slightly acidic rainwater slowly dissolves underground limestone over thousands of '
                                 'years, then drips from the cave ceiling and leaves tiny rings of calcite behind — '
                                 'growing icicle-shaped stalactites!')],
                    'deep_dive': [('Why Crystal Shapes Reveal Atomic Grids',
                                   'Quartz grows 6-sided prisms, halite grows cubes, and garnet often grows 12-sided '
                                   "dodecahedrons because a crystal's outer faces mirror the exact 3D geometric "
                                   'lattice of its atoms inside!'),
                                  ('Fluorescent Rocks That Glow Under UV Light',
                                   'Minerals like fluorite, willemite, and calcite can absorb invisible ultraviolet '
                                   'light and re-emit it as neon green, pink, or electric blue — when trace '
                                   "'activator' atoms boost electrons up and let them drop back down!")],
                    'quiz': [('Which natural volcanic glass forms when lava cools too quickly for crystals to grow?',
                              ['Obsidian', 'Limestone', 'Halite'],
                              0),
                             ('In which type of rock are fossils most commonly found?',
                              ['Sedimentary rock', 'Igneous rock', 'Pure diamond'],
                              0)]},
 'microbes-worlds': {'facts': ["🍄 Penicillin — the world's first widely used antibiotic — was discovered by accident "
                               'in 1928 when Alexander Fleming noticed a fuzzy blue-green mould killing bacteria on a '
                               'messy Petri dish!',
                               "🐻 Tardigrades ('water bears') are chubby eight-legged micro-animals less than 1 mm "
                               "long that can curl into a dried 'tun' and survive freezing, boiling, crushing "
                               'pressure, and even the vacuum of space!',
                               '🥛 Yogurt and cheese exist thanks to friendly Lactobacillus bacteria, which munch milk '
                               'sugars and make mild lactic acid that thickens milk and keeps spoilage germs out!',
                               '🌱 Legume plants like peas and clover team up with Rhizobium bacteria living in tiny '
                               'root bumps — the bacteria grab nitrogen gas from the air and turn it into natural '
                               'plant fertilizer!',
                               '💎 Diatoms are microscopic ocean algae that build intricate, jewel-like glass houses '
                               'out of silica — looking like stained-glass snowflakes under a microscope!',
                               "⚡ Bacteria divide by 'binary fission' (splitting cleanly in two): under ideal warm "
                               'conditions, one E. coli bacterium can double every 20 minutes — multiplying into over '
                               '4,000 in just 4 hours!'],
                     'reveals': [('How do bacteria talk to each other?',
                                  "Through 'quorum sensing'! Bacteria release tiny chemical signal molecules, and once "
                                  'enough neighbours detect the crowd, the whole swarm switches on a group behaviour — '
                                  'like glowing together in the dark!'),
                                 ('Why do antibiotics cure strep throat but NOT a cold?',
                                  'Antibiotics target bacterial cell walls and machinery. Colds and flu are caused by '
                                  "viruses, which have no cells at all — so antibiotics can't touch them!"),
                                 ('What is a lichen growing on rocks and tree bark?',
                                  'A clever team-up (symbiosis) between a fungus (which builds a tough shelter and '
                                  'holds water) and microscopic green algae or cyanobacteria (which make food from '
                                  'sunlight)!')],
                     'deep_dive': [('Endosymbiosis: Ancient Microbes Inside Your Cells!',
                                    'Around 1.5–2 billion years ago, a larger cell swallowed an oxygen-breathing '
                                    'bacterium without digesting it. Over time they became partners — and that ancient '
                                    'microbe became the mitochondria powering almost every cell in your body today!'),
                                   ('CRISPR: How Bacteria Invented Gene Scissors',
                                    'Bacteria have fought off viruses for billions of years by saving snippets of '
                                    "enemy viral DNA in a genetic 'mugshot album' called CRISPR — and using Cas "
                                    'enzymes like programmable scissors to chop up matching invaders!')],
                     'quiz': [('Who discovered penicillin in 1928 after spotting mould killing bacteria on a Petri '
                               'dish?',
                               ['Alexander Fleming', 'Antonie van Leeuwenhoek', 'Isaac Newton'],
                               0),
                              ("Why won't antibiotics cure a common cold?",
                               ['Colds are caused by viruses, not bacteria',
                                'Colds happen only in winter',
                                'Antibiotics only work on plants'],
                               0)]},
 'ancient-wonders': {'facts': ['🗼 The Great Pyramid of Giza was originally covered in gleaming white Tura limestone '
                               'casing stones polished so smooth it shone like a giant mirror in the desert sun — and '
                               'it stayed the tallest human-made structure for over 3,800 years!',
                               "🧱 The Great Wall of China isn't one single wall, but a huge network of walls, "
                               'watchtowers, and beacon stations spanning over 21,000 km — builders in the Ming '
                               'Dynasty even mixed sticky rice soup into mortar to make it extra strong!',
                               '🏛️ The Parthenon in Athens looks perfectly straight, yet almost none of its lines are '
                               'straight! Greek architects curved the floor slightly upward and tilted columns inward '
                               "so the building wouldn't look droopy to the human eye.",
                               "🏺 Near Xi'an, China, over 8,000 life-sized clay Terracotta Warriors were buried around "
                               '210 BCE to guard Emperor Qin Shi Huang — and archaeologists found that each soldier '
                               'has unique facial features, ears, and hairstyles!',
                               "🏛️ Rome's Pantheon has the world's largest unreinforced solid concrete dome (built "
                               "~125 CE), with a 9-metre open skylight ('oculus') at the top — builders made the "
                               'concrete lighter near the roof by mixing in airy volcanic pumice!',
                               '🗿 On Rapa Nui (Easter Island), Polynesian carvers sculpted nearly 1,000 giant volcanic '
                               'stone statues called moai — averaging 4 metres tall and weighing around 14 tonnes '
                               "each, with some topped by red scoria 'pukao' hats!"],
                     'reveals': [('How did the Roman Colosseum keep spectators cool in the sun?',
                                  'Sailors from the Roman navy operated a huge retractable cloth awning called the '
                                  "'velarium' using ropes and pulleys around the top rim to shade the crowd!"),
                                 ('Why did ancient Mesopotamians build step-shaped ziggurats?',
                                  'Ziggurats were towering mud-brick stepped platforms topped by a temple — shaped '
                                  'like artificial mountains meant to lift priests closer to the sky above flat river '
                                  'plains!'),
                                 ("How did builders carve Egypt's giant obelisks out of solid granite?",
                                  'Without iron tools in the Old and Middle Kingdoms, workers pounded trenches around '
                                  'the granite using super-hard balls of dolerite rock, then wedged and levered the '
                                  'single block free!')],
                     'deep_dive': [('Optical Refinements in Greek Architecture',
                                    "To defeat optical illusions (called 'entasis'), the Parthenon's marble columns "
                                    'bulge subtly in the middle and lean slightly inward, while its base domes upward '
                                    'by ~6–11 cm — so from afar the temple looks crisp and perfectly level!'),
                                   ("Roman Concrete's Self-Healing Secret",
                                    'Modern concrete cracks and crumbles in seawater, yet Roman harbour piers built '
                                    'with pozzolana volcanic ash and quicklime clasts have survived 2,000 years of '
                                    'waves — scientists recently found those lime pockets actually recrystallize to '
                                    'seal new cracks!')],
                     'quiz': [("Which ancient Roman monument still holds the record for the world's largest "
                               'unreinforced concrete dome?',
                               ['The Pantheon', 'The Lighthouse of Alexandria', 'Stonehenge'],
                               0),
                              ('What sticky food ingredient did Ming Dynasty builders mix into mortar on parts of the '
                               'Great Wall of China?',
                               ['Sticky rice', 'Honey', 'Olive oil'],
                               0)]},
 'electricity-magnets': {'facts': ['⚡ A single bolt of lightning can heat the air around it to roughly 30,000°C — FIVE '
                                   'TIMES hotter than the surface of the Sun — making the air explode outward as '
                                   'thunder!',
                                   "🚆 Maglev ('magnetic levitation') trains float a few centimetres above their tracks "
                                   'using powerful electromagnets — with zero wheel friction, record-breaking maglev '
                                   'trains have topped 600 km/h!',
                                   '🔌 Materials like copper, silver, and gold are great electrical conductors because '
                                   'their outer electrons roam freely from atom to atom, while rubber, glass, and '
                                   'plastic are insulators that hold electrons tight!',
                                   '💡 In a series circuit, every bulb shares one single loop — unscrew one bulb and '
                                   'they ALL go dark! In a parallel circuit, each bulb has its own branch, so the rest '
                                   'stay glowing.',
                                   '🏥 Hospital MRI machines use giant superconducting magnets cooled with liquid '
                                   'helium to −269°C — creating magnetic fields tens of thousands of times stronger '
                                   "than Earth's to take crisp 3D pictures inside your body without X-rays!",
                                   '⚡ Static electricity happens when rubbing (like socks on a carpet or a balloon on '
                                   'hair) scrapes electrons onto one object, building up thousands of volts that zap '
                                   'across the air in a tiny harmless spark!'],
                         'reveals': [("What is Ohm's Law in one quick formula?",
                                      'Voltage = Current × Resistance (V = I × R)! Double the voltage on the same '
                                      'circuit and twice as much current flows; double the resistance and the current '
                                      'drops in half!'),
                                     ("Why is Earth's Magnetic North Pole actually near the South Pole of a bar "
                                      'magnet?',
                                      "Because opposite magnetic poles attract! The 'North-seeking' tip of your "
                                      "compass needle points toward Arctic Canada because Earth's magnetic field lines "
                                      "enter near the geographic North like a giant magnet's South pole!"),
                                     ('How do speakers turn electricity into music?',
                                      'A changing electric current flows through a voice coil glued to a paper cone '
                                      'right next to a permanent magnet — pushing and pulling the cone back and forth '
                                      'thousands of times per second to create sound waves!')],
                         'deep_dive': [('Superconductors & Zero Electrical Resistance',
                                        'Cool certain metals and ceramics below a critical temperature and their '
                                        'electrical resistance drops to EXACTLY ZERO! Current can loop around a '
                                        'superconducting ring forever without losing a single drop of energy to heat — '
                                        'and even levitate magnets via the Meissner effect!'),
                                       ("Maxwell's Equations & Speed of Light",
                                        'In the 1860s, James Clerk Maxwell united electricity and magnetism into four '
                                        'equations — and discovered that rippling electric and magnetic fields travel '
                                        'together as waves at ~300,000 km/s, proving that LIGHT ITSELF is an '
                                        'electromagnetic wave!')],
                         'quiz': []},
 'strategy-nim': {'facts': ['🔴 Connect Four was mathematically solved in 1988: with perfect play from both players, '
                            'the FIRST player can ALWAYS force a win by starting in the exact middle column!',
                            "✂️ Rock-Paper-Scissors is a 'zero-sum' game with no single best move — the only "
                            'unbeatable strategy against a clever opponent is to pick each choice 1/3 of the time '
                            'totally at random!',
                            "🤖 In 2016, DeepMind's AlphaGo stunned the world by defeating 18-time Go champion Lee "
                            'Sedol — Go has more board positions (~10¹⁷⁰) than chess, so the AI learned intuition by '
                            'playing millions of games against itself!',
                            "🏰 On a 64-square chessboard, the 'Eight Queens Puzzle' asks how to place 8 Queens so none "
                            'can attack each other — mathematicians found there are exactly 92 different solutions!',
                            '🎲 In the board game Backgammon, players combine luck and math: you roll two dice, and '
                            "knowing that '7' appears 6 out of 36 ways (the most common total!) guides every smart "
                            'move.',
                            '📐 In a symmetric game like Nim or dots-on-a-circle, if the board has mirror symmetry, the '
                            "second player can often use a 'copycat' strategy — copying every move on the opposite "
                            'side until they win!'],
                  'reveals': [("What is a 'Nash Equilibrium' in Game Theory?",
                               'A state where nobody can improve their score by changing ONLY their own strategy — '
                               'like two rival ice-cream carts parking right next to each other in the dead centre of '
                               'a beach!'),
                              ("Why do computers draw a 'game tree' to plan moves?",
                               'A game tree branches out from the current board to every legal move, then every '
                               'opponent reply, and so on — letting an engine look ahead 10 or 20 moves using an '
                               'algorithm called Minimax!'),
                              ("What is 'Misère Nim' and how does the rule flip?",
                               'In regular Nim, taking the LAST gem wins. In Misère Nim, whoever is forced to take the '
                               'last gem LOSES — and you play almost the exact same nim-sum strategy until only piles '
                               'of size 1 are left!')],
                  'deep_dive': [('Alpha-Beta Pruning: Skipping Useless Branches',
                                 "A chess engine can't check every single path in a 10¹²⁰-move tree! Alpha-Beta "
                                 'pruning slices away entire branches the instant it proves a move is worse than a '
                                 'safe option already found — searching ten times deeper in the same time!'),
                                ('The Sprague-Grundy Theorem',
                                 'Mathematicians Roland Sprague and Patrick Grundy proved something astonishing: EVERY '
                                 'impartial two-player game with no draws (from Nim to Chomp) is mathematically '
                                 "equivalent to a single Nim heap of some size — called its 'Grundy value'!")],
                  'quiz': []},
 'ph-reaction-lab': {'facts': ['🌺 Hydrangea flowers are living soil pH meters! The exact same plant blooms bright blue '
                               'in acidic soil (around pH 5–5.5, where aluminium dissolves easily) and rosy pink in '
                               'neutral-to-alkaline soil!',
                               '🐝 Bee stings inject slightly acidic venom, whereas wasp stings are alkaline (basic) — '
                               'though scientists note both stings actually hurt because of complex proteins, not just '
                               'pH!',
                               '🦷 Tooth enamel starts slowly dissolving whenever the pH in your mouth drops below '
                               'about 5.5 — which is why sour sodas (around pH 2.5–3) and sugary snacks that mouth '
                               'bacteria turn into acid are tough on teeth!',
                               '🔋 Car batteries contain super-strong sulfuric acid (around pH 0.8), while household '
                               'ammonia cleaner is a strong base around pH 11.5!',
                               "🩸 Your own blood has a built-in chemical 'buffer' that keeps its pH locked tightly "
                               'between 7.35 and 7.45 — even tiny swings outside that narrow window make cells sick!',
                               '🧪 Chemists dip thin strips of paper soaked in dye (like litmus paper) into mystery '
                               'liquids: blue litmus turns red in acids, and red litmus turns blue in bases!'],
                     'reveals': [('What do acids and bases ALWAYS make when they neutralize each other?',
                                  'Water (H₂O) plus a salt! Not just table salt — to a chemist, ANY ionic compound '
                                  "formed from an acid's negative ion and a base's positive ion is called a salt!"),
                                 ('Why does baking soda calm down itchy bug bites or sour smells?',
                                  "Baking soda (sodium bicarbonate) is an 'amphoteric' mild base — it gently "
                                  'neutralizes stinky acidic sweat molecules and mild acids without burning skin!'),
                                 ('How do glow-in-the-dark universal indicator rainbows work?',
                                  "Universal indicator isn't one dye — it's a carefully blended cocktail of several pH "
                                  'dyes (like methyl red, bromothymol blue, and phenolphthalein) that each change '
                                  'colour at a different pH step from red to violet!')],
                     'deep_dive': [('Why pH Stands for −log₁₀[H⁺]',
                                    'Chemists calculate pH as the negative base-10 logarithm of hydrogen ion '
                                    'concentration in moles per litre! If [H⁺] = 10⁻³ M, pH = 3; if [H⁺] = 10⁻⁷ M '
                                    '(pure water at 25°C), pH = 7 — which is why each step changes acidity tenfold!'),
                                   ('How Buffers Resist Sudden pH Swings',
                                    'A buffer pairs a weak acid with its matching conjugate base in the same beaker. '
                                    'Add extra H⁺ acid and the conjugate base soaks it up; add extra OH⁻ base and the '
                                    'weak acid neutralizes it — keeping pH remarkably steady!')],
                     'quiz': []},
 'robot-maze': {'facts': ["🐞 The word 'debugging' became famous in 1947 when engineers working on the Harvard Mark II "
                          'computer found an actual moth stuck inside a relay switch — and taped it into their '
                          'logbook!',
                          "🚦 'Conditionals' (IF / THEN / ELSE) let a robot make smart decisions on its own — like IF "
                          'front sensor sees a wall, THEN turn right, ELSE roll forward one square!',
                          '📦 Inside a tiny microchip, billions of microscopic switches called transistors flip between '
                          'ON (1) and OFF (0) billions of times every second to run robot code!',
                          "🦾 Real rescue and factory robots use 'LIDAR' — spinning laser beams that bounce off walls "
                          'millions of times per second to build an instant 3D map of any dark room!',
                          "🔁 A 'function' (or subroutine) lets you bundle a whole dance of moves — like 'Turn Around' "
                          "or 'Zigzag' — under one name so you can reuse it cleanly anywhere in your program!",
                          '🐢 In 1967, Seymour Papert and his team created the Logo programming language where kids '
                          "steered a robotic 'Turtle' carrying a pen to draw geometric stars, spirals, and mazes!"],
                'reveals': [('What is an infinite loop bug?',
                             "When a robot's repeat condition never becomes false — like 'Repeat until you hit a wall' "
                             'while spinning in circles — so the bot runs the exact same steps forever until you hit '
                             'Stop!'),
                            ('How does Breadth-First Search (BFS) guarantee the SHORTEST path in a grid maze?',
                             'BFS spreads outward like ripples in a pond — checking every square 1 step away, then 2 '
                             "steps away, then 3 steps away — so the very first time a ripple touches the goal, you've "
                             'found the shortest route!'),
                            ("Why do programmers write 'pseudocode' before real code?",
                             "Pseudocode is plain-English step-by-step thinking ('walk until wall, turn left') that "
                             'lets you test your logic on paper without worrying about semicolons or syntax typos!')],
                'deep_dive': [("How Dijkstra's Algorithm and A* Differ",
                               "Dijkstra's algorithm explores outward evenly in all directions to guarantee the "
                               "lowest-cost path. A* ('A-star') adds a 'heuristic' — a clever straight-line compass "
                               'estimate toward the goal — so it skips wandering backward and finds the exact same '
                               'shortest path way faster!'),
                              ('Finite State Machines in Robotics',
                               'Many robots behave like Finite State Machines: they stay in one clean mode at a time — '
                               'like PATROL, AVOID_WALL, or CELEBRATE — and only jump between states when a specific '
                               'sensor trigger fires, keeping complex behaviour bug-free!')],
                'quiz': []},
 'equation-balancer': {'facts': ["🌿 Plants run one of Earth's greatest balanced equations every sunny day through "
                                 'photosynthesis: 6 CO₂ + 6 H₂O → C₆H₁₂O₆ (glucose sugar) + 6 O₂!',
                                 '🍰 Baking a cake is chemistry too! Baking soda decomposes when heated: 2 NaHCO₃ → '
                                 'Na₂CO₃ + H₂O + CO₂ — releasing carbon dioxide bubbles that make sponge cake rise!',
                                 '🔩 Iron rusting is a slow oxidation reaction with oxygen in damp air: 4 Fe + 3 O₂ → 2 '
                                 'Fe₂O₃ — notice how 4 iron atoms and 6 oxygen atoms match on both sides!',
                                 '⚡ Inside a real chemical equation, arrows and symbols show states of matter too: (s) '
                                 "for solid, (l) for liquid, (g) for gas, and (aq) for dissolved in water ('aqueous')!",
                                 '💎 One tiny grain of table salt holds more than 10¹⁸ sodium and chlorine atoms — '
                                 'which is why chemists count giant crowds of atoms in bundles of 6.022 × 10²³ called '
                                 "a 'mole'!",
                                 '💨 Why does an open campfire seem to lose mass as wood turns to light ash? The '
                                 "missing atoms didn't vanish — they floated away into the sky as invisible CO₂ and "
                                 'H₂O gases!'],
                       'reveals': [("What is a 'limiting reactant' in chemistry?",
                                    'Just like making cheese sandwiches with 10 slices of bread and only 2 slices of '
                                    'cheese — you can only make 2 sandwiches! The ingredient that runs out first '
                                    'limits how much product forms.'),
                                   ('Why do chemists write simplest whole-number ratios for balanced equations?',
                                    "Both '4 H₂ + 2 O₂ → 4 H₂O' and '2 H₂ + O₂ → 2 H₂O' balance atoms, so chemists "
                                    'divide all coefficients by their greatest common factor (here, 2) to keep the '
                                    'recipe as clean as possible!'),
                                   ('How does cellular respiration in your body mirror photosynthesis?',
                                    'Your cells run the exact reverse recipe: C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + usable '
                                    'energy — breathing in plant-made oxygen and breathing out CO₂ for plants to '
                                    'reuse!')],
                       'deep_dive': [('Balancing Equations with Linear Algebra!',
                                      'Every chemical equation is actually a system of linear equations! Write one '
                                      'equation per element (setting input atoms equal to output atoms), and you can '
                                      'solve even monstrous 8-molecule reactions systematically using matrix row '
                                      'reduction!'),
                                     ('Endothermic vs. Exothermic Bond Accounting',
                                      'Total atoms stay identical, yet energy changes! Breaking old chemical bonds '
                                      'costs energy, while snapping atoms into tighter new bonds releases energy — if '
                                      'new bonds release more than breaking cost, the reaction warms up '
                                      '(exothermic)!')],
                       'quiz': []},
 'states-of-matter': {'facts': ['🧊 Water is a rare rule-breaker! Most liquids shrink and sink when they freeze, but '
                                'water molecules lock into open hexagonal rings as ice — making ice LESS dense so it '
                                'floats on lakes and protects fish underneath!',
                                '🏔️ Water boils at 100°C at sea level, yet on top of Mount Everest (where air pressure '
                                'is much lower) water boils at only about 68°C — too cool to cook a hard-boiled egg '
                                'properly!',
                                "🥤 Mix cornstarch and water and you make 'oobleck', a non-Newtonian fluid! Poke it "
                                'slowly and it flows like a liquid, punch it fast and the starch grains jam together '
                                'like a solid!',
                                '🌡️ Temperature measures the AVERAGE speed (kinetic energy) of jiggling molecules — '
                                'when water evaporates on a warm sidewalk, the fastest molecules escape first, cooling '
                                'the puddle left behind!',
                                '💎 Gallium is a silvery metal that sits solid on your desk at room temperature, yet '
                                'melts at just 29.8°C — right in the palm of your warm hand!',
                                '💨 Helium is so lightweight and unreactive that at normal air pressure it NEVER '
                                'freezes solid — even cooled right down near Absolute Zero, quantum jiggling keeps it '
                                "a weird frictionless 'superfluid'!"],
                      'reveals': [("Why does a cold soda bottle 'sweat' on a hot summer day?",
                                   'Invisible water vapour gas in the warm air hits the freezing-cold bottle, slows '
                                   'down, and condenses straight into liquid water droplets — that water came from the '
                                   'air, not leaks!'),
                                  ("What is 'deposition' — the opposite of sublimation?",
                                   'When a gas turns directly into a solid without ever becoming liquid — just like '
                                   'water vapour freezing into delicate feathery frost crystals on a cold winter '
                                   'windowpane!'),
                                  ('Why does a hot liquid stay at the exact same temperature WHILE it boils?',
                                   "All the extra stove heat goes into breaking molecular attractions ('latent heat of "
                                   "vaporization') rather than speeding molecules up — so boiling water sits steady at "
                                   "100°C until it's all steam!")],
                      'deep_dive': [('Supercritical Fluids: Neither Liquid Nor Gas!',
                                     "Squeeze and heat carbon dioxide past its 'critical point' (31.1°C and 73 "
                                     'atmospheres) and the boundary between liquid and gas completely vanishes! '
                                     'Supercritical CO₂ flows like a gas yet dissolves things like a liquid — used to '
                                     'wash caffeine out of coffee beans safely!'),
                                    ('Phase Diagrams: Pressure + Temperature Maps',
                                     "Temperature alone doesn't pick a substance's state — pressure matters just as "
                                     'much! A 2D phase diagram maps solid, liquid, and gas zones across both axes, '
                                     'showing why giant pressure deep inside Earth keeps solid iron solid even above '
                                     '5,000°C!')],
                      'quiz': []},
 'rocket-launch-sim': {'facts': ["🚀 Rockets work in airless space because of Newton's Third Law: pushing hot exhaust "
                                 'gas downward at thousands of km/h pushes the rocket upward with equal and opposite '
                                 'force — no air needed to push against!',
                                 "⚡ To reach Low Earth Orbit (like the International Space Station), a rocket doesn't "
                                 'just climb ~400 km up — it has to accelerate sideways to a blistering ~28,000 km/h '
                                 '(~7.8 km/s)!',
                                 "🪜 Most orbital rockets use 2 or 3 'stages' that drop empty fuel tanks along the way "
                                 '— carrying heavy empty tanks all the way to space would waste huge amounts of fuel!',
                                 "🌍 To escape Earth's gravity completely and head out toward deep space from Earth's "
                                 "surface, a spacecraft must reach 'escape velocity' — roughly 11.2 km/s (over 40,000 "
                                 'km/h)!',
                                 "🛰️ Astronauts aboard the Space Station aren't in 'zero gravity' — Earth's gravity "
                                 'there is still ~89% as strong as on the ground! They float because both they and the '
                                 'station are in perpetual free-fall around Earth.',
                                 "🔥 Returning spacecraft hit Earth's upper atmosphere at ~28,000 km/h, compressing air "
                                 'in front of their heat shields into glowing plasma over 1,600°C — which slows them '
                                 'down before parachutes open!'],
                       'reveals': [("What is 'Max Q' during a rocket launch?",
                                    'Maximum Dynamic Pressure — the moment about a minute after liftoff when the '
                                    'rocket is already super fast while still inside thick lower air, putting the '
                                    'strongest aerodynamic stress on its hull!'),
                                   ('How do rockets steer in the vacuum of space with no air for fins?',
                                    "By swivelling their main engine nozzles ('gimballed thrust') or firing tiny side "
                                    'puffs of cold nitrogen gas called Reaction Control System (RCS) thrusters!'),
                                   ("Why do astronauts' spacewalks take place in an orbit that circles Earth every ~90 "
                                    'minutes?',
                                    'Because at 400 km altitude moving at 7.66 km/s, the Space Station completes 16 '
                                    'sunrises and 16 sunsets every single 24-hour Earth day!')],
                       'deep_dive': [('The Tsiolkovsky Rocket Equation (Why Fuel Is Heavy)',
                                      'Konstantin Tsiolkovsky proved in 1903 that rocket speed depends on exhaust '
                                      'velocity times the natural logarithm of (full mass ÷ empty mass). Because fuel '
                                      'itself has weight you must lift first, gaining a little extra speed demands '
                                      'exponentially more fuel!'),
                                     ('Gravity Assists: Stealing Tiny Speed Boosts From Planets',
                                      "Spacecraft like Voyager 1 and 2 didn't carry enough fuel to reach the outer "
                                      'Solar System alone — they whipped tightly past Jupiter and Saturn to slingshot '
                                      "forward, borrowing an imperceptible sliver of each giant planet's orbital "
                                      'momentum!')],
                       'quiz': []},
 'logic-minesweeper': {'facts': ["🧩 Minesweeper hides two main skills: 'local logic' (counting neighbours around one "
                                 "number) and 'coupled logic' (subtracting two overlapping numbers to see what's in "
                                 'the extra squares)!',
                                 "📐 In the famous '1-2-2-1' wall pattern, the two mines MUST sit directly in front of "
                                 "the two '2's — meaning the squares in front of both '1's are guaranteed 100% safe!",
                                 "✂️ Subtracting clues is a pro trick: if a '1' and a '2' sit side by side and share "
                                 "all neighbours except one extra square touching the '2', that extra square MUST be a "
                                 'mine!',
                                 "🌍 Minesweeper was inspired by earlier grid-puzzle games like 'Cube' and 'Relentless "
                                 "Logic' in the 1980s, before Robert Donner and Curt Johnson built the classic "
                                 'mouse-driven version!',
                                 "⏱️ Top competitive Minesweeper players use 'chording' (clicking a satisfied number "
                                 'with both buttons or middle click) to uncover all safe neighbours in a single move — '
                                 'clearing Expert boards in under 30 seconds!',
                                 "🎲 Even great players occasionally hit a '50/50' guess near a corner where two "
                                 'arrangements satisfy every visible number equally — proving even pure logic games '
                                 'have edges where probability takes over!'],
                       'reveals': [("What is the '1-1' edge reduction trick?",
                                    "If a '1' sits right against a wall and touches only 2 unclicked squares, AND the "
                                    "'1' right next to it touches those same 2 squares plus a third square — that "
                                    'third square is GUARANTEED safe!'),
                                   ('How does Flood-Fill (Zero Cascade) work under the hood?',
                                    "When you click an empty '0' square, the game puts it into a queue, reveals all 8 "
                                    "neighbours, and adds any neighbour that is ALSO '0' into the queue — repeating "
                                    'until a border of numbered tiles stops the wave!'),
                                   ('When should you count REMAINING mines in the counter?',
                                    'Near the very end of a board! If only 2 unclicked squares are left and the mine '
                                    'counter says 1, you can combine global mine count with local clues to crack the '
                                    'final corner!')],
                       'deep_dive': [('Graph Colouring & Connected Components',
                                      "A computer solver splits the Minesweeper frontier into independent 'islands' of "
                                      "touching clues. If two regions don't share any unclicked squares, it can solve "
                                      'each small island separately instead of checking astronomical billions of '
                                      'combinations at once!'),
                                     ('Probability When Logic Runs Out',
                                      'When no square is 100% guaranteed safe, an optimal Minesweeper AI counts EVERY '
                                      'valid mine layout across the frontier and picks the square that appears as a '
                                      'mine in the smallest fraction of valid boards!')],
                       'quiz': []},
 'game-2048': {'facts': ['🎮 Every time you slide tiles in 2048, a brand-new tile spawns in a random empty square — 90% '
                         "of the time it's a '2', and 10% of the time it's a '4'!",
                         '🔒 A golden rule of 2048 is to pick 3 directions you mostly use (for example Down, Left, '
                         'Right) and almost NEVER press the 4th direction — so your anchor corner tile never slides '
                         'away!',
                         '🧮 Notice the merge rule: each pair of equal tiles only merges ONCE per move! Sliding [2, 2, '
                         '4] left makes [4, 4, _] in one step, not [8, _, _]!',
                         "🏆 Reaching the 2048 tile isn't even the end of the game — if you keep merging without "
                         'filling the board, you can chase 4096, 8192, and beyond!',
                         "📊 Counting only '2' spawns, building one 2048 tile takes 2,048 total points of tiles — yet "
                         'your game score is over 20,000 because every intermediate merge adds its new tile value to '
                         'your score!',
                         "🧬 Asher Vollmer's hit puzzle game Threes! inspired 2048's sliding-grid mechanics, which "
                         'Gabriele Cirulli streamlined into pure doubling powers of 2!'],
               'reveals': [("Why is having a '2' stuck in your anchor corner so dangerous?",
                            'Because your giant tiles (like 512 and 256) sit trapped one row away while tiny tiles '
                            "pile between them — experts call this 'corner inversion', and it's the #1 way good runs "
                            'end!'),
                           ("What is 'monotonicity' on a 2048 board?",
                            'Keeping numbers steadily rising or falling along every row and column like smooth stairs '
                            "— instead of trapping a tiny '2' wedged between a '128' and a '64'!"),
                           ('How fast do powers of 2 grow past 2048?',
                            "At 2¹¹ = 2,048 you're around two thousand; by 2¹⁶ = 65,536 you're over sixty-five "
                            'thousand; and 2²⁰ = 1,048,576 crosses ONE MILLION in just nine more doublings!')],
               'deep_dive': [('Expectimax AI: How Computers Beat 2048',
                              "Strong 2048 AIs use 'Expectimax' search: your move tries to MAXimize the board's score "
                              "(favouring empty cells and smooth corner snakes), while the game's random 90%-2 / 10%-4 "
                              'spawner acts as a chance node whose weighted average the AI plans around!'),
                             ('Information Entropy & Empty Squares',
                              'Every empty cell on the 4×4 grid is precious breathing room — having just 6 empty '
                              'squares gives you huge freedom to merge safely, whereas dropping to 1 or 2 empty '
                              'squares shrinks your options exponentially!')],
               'quiz': []},
 'tower-of-hanoi': {'facts': ['🧩 With 6 discs, the perfect Tower of Hanoi solution takes 63 moves; with 10 discs, it '
                              'jumps to 1,023 moves; and with just 20 discs, it takes 1,048,575 moves!',
                              '🔺 Every legal state of a 3-disc Tower of Hanoi puzzle maps onto a corner of a famous '
                              'fractal shape called the Sierpiński Triangle — with 27 vertices connected by legal '
                              'single-disc moves!',
                              '⏳ Even if a supercomputer made ONE TRILLION moves every second on a 64-disc tower, it '
                              'would still need about 213 days to finish all 18.4 quintillion moves!',
                              '🔄 The smallest disc makes slightly MORE than half of all moves in an optimal solution — '
                              'for 3 discs (7 total moves), the tiny top disc moves 4 times!',
                              '🎯 Notice the parity pattern: for an ODD number of discs (3, 5, 7), send the smallest '
                              'disc straight to the TARGET peg on move 1; for an EVEN number of discs (2, 4, 6), send '
                              'it to the SPARE peg on move 1!',
                              "🧠 Psychologists use Tower of Hanoi to measure 'planning ahead' (executive function) in "
                              'the brain — because you have to picture sub-goals several moves before executing them!'],
                    'reveals': [('How many legal arrangements exist for N discs across 3 pegs?',
                                 'Exactly 3ⁿ! Since each of the N discs can sit on Peg A, Peg B, or Peg C — and their '
                                 'relative order on any peg is fixed by size — there are 3³ = 27 legal states for 3 '
                                 'discs and 3⁴ = 81 for 4 discs!'),
                                ("What is the 'Gray Code' connection to Tower of Hanoi?",
                                 'A Gray code lists all binary numbers so only ONE bit flips at a time — and walking a '
                                 'Tower of Hanoi solution flips one disc at a time along the exact corners of an '
                                 'N-dimensional hypercube!'),
                                ("What happens if you add a 4th peg (the Reve's Puzzle)?",
                                 'Adding just ONE extra peg slashes the moves dramatically! With 4 pegs, 4 discs drop '
                                 'from 15 moves down to just 9 moves, and 8 discs drop from 255 moves down to only '
                                 '33!')],
                    'deep_dive': [('Recurrence Relations: T(n) = 2T(n−1) + 1',
                                   'In math, Tower of Hanoi defines a classic recurrence relation: moving n discs '
                                   'costs twice the work of moving (n−1) discs plus 1 bottom move. Solving T(n) = '
                                   '2T(n−1) + 1 with T(1) = 1 telescopes neatly to the closed-form formula 2ⁿ − 1!'),
                                  ('Fractals Inside the Hanoi Graph',
                                   'Draw a dot for every legal position of N discs on 3 pegs and connect any two dots '
                                   'separated by 1 legal move. For N = 1 you get a triangle; for N = 2, three '
                                   'triangles joined at corners; as N grows, the network converges into the '
                                   'self-similar Sierpiński gasket fractal!')],
                    'quiz': []},
 'world-explorer': {'facts': ['🇪🇺 Europe is the second-smallest continent by area, yet packs around 44 countries and '
                              'more than 200 spoken languages onto a giant peninsula rich in winding coastlines and '
                              'fjords!',
                              '🌎 North America stretches from icy Arctic tundra in Canada and Alaska down through vast '
                              'prairies and the Grand Canyon to tropical rainforests and coral reefs in Central '
                              'America and the Caribbean!',
                              "🌋 Over 75% of Earth's active volcanoes and ~90% of major earthquakes happen along the "
                              "'Ring of Fire' — a 40,000-km horseshoe rimming the Pacific Ocean where tectonic plates "
                              'collide!',
                              '⛰️ Measured from its base deep on the ocean floor to its snowy peak in Hawaii, Mauna '
                              'Kea is over 10,200 metres tall — making it taller from base to summit than Mount '
                              'Everest!',
                              "🌊 Deep in the western Pacific lies the Mariana Trench's Challenger Deep — almost 11,000 "
                              'metres below the waves, deep enough to submerge Mount Everest with over 2 kilometres of '
                              'water still on top!',
                              '🧭 The Equator (0° latitude) slices across 13 countries and gets nearly equal 12-hour '
                              'days and 12-hour nights all year long, while the Prime Meridian (0° longitude) runs '
                              'through Greenwich in London!'],
                    'reveals': [('Which country stretches across the most time zones (including overseas territories)?',
                                 'France! Because of its overseas islands and territories spread across the Atlantic, '
                                 "Indian, and Pacific oceans, France spans 12 time zones — more than Russia's 11 "
                                 'contiguous zones!'),
                                ('Where do the Equator and Prime Meridian cross?',
                                 'Right in the Atlantic Ocean in the Gulf of Guinea off the coast of West Africa — a '
                                 "watery spot playfully nicknamed 'Null Island' (0°N, 0°E) by mapmakers!"),
                                ('Why do mountain peaks near the Equator still wear snowcaps?',
                                 'Because air gets thinner and colder as you climb higher — dropping roughly 6.5°C for '
                                 'every 1,000 metres of elevation, so peaks like Mount Kilimanjaro (5,895 m) stay icy '
                                 'even near the Equator!')],
                    'deep_dive': [('Latitude, Longitude & Great-Circle Flight Paths',
                                   'Why do airplanes flying from New York to Tokyo curve far north over Alaska instead '
                                   "of flying 'straight across' on a flat map? Because on a curved 3D sphere, the "
                                   "shortest path between two cities is always a 'great circle' arc — which looks "
                                   'curved when flattened onto paper!'),
                                  ('Plate Tectonics: Continents on the Move',
                                   "Earth's crust rides atop about a dozen major tectonic plates drifting at roughly 2 "
                                   'to 10 centimetres a year — about as fast as your fingernails grow! Over millions '
                                   'of years, colliding plates push up the Himalayas while spreading ocean ridges '
                                   'slowly widen the Atlantic.')],
                    'quiz': []}}
