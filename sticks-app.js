/* CzystyDom — Cordless Stick Vacuums + Robot vs Stick Versus Extension (zero inline styles) */
(function () {
  'use strict';

  var DATA = window.__CZYSTYDOM_STICKS__;
  if (!DATA) return;

  var STICKS = DATA.STICKS;
  var STICK_THUMBNAILS = DATA.STICK_THUMBNAILS;
  var STICK_ALT_IMAGES = DATA.STICK_ALT_IMAGES;
  var STICKS_LOCALES = DATA.STICKS_LOCALES;
  var META_NAV_HERO = DATA.META_NAV_HERO;

  var ROBOT_THUMBS = {
    'qrevo-s-pro': 'webp/roboty/qrevo-s-pro.webp',
    'roomba-115': 'webp/roboty/roomba-115.webp',
    'saros-20': 'webp/roboty/saros-20.webp',
  };

  var BRAND_ABBR = {
    shark: 'SH',
    tefal: 'TF',
    dyson: 'DY',
    bosch: 'BS',
    philips: 'PH',
    electrolux: 'EL',
    karcher: 'KR',
    'kärcher': 'KR',
    miele: 'ML',
    samsung: 'SS',
    xiaomi: 'XM',
    dreame: 'DR',
  };

  var NEED_ORDER = ['siersc', 'lekki', 'bateria', 'mop', 'hepa', 'wygoda'];

  var state = {
    locale: 'en',
    category: 'robots',
    viewMode: 'tiles',
    stickBudget: 0,
    stickNeeds: new Set(),
    stickSortField: '',
    stickSortDirection: 1,
    stickCompareKeys: [],
    highlightKey: null,
    advisor: {
      floorType: 'mixed',
      homeNeeds: 'full-house',
      budgetTier: 'mid',
    },
    affiliateLinks: {},
  };

  function getTipsData() {
    return window.__CZYSTYDOM_TIPS__ || null;
  }

  function getTipsLocale() {
    var d = getTipsData();
    if (!d || !d.LOCALES) return null;
    return d.LOCALES[state.locale] || d.LOCALES.en || null;
  }

  function syncListViewClasses() {
    var isTiles = state.viewMode === 'tiles';
    var robotList = document.getElementById('odk-list');
    if (robotList) robotList.classList.toggle('is-tiles', isTiles);
    var stickList = document.getElementById('stick-list');
    if (stickList) stickList.classList.toggle('is-tiles', isTiles);
  }

  function renderViewToggle() {
    var wrap = document.getElementById('view-toggle');
    if (!wrap) return;
    var tl = getTipsLocale();
    var isTiles = state.viewMode === 'tiles';
    var isSticks = state.category === 'sticks';
    wrap.setAttribute('aria-label', tl ? tl.viewAria : 'View mode');
    wrap.innerHTML = '';

    [
      { key: 'tiles', label: tl ? tl.viewTiles : (state.locale === 'pl' ? 'Kafelki' : 'Tiles') },
      { key: 'list', label: tl ? tl.viewList : (state.locale === 'pl' ? 'Lista' : 'List') },
    ].forEach(function (opt) {
      var active = state.viewMode === opt.key;
      var cls = 'view-btn' + (active ? (isSticks ? ' is-active is-active--plum' : ' is-active') : '');
      var btn = el('button', cls, opt.label);
      btn.type = 'button';
      btn.setAttribute('aria-pressed', String(active));
      btn.setAttribute('data-view-mode', opt.key);
      btn.addEventListener('click', function () {
        if (state.viewMode === opt.key) return;
        state.viewMode = opt.key;
        syncListViewClasses();
        renderViewToggle();
        document.dispatchEvent(new CustomEvent('czystydom:rerender-robots'));
        renderStickList();
      });
      wrap.appendChild(btn);
    });
    syncListViewClasses();
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function detectActiveLocale() {
    var htmlLang = (document.documentElement.getAttribute('lang') || '').toLowerCase();
    return htmlLang.indexOf('pl') === 0 ? 'pl' : 'en';
  }

  function sanitizeUrl(raw) {
    if (!raw || typeof raw !== 'string') return null;
    try {
      var u = new URL(raw.trim());
      return u.protocol === 'https:' || u.protocol === 'http:' ? u.toString() : null;
    } catch (_) {
      return null;
    }
  }

  function formatCount(count, locale) {
    if (locale === 'en') return count === 1 ? '1 model' : count + ' models';
    if (count === 0) return '0 modeli';
    if (count === 1) return '1 model';
    var d1 = count % 10;
    var d2 = count % 100;
    if (d1 >= 2 && d1 <= 4 && !(d2 >= 12 && d2 <= 14)) return count + ' modele';
    return count + ' modeli';
  }

  function matchesNeed(item, needKey) {
    if (needKey === 'lekki') return item.wagaKg !== null && item.wagaKg <= 2.8;
    return item.cechy.indexOf(needKey) !== -1;
  }

  function getFilteredSticks() {
    var filtered = STICKS.filter(function (item) {
      if (state.stickBudget > 0 && item.cena > state.stickBudget) return false;
      var ok = true;
      state.stickNeeds.forEach(function (needKey) {
        if (!matchesNeed(item, needKey)) ok = false;
      });
      return ok;
    });
    if (!state.stickSortField) return filtered;
    return filtered.slice().sort(function (a, b) {
      var x =
        state.stickSortField === 'cena'
          ? a.cena
          : state.stickSortField === 'czas'
            ? a.czasMax
            : a.wagaKg;
      var y =
        state.stickSortField === 'cena'
          ? b.cena
          : state.stickSortField === 'czas'
            ? b.czasMax
            : b.wagaKg;
      if (x === null || y === null) return Number(x === null) - Number(y === null);
      return (x - y) * state.stickSortDirection;
    });
  }

  function recommendSetup(input) {
    if (input.homeNeeds === 'full-house') {
      return input.budgetTier === 'budget' && input.floorType === 'thick-rugs' ? 'stick' : 'both';
    }
    if (input.homeNeeds === 'stairs-car' || input.floorType === 'thick-rugs') {
      return input.homeNeeds === 'daily-auto' && input.budgetTier !== 'budget' ? 'both' : 'stick';
    }
    if (input.homeNeeds === 'daily-auto' && input.floorType === 'hard') return 'robot';
    return input.budgetTier === 'premium' ? 'both' : 'robot';
  }

  function getStickCopy(item, locale) {
    var st = STICKS_LOCALES[locale];
    var over = st.stickCopy[item.klucz];
    if (over) {
      return {
        widelki: over.widelki,
        mocLabel: over.mocLabel,
        czasLabel: over.czasLabel,
        wagaLabel: over.wagaLabel,
        bateria: over.bateria,
        filtr: over.filtr,
        zalety: over.zalety,
        wada: over.wada,
        dla: over.dla,
      };
    }
    return {
      widelki: item.widelki,
      mocLabel: item.mocLabel,
      czasLabel: item.czasLabel,
      wagaLabel: item.wagaLabel,
      bateria: item.bateria,
      filtr: item.filtr,
      zalety: item.zalety,
      wada: item.wada,
      dla: item.dla,
    };
  }

  function createStickBrandMark(item, variant) {
    var thumb = STICK_THUMBNAILS[item.klucz];
    var brandLower = item.marka.toLowerCase();
    var isCompare = variant === true || variant === 'compare';
    var isTile = variant === 'tile';
    var imgCls = isTile
      ? 'tile-photo'
      : isCompare
        ? 'brand-mark-img brand-mark--compare'
        : 'brand-mark-img';
    var fallbackCls =
      'brand-mark ' +
      (isTile ? 'brand-mark--tile ' : isCompare ? 'brand-mark--compare ' : '');
    if (thumb) {
      var img = el('img', imgCls);
      img.src = thumb;
      img.alt = item.marka + ' ' + item.model;
      img.width = isTile ? 280 : 56;
      img.height = isTile ? 280 : 56;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.addEventListener('error', function () {
        var fallback = el(
          'span',
          fallbackCls + 'brand-mark-neutral',
          BRAND_ABBR[brandLower] || item.marka.slice(0, 2).toUpperCase()
        );
        fallback.setAttribute('aria-hidden', 'true');
        if (img.parentNode) img.parentNode.replaceChild(fallback, img);
      });
      return img;
    }
    var badge = el(
      'span',
      fallbackCls + 'brand-mark-' + (brandLower === 'electrolux' ? 'ecovacs' : 'roborock'),
      BRAND_ABBR[brandLower] || item.marka.slice(0, 2).toUpperCase()
    );
    badge.setAttribute('aria-hidden', 'true');
    return badge;
  }

  function patchHeaderHeroFooter(locale) {
    var bundle = META_NAV_HERO[locale];
    if (!bundle) return;

    document.title = bundle.meta.title;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', bundle.meta.description);
    var ogT = document.querySelector('meta[property="og:title"]');
    if (ogT) ogT.setAttribute('content', bundle.meta.ogTitle);
    var ogD = document.querySelector('meta[property="og:description"]');
    if (ogD) ogD.setAttribute('content', bundle.meta.ogDescription);

    document.querySelectorAll('[data-nav]').forEach(function (anchor) {
      var idx = Number(anchor.getAttribute('data-nav'));
      var link = bundle.nav.links[idx];
      if (link) {
        anchor.setAttribute('href', link.href);
        anchor.textContent = link.label;
      }
    });

    var hCta = document.getElementById('header-cta');
    if (hCta) hCta.textContent = bundle.nav.cta;
    var mCta = document.getElementById('mobile-cta');
    if (mCta) mCta.textContent = bundle.nav.cta;

    var eye = document.getElementById('hero-eyebrow');
    if (eye) eye.textContent = bundle.hero.eyebrow;
    var hTitle = document.getElementById('hero-title');
    if (hTitle) hTitle.textContent = bundle.hero.title;
    var hLead = document.getElementById('hero-lead');
    if (hLead) hLead.textContent = bundle.hero.lead;
    var pCta = document.getElementById('hero-primary-cta');
    if (pCta) pCta.textContent = bundle.hero.primaryCta;
    var sCta = document.getElementById('hero-secondary-cta');
    if (sCta) {
      sCta.textContent = bundle.hero.secondaryCta;
      sCta.setAttribute('href', '#porownanie');
    }

    var metrics = document.getElementById('hero-metrics');
    if (metrics) {
      metrics.innerHTML = '';
      bundle.hero.metrics.forEach(function (m) {
        var box = el('div');
        box.appendChild(el('p', 'summary-value', m.value));
        box.appendChild(el('p', 'summary-label', m.label));
        metrics.appendChild(box);
      });
    }

    var fDesc = document.getElementById('footer-desc');
    if (fDesc) fDesc.textContent = bundle.footer;
  }

  function renderTabs() {
    var container = document.getElementById('category-tabs');
    if (!container) return;
    var st = STICKS_LOCALES[state.locale];
    container.innerHTML = '';
    ['robots', 'sticks'].forEach(function (tabKey) {
      var info = st.tabs[tabKey];
      var active = state.category === tabKey;
      var isRobots = tabKey === 'robots';
      var btn = el(
        'button',
        'cat-tab ' + (isRobots ? 'cat-tab--robots' : 'cat-tab--sticks') + (active ? ' is-active' : '')
      );
      btn.type = 'button';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(active));
      btn.setAttribute('data-cat', tabKey);

      var thumbWrap = el('span', 'cat-tab-thumb');
      var img = el('img', 'cat-tab-img');
      img.src = isRobots ? ROBOT_THUMBS['qrevo-s-pro'] : STICK_THUMBNAILS['dyson-v15-detect'];
      img.alt = '';
      img.width = 52;
      img.height = 52;
      img.decoding = 'async';
      img.addEventListener('error', function () {
        if (img.parentNode) img.parentNode.removeChild(img);
        thumbWrap.textContent = isRobots ? 'R' : 'P';
      });
      thumbWrap.appendChild(img);
      btn.appendChild(thumbWrap);

      var copy = el('span', 'cat-tab-copy');
      copy.appendChild(el('span', 'cat-tab-title', info.label));
      if (info.subtitle) {
        copy.appendChild(el('span', 'cat-tab-sub', info.subtitle));
      }
      btn.appendChild(copy);

      btn.appendChild(el('span', 'cat-tab-count', info.count));
      btn.addEventListener('click', function () {
        state.category = tabKey;
        state.highlightKey = null;
        applyCategoryVisibility();
      });
      container.appendChild(btn);
    });
  }

  function applyCategoryVisibility() {
    renderTabs();
    renderViewToggle();
    var isSticks = state.category === 'sticks';

    var robotIds = ['odk-presets', 'odk-ranking', 'odk-list', 'source-note'];
    robotIds.forEach(function (id) {
      var node = document.getElementById(id);
      if (node) node.hidden = isSticks;
    });
    var robotCmpBar = document.getElementById('compare-bar');
    if (robotCmpBar) {
      if (isSticks) {
        robotCmpBar.hidden = true;
      } else {
        var cmpNames = document.getElementById('compare-names');
        robotCmpBar.hidden = !(cmpNames && cmpNames.textContent && cmpNames.textContent.trim().length > 0);
      }
    }

    var stickWrap = document.getElementById('sticks-ranking-wrap');
    if (stickWrap) stickWrap.hidden = !isSticks;

    var st = STICKS_LOCALES[state.locale];
    var eyebrow = document.getElementById('ranking-eyebrow');
    var heading = document.getElementById('ranking-heading');
    var countEl = document.getElementById('odk-count');
    var resetBtn = document.getElementById('odk-reset-top');

    if (isSticks) {
      if (eyebrow) eyebrow.textContent = st.eyebrow;
      if (heading) heading.textContent = st.heading;
      renderStickSection();
    } else {
      if (eyebrow) eyebrow.textContent = state.locale === 'pl' ? 'Interaktywne zestawienie' : 'Interactive comparison';
      if (heading) heading.textContent = state.locale === 'pl' ? 'Ranking robotów sprzątających' : 'Robot vacuum & mop lineup';
      var robotRows = document.querySelectorAll('#odk-list > li.robot-row, #odk-list > li.product-tile');
      if (countEl && robotRows.length) {
        countEl.textContent = (state.locale === 'pl' ? 'Wyniki: ' : 'Showing: ') + formatCount(robotRows.length, state.locale);
      }
      if (resetBtn) {
        var bSel = document.getElementById('odk-budzet');
        var hasBudget = bSel && bSel.value !== '0';
        var hasNeed = Boolean(document.querySelector('#odk-needs .need-btn[aria-pressed="true"]'));
        var sortBtns = document.querySelectorAll('#odk-sorts .sort-btn');
        var hasSort = false;
        sortBtns.forEach(function (sb, idx) {
          if (idx > 0 && sb.getAttribute('aria-pressed') === 'true') hasSort = true;
        });
        resetBtn.hidden = !(hasBudget || hasNeed || hasSort);
      }
    }
  }

  function renderStickControls() {
    var st = STICKS_LOCALES[state.locale];
    var presetsEl = document.getElementById('stick-presets');
    if (presetsEl) {
      presetsEl.innerHTML = '';
      presetsEl.appendChild(el('span', 'presets-label', st.quickChoice));
      st.quickPresets.forEach(function (preset) {
        var active =
          state.stickBudget === preset.budget &&
          state.stickNeeds.size === preset.needs.length &&
          preset.needs.every(function (k) { return state.stickNeeds.has(k); });
        var b = el('button', 'preset-btn preset-btn--plum' + (active ? ' is-active' : ''), preset.label);
        b.type = 'button';
        b.setAttribute('aria-pressed', String(active));
        b.addEventListener('click', function () {
          state.stickBudget = preset.budget;
          state.stickNeeds = new Set(preset.needs);
          state.stickSortField = '';
          state.stickSortDirection = 1;
          renderStickSection();
        });
        presetsEl.appendChild(b);
      });
    }

    var needsLabel = document.getElementById('stick-needs-label');
    if (needsLabel) needsLabel.textContent = st.yourHome;
    var needsEl = document.getElementById('stick-needs');
    if (needsEl) {
      needsEl.innerHTML = '';
      NEED_ORDER.forEach(function (key) {
        var copy = st.needs[key];
        var active = state.stickNeeds.has(key);
        var btn = el('button', 'need-btn', copy.nazwa);
        btn.type = 'button';
        btn.title = copy.opis;
        btn.setAttribute('aria-pressed', String(active));
        btn.addEventListener('click', function () {
          if (state.stickNeeds.has(key)) state.stickNeeds.delete(key);
          else state.stickNeeds.add(key);
          renderStickSection();
        });
        needsEl.appendChild(btn);
      });
    }

    var bLabel = document.getElementById('stick-budget-label');
    if (bLabel) bLabel.textContent = st.budgetLabel;
    var bSel = document.getElementById('stick-budget');
    if (bSel) {
      bSel.innerHTML = '';
      st.budgetOptions.forEach(function (opt) {
        var o = el('option', '', opt.label);
        o.value = String(opt.value);
        if (opt.value === state.stickBudget) o.selected = true;
        bSel.appendChild(o);
      });
    }

    var sLabel = document.getElementById('stick-sort-label');
    if (sLabel) sLabel.textContent = st.sortLabel;
    var sEl = document.getElementById('stick-sorts');
    if (sEl) {
      sEl.innerHTML = '';
      st.sortOptions.forEach(function (opt) {
        var active = state.stickSortField === opt.pole;
        var label = opt.nazwa;
        if (active && opt.pole !== '') label += state.stickSortDirection === 1 ? ' ↑' : ' ↓';
        var btn = el('button', 'sort-btn' + (active ? ' is-active' : ''), label);
        btn.type = 'button';
        btn.setAttribute('aria-pressed', String(active));
        btn.addEventListener('click', function () {
          if (opt.pole && state.stickSortField === opt.pole) {
            state.stickSortDirection = state.stickSortDirection * -1;
          } else {
            state.stickSortField = opt.pole;
            state.stickSortDirection = opt.start;
          }
          renderStickSection();
        });
        sEl.appendChild(btn);
      });
    }

    var disc = document.getElementById('stick-unit-note');
    if (disc) disc.textContent = st.unitDisclaimer;
    var src = document.getElementById('stick-source-note');
    if (src) src.textContent = st.sourceAttribution;
  }

  function renderStickCompareBar() {
    var bar = document.getElementById('stick-compare-bar');
    if (!bar) return;
    var keys = state.stickCompareKeys;
    if (!keys.length) {
      bar.hidden = true;
      return;
    }
    bar.hidden = false;
    var countEl = document.getElementById('stick-compare-count');
    var namesEl = document.getElementById('stick-compare-names');
    var clearBtn = document.getElementById('stick-compare-clear');
    var openBtn = document.getElementById('stick-compare-open');
    var items = keys
      .map(function (k) {
        return STICKS.find(function (s) {
          return s.klucz === k;
        });
      })
      .filter(Boolean);

    if (countEl) {
      countEl.textContent =
        state.locale === 'pl'
          ? 'Do porównania (' + items.length + '/3):'
          : 'Selected to compare (' + items.length + '/3):';
    }
    if (namesEl) {
      namesEl.innerHTML = '';
      var chips = el('div', 'compare-chips');
      items.forEach(function (item) {
        var chip = el('span', 'compare-chip');
        var thumb = STICK_THUMBNAILS[item.klucz];
        if (thumb) {
          var img = el('img', 'compare-chip-img');
          img.src = thumb;
          img.alt = '';
          img.width = 22;
          img.height = 22;
          chip.appendChild(img);
        }
        chip.appendChild(el('span', 'compare-chip-label', item.model));
        var rm = el('button', 'compare-chip-rm', '×');
        rm.type = 'button';
        rm.setAttribute('aria-label', (state.locale === 'pl' ? 'Usuń ' : 'Remove ') + item.model);
        rm.addEventListener('click', function () {
          state.stickCompareKeys = state.stickCompareKeys.filter(function (k) { return k !== item.klucz; });
          renderStickSection();
        });
        chip.appendChild(rm);
        chips.appendChild(chip);
      });
      namesEl.appendChild(chips);
    }
    if (clearBtn) clearBtn.textContent = state.locale === 'pl' ? 'Usuń zaznaczenie' : 'Clear selection';
    if (openBtn) {
      openBtn.disabled = items.length < 2;
      openBtn.textContent =
        items.length < 2
          ? state.locale === 'pl'
            ? 'Wybierz jeszcze 1 model'
            : 'Pick 1 more model'
          : state.locale === 'pl'
            ? 'Porównaj modele'
            : 'Compare side by side';
    }
  }

  function renderStickCompareModal() {
    var modal = document.getElementById('stick-compare-modal');
    var body = document.getElementById('stick-compare-modal-body');
    var title = document.getElementById('stick-compare-modal-title');
    if (!modal || !body) return;
    var st = STICKS_LOCALES[state.locale];
    if (title) title.textContent = st.compareTitle;
    var items = state.stickCompareKeys
      .map(function (k) {
        return STICKS.find(function (s) { return s.klucz === k; });
      })
      .filter(Boolean);
    if (items.length < 2) {
      modal.hidden = true;
      return;
    }

    body.innerHTML = '';
    var table = el('table', 'compare-table');
    var thead = el('thead');
    var hr = el('tr');
    hr.appendChild(el('th', '', state.locale === 'pl' ? 'Parametr' : 'Spec'));
    items.forEach(function (item) {
      var th = el('th');
      var cell = el('div', 'compare-head-cell');
      var brandWrap = el('div', 'compare-head-brand');
      brandWrap.appendChild(createStickBrandMark(item, true));
      var info = el('div');
      info.appendChild(el('div', 'compare-head-model', item.model));
      info.appendChild(el('div', 'robot-brand', item.marka));
      brandWrap.appendChild(info);
      cell.appendChild(brandWrap);
      var rm = el('button', 'compare-remove-btn', '×');
      rm.type = 'button';
      rm.setAttribute('aria-label', (state.locale === 'pl' ? 'Usuń ' : 'Remove ') + item.model);
      rm.addEventListener('click', function () {
        state.stickCompareKeys = state.stickCompareKeys.filter(function (k) { return k !== item.klucz; });
        renderStickSection();
        if (state.stickCompareKeys.length < 2) modal.hidden = true;
        else renderStickCompareModal();
      });
      cell.appendChild(rm);
      th.appendChild(cell);
      hr.appendChild(th);
    });
    thead.appendChild(hr);
    table.appendChild(thead);

    var tbody = el('tbody');
    function addRow(label, fn) {
      var tr = el('tr');
      tr.appendChild(el('td', 'compare-param', label));
      items.forEach(function (item) {
        tr.appendChild(el('td', '', fn(item, getStickCopy(item, state.locale))));
      });
      tbody.appendChild(tr);
    }
    var notListed = state.locale === 'pl' ? 'brak danych' : 'not listed';
    addRow(state.locale === 'pl' ? 'Cena orient.' : 'Est. price', function (_, c) { return c.widelki; });
    addRow(st.compareRowPower, function (_, c) { return c.mocLabel; });
    addRow(st.compareRowRuntime, function (_, c) { return c.czasLabel; });
    addRow(st.compareRowWeight, function (_, c) { return c.wagaLabel; });
    addRow(st.compareRowBin, function (it) {
      if (it.pojemnikL === null) return notListed;
      return (state.locale === 'pl' ? String(it.pojemnikL).replace('.', ',') : String(it.pojemnikL)) + ' l';
    });
    addRow(st.compareRowBattery, function (_, c) { return c.bateria; });
    addRow(st.compareRowFilter, function (_, c) { return c.filtr; });
    addRow(state.locale === 'pl' ? 'Zalety' : 'Pros', function (_, c) { return c.zalety; });
    addRow(state.locale === 'pl' ? 'Warto wiedzieć' : 'Trade-off', function (_, c) { return c.wada; });

    table.appendChild(tbody);
    body.appendChild(table);
  }

  function renderStickList() {
    var list = document.getElementById('stick-list');
    var countEl = document.getElementById('odk-count');
    var resetTop = document.getElementById('odk-reset-top');
    if (!list) return;

    var st = STICKS_LOCALES[state.locale];
    var tl = getTipsLocale();
    var isTiles = state.viewMode === 'tiles';
    var items = getFilteredSticks();
    list.classList.toggle('is-tiles', isTiles);

    if (state.category === 'sticks' && countEl) {
      countEl.textContent =
        (state.locale === 'pl' ? 'Wyniki: ' : 'Showing: ') + formatCount(items.length, state.locale);
    }
    var hasFilters = state.stickBudget > 0 || state.stickNeeds.size > 0 || state.stickSortField !== '';
    if (state.category === 'sticks' && resetTop) {
      resetTop.hidden = !hasFilters;
      resetTop.textContent = state.locale === 'pl' ? 'Wyczyść filtry' : 'Reset filters';
    }

    list.innerHTML = '';
    if (!items.length) {
      var empty = el('li', 'empty-state');
      empty.appendChild(el('p', 'empty-title', st.emptyTitle));
      empty.appendChild(el('p', 'empty-hint', st.emptyHint));
      var rBtn = el('button', 'btn btn-plum', st.emptyReset);
      rBtn.type = 'button';
      rBtn.addEventListener('click', function () {
        state.stickBudget = 0;
        state.stickNeeds = new Set();
        state.stickSortField = '';
        state.stickSortDirection = 1;
        renderStickSection();
      });
      empty.appendChild(rBtn);
      list.appendChild(empty);
      return;
    }

    items.forEach(function (item, idx) {
      var isLeader = idx === 0;
      var isHighlighted = state.highlightKey === item.klucz;
      var copy = getStickCopy(item, state.locale);
      var tipText = tl && tl.stickTips ? tl.stickTips[item.klucz] : null;
      var tipLabel = tl ? tl.tipLabel : (state.locale === 'pl' ? 'Tip / części: ' : 'Tip & parts: ');
      var tipBadgeText = tl ? tl.tipBadge : (state.locale === 'pl' ? 'Tip i części' : 'Tip & parts');
      var safeUrl = sanitizeUrl(state.affiliateLinks[item.klucz]);
      var shopLabel = state.locale === 'pl' ? 'Sklep' : 'Store';
      var compared = state.stickCompareKeys.indexOf(item.klucz) !== -1;
      var binText =
        item.pojemnikL !== null
          ? (state.locale === 'pl' ? String(item.pojemnikL).replace('.', ',') : String(item.pojemnikL)) +
            (state.locale === 'pl' ? ' l' : ' L')
          : null;

      if (isTiles) {
        var tile = el(
          'li',
          'product-tile product-tile--stick' +
            (isLeader ? ' product-tile--stick-leader' : '') +
            (isHighlighted ? ' is-highlighted' : '')
        );
        tile.id = 'stick-item-' + item.klucz;
        tile.setAttribute('data-stick-key', item.klucz);

        var media = el('div', 'tile-media');
        media.appendChild(
          el('span', 'tile-rank' + (isLeader ? ' tile-rank--plum' : ''), String(idx + 1))
        );
        if (isLeader) {
          media.appendChild(el('span', 'tile-leader-badge', st.leaderBadge));
        }
        var mediaInner = el('div', 'tile-media-inner');
        mediaInner.appendChild(createStickBrandMark(item, 'tile'));
        media.appendChild(mediaInner);
        tile.appendChild(media);

        var body = el('div', 'tile-body');
        var brandP = el('p', 'tile-brand', item.marka);
        if (item.status === 'limited') {
          brandP.appendChild(document.createTextNode(' · '));
          brandP.appendChild(
            el('span', 'status-tag--limited', state.locale === 'pl' ? 'sprawdź dostępność' : 'check stock')
          );
        }
        body.appendChild(brandP);
        body.appendChild(el('h3', 'tile-title', item.model));
        body.appendChild(el('p', 'tile-price tile-price--plum', copy.widelki));

        var dl = el('dl', 'tile-specs');
        var sp1 = el('div');
        sp1.appendChild(el('dt', '', st.colPower));
        sp1.appendChild(el('dd', '', copy.mocLabel));
        dl.appendChild(sp1);

        var sp2 = el('div');
        sp2.appendChild(el('dt', '', st.colWeight));
        sp2.appendChild(el('dd', item.wagaKg === null ? 'is-muted' : '', copy.wagaLabel));
        dl.appendChild(sp2);

        var sp3 = el('div', 'tile-spec-wide');
        sp3.appendChild(el('dt', '', st.colRuntime));
        sp3.appendChild(el('dd', '', copy.czasLabel));
        dl.appendChild(sp3);
        body.appendChild(dl);

        if (tipText) {
          var tPrev = el('p', 'tile-tip-preview');
          tPrev.appendChild(el('span', 'tile-tip-preview-text', tipText));
          body.appendChild(tPrev);
        }

        var tDet = el('details', 'robot-details tile-details');
        tDet.appendChild(
          el('summary', '', (state.locale === 'pl' ? 'Zalety, wada i dla kogo' : 'Pros, trade-off & best fit') + ' ▾')
        );
        var stack = el('div', 'tile-details-stack');
        var p1 = el('p');
        p1.appendChild(el('span', 'detail-plus', state.locale === 'pl' ? 'Zalety: ' : 'Plus: '));
        p1.appendChild(document.createTextNode(copy.zalety));
        stack.appendChild(p1);
        var p2 = el('p');
        p2.appendChild(el('span', 'detail-minus', state.locale === 'pl' ? 'Uwaga: ' : 'Trade-off: '));
        p2.appendChild(document.createTextNode(copy.wada));
        stack.appendChild(p2);
        var p3 = el('p');
        p3.appendChild(el('span', 'detail-for', state.locale === 'pl' ? 'Dla kogo: ' : 'Best for: '));
        p3.appendChild(document.createTextNode(copy.dla));
        stack.appendChild(p3);

        if (tipText) {
          var tTip = el('p', 'tip-box');
          tTip.appendChild(el('strong', 'tip-box-label', tipLabel));
          tTip.appendChild(document.createTextNode(tipText));
          stack.appendChild(tTip);
        }

        var tTech = el('p', 'details-meta');
        var tb1 = el('span');
        tb1.appendChild(el('strong', '', st.batteryLabel + ' '));
        tb1.appendChild(document.createTextNode(copy.bateria));
        tTech.appendChild(tb1);
        var tb2 = el('span');
        tb2.appendChild(el('strong', '', st.filterLabel + ' '));
        tb2.appendChild(document.createTextNode(copy.filtr));
        tTech.appendChild(tb2);
        if (binText) {
          var tb3 = el('span');
          tb3.appendChild(el('strong', '', st.binLabel + ' '));
          tb3.appendChild(document.createTextNode(binText));
          tTech.appendChild(tb3);
        }
        stack.appendChild(tTech);

        var tAlt = STICK_ALT_IMAGES[item.klucz];
        if (tAlt) {
          var tFig = el('figure', 'details-alt details-alt--tile');
          var tAltImg = el('img');
          tAltImg.src = tAlt.src;
          var tCap =
            tAlt.kind === 'usage'
              ? st.usageAltLabel
              : state.locale === 'pl'
                ? 'Podgląd zestawu akcesoriów'
                : 'Accessory bundle preview';
          tAltImg.alt = item.marka + ' ' + item.model + ' — ' + tCap;
          tAltImg.loading = 'lazy';
          tAltImg.decoding = 'async';
          tFig.appendChild(tAltImg);
          tFig.appendChild(el('figcaption', '', tCap));
          stack.appendChild(tFig);
        }
        tDet.appendChild(stack);
        body.appendChild(tDet);

        var actions = el('div', 'tile-actions');
        if (safeUrl) {
          var ta = el('a', 'shop-btn' + (isLeader ? '' : ' shop-btn--teal'), shopLabel);
          ta.href = safeUrl;
          ta.target = '_blank';
          ta.rel = 'nofollow sponsored noopener noreferrer';
          actions.appendChild(ta);
        }
        var tCmp = el(
          'button',
          'compare-toggle',
          compared
            ? state.locale === 'pl'
              ? 'W porównaniu'
              : 'Comparing'
            : state.locale === 'pl'
              ? 'Porównaj'
              : 'Compare'
        );
        tCmp.type = 'button';
        tCmp.setAttribute('aria-pressed', String(compared));
        tCmp.addEventListener('click', function () {
          var i = state.stickCompareKeys.indexOf(item.klucz);
          if (i !== -1) state.stickCompareKeys.splice(i, 1);
          else {
            if (state.stickCompareKeys.length >= 3) state.stickCompareKeys.shift();
            state.stickCompareKeys.push(item.klucz);
          }
          renderStickSection();
        });
        actions.appendChild(tCmp);
        body.appendChild(actions);

        tile.appendChild(body);
        list.appendChild(tile);
        return;
      }

      var li = el(
        'li',
        'robot-row' + (isLeader ? ' robot-row--leader stick-row--leader' : '') + (isHighlighted ? ' is-highlighted' : '')
      );
      li.id = 'stick-item-' + item.klucz;
      li.setAttribute('data-stick-key', item.klucz);

      var main = el('div', 'robot-main stick-main');
      main.appendChild(el('div', 'robot-rank', String(idx + 1)));

      var titleWrap = el('div', 'robot-identity');
      titleWrap.appendChild(createStickBrandMark(item, false));
      var metaWrap = el('div');
      metaWrap.appendChild(el('p', 'robot-model', item.model));
      var sub = el('p', 'robot-brand', item.marka);
      if (isLeader) {
        sub.appendChild(document.createTextNode(' '));
        sub.appendChild(el('span', 'leader-tag', st.leaderBadge));
      }
      if (tipText) {
        sub.appendChild(document.createTextNode(' '));
        sub.appendChild(el('span', 'tip-pill-inline', tipBadgeText));
      }
      if (item.status === 'limited') {
        sub.appendChild(document.createTextNode(' · '));
        sub.appendChild(el('span', 'status-tag--limited', state.locale === 'pl' ? 'sprawdź dostępność' : 'check stock'));
      }
      metaWrap.appendChild(sub);
      titleWrap.appendChild(metaWrap);
      main.appendChild(titleWrap);

      function addSpec(val, label, extraCls) {
        var box = el('div');
        box.appendChild(el('p', 'spec-value' + (extraCls ? ' ' + extraCls : ''), val));
        box.appendChild(el('p', 'spec-label', label));
        main.appendChild(box);
      }
      addSpec(copy.widelki, st.colPrice, 'spec-value--price');
      addSpec(copy.mocLabel, st.colPower, '');
      addSpec(copy.czasLabel, st.colRuntime, '');
      addSpec(copy.wagaLabel, st.colWeight, item.wagaKg === null ? 'spec-value--muted' : '');

      var actionWrap = el('div', 'robot-action');
      if (safeUrl) {
        var a = el('a', 'shop-btn', shopLabel);
        a.href = safeUrl;
        a.target = '_blank';
        a.rel = 'nofollow sponsored noopener noreferrer';
        actionWrap.appendChild(a);
      }
      main.appendChild(actionWrap);
      li.appendChild(main);

      var foot = el('div', 'robot-footer');
      var details = el('details', 'robot-details');
      details.appendChild(
        el('summary', '', (state.locale === 'pl' ? 'Zalety, wada i dla kogo' : 'Pros, trade-off & best fit') + ' ▾')
      );
      var grid = el('div', 'details-grid');
      var d1 = el('p');
      d1.appendChild(el('span', 'detail-plus', state.locale === 'pl' ? 'Zalety: ' : 'Plus: '));
      d1.appendChild(document.createTextNode(copy.zalety));
      var d2 = el('p');
      d2.appendChild(el('span', 'detail-minus', state.locale === 'pl' ? 'Uwaga: ' : 'Trade-off: '));
      d2.appendChild(document.createTextNode(copy.wada));
      var d3 = el('p');
      d3.appendChild(el('span', 'detail-for', state.locale === 'pl' ? 'Dla kogo: ' : 'Best for: '));
      d3.appendChild(document.createTextNode(copy.dla));
      grid.appendChild(d1);
      grid.appendChild(d2);
      grid.appendChild(d3);
      details.appendChild(grid);

      if (tipText) {
        var tipBox = el('p', 'tip-box');
        tipBox.appendChild(el('strong', 'tip-box-label', tipLabel));
        tipBox.appendChild(document.createTextNode(tipText));
        details.appendChild(tipBox);
      }

      var tech = el('p', 'details-meta');
      var b1 = el('span');
      b1.appendChild(el('strong', '', st.batteryLabel + ' '));
      b1.appendChild(document.createTextNode(copy.bateria));
      tech.appendChild(b1);
      var b2 = el('span');
      b2.appendChild(el('strong', '', st.filterLabel + ' '));
      b2.appendChild(document.createTextNode(copy.filtr));
      tech.appendChild(b2);
      if (binText) {
        var b3 = el('span');
        b3.appendChild(el('strong', '', st.binLabel + ' '));
        b3.appendChild(document.createTextNode(binText));
        tech.appendChild(b3);
      }
      details.appendChild(tech);

      var alt = STICK_ALT_IMAGES[item.klucz];
      if (alt) {
        var fig = el('figure', 'details-alt');
        var altImg = el('img');
        altImg.src = alt.src;
        var capText =
          alt.kind === 'usage'
            ? st.usageAltLabel
            : state.locale === 'pl'
              ? 'Podgląd zestawu akcesoriów'
              : 'Accessory bundle preview';
        altImg.alt = item.marka + ' ' + item.model + ' — ' + capText;
        altImg.loading = 'lazy';
        altImg.decoding = 'async';
        fig.appendChild(altImg);
        fig.appendChild(el('figcaption', '', capText));
        details.appendChild(fig);
      }
      foot.appendChild(details);

      var cmpBtn = el(
        'button',
        'compare-toggle',
        compared
          ? state.locale === 'pl'
            ? 'W porównaniu'
            : 'Comparing'
          : state.locale === 'pl'
            ? 'Porównaj'
            : 'Compare'
      );
      cmpBtn.type = 'button';
      cmpBtn.setAttribute('aria-pressed', String(compared));
      cmpBtn.addEventListener('click', function () {
        var i = state.stickCompareKeys.indexOf(item.klucz);
        if (i !== -1) state.stickCompareKeys.splice(i, 1);
        else {
          if (state.stickCompareKeys.length >= 3) state.stickCompareKeys.shift();
          state.stickCompareKeys.push(item.klucz);
        }
        renderStickSection();
      });
      foot.appendChild(cmpBtn);
      li.appendChild(foot);
      list.appendChild(li);
    });
  }

  function renderBonusStickSeries() {
    var wrap = document.getElementById('bonus-sticks-wrap');
    if (!wrap) return;
    var td = getTipsData();
    var tl = getTipsLocale();
    if (!td || !tl || !Array.isArray(td.BONUS_STICK_SERIES)) {
      wrap.innerHTML = '';
      return;
    }

    wrap.innerHTML = '';
    wrap.className = 'bonus-series-wrap';
    wrap.setAttribute('data-testid', 'bonus-stick-series');

    var head = el('div', 'bonus-head');
    head.appendChild(el('p', 'eyebrow eyebrow-plum', tl.bonusEyebrow));
    head.appendChild(el('h3', 'bonus-title', tl.bonusHeading));
    head.appendChild(el('p', 'bonus-lead', tl.bonusLead));
    wrap.appendChild(head);

    var grid = el('div', 'bonus-grid');
    td.BONUS_STICK_SERIES.forEach(function (bonus) {
      var card = el('article', 'bonus-card');
      var media = el('div', 'bonus-media');
      media.appendChild(el('span', 'bonus-badge', tl.bonusBadge));

      var img = el('img', 'bonus-photo');
      img.src = bonus.src;
      img.alt = bonus.brand + ' ' + bonus.model;
      img.width = 240;
      img.height = 240;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.addEventListener('error', function () {
        var fb = el('span', 'brand-mark brand-mark-neutral', bonus.brand.slice(0, 2).toUpperCase());
        if (img.parentNode) img.parentNode.replaceChild(fb, img);
      });
      media.appendChild(img);
      card.appendChild(media);

      var copy = el('div', 'bonus-copy');
      copy.appendChild(el('p', 'bonus-brand', bonus.brand));
      copy.appendChild(el('h4', 'bonus-model', bonus.model));
      var noteText = tl.bonusRelations && tl.bonusRelations[bonus.id] ? tl.bonusRelations[bonus.id] : '';
      if (noteText) {
        copy.appendChild(el('p', 'bonus-note', noteText));
      }
      card.appendChild(copy);
      grid.appendChild(card);
    });
    wrap.appendChild(grid);
  }

  function renderStickSection() {
    renderStickControls();
    renderStickCompareBar();
    renderStickList();
    renderBonusStickSeries();
  }

  function jumpToModel(cat, key, modelName) {
    state.category = cat;
    state.highlightKey = key || null;
    applyCategoryVisibility();
    window.setTimeout(function () {
      var target = null;
      if (key) {
        if (cat === 'sticks') {
          target = document.getElementById('stick-item-' + key);
        } else {
          var rows = document.querySelectorAll('#odk-list > li.robot-row, #odk-list > li.product-tile');
          for (var i = 0; i < rows.length; i++) {
            var m = rows[i].querySelector('.robot-model, .tile-title');
            if (m && modelName && m.textContent && m.textContent.toLowerCase().indexOf(modelName.toLowerCase()) !== -1) {
              target = rows[i];
              break;
            }
          }
        }
      }
      var scrollEl = target || document.getElementById('ranking');
      if (scrollEl) scrollEl.scrollIntoView({ behavior: 'smooth', block: target ? 'center' : 'start' });
      if (target) {
        target.classList.add('is-highlighted');
        window.setTimeout(function () {
          target.classList.remove('is-highlighted');
          state.highlightKey = null;
        }, 2600);
      }
    }, 60);
  }

  function renderVersusSection() {
    var root = document.getElementById('porownanie-mount');
    if (!root) return;
    var v = STICKS_LOCALES[state.locale].versus;
    root.innerHTML = '';

    var intro = el('div', 'section-intro');
    intro.appendChild(el('p', 'eyebrow eyebrow-plum', v.eyebrow));
    var h = el('h2', 'section-title', v.heading);
    h.id = 'porownanie-heading';
    intro.appendChild(h);
    intro.appendChild(el('p', 'section-lead', v.lead));
    root.appendChild(intro);

    var tableWrap = el('div', 'trouble-table-wrap versus-table-wrap');
    var table = el('table', 'trouble-table versus-table');
    var thead = el('thead');
    var hr = el('tr');
    hr.appendChild(el('th', 'versus-th-axis', v.colAxis));

    var rTh = el('th', 'versus-th-teal');
    var rInner = el('span', 'versus-th-inner');
    var rWrap = el('span', 'versus-th-thumb versus-th-thumb--teal');
    var rImg = el('img');
    rImg.src = ROBOT_THUMBS['qrevo-s-pro'];
    rImg.alt = '';
    rImg.width = 32;
    rImg.height = 32;
    rWrap.appendChild(rImg);
    rInner.appendChild(rWrap);
    rInner.appendChild(el('span', '', v.colRobot));
    rTh.appendChild(rInner);
    hr.appendChild(rTh);

    var sTh = el('th', 'versus-th-plum');
    var sInner = el('span', 'versus-th-inner');
    var sWrap = el('span', 'versus-th-thumb versus-th-thumb--plum');
    var sImg = el('img');
    sImg.src = STICK_THUMBNAILS['dyson-v15-detect'];
    sImg.alt = '';
    sImg.width = 32;
    sImg.height = 32;
    sWrap.appendChild(sImg);
    sInner.appendChild(sWrap);
    sInner.appendChild(el('span', '', v.colStick));
    sTh.appendChild(sInner);
    hr.appendChild(sTh);
    thead.appendChild(hr);
    table.appendChild(thead);

    var tbody = el('tbody');
    v.rows.forEach(function (row) {
      var tr = el('tr');
      tr.appendChild(el('td', 'trouble-symptom', row.topic));
      tr.appendChild(
        el(
          'td',
          row.winner === 'robot' || row.winner === 'both' ? 'versus-win-teal' : 'trouble-cause',
          (row.winner === 'robot' || row.winner === 'both' ? '✓ ' : '') + row.robot
        )
      );
      tr.appendChild(
        el(
          'td',
          row.winner === 'stick' || row.winner === 'both' ? 'versus-win-plum' : 'trouble-cause',
          (row.winner === 'stick' || row.winner === 'both' ? '✓ ' : '') + row.stick
        )
      );
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    tableWrap.appendChild(table);
    root.appendChild(tableWrap);

    var advisor = el('div', 'advisor-card');
    var advLeft = el('div', 'advisor-left');
    advLeft.appendChild(el('p', 'eyebrow eyebrow-teal', v.advisorEyebrow));
    advLeft.appendChild(el('h3', 'advisor-title', v.advisorHeading));
    advLeft.appendChild(el('p', 'advisor-lead', v.advisorLead));

    function addGroup(label, opts, field) {
      var g = el('div', 'advisor-group');
      g.appendChild(el('p', 'advisor-q', label));
      var row = el('div', 'filter-group');
      opts.forEach(function (o) {
        var active = state.advisor[field] === o.value;
        var b = el('button', 'need-btn', o.label);
        b.type = 'button';
        b.setAttribute('aria-pressed', String(active));
        b.addEventListener('click', function () {
          state.advisor[field] = o.value;
          renderVersusSection();
        });
        row.appendChild(b);
      });
      g.appendChild(row);
      advLeft.appendChild(g);
    }
    addGroup(v.qFloor, v.floorOpts, 'floorType');
    addGroup(v.qNeeds, v.needsOpts, 'homeNeeds');
    addGroup(v.qBudget, v.budgetOpts, 'budgetTier');
    advisor.appendChild(advLeft);

    var rec = recommendSetup(state.advisor);
    var advRight = el('div', 'advisor-result');
    advRight.setAttribute('data-testid', 'advisor-result');
    advRight.appendChild(el('h4', 'advisor-res-title', v.resultTitles[rec]));
    advRight.appendChild(el('p', 'advisor-res-body', v.resultBodies[rec]));
    if (rec === 'both') {
      var anchor = el('a', 'btn btn-teal', v.resultCtas.both + ' →');
      anchor.href = '#duety';
      advRight.appendChild(anchor);
    } else {
      var ctaBtn = el('button', 'btn btn-teal', v.resultCtas[rec] + ' →');
      ctaBtn.type = 'button';
      ctaBtn.addEventListener('click', function () {
        jumpToModel(rec === 'robot' ? 'robots' : 'sticks');
      });
      advRight.appendChild(ctaBtn);
    }
    advisor.appendChild(advRight);
    root.appendChild(advisor);

    var duetWrap = el('div', 'duets-wrap');
    duetWrap.id = 'duety';
    duetWrap.appendChild(el('p', 'eyebrow eyebrow-plum', v.duetsEyebrow));
    duetWrap.appendChild(el('h3', 'floor-title', v.duetsHeading));
    duetWrap.appendChild(el('p', 'section-lead', v.duetsLead));

    var grid = el('div', 'duets-grid');
    v.duets.forEach(function (d) {
      var card = el('article', 'duet-card');
      var top = el('div');

      var thumbs = el('div', 'duet-thumbs');
      var rSlot = el('span', 'duet-thumb-slot');
      if (ROBOT_THUMBS[d.robotKey]) {
        var rThumb = el('img', 'duet-thumb-img');
        rThumb.src = ROBOT_THUMBS[d.robotKey];
        rThumb.alt = d.robotName;
        rThumb.width = 56;
        rThumb.height = 56;
        rThumb.loading = 'lazy';
        rThumb.decoding = 'async';
        rSlot.appendChild(rThumb);
      }
      var plus = el('span', 'duet-plus', '+');
      plus.setAttribute('aria-hidden', 'true');
      var sSlot = el('span', 'duet-thumb-slot');
      if (STICK_THUMBNAILS[d.stickKey]) {
        var sThumb = el('img', 'duet-thumb-img');
        sThumb.src = STICK_THUMBNAILS[d.stickKey];
        sThumb.alt = d.stickName;
        sThumb.width = 56;
        sThumb.height = 56;
        sThumb.loading = 'lazy';
        sThumb.decoding = 'async';
        sSlot.appendChild(sThumb);
      }
      thumbs.appendChild(rSlot);
      thumbs.appendChild(plus);
      thumbs.appendChild(sSlot);
      top.appendChild(thumbs);

      top.appendChild(el('p', 'duet-price', d.approxPrice));
      top.appendChild(el('h4', 'duet-title', d.tierLabel));
      top.appendChild(el('p', 'duet-pair', d.robotName + ' + ' + d.stickName));
      top.appendChild(el('p', 'duet-summary', d.summary));
      card.appendChild(top);

      var links = el('div', 'duet-links');
      var rLink = el('button', 'duet-link-teal', v.openRobotBtn + ' →');
      rLink.type = 'button';
      rLink.addEventListener('click', function () { jumpToModel('robots', d.robotKey, d.robotName); });
      var sLink = el('button', 'duet-link-plum', v.openStickBtn + ' →');
      sLink.type = 'button';
      sLink.addEventListener('click', function () { jumpToModel('sticks', d.stickKey, d.stickName); });
      links.appendChild(rLink);
      links.appendChild(sLink);
      card.appendChild(links);
      grid.appendChild(card);
    });
    duetWrap.appendChild(grid);

    var note = el('div', 'analogy-box');
    var iconBadge = el('span', 'analogy-icon', '✦');
    iconBadge.setAttribute('aria-hidden', 'true');
    note.appendChild(iconBadge);
    var noteCopy = el('div');
    noteCopy.appendChild(el('h4', 'analogy-title', v.analogyTitle));
    noteCopy.appendChild(el('p', 'analogy-body', v.analogyBody));
    note.appendChild(noteCopy);
    duetWrap.appendChild(note);
    root.appendChild(duetWrap);
  }

  function appendExtraGuideTroubleAndFaq() {
    var st = STICKS_LOCALES[state.locale];

    // Extra guide articles 07-08 (matching app.js exact classes)
    var guideGrid = document.getElementById('guide-grid');
    if (guideGrid) {
      guideGrid.querySelectorAll('[data-stick-article="1"]').forEach(function (n) { n.remove(); });
      st.extraGuideArticles.forEach(function (article) {
        var btn = el(
          'button',
          'guide-card guide-card--' + article.accent + (article.span === 'wide' ? ' guide-card--wide' : '')
        );
        btn.type = 'button';
        btn.setAttribute('data-stick-article', '1');
        var top = el('div');
        top.appendChild(el('p', 'article-meta', article.number + ' · ' + article.category + ' · ' + article.readTime));
        top.appendChild(el('h3', '', article.title));
        top.appendChild(el('p', 'guide-summary', article.summary));
        btn.appendChild(top);
        btn.appendChild(
          el('span', 'guide-cta', (state.locale === 'pl' ? 'Czytaj poradnik' : 'Read article') + ' →')
        );
        btn.addEventListener('click', function () {
          openExtraArticleModal(article);
        });
        guideGrid.appendChild(btn);
      });
    }

    // Extra troubleshooting rows (matching app.js exact classes)
    var tb = document.getElementById('trouble-tbody');
    if (tb) {
      tb.querySelectorAll('[data-stick-trouble="1"]').forEach(function (n) { n.remove(); });
      st.extraTroubleshooting.forEach(function (row) {
        var tr = el('tr');
        tr.setAttribute('data-stick-trouble', '1');
        tr.appendChild(el('td', '', row.symptom));
        tr.appendChild(el('td', '', row.cause));
        tr.appendChild(el('td', '', row.action));
        tb.appendChild(tr);
      });
    }

    // Extra FAQ items prepended for visibility (matching app.js exact H3/H4 + anchor markup)
    var faq = document.getElementById('faq-list');
    if (faq) {
      faq.querySelectorAll('[data-stick-faq="1"]').forEach(function (n) { n.remove(); });
      var firstChild = faq.firstChild;
      var activeLoc = state.locale || 'pl';
      st.extraFaqItems.forEach(function (item) {
        var node;
        if (typeof window.__czystydomBuildFaqItem === 'function') {
          node = window.__czystydomBuildFaqItem(item, activeLoc);
        } else {
          node = el('div', 'faq-item');
          node.id = item.id;
          var h = el('h3', 'faq-heading');
          var b = el('button', 'faq-trigger', item.question);
          b.type = 'button';
          b.setAttribute('aria-expanded', 'false');
          var p = el('div', 'faq-panel');
          p.id = item.id + '-panel';
          p.hidden = true;
          p.appendChild(el('p', '', item.answer));
          b.addEventListener('click', function () {
            var next = b.getAttribute('aria-expanded') !== 'true';
            b.setAttribute('aria-expanded', next ? 'true' : 'false');
            p.hidden = !next;
          });
          h.appendChild(b);
          node.appendChild(h);
          node.appendChild(p);
        }
        node.setAttribute('data-stick-faq', '1');
        faq.insertBefore(node, firstChild);
      });
      if (typeof window.__czystydomOpenFaqFromHash === 'function') {
        window.__czystydomOpenFaqFromHash(true);
      }
    }
  }

  function openExtraArticleModal(article) {
    var modal = document.getElementById('guide-modal');
    var meta = document.getElementById('guide-modal-meta');
    var title = document.getElementById('guide-modal-title');
    var body = document.getElementById('guide-modal-body');
    if (!modal || !body) return;
    if (meta) meta.textContent = article.number + ' · ' + article.category + ' · ' + article.readTime;
    if (title) title.textContent = article.title;
    body.innerHTML = '';
    article.sections.forEach(function (sec) {
      var wrap = el('div');
      wrap.appendChild(el('h4', '', sec.heading));
      wrap.appendChild(el('p', '', sec.body));
      body.appendChild(wrap);
    });
    modal.hidden = false;
  }

  function syncAll() {
    state.locale = detectActiveLocale();
    patchHeaderHeroFooter(state.locale);
    applyCategoryVisibility();
    renderBonusStickSeries();
    renderVersusSection();
    appendExtraGuideTroubleAndFaq();
  }

  function bindStaticEvents() {
    var bSel = document.getElementById('stick-budget');
    if (bSel) {
      bSel.addEventListener('change', function () {
        state.stickBudget = Number(bSel.value);
        renderStickSection();
      });
    }

    var resetTop = document.getElementById('odk-reset-top');
    if (resetTop) {
      resetTop.addEventListener('click', function () {
        if (state.category === 'sticks') {
          state.stickBudget = 0;
          state.stickNeeds = new Set();
          state.stickSortField = '';
          state.stickSortDirection = 1;
          renderStickSection();
        }
      });
    }

    var cmpClear = document.getElementById('stick-compare-clear');
    if (cmpClear) {
      cmpClear.addEventListener('click', function () {
        state.stickCompareKeys = [];
        renderStickSection();
      });
    }

    var cmpOpen = document.getElementById('stick-compare-open');
    if (cmpOpen) {
      cmpOpen.addEventListener('click', function () {
        if (state.stickCompareKeys.length >= 2) {
          renderStickCompareModal();
          var modal = document.getElementById('stick-compare-modal');
          if (modal) modal.hidden = false;
        }
      });
    }

    document.querySelectorAll('[data-close-modal="stick-compare-modal"]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var modal = document.getElementById('stick-compare-modal');
        if (modal) modal.hidden = true;
      });
    });

    var modal = document.getElementById('stick-compare-modal');
    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal) modal.hidden = true;
      });
    }

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        window.setTimeout(syncAll, 0);
      });
    });

    fetch('data/stores.json?ver=2.0')
      .then(function (res) { return res.ok ? res.json() : {}; })
      .then(function (data) {
        if (data && typeof data === 'object' && !Array.isArray(data)) {
          state.affiliateLinks = data;
          if (state.category === 'sticks') renderStickList();
        }
      })
      .catch(function () {});
  }

  document.addEventListener('DOMContentLoaded', function () {
    try {
      var params = new URLSearchParams(window.location.search);
      var requestedCat = params.get('cat');
      if (requestedCat === 'sticks' || requestedCat === 'robots') {
        state.category = requestedCat;
      }
    } catch (_) {}
    bindStaticEvents();
    window.setTimeout(syncAll, 0);
  });
})();
