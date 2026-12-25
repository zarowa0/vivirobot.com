(function () {
  'use strict';

  var STORAGE_KEY = 'czystydom_lang';
  var DATA = window.__CZYSTYDOM_LEGAL__;
  if (!DATA || !DATA.PAGES) return;

  var currentLocale = 'pl';
  var slug = document.body.getAttribute('data-legal-slug') || '';
  var page = DATA.PAGES[slug];
  if (!page) return;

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
    return String(langs[0] || 'en').toLowerCase().indexOf('pl') === 0 ? 'pl' : 'en';
  }

  function saveLocale(loc) {
    try { window.localStorage.setItem(STORAGE_KEY, loc); } catch (_) {}
  }

  function setText(id, text) {
    var el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function syncLangButtons(loc) {
    var btns = document.querySelectorAll('.lang-btn');
    for (var i = 0; i < btns.length; i++) {
      var act = btns[i].getAttribute('data-lang') === loc;
      btns[i].classList.toggle('is-active', act);
      btns[i].setAttribute('aria-pressed', act ? 'true' : 'false');
    }
  }

  function bindSmoothToc(root) {
    var links = (root || document).querySelectorAll('.scenario-toc-link');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function (e) {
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

  function render() {
    var loc = currentLocale;
    var copy = page[loc];
    var ui = DATA.UI[loc];
    var nf = DATA.NAV_FOOTER[loc];

    document.documentElement.lang = loc;
    document.title = copy.title + ' — CzystyDom';
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', copy.lead);
    syncLangButtons(loc);

    var navDesktop = document.getElementById('nav-desktop');
    var navMobile = document.getElementById('mobile-nav');
    var footerNav = document.getElementById('footer-nav');
    var footerLegalNav = document.getElementById('footer-legal-nav');
    var langSwitch = document.getElementById('lang-switch');
    var mobileToggle = document.getElementById('mobile-menu-toggle');

    if (navDesktop) navDesktop.setAttribute('aria-label', nf.mainAria);
    if (navMobile) navMobile.setAttribute('aria-label', nf.mobileAria);
    if (footerNav) footerNav.setAttribute('aria-label', nf.footerNavAria);
    if (footerLegalNav) footerLegalNav.setAttribute('aria-label', DATA.LEGAL_HEADING[loc]);
    if (langSwitch) langSwitch.setAttribute('aria-label', nf.langAria);
    if (mobileToggle) {
      var expanded = mobileToggle.getAttribute('aria-expanded') === 'true';
      mobileToggle.setAttribute('aria-label', expanded ? nf.closeMenuAria : nf.openMenuAria);
    }

    var navEls = document.querySelectorAll('[data-nav]');
    for (var n = 0; n < navEls.length; n++) {
      var idx = Number(navEls[n].getAttribute('data-nav'));
      if (nf.links[idx]) navEls[n].textContent = nf.links[idx].label;
    }

    var legalLinks = document.querySelectorAll('[data-legal-link]');
    for (var l = 0; l < legalLinks.length; l++) {
      var s = legalLinks[l].getAttribute('data-legal-link');
      if (DATA.PAGES[s]) legalLinks[l].textContent = DATA.PAGES[s][loc].navLabel;
    }

    setText('header-cta', nf.cta);
    setText('mobile-cta', nf.cta);
    setText('footer-desc', nf.footerDesc);
    setText('footer-sections-heading', nf.footerSectionsHeading);
    setText('footer-legal-heading', DATA.LEGAL_HEADING[loc]);
    setText('footer-copyright', nf.footerCopyright);
    setText('footer-disclaimer', nf.footerDisclaimer);

    setText('bc-home', ui.breadcrumbHome);
    setText('bc-current', copy.navLabel);
    setText('legal-eyebrow', copy.eyebrow);
    setText('legal-h1', copy.title);
    setText('legal-lead', copy.lead);
    setText('legal-updated', copy.updatedLabel);
    setText('legal-summary-label', copy.summaryLabel);
    setText('legal-summary-text', copy.summaryText);
    setText('toc-heading', copy.tocHeading);
    setText('legal-back-home', copy.backHome);

    var tocNav = document.getElementById('legal-toc');
    if (tocNav) tocNav.setAttribute('aria-label', copy.tocHeading);

    var tocList = document.getElementById('toc-list');
    if (tocList) {
      var tHtml = '';
      for (var t = 0; t < copy.sections.length; t++) {
        var ts = copy.sections[t];
        tHtml +=
          '<li><a class="scenario-toc-link" href="#' + escapeHtml(ts.id) + '">' +
            '<span class="scenario-toc-num">0' + (t + 1) + '</span>' +
            '<span>' + escapeHtml(ts.heading) + '</span>' +
          '</a></li>';
      }
      tocList.innerHTML = tHtml;
      bindSmoothToc(tocList);
    }

    var sectionsMount = document.getElementById('legal-sections');
    if (sectionsMount) {
      var sHtml = '';
      for (var i = 0; i < copy.sections.length; i++) {
        var sec = copy.sections[i];
        sHtml +=
          '<section id="' + escapeHtml(sec.id) + '" class="scenario-block">' +
            '<p class="scenario-block-num">0' + (i + 1) + '</p>' +
            '<h2>' + escapeHtml(sec.heading) + '</h2>' +
            '<p class="scenario-block-body">' + escapeHtml(sec.body) + '</p>';
        if (sec.bullets && sec.bullets.length) {
          sHtml += '<ul class="scenario-bullets">';
          for (var b = 0; b < sec.bullets.length; b++) {
            sHtml += '<li>' + escapeHtml(sec.bullets[b]) + '</li>';
          }
          sHtml += '</ul>';
        }
        if (sec.note) {
          sHtml += '<div class="legal-note">' + escapeHtml(sec.note) + '</div>';
        }
        if (sec.placeholders && sec.placeholders.length) {
          sHtml +=
            '<div class="placeholder-card">' +
              '<p class="placeholder-hint">' + escapeHtml(ui.placeholderHint) + '</p>' +
              '<dl class="placeholder-list">';
          for (var p = 0; p < sec.placeholders.length; p++) {
            var field = sec.placeholders[p];
            sHtml +=
              '<div class="placeholder-row">' +
                '<dt>' + escapeHtml(field.label) + '</dt>' +
                '<dd>' + escapeHtml(field.value) + '</dd>' +
              '</div>';
          }
          sHtml += '</dl></div>';
        }
        sHtml += '</section>';
      }
      sectionsMount.innerHTML = sHtml;
    }

    setText('legal-cta-title', copy.ctaHeading);
    setText('legal-cta-body', copy.ctaBody);
    setText('legal-cta-robots', copy.ctaRobots + ' →');
    setText('legal-cta-sticks', copy.ctaSticks + ' →');
    setText('legal-others-heading', ui.otherPagesHeading);

    var othersGrid = document.getElementById('legal-others-grid');
    if (othersGrid) {
      var oHtml = '';
      for (var o = 0; o < DATA.ORDER.length; o++) {
        var oSlug = DATA.ORDER[o];
        if (oSlug === slug) continue;
        oHtml +=
          '<a class="legal-other-link" href="../' + escapeHtml(oSlug) + '/index.html">' +
            escapeHtml(DATA.PAGES[oSlug][loc].navLabel) + ' →' +
          '</a>';
      }
      othersGrid.innerHTML = oHtml;
    }
  }

  function bindMobileMenu() {
    var toggle = document.getElementById('mobile-menu-toggle');
    var nav = document.getElementById('mobile-nav');
    if (!toggle || !nav) return;
    toggle.addEventListener('click', function () {
      var next = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', next ? 'true' : 'false');
      nav.hidden = !next;
      var nf = DATA.NAV_FOOTER[currentLocale];
      toggle.setAttribute('aria-label', next ? nf.closeMenuAria : nf.openMenuAria);
    });
    var links = nav.querySelectorAll('a');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function () {
        toggle.setAttribute('aria-expanded', 'false');
        nav.hidden = true;
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    currentLocale = detectLocale();
    var btns = document.querySelectorAll('.lang-btn');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        var next = this.getAttribute('data-lang');
        if (next === 'pl' || next === 'en') {
          currentLocale = next;
          saveLocale(next);
          render();
        }
      });
    }
    bindMobileMenu();
    render();
  });
})();
