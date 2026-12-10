# HodderNet mini-sites for category: people (12 sites)
# Single source of truth for this category — imported by content_data.py

SITES = [{'slug': 'feelings',
  'emoji': '💗',
  'title': 'Big Feelings',
  'category': 'people',
  'tags': 'feelings big emotions happy sad angry calm brave',
  'intro_title': 'Tools for when feelings feel HUGE',
  'facts': ["🌬️ Slow 'box breathing' — breathe in for 4, hold for 4, breathe out for 4, hold for 4 — tells "
            'your body it is safe to calm down!',
            '🌊 Big feelings are like ocean waves: they rise up high, crest, and then always roll back down '
            'again.',
            "🦁 Being brave doesn't mean you never feel scared — it means doing something kind or important "
            'even when your tummy feels wobbly!',
            '🎨 Drawing, dancing, or squeezing a cushion are great ways to let big energy out safely.',
            '🫂 Talking to a trusted grown-up or friend cuts a worry in half — you never have to carry a big '
            'feeling all by yourself.',
            '🌱 Feeling proud of trying hard (even when you make a mistake!) helps your brain grow stronger.'],
  'reveals': [('What can I do when I feel really angry?',
               "Try pressing 'pause'! Take three slow dragon breaths, step into a quiet corner, or count "
               'backwards from 10 before you speak.'),
              ('Is it okay to feel shy or worried?',
               'Totally! Almost everyone feels shy in new places. Starting with one tiny step — like a wave '
               'or a smile — gets easier every time.'),
              ('Why do mistakes feel so frustrating?',
               'Because you care about doing well! Every scientist, athlete and artist makes hundreds of '
               'mistakes on the way to learning something new.')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🌡️ Feelings Thermometer &amp; Reset Toolkit</h2>\n'
                          '    <p style="margin-bottom:10px">Tap the zone that matches how your brain &amp; '
                          'body feel right now — get instant science-backed reset ideas (check off any tool '
                          'you try to earn a ⭐ star!).</p>\n'
                          '    <div class="game-controls" id="feel-zones">\n'
                          '      <button class="game-pill active" type="button" data-fz="green">🟢 Calm &amp; '
                          'Ready</button>\n'
                          '      <button class="game-pill" type="button" data-fz="yellow">🟡 Wiggly / Worried '
                          '/ Overloaded</button>\n'
                          '      <button class="game-pill" type="button" data-fz="red">🔴 Frustrated / '
                          'Meltdown Zone</button>\n'
                          '      <button class="game-pill" type="button" data-fz="blue">🔵 Low-Battery / '
                          'Tired / Sad</button>\n'
                          '    </div>\n'
                          '    <div id="feel-desc" class="fact" '
                          'style="text-align:center;font-weight:bold"></div>\n'
                          '    <div id="feel-tools" class="factgrid" style="margin-top:10px"></div>\n'
                          '    <div class="quiz-score" id="feel-status" '
                          'style="text-align:center;margin-top:10px" aria-live="polite"></div>\n'
                          '  </section>',
                  'js': '(function(){\n'
                        '  var zones={\n'
                        '    green:{desc:"🟢 Green Zone — Brain feels steady, curious, and ready to build, '
                        'learn, or play!",\n'
                        '      tools:["🚀 Tackle a tricky coding or chemistry puzzle while your focus is '
                        'high!","💛 Notice one kind thing you can say or share with someone today.","📓 Jot '
                        'down a cool idea in your Discovery Notebook!","💧 Grab a quick sip of water so your '
                        'battery stays topped up!"]},\n'
                        '    yellow:{desc:"🟡 Yellow Zone — Energy is speeding up, worries are buzzing, or '
                        'the room is getting too loud (sensory cup at 75%!).",\n'
                        '      tools:["🎧 Put on quiet headphones or step into a calmer room for 3 '
                        'minutes.","💪 Do 10 wall push-ups or squeeze a pillow (proprioceptive heavy work '
                        'calms nerves!).","🌬️ Try 2 rounds of Box Breathing (in 4 · hold 4 · out 4 · hold '
                        '4).","⏱️ Break whatever feels huge into ONE tiny 2-minute Side Quest!"]},\n'
                        '    red:{desc:"🔴 Red Zone — Big wave! Your brain\'s alarm bell is ringing loud. '
                        'Safety first — talking can wait until the wave drops!",\n'
                        '      tools:["🧊 Splash cool water on your face or hold a cold glass of water '
                        '(triggers instant dive reflex!).","🛑 Say or signal: \'I need 5 quiet minutes alone, '
                        'then I\'ll talk.\'","💨 Blow out 3 giant \'dragon breaths\' slowly through your '
                        'mouth.","🧱 Let your hands stay busy with a fidget, drawing, or sorting LEGO bricks '
                        'in silence."]},\n'
                        '    blue:{desc:"🔵 Blue Zone — Brain battery is running low (tired, sad, bored, or '
                        'post-masking crash). Be extra gentle with yourself!",\n'
                        '      tools:["🍎 Check your body dashboard: have you had water or a crunchy snack '
                        'lately?","🛋️ Cozy recharge: dim the lights (try 🌌 Space Dark mode!) and rest for 10 '
                        'minutes.","🫂 Sit next to a parent, pet, or favourite stuffed friend — no pressure '
                        'to talk.","🎵 Listen to calm instrumental music or explore 5 random facts in the '
                        'Fact Machine."]}\n'
                        '  };\n'
                        '  var z="green",tried={};\n'
                        '  var '
                        'dEl=document.getElementById("feel-desc"),tEl=document.getElementById("feel-tools"),sEl=document.getElementById("feel-status");\n'
                        '\n'
                        '  function render(){\n'
                        '    var cur=zones[z];\n'
                        '    dEl.textContent=cur.desc;\n'
                        '    tEl.innerHTML="";\n'
                        '    cur.tools.forEach(function(txt,i){\n'
                        '      var key=z+"-"+i;\n'
                        '      var b=document.createElement("button");\n'
                        '      b.type="button";\n'
                        '      b.className="quiz-opt"+(tried[key]?" correct":"");\n'
                        '      b.style.borderRadius="14px";b.style.textAlign="left";b.style.padding="10px '
                        '14px";\n'
                        '      b.textContent=(tried[key]?"✅ Tried: ":"✨ Try: ")+txt;\n'
                        '      b.addEventListener("click",function(){\n'
                        '        tried[key]=!tried[key];\n'
                        '        var cnt=Object.keys(tried).filter(function(k){return tried[k];}).length;\n'
                        '        if(cnt>=2&&window.HodderNet){window.HodderNet.markStar("feelings");}\n'
                        '        sEl.textContent=cnt?"🌟 Reset tools explored: "+cnt+" — you\'re building a '
                        'pro emotional toolkit!":"Tap any reset tool above to mark it tried!";\n'
                        '        render();\n'
                        '      });\n'
                        '      tEl.appendChild(b);\n'
                        '    });\n'
                        '  }\n'
                        '  document.getElementById("feel-zones").addEventListener("click",function(e){\n'
                        '    var b=e.target.closest("[data-fz]");if(!b)return;\n'
                        '    z=b.dataset.fz;\n'
                        '    document.querySelectorAll("#feel-zones '
                        '.game-pill").forEach(function(x){x.classList.remove("active");});\n'
                        '    b.classList.add("active");\n'
                        '    render();\n'
                        '  });\n'
                        '  render();\n'
                        '})();'}},
 {'slug': 'empathy',
  'emoji': '🤝',
  'title': 'Empathy & Understanding',
  'category': 'people',
  'tags': 'empathy kindness understanding others feelings care',
  'intro_title': "Walking in someone else's shoes",
  'facts': ["👟 Empathy means imagining what it feels like to walk in someone else's shoes — seeing the world "
            'from their point of view!',
            '👀 People show feelings with more than words: raised eyebrows, crossed arms, or a quiet voice '
            'can all be clues.',
            '📖 Reading stories actually boosts empathy — it lets your brain practise seeing life through '
            "different characters' eyes!",
            '👂 Active listening means looking at the speaker, letting them finish, and asking a kind '
            'question about what they shared.',
            '🐕 Dogs are empathy experts too — studies show dogs often come over to comfort people who are '
            'crying.',
            '🌈 Two people can experience the exact same event and feel totally different about it — and both '
            'feelings make sense!'],
  'reveals': [('What is the difference between sympathy and empathy?',
               'Sympathy is feeling sorry for someone from afar; empathy is sitting beside them and trying '
               'to truly understand how they feel.'),
              ('How can you tell if a friend is feeling left out?',
               'Look for clues like standing off to the side or looking down. Inviting them to join your '
               'game can turn their whole day around!'),
              ('Why does reading books help build empathy?',
               "When you read a story, your brain lights up as if you're experiencing the character's "
               "adventure yourself — it's like a workout for understanding others.")],
  'quiz': [('What does empathy mean?',
            ['Imagining how someone else feels',
             'Always agreeing with everyone',
             "Ignoring people's feelings"],
            0),
           ('Which hobby is proven to boost empathy?',
            ['Reading stories', 'Staring at a wall', 'Forgetting names'],
            0),
           ('What is a great way to show active listening?',
            ['Letting someone finish and asking a kind question',
             'Interrupting with your own story',
             'Walking away'],
            0)],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>👟 Perspective-Switcher &amp; Empathy Lens</h2>\n'
                          '    <div class="game-controls" id="emp-nav" style="margin-bottom:8px"></div>\n'
                          '    <div id="emp-scene" class="periodic-detail" '
                          'style="margin-bottom:10px"></div>\n'
                          '    <div class="game-controls" id="emp-lens" style="margin-bottom:8px"></div>\n'
                          '    <div class="fact" id="emp-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/empathy-lab.js"></script>\n'
                          '  </section>',
                  'js': ''}},
 {'slug': 'teamwork',
  'emoji': '🤝',
  'title': 'Teamwork & Cooperation',
  'category': 'people',
  'tags': 'teamwork cooperation friends together sharing helping',
  'intro_title': 'Together is better than alone',
  'facts': ['🐜 Ants work together in supercolonies — millions of ants can cooperate on one giant nest!',
            '🦆 Geese fly in a V-formation because taking turns to lead makes the whole flock less tired.',
            '🐝 Worker bees spend their whole lives helping the queen and the colony — every single bee has a '
            'job.',
            "🏆 The best teams aren't the most talented — they're the ones that communicate and trust each "
            'other.',
            '🤝 When you cooperate, your brain releases oxytocin — the same chemical as a hug!',
            "🎯 A team with a shared goal achieves more than the sum of its parts — it's called synergy."],
  'reveals': [('What is the tallest structure ever built by ants?',
               "An ant hill in Brazil that was 8 metres tall — that's like a 3-storey house made of tiny "
               'ants!'),
              ('Why do wolves hunt in packs?',
               'Because a pack can take down animals much bigger than a single wolf — teamwork makes the '
               'dream work, even for wolves!'),
              ('What is the best way to learn teamwork?',
               "Practice! Every group game, every shared task, every 'we did it together' makes the next "
               'team mission easier.')],
  'quiz': [('Why do geese fly in a V?',
            ['To take turns leading and save energy', 'Because it looks cool', 'To stay in line'],
            0),
           ('What is synergy?', ['Teamwork beats individual effort', 'A type of dance', 'A feeling'], 0),
           ('What chemical does cooperation release?', ['Oxytocin', 'Adrenaline', 'Cortisol'], 0)],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🤝 Teamwork Crew &amp; Brain Superpower Matcher</h2>\n'
                          '    <div id="tm-prompt" class="periodic-detail" '
                          'style="text-align:center;font-weight:800;margin-bottom:10px"></div>\n'
                          '    <div class="game-controls" id="tm-crew" style="margin-bottom:8px"></div>\n'
                          '    <div class="fact" id="tm-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/teamwork-crew-lab.js"></script>\n'
                          '  </section>',
                  'js': ''}},
 {'slug': 'jobs',
  'emoji': '👩\u200d🚒',
  'title': 'Jobs & Helpers',
  'category': 'people',
  'tags': 'jobs helpers firefighters doctors teachers community',
  'intro_title': 'People who help — and what they do!',
  'facts': ["🚒 A firefighter's suit protects them from heat of over 1,000°C — but they still feel warm "
            'inside!',
            '👩\u200d🔬 A marine biologist studies sea creatures — they might dive with whales or study '
            'deep-sea fish.',
            "🍳 A chef's knife skills come from practice — a real chef can chop vegetables faster than you "
            'can blink!',
            '🚀 An astronaut trains for YEARS before going to space — they practise floating in giant water '
            'tanks.',
            "📚 A librarian doesn't just shush — they help people find stories, information and adventure.",
            "🔧 Mechanics fix cars, but they also have to be detectives — following clues to find what's "
            'wrong!'],
  'reveals': [('What does a doctor do all day?',
               'They diagnose and treat illness — but a huge part of the job is listening. Doctors say the '
               'most important tool they use is their ears!'),
              ('Why do some people change jobs?',
               'Because interests change! A scientist might become a teacher, or a pilot might become an '
               'author — life is long and interesting.'),
              ('What is the oldest job in the world?',
               'Farming! People have been growing food for about 10,000 years — longer than any other job.')],
  'quiz': [('What does a marine biologist study?', ['Sea creatures', 'Stars', 'Rocks'], 0),
           ('How long does an astronaut train?', ['Years', 'Days', 'Hours'], 0),
           ('What is the oldest job?', ['Farming', 'Doctor', 'Teacher'], 0)],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🚨 Community Helper Dispatch Center</h2>\n'
                          '    <div id="job-prompt" class="periodic-detail" '
                          'style="text-align:center;font-weight:800;margin-bottom:10px"></div>\n'
                          '    <div class="game-controls" id="job-choices" style="margin-bottom:8px"></div>\n'
                          '    <div class="fact" id="job-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/jobs-helpers-lab.js"></script>\n'
                          '  </section>',
                  'js': ''}},
 {'slug': 'kindness',
  'emoji': '💝',
  'title': 'Kindness Corner',
  'category': 'people',
  'tags': 'kindness being kind friends sharing helping',
  'intro_title': 'Small acts, big feelings',
  'facts': ["💛 Being kind makes YOUR brain happy too — scientists call it the 'helper's high'.",
            '🐒 Chimpanzees comfort each other after a fight — they hug and kiss to make up.',
            "🤗 Hugging releases oxytocin, the 'cuddle chemical' that makes you feel safe.",
            '👶 Babies as young as 1 year old help adults pick up dropped things — kindness starts early!',
            '🌊 Kindness spreads like a wave — one person being kind makes it more likely others will be kind '
            'too.',
            '🗣️ Listening carefully is a form of kindness — it tells someone they matter.'],
  'reveals': [('What is the golden rule?',
               "Treat other people the way you'd like to be treated. Almost every culture in the world has a "
               'version of this rule!'),
              ('Why do people help each other?',
               "Because helping feels good — your brain gives you a little reward when you help. We're built "
               'to be kind!'),
              ('Can kindness be learned?',
               'Yes! Every small act of kindness is like a practice rep — the more you do it, the more '
               'natural it becomes.')],
  'quiz': [('What is the golden rule?',
            ['Treat others as you want to be treated', 'Eat your vegetables', 'Go to bed early'],
            0),
           ('What chemical does a hug release?', ['Oxytocin', 'Adrenaline', 'Melatonin'], 0),
           ('How old are the earliest helpers?', ['1 year old', '5 years old', '10 years old'], 0)],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>💛 Kindness Ripple Effect Garden</h2>\n'
                          '    <div class="game-controls" id="kind-actions" '
                          'style="margin-bottom:8px"></div>\n'
                          '    <div style="text-align:center;margin:6px 0">\n'
                          '      <canvas id="kind-canvas" width="600" height="240" '
                          'style="max-width:100%;border:3px solid var(--pink, '
                          '#f06595);border-radius:16px"></canvas>\n'
                          '    </div>\n'
                          '    <div class="game-controls">\n'
                          '      <button class="surprise-btn" id="kind-quest" type="button">🎲 Real-Life '
                          'Kindness Quest!</button>\n'
                          '    </div>\n'
                          '    <div class="fact" id="kind-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/kindness-ripple-lab.js"></script>\n'
                          '  </section>',
                  'js': ''}},
 {'slug': 'emotions',
  'emoji': '😊',
  'title': 'Feelings & Emotions',
  'category': 'people',
  'tags': 'emotions feelings happy sad angry calm vocabulary',
  'intro_title': 'All feelings are welcome here',
  'facts': ["😢 Crying releases 'stress tears' that are chemically different from regular tears — they can "
            'actually calm you down!',
            '😄 Laughter is social glue — babies start laughing at around 3-4 months, before they even talk.',
            '😤 Anger is a signal, not a flaw — it tells you something important matters to you.',
            "🤗 Hugging releases oxytocin, the 'cuddle chemical' that makes you feel safe and connected.",
            "😴 Sleep helps feelings — a good night's sleep makes big emotions feel more manageable the next "
            'day.',
            "🗣️ Naming your feelings makes them smaller — scientists call it 'name it to tame it'."],
  'reveals': [('Why do we get butterflies in our tummy when nervous?',
               'Your brain and gut are connected by a superhighway called the vagus nerve — nervous feelings '
               'travel straight to your stomach!'),
              ("What are the 'five basic feelings'?",
               'Scientists often list happy, sad, angry, scared and surprised — though feelings mix together '
               'in lots of ways!'),
              ('Can you catch yawns and feelings?',
               "Sort of! Mirror neurons in your brain make you feel what you see — that's why watching "
               'someone yawn makes you want to yawn too.')],
  'quiz': [('What does a hug release?', ['Oxytocin', 'Adrenaline', 'Melatonin'], 0),
           ('What is it called to name your feelings?',
            ['Name it to tame it', 'Feel it to feel it', 'Say it to slay it'],
            0),
           ('Why do we get butterflies when nervous?',
            ['Brain-gut connection', 'Eating too much', 'Being cold'],
            0)],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🎭 Emotion Detective &amp; Face Expression Studio</h2>\n'
                          '    <div class="game-controls" id="emo-presets" style="margin-bottom:8px"></div>\n'
                          '    <div style="text-align:center;margin:6px 0">\n'
                          '      <canvas id="emo-canvas" width="420" height="230" '
                          'style="max-width:100%;border:3px solid '
                          'var(--yellow);border-radius:16px;background:#0f172a"></canvas>\n'
                          '    </div>\n'
                          '    <div class="mastery-grid" style="max-width:500px;margin:8px auto">\n'
                          '      <label class="mastery-row"><span id="emo-brow-l">🤨 Eyebrows:</span><input '
                          'id="emo-brow" type="range" min="-25" max="25" value="10"><span></span></label>\n'
                          '      <label class="mastery-row"><span id="emo-eye-l">👀 Eyes:</span><input '
                          'id="emo-eye" type="range" min="4" max="22" value="12"><span></span></label>\n'
                          '      <label class="mastery-row"><span id="emo-mouth-l">👄 Mouth:</span><input '
                          'id="emo-mouth" type="range" min="-25" max="30" value="26"><span></span></label>\n'
                          '    </div>\n'
                          '    <div class="game-controls">\n'
                          '      <button class="surprise-btn" id="emo-quiz" type="button">🕵️ Play Emotion '
                          'Detective!</button>\n'
                          '    </div>\n'
                          '    <div class="fact" id="emo-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/emotion-studio-lab.js"></script>\n'
                          '  </section>',
                  'js': ''}},
 {'slug': 'recycling',
  'emoji': '♻️',
  'title': 'Recycle & Our Planet',
  'category': 'people',
  'tags': 'recycle planet earth nature helpers green environment',
  'intro_title': 'Our Earth deserves a second chance',
  'facts': ['♻️ A glass bottle can take over a MILLION years to break down — but recycling it saves energy '
            'and keeps it out of landfill.',
            "📦 About 1/3 of all food produced in the world is wasted — that's enough to feed 2 billion "
            'people.',
            "🐢 Sea turtles mistake plastic bags for jellyfish — they've been eating them for decades!",
            "🌍 The Earth has one moon, one atmosphere, and one ocean system — there's no 'Planet B'!",
            '🔋 Recycling one aluminium can saves enough energy to power a TV for 3 hours.',
            '🌱 Planting trees helps fight climate change — a single tree can absorb about 22kg of carbon '
            'dioxide per year.'],
  'reveals': [('What happens to a plastic bottle if you recycle it?',
               'It gets cleaned, shredded, melted and turned into new fibres — which can become fleeces, '
               'carpets or even new bottles!'),
              ('Why is food waste a problem?',
               'Because wasted food also wastes the water, land and energy used to grow it — plus it sends '
               'methane to landfill where it traps heat.'),
              ('What can you do to help the planet today?',
               'Small things add up! Pick up litter, reuse something, walk or cycle, and tell a friend about '
               'it.')],
  'quiz': [('How long does a glass bottle take to break down?',
            ['Over a million years', '100 years', '10 years'],
            0),
           ('What do sea turtles mistake for jellyfish?', ['Plastic bags', 'Fish', 'Rocks'], 0),
           ('What does recycling one aluminium can save?',
            ['Enough energy to power a TV for 3 hours', "A whole day's electricity", 'Nothing'],
            0)],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>♻️ Recycling &amp; Compost Conveyor Sorter</h2>\n'
                          '    <div id="rec-hud" class="periodic-detail" '
                          'style="text-align:center;margin-bottom:6px;font-weight:800"></div>\n'
                          '    <div style="text-align:center;margin:6px 0">\n'
                          '      <canvas id="rec-canvas" width="600" height="220" '
                          'style="max-width:100%;border:3px solid '
                          'var(--green);border-radius:16px;background:#0f172a"></canvas>\n'
                          '    </div>\n'
                          '    <div class="game-controls" id="rec-bins" style="margin-top:8px"></div>\n'
                          '    <div class="fact" id="rec-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/recycling-sorter-lab.js"></script>\n'
                          '  </section>',
                  'js': ''}},
 {'slug': 'holidays',
  'emoji': '🎊',
  'title': 'Holidays Around the World',
  'category': 'people',
  'tags': 'holidays festivals around world celebrations christmas diwali',
  'intro_title': 'Celebrations from every corner of the globe',
  'facts': ["🏮 China's Lantern Festival ends Chinese New Year — millions of paper lanterns light up the "
            'night sky.',
            '🦃 Thanksgiving in America is about giving thanks and sharing food with the people you love.',
            "🎉 Diwali is the 'festival of lights' — families light oil lamps and share sweets with "
            'neighbours.',
            '🎄 Christmas in Australia happens in SUMMER — families often have barbecue on Christmas Eve!',
            '🥚 Easter in Europe has strange traditions — in France, bells fly to Rome and leave chocolate '
            'eggs behind!',
            '🌸 Hanami is the Japanese festival of cherry blossom — friends and families picnic under the '
            'pink trees.'],
  'reveals': [('Why do we celebrate the same holidays in different ways?',
               'Because each country adds its own traditions — holidays are like recipes that families pass '
               'down and change over time.'),
              ('What is the most celebrated holiday in the world?',
               'Christmas is celebrated by over 2 billion people — but there are hundreds of other holidays '
               'too, from Ramadan to Diwali to Nowruz.'),
              ('What do different cultures do to welcome the new year?',
               'Japan rings a bell 108 times, Spain eats 12 grapes at midnight, and Denmark throws plates at '
               'your front door!')],
  'quiz': [('What festival lights up millions of lanterns?', ['Lantern Festival', 'Christmas', 'Easter'], 0),
           ("What does 'Diwali' mean?", ['Festival of lights', 'Winter feast', 'Spring picnic'], 0),
           ('Where do people have barbecue at Christmas?', ['Australia', 'Norway', 'Russia'], 0)],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🎆 Global Holidays &amp; Celebrations Wheel</h2>\n'
                          '    <div style="text-align:center;margin:6px 0">\n'
                          '      <canvas id="hol-canvas" width="440" height="270" '
                          'style="max-width:100%;border:3px solid '
                          'var(--purple);border-radius:16px;background:#0f172a"></canvas>\n'
                          '    </div>\n'
                          '    <div class="game-controls" style="margin-bottom:8px">\n'
                          '      <button class="surprise-btn" id="hol-spin" type="button">🎡 Spin the '
                          'Celebrations Wheel!</button>\n'
                          '    </div>\n'
                          '    <div class="game-controls" id="hol-list"></div>\n'
                          '    <div class="fact" id="hol-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/holidays-wheel-lab.js"></script>\n'
                          '  </section>',
                  'js': ''}},
 {'slug': 'amazing-brains',
  'emoji': '🧠',
  'title': 'Amazing Brains & Neurodiversity',
  'category': 'people',
  'tags': 'brains neurodiversity autism adhd audhd giftedness hyperfocus thinking strengths executive '
          'function',
  'intro_emoji': '🧠',
  'intro_title': 'Every brain has its own awesome operating system!',
  'facts': ["🌈 'Neurodiversity' is the scientific idea that human brains naturally come in many different "
            'wiring styles — just like biodiversity makes a rainforest strong, different brains make '
            'humanity creative!',
            '💻 Some brains run like Windows, some like macOS, and some like Linux — ADHD, autistic, AuDHD, '
            "and gifted brains aren't 'broken' computers, they just run a different operating system with "
            'unique superpowers!',
            "⚡ 'Hyperfocus' is a real brain superpower where an interest-driven brain locks onto a "
            'fascinating topic (like LEGO, coding, chemistry, or Minecraft) with laser-beam intensity!',
            '🔍 Autistic and AuDHD brains often excel at deep pattern recognition, noticing tiny details '
            'others miss, honest logical thinking, and building encyclopaedic knowledge about favourite '
            'topics!',
            '🎢 Having BOTH autistic and ADHD traits (often called AuDHD) can feel like having two captains '
            'in one spaceship: one loves predictable routines and deep dives, while the other craves '
            'novelty, movement, and new quests!',
            "🧬 Scientists have found that gifted brains often develop unevenly ('asynchronous development') "
            '— meaning a 9-year-old might think about black holes like a teenager while still needing normal '
            '9-year-old breaks when frustrated!',
            "🏗️ World-famous animal scientist Temple Grandin credits her autistic 'thinking in pictures' "
            'brain for helping her design kinder, smarter farms that nobody else could imagine!',
            "🔋 Masking (working extra hard to hide your natural fidgets or pretend noisy rooms don't bother "
            'you) drains your brain battery fast — having safe places to be 100% yourself recharges it!',
            "🎯 An 'interest-based nervous system' fires up with curiosity, challenge, novelty, and urgency — "
            'which is why turning a boring chore into a timed game or curiosity puzzle works way better than '
            'just trying harder!',
            '🤝 The smartest teams in science, engineering, and NASA include many different kinds of thinkers '
            'working side by side!'],
  'reveals': [('Why can I focus on LEGO or Minecraft for 2 hours, yet struggle to start a 5-minute '
               'worksheet?',
               'Because ADHD/AuDHD brains have an interest-based nervous system! When something sparks '
               'curiosity or immediate feedback, your brain releases dopamine smoothly; when a task feels '
               "boring or unclear, your brain's 'ignition switch' needs a tiny boost like a timer, music, or "
               'breaking step 1 super small!'),
              ("What does 'asynchronous development' mean?",
               "It means different skills grow at different speeds — like having a 15-year-old's science "
               "brain, a 9-year-old's energy, and totally normal kid feelings all at the same time. That's "
               'super common for bright kids!'),
              ('Why do fidgets or moving actually HELP some brains listen better?',
               'Gentle movement (like squeezing a stress ball, doodling, or rocking on a wobble stool) gives '
               'your brain just enough background stimulation so the thinking part can stay locked in!'),
              ("What is 'stimming'?",
               'Repetitive soothing movements or sounds — like tapping fingers, humming, spinning a pen, or '
               "pacing — that help regulate your nervous system when you're super excited, thinking hard, or "
               'feeling overloaded!'),
              ('How can you explain your brain to a friend or teacher?',
               "Simple and proud! For example: 'My brain notices details super fast, and headphones help me "
               "think when the room gets loud.'")],
  'deep_dive': [('Dopamine & The Prefrontal Cortex',
                 "Dopamine isn't just a 'happiness' chemical — it's the brain's motivation and "
                 'signal-to-noise messenger! In ADHD brains, dopamine clears out of synapses faster, which '
                 'is why clear goals, novelty, movement, and bite-sized checkpoints act like rocket fuel for '
                 'focus.'),
                ('Monotropism (The Attention Tunnel)',
                 "Psychologist Dinah Murray described autistic attention as 'monotropic' — like a bright "
                 'spotlight beam that pours huge energy into ONE deep interest at a time (amazing for '
                 'mastery!), which is also why sudden interruptions feel jarring and need a 2-minute '
                 'heads-up!')],
  'custom_game': {'html': '<section class="card">\n'
                          "    <h2>🧠 Build Your Brain Owner's Manual</h2>\n"
                          '    <p style="margin-bottom:10px">Tap your favourite <strong>Brain '
                          'Superpowers</strong> and <strong>Battery Rechargers</strong> to create your own '
                          "custom Brain Owner's Manual (saved offline on this device)!</p>\n"
                          '    <h3 style="color:var(--blue-dark);margin:8px 0 6px">⚡ My Brain '
                          'Superpowers:</h3>\n'
                          '    <div class="game-controls" id="brain-powers">\n'
                          '      <button class="game-pill" type="button" data-bp="🔍 Pattern Spotter">🔍 '
                          'Pattern Spotter</button>\n'
                          '      <button class="game-pill" type="button" data-bp="⚡ Deep Hyperfocus">⚡ Deep '
                          'Hyperfocus</button>\n'
                          '      <button class="game-pill" type="button" data-bp="🧱 Master Builder">🧱 Master '
                          'Builder</button>\n'
                          '      <button class="game-pill" type="button" data-bp="📚 Fact Encyclopaedia">📚 '
                          'Fact Encyclopaedia</button>\n'
                          '      <button class="game-pill" type="button" data-bp="🎨 Big Imagination">🎨 Big '
                          'Imagination</button>\n'
                          '      <button class="game-pill" type="button" data-bp="💛 Deep Justice &amp; '
                          'Fairness">💛 Fairness &amp; Justice</button>\n'
                          '      <button class="game-pill" type="button" data-bp="🧩 Problem Solver">🧩 '
                          'Problem Solver</button>\n'
                          '    </div>\n'
                          '    <h3 style="color:var(--pink-dark);margin:10px 0 6px">🔋 What Recharges My '
                          'Brain Battery:</h3>\n'
                          '    <div class="game-controls" id="brain-recharge">\n'
                          '      <button class="game-pill" type="button" data-br="🎧 Quiet Headphones">🎧 '
                          'Quiet Headphones</button>\n'
                          '      <button class="game-pill" type="button" data-br="🏃 Movement / Jump Break">🏃 '
                          'Movement Break</button>\n'
                          '      <button class="game-pill" type="button" data-br="⏱️ Visual Timer">⏱️ Visual '
                          'Timer</button>\n'
                          '      <button class="game-pill" type="button" data-br="🧱 10-Min Build Time">🧱 '
                          '10-Min Build Time</button>\n'
                          '      <button class="game-pill" type="button" data-br="💧 Cold Water &amp; '
                          'Snack">💧 Water &amp; Snack</button>\n'
                          '      <button class="game-pill" type="button" data-br="⏰ 2-Min Heads-Up Before '
                          'Switching">⏰ 2-Min Transition Warning</button>\n'
                          '      <button class="game-pill" type="button" data-br="🌌 Dim / Calm Lighting">🌌 '
                          'Calm Lighting</button>\n'
                          '    </div>\n'
                          '    <div id="brain-manual" class="fact" '
                          'style="margin-top:10px;text-align:center"></div>\n'
                          '  </section>',
                  'js': '(function(){\n'
                        '  var KEY="hoddernet-brain-manual";\n'
                        '  var state={powers:["🔍 Pattern Spotter","🧱 Master Builder"],recharge:["🎧 Quiet '
                        'Headphones","⏱️ Visual Timer"]};\n'
                        '  try{\n'
                        '    var s=JSON.parse(localStorage.getItem(KEY));\n'
                        '    if(s&&Array.isArray(s.powers)&&Array.isArray(s.recharge))state=s;\n'
                        '  }catch(e){}\n'
                        '  var out=document.getElementById("brain-manual");\n'
                        '  function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}}\n'
                        '  function render(){\n'
                        '    '
                        'document.querySelectorAll("[data-bp]").forEach(function(b){b.classList.toggle("active",state.powers.indexOf(b.dataset.bp)!==-1);});\n'
                        '    '
                        'document.querySelectorAll("[data-br]").forEach(function(b){b.classList.toggle("active",state.recharge.indexOf(b.dataset.br)!==-1);});\n'
                        '    out.innerHTML=\n'
                        '      "<strong>📘 MY BRAIN OWNER\'S MANUAL</strong><br>"+\n'
                        '      "⚡ <strong>Superpowers:</strong> "+(state.powers.length?state.powers.join(" · '
                        '"):"Tap any above!")+"<br>"+\n'
                        '      "🔋 <strong>Best Rechargers:</strong> '
                        '"+(state.recharge.length?state.recharge.join(" · "):"Tap any above!");\n'
                        '    if(state.powers.length>=3&&state.recharge.length>=2&&window.HodderNet){\n'
                        '      window.HodderNet.markStar("amazing-brains");\n'
                        '    }\n'
                        '  }\n'
                        '  document.getElementById("brain-powers").addEventListener("click",function(e){\n'
                        '    var b=e.target.closest("[data-bp]");if(!b)return;\n'
                        '    var i=state.powers.indexOf(b.dataset.bp);\n'
                        '    if(i===-1)state.powers.push(b.dataset.bp);else state.powers.splice(i,1);\n'
                        '    save();render();\n'
                        '  });\n'
                        '  document.getElementById("brain-recharge").addEventListener("click",function(e){\n'
                        '    var b=e.target.closest("[data-br]");if(!b)return;\n'
                        '    var i=state.recharge.indexOf(b.dataset.br);\n'
                        '    if(i===-1)state.recharge.push(b.dataset.br);else state.recharge.splice(i,1);\n'
                        '    save();render();\n'
                        '  });\n'
                        '  render();\n'
                        '})();'}},
 {'slug': 'sensory-superpowers',
  'emoji': '🎧',
  'title': 'Sensory World & Calm Lab',
  'category': 'people',
  'tags': 'sensory calm breathing box breathing grounding overload headphones proprioception interoception '
          'audhd',
  'intro_emoji': '🎧',
  'intro_title': 'Your 8 senses & science-backed calm tools!',
  'facts': ['🌟 Humans actually have EIGHT senses, not just five! Alongside Sight, Sound, Smell, Taste, and '
            'Touch, you have Proprioception, Vestibular, and Interoception!',
            "💪 Proprioception is your 'muscle & joint GPS' — it tells you where your arms and legs are "
            "without looking, and 'heavy work' (like wall push-ups or carrying books) calms your nervous "
            'system!',
            '🌀 Your Vestibular sense lives inside your inner ear and tracks balance and spinning — some '
            'brains LOVE swinging and spinning, while others prefer keeping feet firmly on the floor!',
            "🌡️ Interoception is your 'internal dashboard' that notices hunger, thirst, needing the "
            "bathroom, or a racing heart — when you're deep in hyperfocus, it's super easy to miss these "
            'signals, so check-in breaks help!',
            "🥤 Imagine every brain has a 'Sensory Cup': bright fluorescent lights, buzzing fans, loud "
            "cafeterias, and scratchy shirt tags all pour water in. If the cup overflows, that's sensory "
            'overload — NOT bad behaviour!',
            "🎧 Noise-cancelling headphones, sunglasses, soft tagless clothes, and quiet corners aren't "
            "'cheating' — they're smart engineering tools that keep your sensory cup from overflowing!",
            '🌬️ Exhaling slightly slower than you inhale triggers the vagus nerve, which physically slows '
            'your heart rate in under 60 seconds — astronauts and athletes use this exact trick!',
            "🧊 Splashing cool water on your face or sipping ice-cold water activates the 'mammalian dive "
            "reflex', giving an overheated nervous system an instant gentle reset!",
            '🌿 Looking at nature, soft greens, or dark-mode screens reduces visual glare on tired eyes — '
            "that's why HodderNet has Space Dark and Calm Focus themes!",
            '🛡️ Everyone has sensory quirks (even grown-ups who hate nails on a chalkboard or loud chewing!) '
            '— knowing yours is pure self-awareness!'],
  'reveals': [("What is the difference between a 'sensory seeker' and a 'sensory avoider'?",
               'You can even be BOTH! A brain might AVOID loud echoing rooms and scratchy seams, while '
               'SEEKING crunchy snacks, bouncy movement, or awesome music!'),
              ('Why does box breathing (4-4-4-4) actually calm your body?',
               "When stressed, your brain thinks there's a saber-toothed tiger nearby and speeds up your "
               'breathing. Deliberately slowing your breath sends a direct biological message back to your '
               "brain: 'False alarm — we are safe!'"),
              ('What is the 5-4-3-2-1 Grounding trick?',
               'When thoughts are spinning fast, naming 5 things you see, 4 you can touch, 3 you hear, 2 you '
               'smell, and 1 thing you like pulls your brain right back into the calm present moment!'),
              ('Why do bright supermarkets or loud assemblies feel exhausting?',
               'Because your brain is filtering hundreds of overlapping sounds, lights, and smells at once '
               "without an automatic 'mute' button — wearing headphones or taking a 2-minute hallway reset "
               'saves huge energy!'),
              ('How can you notice when your sensory cup is getting 80% full?',
               'Look for early clues: shoulders getting tight, sounds feeling sharper than usual, feeling '
               "grumpy over tiny things, or wanting to cover your ears. That's the perfect time for a quick "
               'reset!')],
  'deep_dive': [('The Vagus Nerve & Parasympathetic Brake',
                 'Your nervous system has a gas pedal (sympathetic: fight-or-flight) and a brake pedal '
                 '(parasympathetic: rest-and-digest). Slow deep breathing and humming vibrate the vagus '
                 'nerve, gently pressing the biological brake pedal!'),
                ('Sensory Gating in the Thalamus',
                 'A deep brain hub called the thalamus acts like a mailroom sorting incoming sensory '
                 'signals. In neurodivergent brains, the mailroom often lets MORE raw detail through — which '
                 'fuels incredible observation AND means quiet breaks are essential maintenance!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🌬️ Guided Box Breathing &amp; 5-4-3-2-1 Calm Lab</h2>\n'
                          '    <p style="margin-bottom:10px">Watch the glowing circle expand and shrink to '
                          'pace your breath — or check off the <strong>5-4-3-2-1 Sensory Grounding</strong> '
                          'steps below!</p>\n'
                          '    <div style="text-align:center;margin:8px 0">\n'
                          '      <canvas id="br-canvas" width="280" height="220" '
                          'style="max-width:100%;border:3px solid '
                          'var(--blue);border-radius:18px;background:var(--surface-alt)"></canvas>\n'
                          '    </div>\n'
                          '    <div class="game-controls">\n'
                          '      <button class="surprise-btn" type="button" id="br-toggle">▶️ Start Box '
                          'Breathing</button>\n'
                          '    </div>\n'
                          '    <hr class="soft-hr">\n'
                          '    <h3 style="color:var(--blue-dark);text-align:center;margin-bottom:8px">🌿 '
                          '5-4-3-2-1 Grounding Check-In (Tap as you notice each one!)</h3>\n'
                          '    <div class="game-controls" id="ground-list">\n'
                          '      <button class="game-pill" type="button" data-g="5">👀 5 things I can '
                          'SEE</button>\n'
                          '      <button class="game-pill" type="button" data-g="4">✋ 4 things I can '
                          'TOUCH</button>\n'
                          '      <button class="game-pill" type="button" data-g="3">👂 3 things I can '
                          'HEAR</button>\n'
                          '      <button class="game-pill" type="button" data-g="2">👃 2 things I can '
                          'SMELL</button>\n'
                          '      <button class="game-pill" type="button" data-g="1">💛 1 thing I LIKE about '
                          'today</button>\n'
                          '    </div>\n'
                          '    <div class="quiz-score" id="br-status" style="text-align:center" '
                          'aria-live="polite">Ready whenever you need a calm reset!</div>\n'
                          '  </section>',
                  'js': '(function(){\n'
                        '  var cv=document.getElementById("br-canvas"),ctx=cv.getContext("2d");\n'
                        '  var '
                        'btn=document.getElementById("br-toggle"),st=document.getElementById("br-status");\n'
                        '  var running=false,startMs=0,cycles=0;\n'
                        '  var phases=[\n'
                        '    {name:"Breathe IN...",col:"#38bdf8",from:42,to:86},\n'
                        '    {name:"HOLD gently...",col:"#a78bfa",from:86,to:86},\n'
                        '    {name:"Breathe OUT...",col:"#34d399",from:86,to:42},\n'
                        '    {name:"HOLD empty...",col:"#fbbf24",from:42,to:42}\n'
                        '  ];\n'
                        '\n'
                        '  function drawCircle(r,col,label,sec){\n'
                        '    ctx.clearRect(0,0,cv.width,cv.height);\n'
                        '    var cx=cv.width/2,cy=cv.height/2;\n'
                        '    ctx.fillStyle=col;ctx.globalAlpha=0.28;\n'
                        '    ctx.beginPath();ctx.arc(cx,cy,r+12,0,Math.PI*2);ctx.fill();\n'
                        '    ctx.globalAlpha=0.92;\n'
                        '    ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.fill();\n'
                        '    ctx.globalAlpha=1;\n'
                        '    ctx.fillStyle="#0f172a";ctx.font="bold 16px Trebuchet MS, '
                        'sans-serif";ctx.textAlign="center";\n'
                        '    ctx.fillText(label,cx,cy-4);\n'
                        '    if(sec)ctx.fillText(sec,cx,cy+18);\n'
                        '  }\n'
                        '\n'
                        '  function loop(){\n'
                        '    if(!running)return;\n'
                        '    var elapsed=(Date.now()-startMs)/1000;\n'
                        '    var totalPhase=Math.floor(elapsed/4);\n'
                        '    var pIdx=totalPhase%4;\n'
                        '    var frac=(elapsed%4)/4;\n'
                        '    var p=phases[pIdx];\n'
                        '    var r=p.from+(p.to-p.from)*frac;\n'
                        '    var secLeft=Math.ceil(4-(elapsed%4));\n'
                        '    drawCircle(r,p.col,p.name,String(secLeft));\n'
                        '    var newCycles=Math.floor(elapsed/16);\n'
                        '    if(newCycles>cycles){\n'
                        '      cycles=newCycles;\n'
                        '      '
                        'if(cycles>=1&&window.HodderNet)window.HodderNet.markStar("sensory-superpowers");\n'
                        '      st.textContent="🌿 Calm cycles completed: "+cycles+" — feel your shoulders '
                        'drop!";\n'
                        '    }\n'
                        '    requestAnimationFrame(loop);\n'
                        '  }\n'
                        '\n'
                        '  btn.addEventListener("click",function(){\n'
                        '    running=!running;\n'
                        '    if(running){startMs=Date.now();btn.textContent="⏸️ Pause Breathing";loop();}\n'
                        '    else{btn.textContent="▶️ Start Box '
                        'Breathing";drawCircle(56,"#74c0fc","Paused","Tap Start");}\n'
                        '  });\n'
                        '\n'
                        '  var grounded={};\n'
                        '  document.getElementById("ground-list").addEventListener("click",function(e){\n'
                        '    var b=e.target.closest("[data-g]");if(!b)return;\n'
                        '    var k=b.dataset.g;grounded[k]=!grounded[k];\n'
                        '    b.classList.toggle("active",grounded[k]);\n'
                        '    var cnt=Object.keys(grounded).filter(function(x){return grounded[x];}).length;\n'
                        '    if(cnt===5){\n'
                        '      st.textContent="🌟 All 5 Grounding Steps Complete! Your brain is anchored & '
                        'steady!";\n'
                        '      '
                        'if(window.HodderNet){window.HodderNet.markStar("sensory-superpowers");window.HodderNet.celebrate();}\n'
                        '    }else{\n'
                        '      st.textContent="🌿 Grounding steps checked: "+cnt+" / 5";\n'
                        '    }\n'
                        '  });\n'
                        '  drawCircle(56,"#74c0fc","Box Breathing","4 · 4 · 4 · 4");\n'
                        '})();'}},
 {'slug': 'friendship-decoder',
  'emoji': '💬',
  'title': 'Friendship & Social Decoder',
  'category': 'people',
  'tags': 'friendship social skills conversation boundaries turn taking info dumping compromise audhd',
  'intro_emoji': '💬',
  'intro_title': 'Clear, honest cheat-codes for awesome friendships!',
  'facts': ['🏓 Great conversations work like a game of Ping-Pong: you share a thought, then bounce the ball '
            "back with a question (like 'What's YOUR favourite game?') so both people get turns!",
            '🚀 Want to share a super-awesome fact dump about Minecraft, history, or chemistry? Try a quick '
            "'Info-Dump Check-In': 'Hey, want to hear 3 wild facts about black holes?' — people LOVE it when "
            "they're invited in!",
            "🛡️ Setting a boundary is actually a KINDNESS! Saying 'I'm having fun, I just need a 5-minute "
            "quiet break' protects the friendship way better than staying until you explode!",
            "🔧 Even the best friends in the world disagree sometimes — what makes a friendship strong isn't "
            "'never arguing', it's knowing how to REPAIR ('Sorry I snapped, I was frustrated — want to "
            "restart?')!",
            '🎯 Shared-interest friendships (LEGO clubs, coding groups, chess, science, Minecraft) are some '
            'of the easiest and happiest friendships because you already speak the same language!',
            "👀 Body-language clues aren't magic: if someone is looking at the door, giving 1-word answers, "
            'or stepping back, they might be ready to switch topics or take a break — you can always just '
            'ASK politely!',
            "⚖️ 'Fair' doesn't always mean 'identical' — sometimes fair means everyone gets what they need "
            'to play happily (like taking turns picking the game rules)!',
            "🎲 Winning graciously ('Good game!') AND losing without quitting ('Whoa, nice move — rematch?') "
            'makes you the #1 person everyone wants to play with!',
            "💬 Direct, kind honesty beats guessing games: 'I didn't understand if you were joking — can you "
            "tell me?' is a totally awesome, brave question to ask!",
            "🌟 You don't need 30 friends to be happy — having 1, 2, or 3 genuine friends who like the real "
            'you is pure gold!'],
  'reveals': [('What if a friend suddenly changes the rules of a game and it feels super unfair?',
               "Pause and breathe first! Then say calmly: 'Hey, I thought we agreed on Rule A — can we "
               "finish this round with Rule A and try your rule next round?'"),
              ('How do you join a group game already happening at recess?',
               'Watch for 20 seconds to see the rules, walk up during a natural pause, and ask clearly: '
               "'That looks fun — can I join the next round?'"),
              ('What if someone accidentally knocks over my LEGO build or messes up my Minecraft base?',
               "It's 100% okay to feel a huge wave of anger! Try: 'Whoa, I worked super hard on that and I'm "
               "really upset right now — I need 2 minutes to cool off, then maybe you can help me rebuild.'"),
              ('Why do some kids say one thing when they mean another (sarcasm)?',
               "Sarcasm uses an exaggerated tone to mean the opposite (like saying 'Great weather!' in a "
               "downpour). If you're ever unsure, it's totally fine to ask: 'Wait, are you joking or "
               "serious?'"),
              ("What is 'parallel play'?",
               'Hanging out happily next to a friend while each building your own LEGO set or drawing your '
               'own picture — low-pressure, cozy, and a totally real way to be great friends!')],
  'deep_dive': [('The Double Empathy Problem',
                 'Researcher Dr. Damian Milton showed that communication hiccups between autistic and '
                 "non-autistic people go BOTH ways — neither side is 'broken', they just have slightly "
                 'different communication dialects, so clear, direct kindness helps everyone!'),
                ('Rejection Sensitive Dysphoria (RSD)',
                 'Many ADHD/AuDHD brains feel criticism or being left out like a sudden physical sting — way '
                 "sharper than the other person intended. Pausing to ask 'Wait — did they actually mean to "
                 "be mean, or were they just busy?' can cut that sting in half!")],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>💬 Social Adventure Simulator (6 Real-Life Scenarios!)</h2>\n'
                          '    <p style="margin-bottom:10px">Pick the response you think works best in each '
                          'everyday scenario — see how it plays out and earn a ⭐ star after 4 '
                          'scenarios!</p>\n'
                          '    <div class="card-head" style="margin-bottom:8px">\n'
                          '      <h3 id="soc-title" style="color:var(--pink-dark);margin:0"></h3>\n'
                          '      <div style="display:flex;gap:6px">\n'
                          '        <button class="mini-btn" type="button" id="soc-prev">⬅️ Prev</button>\n'
                          '        <button class="mini-btn" type="button" id="soc-next">Next ➡️</button>\n'
                          '      </div>\n'
                          '    </div>\n'
                          '    <div id="soc-prompt" class="fact" '
                          'style="font-weight:bold;font-size:1.05rem"></div>\n'
                          '    <div id="soc-opts" class="factgrid" style="margin-top:10px"></div>\n'
                          '    <div class="quiz-score" id="soc-feedback" style="margin-top:10px" '
                          'aria-live="polite"></div>\n'
                          '  </section>',
                  'js': '(function(){\n'
                        '  var scenes=[\n'
                        '    {title:"Scenario 1/6 · Info-Dump Excitement",\n'
                        '     prompt:"You just learned 10 mind-blowing facts about black holes and your '
                        'friend sits down at lunch. You\'re bursting to tell them!",\n'
                        '     opts:[\n'
                        '       {t:"Ask: \'Hey, want to hear 2 wild black hole facts, and then tell me what '
                        'you\'ve been playing?\'",ok:true,fb:"🌟 Ping-Pong Pro! Checking in first invites '
                        'them in AND gives them a turn too!"},\n'
                        '       {t:"Talk non-stop for 10 minutes without checking if they want a '
                        'turn.",ok:false,fb:"💬 Totally understandable when excited — try sharing 2 top facts '
                        'first, then bounce the ball back!"},\n'
                        '       {t:"Say nothing at all because you worry nobody cares.",ok:false,fb:"💛 Your '
                        'curiosity is awesome! Sharing 1 or 2 cool facts with a quick check-in is a great '
                        'middle ground!"}\n'
                        '     ]},\n'
                        '    {title:"Scenario 2/6 · LEGO Crash!",\n'
                        '     prompt:"Your sibling or friend trips and accidentally smashes the LEGO '
                        'spaceship you spent an hour building.",\n'
                        '     opts:[\n'
                        '       {t:"Take 3 dragon breaths and say: \'I\'m really upset! I need 2 minutes '
                        'alone, then can you help me find the pieces?\'",ok:true,fb:"🏆 Legend move! You '
                        'expressed your real feeling honestly AND stayed safe so you can rebuild!"},\n'
                        '       {t:"Yell and throw the rest of the bricks across the room.",ok:false,fb:"🌋 '
                        'Big feelings are totally real, and throwing pieces makes rebuilding even harder — a '
                        '2-minute pause saves the build!"},\n'
                        '       {t:"Pretend you don\'t care at all even though you\'re furious '
                        'inside.",ok:false,fb:"💗 You\'re allowed to say you\'re upset! Honest, calm words '
                        'let others know to help."}\n'
                        '     ]},\n'
                        '    {title:"Scenario 3/6 · Loud Room Overload",\n'
                        '     prompt:"You\'re at a birthday party and the music + shouting is filling your '
                        'sensory cup to 95%.",\n'
                        '     opts:[\n'
                        '       {t:"Tell a grown-up or friend: \'I\'m having fun, I just need a 5-minute '
                        'quiet breather in the hall!\'",ok:true,fb:"🎧 Brilliant self-advocacy! Taking a '
                        'short reset lets you come back and enjoy the rest of the party!"},\n'
                        '       {t:"Force yourself to stay in the loudest spot until you melt '
                        'down.",ok:false,fb:"🥤 Your sensory cup matters! Stepping out early at 80% is way '
                        'smarter than waiting for 100%!"},\n'
                        '       {t:"Run out the door without telling anyone where you went.",ok:false,fb:"🛡️ '
                        'Letting one person know (\'5-min quiet break!\') keeps you safe and understood."}\n'
                        '     ]},\n'
                        '    {title:"Scenario 4/6 · Rule Change Mid-Game",\n'
                        '     prompt:"Halfway through a board game, your friend invents a brand-new rule '
                        'that helps them win.",\n'
                        '     opts:[\n'
                        '       {t:"Say calmly: \'Let\'s finish this round with the original rules, and next '
                        'game we can try your custom rule!\'",ok:true,fb:"⚖️ Master negotiator! Fair, clear, '
                        'and keeps the game fun for both of you!"},\n'
                        '       {t:"Flip the board and storm off.",ok:false,fb:"😤 Unfair rules feel awful — '
                        'using a calm compromise keeps you in control!"},\n'
                        '       {t:"Never play games with them ever again.",ok:false,fb:"🔧 One quick rule '
                        'talk usually fixes it way faster than losing a friend!"}\n'
                        '     ]},\n'
                        '    {title:"Scenario 5/6 · Joining In",\n'
                        '     prompt:"Two kids are building a cool castle in Minecraft or LEGO and you\'d '
                        'love to join.",\n'
                        '     opts:[\n'
                        '       {t:"Watch for a moment, compliment something (\'Cool tower!\'), and ask: '
                        '\'Can I help build the moat or wall?\'",ok:true,fb:"🧱 Smooth! Noticing what '
                        'they\'re doing and offering a helpful role makes saying \'yes\' super easy!"},\n'
                        '       {t:"Grab pieces from their build without asking.",ok:false,fb:"😬 Asking '
                        'first shows respect for their plan and opens the door to teamwork!"},\n'
                        '       {t:"Stand silently behind them for 10 minutes hoping they read your '
                        'mind.",ok:false,fb:"💬 Most kids don\'t notice silent hints — a friendly compliment '
                        '+ question works wonders!"}\n'
                        '     ]},\n'
                        '    {title:"Scenario 6/6 · Tricky Joke?",\n'
                        '     prompt:"A classmate makes a sarcastic joke and you aren\'t 100% sure if '
                        'they\'re being playful or teasing.",\n'
                        '     opts:[\n'
                        '       {t:"Ask casually: \'Wait — were you joking or being serious? Just '
                        'checking!\'",ok:true,fb:"🧠 Direct & confident! Asking straight-up clears up '
                        'misunderstandings in 2 seconds!"},\n'
                        '       {t:"Assume they hate you and feel terrible all afternoon.",ok:false,fb:"💛 '
                        'Watch out for that RSD brain trick! Checking in almost always shows it was just a '
                        'goofy joke."},\n'
                        '       {t:"Snap back with a mean insult right away.",ok:false,fb:"⏸️ Pausing to '
                        'clarify first stops accidental arguments before they start!"}\n'
                        '     ]}\n'
                        '  ];\n'
                        '  var idx=0,done={};\n'
                        '  var '
                        'tEl=document.getElementById("soc-title"),pEl=document.getElementById("soc-prompt");\n'
                        '  var '
                        'oEl=document.getElementById("soc-opts"),fbEl=document.getElementById("soc-feedback");\n'
                        '\n'
                        '  function render(){\n'
                        '    var s=scenes[idx];\n'
                        '    tEl.textContent=s.title+(done[idx]?" ✅":"");\n'
                        '    pEl.textContent=s.prompt;\n'
                        '    fbEl.textContent="Pick an option above to see how it plays out! '
                        '("+Object.keys(done).length+" / "+scenes.length+" completed)";\n'
                        '    oEl.innerHTML="";\n'
                        '    var list=s.opts.slice().sort(function(){return Math.random()-0.5;});\n'
                        '    list.forEach(function(opt){\n'
                        '      var b=document.createElement("button");\n'
                        '      b.type="button";\n'
                        '      b.className="quiz-opt";\n'
                        '      b.style.borderRadius="16px";b.style.textAlign="left";b.style.padding="12px '
                        '16px";\n'
                        '      b.textContent=opt.t;\n'
                        '      b.addEventListener("click",function(){\n'
                        '        '
                        'oEl.querySelectorAll(".quiz-opt").forEach(function(x){x.classList.remove("correct","wrong");});\n'
                        '        b.classList.add(opt.ok?"correct":"wrong");\n'
                        '        if(opt.ok)done[idx]=true;\n'
                        '        var cnt=Object.keys(done).length,extra="";\n'
                        '        '
                        'if(cnt>=4&&window.HodderNet){window.HodderNet.markStar("friendship-decoder");extra=" '
                        '🌟 Star earned!";}\n'
                        '        fbEl.textContent=opt.fb+extra;\n'
                        '        tEl.textContent=s.title+(done[idx]?" ✅":"");\n'
                        '      });\n'
                        '      oEl.appendChild(b);\n'
                        '    });\n'
                        '  }\n'
                        '  '
                        'document.getElementById("soc-prev").addEventListener("click",function(){idx=(idx-1+scenes.length)%scenes.length;render();});\n'
                        '  '
                        'document.getElementById("soc-next").addEventListener("click",function(){idx=(idx+1)%scenes.length;render();});\n'
                        '  render();\n'
                        '})();'}},
 {'slug': 'focus-executive-skills',
  'emoji': '🧭',
  'title': 'Brain Mission Control',
  'category': 'people',
  'tags': 'executive function focus time blindness planning side quests adhd audhd organization '
          'procrastination',
  'intro_emoji': '🧭',
  'intro_title': "Hack your brain's Mission Control like a pro!",
  'facts': ["🚀 'Executive Function' is the Mission Control centre right behind your forehead (the prefrontal "
            'cortex) — it handles starting tasks, switching gears, planning steps, and tracking time!',
            "🧱 Ever stare at a big task (like 'Clean your room') and feel totally frozen? Psychologists call "
            "that 'task paralysis' — your brain sees 47 tiny tasks mashed into one giant scary boss!",
            "🎮 The #1 hack for task paralysis is turning the Giant Boss into 4 tiny 'Side Quests' — e.g., "
            'Quest 1: Pick up ONLY red LEGOs; Quest 2: Put clothes in hamper!',
            "⏰ 'Time Blindness' is a real brain quirk where time only feels like TWO zones: 'RIGHT NOW' and "
            "'NOT NOW'. Visual countdown timers (like HodderNet's Focus Timer!) make invisible time visible!",
            "👥 'Body Doubling' — simply having a parent, friend, or even a cozy pet hanging out quietly in "
            'the same room while you work — mysteriously boosts focus for ADHD & AuDHD brains!',
            "⚡ The '2-Minute Ignition Rule': tell your brain 'I only have to do this for 2 minutes, then I "
            "can stop!' Starting is 90% of the battle — once the rocket lifts off, momentum takes over!",
            '📝 Your working memory is like a tiny whiteboard that only holds ~4 things at once. Writing '
            "steps down (or using HodderNet's Discovery Notebook!) frees up RAM for creative thinking!",
            '🔄 Switching away from a super-fun activity (like Minecraft) is genuinely harder for monotropic '
            "brains — setting a 5-minute and 2-minute 'landing warning' makes transitions way smoother!",
            "🎵 Instrumental video-game soundtracks (like Minecraft's C418 music!) are scientifically "
            'designed to keep players focused without distracting lyrics!',
            "🌱 Executive function isn't fixed — it keeps growing all the way into your mid-20s, and every "
            'smart tool (checklists, timers, routines) is like power armour for your brain!'],
  'reveals': [('Why do video games feel so easy to focus on compared to chores?',
               'Video games give you 3 things Mission Control loves: a crystal-clear tiny next step, a '
               'visible progress bar, and instant feedback! You can steal all 3 for real-life tasks!'),
              ("What is a 'Transition Bridge'?",
               'A tiny 30-second routine between activities — like saving your Minecraft world, taking 3 '
               'deep breaths, and sipping water — so your brain smoothly shifts gears instead of crashing!'),
              ('What should I do when I forget what I walked into a room to get?',
               "Don't stress — that's the real 'Doorway Effect'! Your brain resets its working memory at "
               'doorways. Walking back to where you started often pops the memory right back!'),
              ('Why do checklists feel so satisfying?',
               'Every time you check off a tiny box, your brain gets a real micro-burst of dopamine — '
               'turning momentum into a snowball!'),
              ('What if I make a mistake and want to quit immediately?',
               "That's perfectionism sneaking in! Remind yourself: 'Version 1 is allowed to be messy — even "
               "Minecraft started as a 6-day Cave Game prototype!'")],
  'deep_dive': [('The Wall of Awful',
                 "ADHD educator Brendan Mahan coined 'The Wall of Awful' — every time a task feels "
                 "frustrating, our brain stacks an emotional brick in front of it. Climbing over it doesn't "
                 'require being harsh on yourself; it works best with playfulness, a tiny first step, or a '
                 'helper!'),
                ('Cognitive Load Theory',
                 'Working memory has strict biological limits. Offloading steps onto an external checklist '
                 "or visual timer reduces 'extraneous cognitive load', leaving your full 100% brainpower "
                 'free for deep problem-solving!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🗺️ Side-Quest Task Breaker (Turn Giant Tasks Into Tiny Wins!)</h2>\n'
                          '    <p style="margin-bottom:10px">Pick a preset mission or type your own big '
                          'task, then check off each tiny Side Quest for XP! Complete all 4 quests to earn a '
                          '⭐ star!</p>\n'
                          '    <div class="game-controls" id="sq-presets">\n'
                          '      <button class="game-pill active" type="button" data-sq="room">🧹 Clean '
                          'Room</button>\n'
                          '      <button class="game-pill" type="button" data-sq="hw">📚 Homework</button>\n'
                          '      <button class="game-pill" type="button" data-sq="morning">☀️ Morning '
                          'Launch</button>\n'
                          '      <button class="game-pill" type="button" data-sq="custom">✏️ Custom '
                          'Quest</button>\n'
                          '    </div>\n'
                          '    <form id="sq-custom-form" class="mission-input-row" hidden>\n'
                          '      <input id="sq-in" type="text" maxlength="45" placeholder="Add a tiny 2-min '
                          'step..." style="text-transform:none;width:260px">\n'
                          '      <button class="mini-btn" type="submit">➕ Add Step</button>\n'
                          '    </form>\n'
                          '    <div id="sq-list" class="factgrid" style="margin-top:8px"></div>\n'
                          '    <div class="progress-track" style="height:14px;margin:12px 0"><div '
                          'id="sq-bar" class="progress-fill" style="width:0%"></div></div>\n'
                          '    <div class="quiz-score" id="sq-score" style="text-align:center" '
                          'aria-live="polite">XP: 0 / 100</div>\n'
                          '  </section>',
                  'js': '(function(){\n'
                        '  var presets={\n'
                        '    room:["🧸 Scoop clothes & laundry into the hamper (2 min)","🧱 Put LEGO / toys '
                        'into their bin (3 min)","🗑️ Toss any trash or wrappers (1 min)","✨ Clear one flat '
                        'surface (desk or bed) (2 min)"],\n'
                        '    hw:["💧 Grab water, pencil & put on focus music (1 min)","👀 Read just Question '
                        '#1 — ignore the rest! (2 min)","⚡ Sprint for 5 minutes with a timer (5 min)","🎉 '
                        'Check your work & pack it in your bag (1 min)"],\n'
                        '    morning:["💧 Drink a glass of water & get dressed","🦷 Brush teeth (2-minute '
                        'timer!)","🎒 Pack backpack & lunchbox","🚀 High-five — ready for liftoff!"],\n'
                        '    custom:["⚡ Tiny Step 1 (just 2 minutes to beat startup friction!)"]\n'
                        '  };\n'
                        '  var mode="room",items=presets.room.slice(),done={};\n'
                        '  var '
                        'listEl=document.getElementById("sq-list"),bar=document.getElementById("sq-bar"),scEl=document.getElementById("sq-score");\n'
                        '  var '
                        'cForm=document.getElementById("sq-custom-form"),cIn=document.getElementById("sq-in");\n'
                        '\n'
                        '  function render(){\n'
                        '    listEl.innerHTML="";\n'
                        '    var cnt=0;\n'
                        '    items.forEach(function(txt,i){\n'
                        '      var isDone=!!done[i];if(isDone)cnt++;\n'
                        '      var b=document.createElement("button");\n'
                        '      b.type="button";\n'
                        '      b.className="quiz-opt"+(isDone?" correct":"");\n'
                        '      b.style.borderRadius="14px";b.style.textAlign="left";b.style.padding="10px '
                        '14px";\n'
                        '      b.textContent=(isDone?"✅ ":"⬜ ")+txt+" (+25 XP)";\n'
                        '      b.addEventListener("click",function(){\n'
                        '        done[i]=!done[i];render();\n'
                        '      });\n'
                        '      listEl.appendChild(b);\n'
                        '    });\n'
                        '    var pct=items.length?Math.round((cnt/items.length)*100):0;\n'
                        '    bar.style.width=pct+"%";\n'
                        '    if(items.length&&cnt===items.length){\n'
                        '      scEl.textContent="🏆 BOSS DEFEATED! "+cnt*25+" XP earned! 🌟 Star earned!";\n'
                        '      '
                        'if(window.HodderNet){window.HodderNet.markStar("focus-executive-skills");window.HodderNet.celebrate();}\n'
                        '    }else{\n'
                        '      scEl.textContent="XP: "+(cnt*25)+" / "+(items.length*25)+" ("+pct+"% '
                        'complete)";\n'
                        '    }\n'
                        '  }\n'
                        '\n'
                        '  document.getElementById("sq-presets").addEventListener("click",function(e){\n'
                        '    var b=e.target.closest("[data-sq]");if(!b)return;\n'
                        '    mode=b.dataset.sq;\n'
                        '    document.querySelectorAll("#sq-presets '
                        '.game-pill").forEach(function(x){x.classList.remove("active");});\n'
                        '    b.classList.add("active");\n'
                        '    items=presets[mode].slice();done={};\n'
                        '    cForm.hidden=(mode!=="custom");\n'
                        '    render();\n'
                        '  });\n'
                        '  cForm.addEventListener("submit",function(e){\n'
                        '    e.preventDefault();\n'
                        '    var v=cIn.value.trim();if(!v)return;\n'
                        '    items.push(v);cIn.value="";render();\n'
                        '  });\n'
                        '  render();\n'
                        '})();'}}]
