/* HodderNet Bilingual Engine (English <-> Canadian French fr-CA, 100% Offline) */
(function () {
  var LANG_KEY = "hoddernet-lang";

  function getLang() {
    try { return localStorage.getItem(LANG_KEY) === "fr" ? "fr" : "en"; } catch (e) { return "en"; }
  }
  function setLang(lang) {
    var l = lang === "fr" ? "fr" : "en";
    try { localStorage.setItem(LANG_KEY, l); } catch (e) { /* ignore */ }
    document.documentElement.lang = l === "fr" ? "fr-CA" : "en";
    window.HODDERNET_LANG = l;
    return l;
  }

  function rememberEl(el, attr) {
    if (!el) return;
    if (attr) {
      if (el.dataset["en_" + attr] === undefined) el.dataset["en_" + attr] = el.getAttribute(attr) || "";
    } else {
      if (el.dataset.enText === undefined) el.dataset.enText = el.textContent;
    }
  }

  function applyText(el, frText, isFr) {
    if (!el || frText === undefined || frText === null) return;
    rememberEl(el);
    el.textContent = isFr ? frText : el.dataset.enText;
  }

  function applyAttr(el, attr, frVal, isFr) {
    if (!el || frVal === undefined || frVal === null) return;
    rememberEl(el, attr);
    el.setAttribute(attr, isFr ? frVal : el.dataset["en_" + attr]);
  }

  function applyPortalLang(lang) {
    var fr = window.HODDERNET_FR;
    if (!fr) return;
    var isFr = (lang === "fr");
    var ui = fr.ui || {};

    // Language toggle buttons
    document.querySelectorAll("[data-lang-toggle]").forEach(function (btn) {
      btn.textContent = isFr ? "🇨🇦 FR / EN" : "🌐 EN / FR";
      btn.setAttribute("aria-pressed", isFr ? "true" : "false");
      btn.title = isFr ? "Passer à l'anglais (Switch to English)" : "Passer au français canadien (Switch to Canadian French)";
    });
    document.querySelectorAll("[data-lang-set]").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.langSet === lang);
    });

    // Simple ID-mapped elements
    Object.keys(ui).forEach(function (id) {
      if (typeof ui[id] !== "string") return;
      var el = document.getElementById(id);
      if (el) applyText(el, ui[id], isFr);
    });

    // Search placeholder
    var sb = document.getElementById("searchbox");
    if (sb && ui.search_placeholder) {
      var cnt = document.querySelectorAll(".tile").length;
      applyAttr(sb, "placeholder", ui.search_placeholder.replace("{count}", cnt), isFr);
    }

    // Empty state paragraph
    var emptyP = document.querySelector("#empty-state p");
    if (emptyP && ui.empty_text) applyText(emptyP, ui.empty_text, isFr);

    // Filter pills
    var catsShort = fr.catsShort || {};
    document.querySelectorAll("#filterbar .filterbtn").forEach(function (btn) {
      var cat = btn.dataset.cat;
      if (!cat || !catsShort[cat]) return;
      rememberEl(btn);
      var m = btn.dataset.enText.match(/\(\d+\)/);
      var suffix = m ? " " + m[0] : "";
      btn.textContent = isFr ? (catsShort[cat] + suffix) : btn.dataset.enText;
    });

    // Category section headings
    var catsFull = fr.catsFull || {};
    document.querySelectorAll(".section-label[data-catlabel]").forEach(function (h) {
      var cid = h.dataset.catlabel;
      if (catsFull[cid]) applyText(h, catsFull[cid], isFr);
    });

    // Portal tile titles
    var titles = fr.siteTitles || {};
    document.querySelectorAll(".tile[data-slug]").forEach(function (t) {
      var nm = t.querySelector(".name");
      var frT = titles[t.dataset.slug];
      if (nm && frT) applyText(nm, frT, isFr);
    });

    // More tools toggle
    var moreBtn = document.getElementById("tool-more-toggle");
    if (moreBtn) {
      var expanded = moreBtn.getAttribute("aria-expanded") === "true";
      var extras = document.querySelectorAll(".tool-extra").length;
      if (isFr) {
        moreBtn.textContent = expanded ? ui.fewer_tools : ui.more_tools.replace("{n}", extras);
      } else {
        moreBtn.textContent = expanded ? "🔼 Fewer Tools" : "➕ More Tools (" + extras + ")";
      }
    }

    // Display modal buttons
    document.querySelectorAll('[data-theme-set="pastel"]').forEach(function (b) { applyText(b, ui.theme_pastel, isFr); });
    document.querySelectorAll('[data-theme-set="space"]').forEach(function (b) { applyText(b, ui.theme_space, isFr); });
    document.querySelectorAll('[data-theme-set="calm"]').forEach(function (b) { applyText(b, ui.theme_calm, isFr); });
    document.querySelectorAll("[data-read-comfort]").forEach(function (b) {
      if (b.closest("#modal-display")) applyText(b, ui.comfort_btn, isFr);
    });
    applyText(document.getElementById("progress-export"), ui.export_btn, isFr);
    applyText(document.getElementById("progress-import"), ui.import_btn, isFr);
    applyText(document.getElementById("progress-reset"), ui.reset_btn, isFr);

    // Calm Corner modal
    var calmSub = document.querySelector("#modal-calm .modal-sub");
    if (calmSub) applyText(calmSub, ui.calm_sub, isFr);
    applyText(document.getElementById("calm-breathe-btn"), ui.calm_start, isFr);
    applyText(document.getElementById("calm-tip"), ui.calm_tip_default, isFr);
    var calmPicks = document.querySelectorAll("#calm-quick-picks .game-pill");
    var cpKeys = [["calm_p1", "calm_p1_tip"], ["calm_p2", "calm_p2_tip"], ["calm_p3", "calm_p3_tip"], ["calm_p4", "calm_p4_tip"]];
    calmPicks.forEach(function (p, i) {
      if (!cpKeys[i]) return;
      applyText(p, ui[cpKeys[i][0]], isFr);
      applyAttr(p, "data-cq", ui[cpKeys[i][1]], isFr);
    });
    var calmLinks = document.querySelectorAll("#modal-calm a.wn-link");
    if (calmLinks[0]) applyText(calmLinks[0], ui.calm_link_sensory, isFr);
    if (calmLinks[1]) applyText(calmLinks[1], ui.calm_link_feelings, isFr);

    // What's New board
    var wnHead = document.querySelector("#whats-new-card h3");
    if (wnHead) {
      var pill = wnHead.querySelector("#wn-new-pill");
      if (isFr) {
        wnHead.childNodes[0].nodeValue = ui.wn_heading + " ";
      } else {
        wnHead.childNodes[0].nodeValue = "🆕 What's New in HodderNet ";
      }
      if (pill) pill.textContent = isFr ? "NOUVEAU !" : "NEW!";
    }
    var wnToggle = document.getElementById("wn-toggle");
    if (wnToggle) {
      var wnTotal = document.querySelectorAll("#whats-new-card .wn-item").length;
      var wnOpen = wnToggle.dataset.expanded === "1";
      if (isFr) {
        wnToggle.textContent = wnOpen ? ui.wn_latest : ui.wn_all.replace("{n}", wnTotal);
      } else {
        wnToggle.textContent = wnOpen ? "🔼 Show Latest 3" : "📜 All Updates (" + wnTotal + ")";
      }
    }
    var wnFr = fr.whatsNew || {};
    document.querySelectorAll("#whats-new-card .wn-item[data-wn-id]").forEach(function (row) {
      var item = wnFr[row.dataset.wnId];
      if (!item) return;
      applyText(row.querySelector(".wn-title-text"), item.title, isFr);
      applyText(row.querySelector(".wn-summary"), item.summary, isFr);
      var lnk = row.querySelector(".wn-link");
      if (lnk && item.link_label) applyText(lnk, item.link_label, isFr);
    });

    // Footer
    var foot = document.querySelector("footer.portal-footer");
    if (foot && ui.footer) applyText(foot, ui.footer, isFr);

    // Trigger custom event so portal.js can re-render dynamic widgets (trophies, quests, elements)
    document.dispatchEvent(new CustomEvent("hoddernet:langchange", { detail: { lang: lang } }));
  }

  function applySiteLang(lang) {
    var fr = window.HODDERNET_FR;
    var sFr = window.HODDERNET_SITE_FR;
    var isFr = (lang === "fr");
    var ui = (fr && fr.ui) || {};

    document.querySelectorAll("[data-lang-toggle]").forEach(function (btn) {
      btn.textContent = isFr ? "🇨🇦 FR" : "🌐 EN/FR";
      btn.setAttribute("aria-pressed", isFr ? "true" : "false");
    });

    // Header chrome
    applyText(document.querySelector(".back-home"), ui.site_home, isFr);
    var catChip = document.querySelector(".cat-chip[data-cat-id]");
    if (catChip && fr && fr.catsFull && fr.catsFull[catChip.dataset.catId]) {
      applyText(catChip, fr.catsFull[catChip.dataset.catId], isFr);
    }
    var h1 = document.querySelector(".site-header h1");
    if (h1 && sFr && sFr.title) {
      var em = document.body.dataset.emoji || "";
      applyText(h1, (em ? em + " " : "") + sFr.title, isFr);
      if (isFr) document.title = sFr.title + " — HodderNet";
      else if (document.body.dataset.title) document.title = document.body.dataset.title + " — HodderNet";
    }

    // Jump bar
    var jMap = {
      "#sec-lab": document.querySelector("#sec-lab [data-quiz]") ? ui.site_jump_quiz : ui.site_jump_lab,
      "#sec-facts": ui.site_jump_facts,
      "#sec-reveals": ui.site_jump_reveals,
      "#sec-deep": ui.site_jump_deep
    };
    document.querySelectorAll(".site-jump-bar .jump-pill").forEach(function (a) {
      var href = a.getAttribute("href");
      if (jMap[href]) applyText(a, jMap[href], isFr);
    });

    // Read aloud & reveal buttons
    applyText(document.querySelector("[data-read-aloud]"), ui.site_read_aloud, isFr);
    applyText(document.querySelector("[data-toggle-reveals]"), ui.site_reveal_all, isFr);
    applyText(document.querySelector("#sec-reveals h2"), ui.site_reveals_heading, isFr);
    applyText(document.querySelector("#sec-deep h2"), ui.site_deep_heading, isFr);
    applyText(document.querySelector("[data-random-site]"), ui.site_surprise, isFr);
    applyText(document.querySelector("[data-retry]"), ui.site_retry, isFr);
    var quizH2 = document.querySelector("#sec-lab h2");
    if (quizH2 && document.querySelector("#sec-lab [data-quiz]")) {
      applyText(quizH2, ui.site_quiz_heading, isFr);
    }

    // Site-specific content
    if (sFr) {
      var introH2 = document.querySelector("#sec-facts h2");
      if (introH2 && sFr.intro_title) {
        rememberEl(introH2);
        var leadEmoji = (introH2.dataset.enText.split(" ")[0] || "✨");
        introH2.textContent = isFr ? (leadEmoji + " " + sFr.intro_title) : introH2.dataset.enText;
      }
      var factEls = document.querySelectorAll("#sec-facts .fact");
      if (Array.isArray(sFr.facts)) {
        factEls.forEach(function (el, i) {
          if (sFr.facts[i] !== undefined) applyText(el, sFr.facts[i], isFr);
        });
      }
      var revEls = document.querySelectorAll("#sec-reveals details.reveal");
      if (Array.isArray(sFr.reveals)) {
        revEls.forEach(function (det, i) {
          if (!sFr.reveals[i]) return;
          applyText(det.querySelector("summary"), sFr.reveals[i][0], isFr);
          applyText(det.querySelector("p"), sFr.reveals[i][1], isFr);
        });
      }
      var deepEls = document.querySelectorAll("#sec-deep details.deep-reveal");
      if (Array.isArray(sFr.deep_dive)) {
        deepEls.forEach(function (det, i) {
          if (!sFr.deep_dive[i]) return;
          applyText(det.querySelector("summary"), "🧠 " + sFr.deep_dive[i][0], isFr);
          applyText(det.querySelector("p"), sFr.deep_dive[i][1], isFr);
        });
      }
      var qItems = document.querySelectorAll("#sec-lab .quiz-item");
      if (Array.isArray(sFr.quiz)) {
        qItems.forEach(function (qi, i) {
          var qData = sFr.quiz[i];
          if (!qData) return;
          applyText(qi.querySelector(".quiz-q"), (i + 1) + ". " + qData[0], isFr);
          qi.querySelectorAll(".quiz-opt").forEach(function (btn) {
            var oi = Number(btn.dataset.optIdx);
            if (!isNaN(oi) && qData[1] && qData[1][oi] !== undefined) {
              applyText(btn, qData[1][oi], isFr);
            }
          });
        });
      }
    }

    // Prev / Next nav titles
    var titles = (fr && fr.siteTitles) || {};
    document.querySelectorAll(".site-nav a.nav-pill[data-nav-slug]").forEach(function (a) {
      var slug = a.dataset.navSlug;
      var frT = titles[slug];
      if (!frT) return;
      rememberEl(a);
      if (isFr) {
        var isPrev = a.dataset.navDir === "prev";
        var em2 = a.dataset.navEmoji || "";
        a.textContent = isPrev ? ("⬅️ " + em2 + " " + frT) : (em2 + " " + frT + " ➡️");
      } else {
        a.textContent = a.dataset.enText;
      }
    });

    document.dispatchEvent(new CustomEvent("hoddernet:langchange", { detail: { lang: lang } }));
  }

  function applyLang(lang) {
    var l = setLang(lang);
    if (document.body && document.body.dataset.slug) applySiteLang(l);
    else applyPortalLang(l);
  }

  window.HodderNetI18n = {
    getLang: getLang,
    setLang: applyLang,
    toggle: function () { applyLang(getLang() === "fr" ? "en" : "fr"); }
  };

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-lang-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () { window.HodderNetI18n.toggle(); });
    });
    document.querySelectorAll("[data-lang-set]").forEach(function (btn) {
      btn.addEventListener("click", function () { window.HodderNetI18n.setLang(btn.dataset.langSet); });
    });
    applyLang(getLang());
  });
})();
