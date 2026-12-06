#!/usr/bin/env python3
# HodderNet site generator — builds sites/<slug>/index.html from content data.
import os, html

TEMPLATE = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} — HodderNet</title>
<link rel="stylesheet" href="../assets/kidnet.css">
</head>
<body>
<header class="site-header">
  <a class="back-home" href="../index.html">🏠 HodderNet Home</a>
  <h1>{emoji} {title}</h1>
</header>
<main class="container">
  <section class="card">
    <h2>{intro_emoji} {intro_title}</h2>
    <div class="factgrid">
{facts}
    </div>
  </section>
  <section class="card">
    <h2>🤔 Click to reveal a fun fact!</h2>
{reveals}
  </section>
  <section class="card">
    <h2>🎮 Quiz time!</h2>
{quiz}
    <div class="quiz-score" data-score></div>
  </section>
{custom}
</main>
{script}
</body>
</html>
"""

def esc(s):
    return html.escape(s, quote=True)

def build_quiz(site):
    quiz_items = []
    for q, opts, correct in site.get("quiz", []):
        btns = []
        for i, o in enumerate(opts):
            cls = "quiz-opt" + (" data-correct" if i == correct else "")
            btns.append('        <button class="%s">%s</button>' % (cls, esc(o)))
        quiz_items.append(
            '      <div class="quiz-item">\n        <p class="quiz-q">%s</p>\n        <div class="quiz-opts">\n%s\n        </div>\n      </div>'
            % (esc(q), "\n".join(btns))
        )
    return '<div data-quiz>\n%s\n</div>' % "\n".join(quiz_items)

def build(site):
    facts = "\n".join(
        '      <div class="fact">%s</div>' % f for f in site["facts"]
    )
    reveals = "\n".join(
        '    <details class="reveal"><summary>%s</summary><p>%s</p></details>' % (esc(q), esc(a))
        for q, a in site["reveals"]
    )
    script = '<script src="../assets/kidnet.js"></script>'
    custom = ""
    if site.get("custom_game"):
        game = site["custom_game"]
        # replace the quiz section with a custom game card
        quiz_block = game.get("quiz_html") or build_quiz(site)
        script = '<script src="../assets/kidnet.js"></script>\n<script>\n' + game.get("js", "") + '\n</script>'
        custom = game.get("html", "")
        out_custom = custom
    else:
        quiz_block = build_quiz(site)
        out_custom = ""
    # assemble quiz section
    quiz_section = (
        '  <section class="card">\n    <h2>%s</h2>\n%s\n    <div class="quiz-score" data-score></div>\n  </section>'
        % (esc(site.get("quiz_title", "Quiz time!")), quiz_block)
    )
    if site.get("custom_game"):
        quiz_section = ""
        out_custom = custom
    else:
        out_custom = ""
    out = TEMPLATE.format(
        title=esc(site["title"]),
        emoji=site["emoji"],
        intro_emoji=site.get("intro_emoji", "✨"),
        intro_title=esc(site.get("intro_title", "Fun facts")),
        facts=facts,
        reveals=reveals,
        quiz=quiz_section,
        custom=out_custom,
        script=script,
    )
    path = os.path.join(os.path.dirname(__file__), "sites", site["slug"], "index.html")
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as fh:
        fh.write(out)
    print("built", site["slug"])

if __name__ == "__main__":
    import content_data
    for site in content_data.SITES:
        build(site)