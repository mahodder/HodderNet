# HodderNet Content Data — Modular Aggregator
# Single Source of Truth for CATEGORIES and all 90 SITES (split by category in data/*.py).

CATEGORIES = [{'id': 'builders', 'emoji': '🧱', 'label': 'Building, Coding & Tech'},
 {'id': 'science', 'emoji': '🔬', 'label': 'Science, Space & Chemistry'},
 {'id': 'history', 'emoji': '🏛️', 'label': 'History & World'},
 {'id': 'math', 'emoji': '🔢', 'label': 'Math & Logic Games'},
 {'id': 'animals', 'emoji': '🦁', 'label': 'Animals & Nature'},
 {'id': 'fun', 'emoji': '🎨', 'label': 'Fun, Facts & Culture'},
 {'id': 'people', 'emoji': '💛', 'label': 'People & Feelings'}]

from data.builders import SITES as _BUILDERS
from data.science import SITES as _SCIENCE
from data.history import SITES as _HISTORY
from data.math_sites import SITES as _MATH
from data.animals import SITES as _ANIMALS
from data.fun import SITES as _FUN
from data.people import SITES as _PEOPLE

SITES = (
    list(_BUILDERS)
    + list(_SCIENCE)
    + list(_HISTORY)
    + list(_MATH)
    + list(_ANIMALS)
    + list(_FUN)
    + list(_PEOPLE)
)

# Merge per-site content expansions (facts, reveals, deep_dive, and trivia bank quizzes)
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
