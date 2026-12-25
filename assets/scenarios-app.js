(function () {
  'use strict';

  var STORAGE_KEY = 'czystydom_lang';
  var DATA = window.__CZYSTYDOM_SCENARIOS__;
  if (!DATA || !Array.isArray(DATA.SCENARIOS)) return;

  var SCENARIOS = DATA.SCENARIOS;
  var LABELS = DATA.LABELS;
  var ORDER = DATA.ORDER || ['pets', 'weather', 'hazards', 'mishaps'];
  var NAV_FOOTER = DATA.NAV_FOOTER;
  var PREVIEW_SLUGS = DATA.PREVIEW_SLUGS || [];

  var currentCategory = 'all';
  var currentLocale = 'pl';

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function detectLocale() {
    try {
      var params = new URLSearchParams(window.location.search);
      var qp = params.get('lang');
      if (qp === 'pl' || qp === 'en') {
        try { window.localStorage.setItem(STORAGE_KEY, qp); } catch (_) {}
        return qp;
      }
    } catch (_) {}
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'pl' || saved === 'en') return saved;
    } catch (_) {}
    var langs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || 'en'];
    var first = String(langs[0] || 'en').toLowerCase();
    return first.indexOf('pl') === 0 ? 'pl' : 'en';
  }

  function saveLocale(locale) {
    try { window.localStorage.setItem(STORAGE_KEY, locale); } catch (_) {}
  }

  function formatCount(count, locale) {
    if (locale === 'en') return count === 1 ? '1 guide' : count + ' guides';
    if (count === 0) return '0 tematów';
    if (count === 1) return '1 temat';
    var d1 = count % 10;
    var d2 = count % 100;
    if (d1 >= 2 && d1 <= 4 && !(d2 >= 12 && d2 <= 14)) return count + ' tematy';
    return count + ' tematów';
  }

  function getFiltered(cat) {
    if (cat === 'all') return SCENARIOS.slice();
    return SCENARIOS.filter(function (item) { return item.category === cat; });
  }

  function getPreviewItems(cat, limit) {
    var max = limit || 6;
    if (cat !== 'all') return getFiltered(cat).slice(0, max);
    var chosen = [];
    for (var i = 0; i < PREVIEW_SLUGS.length; i++) {
      var slug = PREVIEW_SLUGS[i];
      for (var j = 0; j < SCENARIOS.length; j++) {
        if (SCENARIOS[j].slug === slug) {
          chosen.push(SCENARIOS[j]);
          break;
        }
      }
    }
    for (var k = 0; k < SCENARIOS.length && chosen.length < max; k++) {
      var candidate = SCENARIOS[k];
      var exists = false;
      for (var m = 0; m < chosen.length; m++) {
        if (chosen[m].slug === candidate.slug) { exists = true; break; }
      }
      if (!exists) chosen.push(candidate);
    }
    return chosen.slice(0, max);
  }

  function getBySlug(slug) {
    for (var i = 0; i < SCENARIOS.length; i++) {
      if (SCENARIOS[i].slug === slug) return SCENARIOS[i];
    }
    return null;
  }

  function getAdjacent(slug) {
    var idx = -1;
    for (var i = 0; i < SCENARIOS.length; i++) {
      if (SCENARIOS[i].slug === slug) { idx = i; break; }
    }
    if (idx === -1) return { prev: null, next: null };
    return {
      prev: idx > 0 ? SCENARIOS[idx - 1] : null,
      next: idx < SCENARIOS.length - 1 ? SCENARIOS[idx + 1] : null,
    };
  }

  function getRelated(article, limit) {
    var max = limit || 3;
    var out = [];
    var i;
    var found;
    var exists;
    var m;
    for (i = 0; i < article.relatedSlugs.length; i++) {
      found = getBySlug(article.relatedSlugs[i]);
      if (found && found.slug !== article.slug) {
        exists = false;
        for (m = 0; m < out.length; m++) {
          if (out[m].slug === found.slug) { exists = true; break; }
        }
        if (!exists) out.push(found);
      }
      if (out.length >= max) return out;
    }
    for (i = 0; i < SCENARIOS.length; i++) {
      var item = SCENARIOS[i];
      if (item.category === article.category && item.slug !== article.slug) {
        exists = false;
        for (m = 0; m < out.length; m++) {
          if (out[m].slug === item.slug) { exists = true; break; }
        }
        if (!exists) out.push(item);
      }
      if (out.length >= max) return out;
    }
    return out;
  }

  function renderCard(article, locale, ui, href) {
    var copy = article[locale];
    var accentClass = 'scenario-card--' + article.accent;
    var tagClass = 'scenario-tag--' + article.category;
    return (
      '<a href="' + escapeHtml(href) + '" class="scenario-card ' + accentClass + '">' +
        '<div>' +
          '<div class="scenario-card-meta">' +
            '<span class="scenario-tag ' + tagClass + '">' + escapeHtml(ui.categories[article.category]) + '</span>' +
            '<span class="scenario-device-meta">' + escapeHtml(ui.devices[article.device]) + '</span>' +
          '</div>' +
          '<h3 class="scenario-card-title">' + escapeHtml(copy.title) + '</h3>' +
          '<p class="scenario-card-summary">' + escapeHtml(copy.shortSummary) + '</p>' +
        '</div>' +
        '<span class="scenario-card-cta">' + escapeHtml(ui.readGuide) + ' <span aria-hidden="true">→</span></span>' +
      '</a>'
    );
  }

  function setText(id, text) {
    var el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function syncLangButtons(locale) {
    var btns = document.querySelectorAll('.lang-btn');
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      var isAct = b.getAttribute('data-lang') === locale;
      b.classList.toggle('is-active', isAct);
      b.setAttribute('aria-pressed', isAct ? 'true' : 'false');
    }
  }

  function syncChromeNavFooter(locale, homePrefix) {
    var nf = NAV_FOOTER[locale];
    var ui = LABELS[locale];
    document.documentElement.lang = locale;
    syncLangButtons(locale);

    var navDesktop = document.getElementById('nav-desktop');
    var navMobile = document.getElementById('mobile-nav');
    var footerNav = document.getElementById('footer-nav');
    var langSwitch = document.getElementById('lang-switch');
    var mobileToggle = document.getElementById('mobile-menu-toggle');

    if (navDesktop) navDesktop.setAttribute('aria-label', nf.mainAria);
    if (navMobile) navMobile.setAttribute('aria-label', nf.mobileAria);
    if (footerNav) footerNav.setAttribute('aria-label', nf.footerNavAria);
    if (langSwitch) langSwitch.setAttribute('aria-label', nf.langAria);
    if (mobileToggle) {
      var expanded = mobileToggle.getAttribute('aria-expanded') === 'true';
      mobileToggle.setAttribute('aria-label', expanded ? nf.closeMenuAria : nf.openMenuAria);
    }

    var links = nf.links;
    var anchors = document.querySelectorAll('[data-nav]');
    for (var i = 0; i < anchors.length; i++) {
      var idx = Number(anchors[i].getAttribute('data-nav'));
      if (links[idx]) {
        anchors[i].textContent = links[idx].label;
      }
    }

    setText('header-cta', nf.cta);
    setText('mobile-cta', nf.cta);
    setText('footer-desc', nf.footerDesc);
    setText('footer-sections-heading', nf.footerSectionsHeading);
    setText('footer-copyright', nf.footerCopyright);
    setText('footer-disclaimer', nf.footerDisclaimer);
    var legalHead = locale === 'pl' ? 'Informacje' : 'Information';
    setText('footer-legal-heading', legalHead);
    var legalNav = document.getElementById('footer-legal-nav');
    if (legalNav) legalNav.setAttribute('aria-label', legalHead);
    var legalLabels = locale === 'pl'
      ? {
          'regulamin': 'Regulamin',
          'polityka-prywatnosci': 'Polityka prywatności',
          'polityka-cookies': 'Polityka cookies',
          'kontakt': 'Kontakt',
        }
      : {
          'regulamin': 'Terms of Use',
          'polityka-prywatnosci': 'Privacy Policy',
          'polityka-cookies': 'Cookie Policy',
          'kontakt': 'Contact',
        };
    var lAnchors = document.querySelectorAll('[data-legal-link]');
    for (var li = 0; li < lAnchors.length; li++) {
      var lKey = lAnchors[li].getAttribute('data-legal-link');
      if (legalLabels[lKey]) lAnchors[li].textContent = legalLabels[lKey];
    }

    var bcHome = document.getElementById('bc-home');
    if (bcHome) {
      bcHome.textContent = ui.breadcrumbHome;
      bcHome.setAttribute('href', homePrefix + 'index.html');
    }
    var bcIndex = document.getElementById('bc-index');
    if (bcIndex) bcIndex.textContent = ui.breadcrumbIndex;
  }

  function renderFilterButtons(container, ui) {
    if (!container) return;
    container.setAttribute('aria-label', ui.filterAria);
    var html =
      '<button type="button" class="scenarios-filter-btn' + (currentCategory === 'all' ? ' is-active' : '') + '" data-cat="all" aria-pressed="' + (currentCategory === 'all' ? 'true' : 'false') + '">' +
        escapeHtml(ui.allCategories) +
      '</button>';
    for (var i = 0; i < ORDER.length; i++) {
      var cat = ORDER[i];
      var active = currentCategory === cat;
      html +=
        '<button type="button" class="scenarios-filter-btn' + (active ? ' is-active--teal' : '') + '" data-cat="' + cat + '" aria-pressed="' + (active ? 'true' : 'false') + '">' +
          escapeHtml(ui.categories[cat]) +
        '</button>';
    }
    container.innerHTML = html;
  }

  function bindSmoothTocLinks(root) {
    var tocLinks = (root || document).querySelectorAll('.scenario-toc-link');
    for (var i = 0; i < tocLinks.length; i++) {
      tocLinks[i].addEventListener('click', function (e) {
        var href = this.getAttribute('href') || '';
        if (href.charAt(0) === '#') {
          var target = document.getElementById(href.slice(1));
          if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      });
    }
  }

  function bindMobileMenu() {
    var toggle = document.getElementById('mobile-menu-toggle');
    var nav = document.getElementById('mobile-nav');
    if (!toggle || !nav) return;
    toggle.addEventListener('click', function () {
      var isOpen = toggle.getAttribute('aria-expanded') === 'true';
      var next = !isOpen;
      toggle.setAttribute('aria-expanded', next ? 'true' : 'false');
      nav.hidden = !next;
      var nf = NAV_FOOTER[currentLocale];
      toggle.setAttribute('aria-label', next ? nf.closeMenuAria : nf.openMenuAria);
    });
    var mobileLinks = nav.querySelectorAll('a');
    for (var i = 0; i < mobileLinks.length; i++) {
      mobileLinks[i].addEventListener('click', function () {
        toggle.setAttribute('aria-expanded', 'false');
        nav.hidden = true;
      });
    }
  }

  /* ---------- HOME PAGE PREVIEW ---------- */
  function initHomePreview(mount) {
    function readHomeLocale() {
      return document.documentElement.lang === 'pl' ? 'pl' : 'en';
    }

    function renderHome() {
      var locale = readHomeLocale();
      var ui = LABELS[locale];
      var items = getPreviewItems(currentCategory, 6);

      var filterHtml =
        '<button type="button" class="scenarios-filter-btn' + (currentCategory === 'all' ? ' is-active' : '') + '" data-cat="all" aria-pressed="' + (currentCategory === 'all' ? 'true' : 'false') + '">' +
          escapeHtml(ui.allCategories) +
        '</button>';
      for (var i = 0; i < ORDER.length; i++) {
        var cat = ORDER[i];
        var act = currentCategory === cat;
        filterHtml +=
          '<button type="button" class="scenarios-filter-btn' + (act ? ' is-active--teal' : '') + '" data-cat="' + cat + '" aria-pressed="' + (act ? 'true' : 'false') + '">' +
            escapeHtml(ui.categories[cat]) +
          '</button>';
      }

      var cardsHtml = '';
      for (var j = 0; j < items.length; j++) {
        cardsHtml += renderCard(items[j], locale, ui, 'sytuacje/' + items[j].slug + '/index.html');
      }

      mount.innerHTML =
        '<div class="scenarios-preview-head">' +
          '<div class="scenarios-preview-copy">' +
            '<p class="eyebrow eyebrow-teal">' + escapeHtml(ui.previewEyebrow) + '</p>' +
            '<h2 id="sytuacje-heading" class="section-title">' + escapeHtml(ui.previewHeading) + '</h2>' +
            '<p class="section-lead">' + escapeHtml(ui.previewLead) + '</p>' +
          '</div>' +
          '<a href="sytuacje/index.html" class="scenarios-all-btn">' +
            '<span>' + escapeHtml(ui.previewCtaAll) + '</span>' +
            '<span aria-hidden="true">→</span>' +
          '</a>' +
        '</div>' +
        '<div class="scenarios-filter-bar">' +
          '<div class="scenarios-filter-group" role="group" aria-label="' + escapeHtml(ui.filterAria) + '">' + filterHtml + '</div>' +
          '<span class="scenarios-count">' + escapeHtml(formatCount(getFiltered(currentCategory).length, locale)) + '</span>' +
        '</div>' +
        '<div class="scenarios-grid">' + cardsHtml + '</div>';

      var fBtns = mount.querySelectorAll('.scenarios-filter-btn');
      for (var b = 0; b < fBtns.length; b++) {
        fBtns[b].addEventListener('click', function () {
          currentCategory = this.getAttribute('data-cat') || 'all';
          renderHome();
        });
      }
    }

    renderHome();
    window.setTimeout(renderHome, 0);

    var langBtns = document.querySelectorAll('.lang-btn');
    for (var i = 0; i < langBtns.length; i++) {
      langBtns[i].addEventListener('click', function () {
        window.setTimeout(renderHome, 0);
      });
    }
  }

  /* ---------- INDEX PAGE ---------- */
  function initIndexPage() {
    currentLocale = detectLocale();

    function renderIndex() {
      var ui = LABELS[currentLocale];
      syncChromeNavFooter(currentLocale, '../');

      document.title = ui.heading + ' — CzystyDom';
      var metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', ui.lead);

      setText('scenarios-eyebrow', ui.eyebrow);
      setText('scenarios-h1', ui.heading);
      setText('scenarios-lead', ui.lead);
      setText('scenarios-hero-robots', ui.ctaBothRobotsBtn + ' →');
      setText('scenarios-hero-sticks', ui.ctaBothSticksBtn + ' →');

      setText('scenarios-bottom-eyebrow', ui.ctaEyebrow);
      setText('scenarios-bottom-title', ui.indexRankingTitle);
      setText('scenarios-bottom-body', ui.indexRankingBody);
      setText('scenarios-bottom-robots', ui.ctaRobotsBtn + ' →');
      setText('scenarios-bottom-sticks', ui.ctaSticksBtn + ' →');

      var filterWrap = document.getElementById('scenarios-filters');
      renderFilterButtons(filterWrap, ui);

      if (filterWrap) {
        var btns = filterWrap.querySelectorAll('.scenarios-filter-btn');
        for (var k = 0; k < btns.length; k++) {
          btns[k].addEventListener('click', function () {
            currentCategory = this.getAttribute('data-cat') || 'all';
            renderIndex();
          });
        }
      }

      var items = getFiltered(currentCategory);
      setText('scenarios-index-count', formatCount(items.length, currentLocale));

      var grid = document.getElementById('scenarios-index-grid');
      if (grid) {
        var html = '';
        for (var i = 0; i < items.length; i++) {
          html += renderCard(items[i], currentLocale, ui, items[i].slug + '/index.html');
        }
        grid.innerHTML = html;
      }
    }

    var langBtns = document.querySelectorAll('.lang-btn');
    for (var i = 0; i < langBtns.length; i++) {
      langBtns[i].addEventListener('click', function () {
        var next = this.getAttribute('data-lang');
        if (next === 'pl' || next === 'en') {
          currentLocale = next;
          saveLocale(next);
          renderIndex();
        }
      });
    }

    bindMobileMenu();
    renderIndex();
  }

  /* ---------- DETAIL PAGE ---------- */
  function initDetailPage(slug) {
    var article = getBySlug(slug);
    if (!article) return;
    currentLocale = detectLocale();

    function renderDetail() {
      var ui = LABELS[currentLocale];
      var copy = article[currentLocale];
      var adj = getAdjacent(article.slug);
      var related = getRelated(article, 3);
      var ctaTocLabel = ui.ctaEyebrow.split('·')[0].trim();

      syncChromeNavFooter(currentLocale, '../../');

      document.title = copy.title + ' — CzystyDom';
      var metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', copy.shortSummary);

      setText('bc-cat', ui.categories[article.category]);

      var catBadge = document.getElementById('badge-cat');
      if (catBadge) {
        catBadge.className = 'scenario-tag scenario-tag--' + article.category;
        catBadge.textContent = ui.categories[article.category];
      }
      setText('badge-device', ui.devices[article.device]);
      setText('badge-meta', '#' + article.number + ' · ' + article.readTimeMin + ' ' + ui.readTimeSuffix);
      setText('detail-h1', copy.title);
      setText('detail-verdict-label', ui.verdictLabel);
      setText('detail-verdict-text', copy.verdict);

      var tocNav = document.getElementById('scenario-toc');
      if (tocNav) tocNav.setAttribute('aria-label', ui.tocHeading);
      setText('toc-heading', ui.tocHeading);

      var tocList = document.getElementById('toc-list');
      if (tocList) {
        var tocHtml = '';
        for (var i = 0; i < copy.sections.length; i++) {
          var sec = copy.sections[i];
          tocHtml +=
            '<li><a class="scenario-toc-link" href="#' + escapeHtml(sec.id) + '">' +
              '<span class="scenario-toc-num">0' + (i + 1) + '</span>' +
              '<span>' + escapeHtml(sec.heading) + '</span>' +
            '</a></li>';
        }
        tocHtml +=
          '<li><a class="scenario-toc-link scenario-toc-link--cta" href="#ranking-cta">' +
            '<span class="scenario-toc-num">→</span>' +
            '<span>' + escapeHtml(ctaTocLabel) + '</span>' +
          '</a></li>';
        tocList.innerHTML = tocHtml;
        bindSmoothTocLinks(tocList);
      }

      setText('back-to-index-label', ui.backToIndex);

      var sectionsMount = document.getElementById('detail-sections');
      if (sectionsMount) {
        var sHtml = '';
        for (var s = 0; s < copy.sections.length; s++) {
          var block = copy.sections[s];
          sHtml +=
            '<section id="' + escapeHtml(block.id) + '" class="scenario-block">' +
              '<p class="scenario-block-num">0' + (s + 1) + '</p>' +
              '<h2>' + escapeHtml(block.heading) + '</h2>' +
              '<p class="scenario-block-body">' + escapeHtml(block.body) + '</p>';
          if (block.bullets && block.bullets.length) {
            sHtml += '<ul class="scenario-bullets">';
            for (var b = 0; b < block.bullets.length; b++) {
              sHtml += '<li>' + escapeHtml(block.bullets[b]) + '</li>';
            }
            sHtml += '</ul>';
          }
          sHtml += '</section>';
        }
        sectionsMount.innerHTML = sHtml;
      }

      setText('cta-eyebrow', ui.ctaEyebrow);
      setText('cta-title', copy.rankingTitle);
      setText('cta-body', copy.rankingBody);

      var ctaActions = document.getElementById('cta-actions');
      if (ctaActions) {
        var aHtml = '';
        if (article.targetRanking === 'robots' || article.targetRanking === 'both') {
          var rLabel = article.targetRanking === 'both' ? ui.ctaBothRobotsBtn : ui.ctaRobotsBtn;
          aHtml += '<a href="../../index.html?cat=robots#ranking" class="btn btn-teal">' + escapeHtml(rLabel) + ' →</a>';
        }
        if (article.targetRanking === 'sticks' || article.targetRanking === 'both') {
          var sLabel = article.targetRanking === 'both' ? ui.ctaBothSticksBtn : ui.ctaSticksBtn;
          aHtml += '<a href="../../index.html?cat=sticks#ranking" class="btn btn-plum">' + escapeHtml(sLabel) + ' →</a>';
        }
        ctaActions.innerHTML = aHtml;
      }

      var adjMount = document.getElementById('detail-adj');
      if (adjMount) {
        var adjHtml = '';
        if (adj.prev) {
          adjHtml +=
            '<a href="../' + escapeHtml(adj.prev.slug) + '/index.html" class="scenario-adj-card">' +
              '<span class="scenario-adj-label">← ' + escapeHtml(ui.prevLabel) + '</span>' +
              '<p class="scenario-adj-title">' + escapeHtml(adj.prev[currentLocale].title) + '</p>' +
            '</a>';
        } else {
          adjHtml += '<div></div>';
        }
        if (adj.next) {
          adjHtml +=
            '<a href="../' + escapeHtml(adj.next.slug) + '/index.html" class="scenario-adj-card scenario-adj-card--next">' +
              '<span class="scenario-adj-label">' + escapeHtml(ui.nextLabel) + ' →</span>' +
              '<p class="scenario-adj-title">' + escapeHtml(adj.next[currentLocale].title) + '</p>' +
            '</a>';
        }
        adjMount.innerHTML = adjHtml;
      }

      setText('related-heading', ui.relatedHeading);
      var relMount = document.getElementById('detail-related-grid');
      if (relMount) {
        var relHtml = '';
        for (var r = 0; r < related.length; r++) {
          relHtml += renderCard(related[r], currentLocale, ui, '../' + related[r].slug + '/index.html');
        }
        relMount.innerHTML = relHtml;
      }
    }

    var langBtns = document.querySelectorAll('.lang-btn');
    for (var i = 0; i < langBtns.length; i++) {
      langBtns[i].addEventListener('click', function () {
        var next = this.getAttribute('data-lang');
        if (next === 'pl' || next === 'en') {
          currentLocale = next;
          saveLocale(next);
          renderDetail();
        }
      });
    }

    bindMobileMenu();
    renderDetail();
  }

  document.addEventListener('DOMContentLoaded', function () {
    var pageType = document.body.getAttribute('data-scenario-page');
    if (pageType === 'index') {
      initIndexPage();
      return;
    }
    if (pageType === 'detail') {
      initDetailPage(document.body.getAttribute('data-slug') || '');
      return;
    }
    var mount = document.getElementById('scenarios-preview-mount');
    if (mount) {
      initHomePreview(mount);
    }
  });
})();
