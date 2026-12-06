"""HodderNet Canadian French (fr-CA) localization bundle — Single Source of Truth."""

from i18n_fr.elements_fr import ELEMENTS_FR
from i18n_fr.lab_ui_fr import LAB_UI_FR
from i18n_fr.ui_fr import CATS_FULL_FR, CATS_SHORT_FR, UI_FR, WHATS_NEW_FR

SITES_FR = {}
for _mod_name in ("sites_b1", "sites_b2", "sites_b3", "sites_b4", "sites_b5", "sites_b6"):
    try:
        _mod = __import__(f"i18n_fr.{_mod_name}", fromlist=["SITES_FR"])
        SITES_FR.update(_mod.SITES_FR)
    except ImportError:
        pass
