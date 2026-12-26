/* CzystyDom - Minimal Progressive Enhancement (~4 KB gzipped)
 * All page content is 100% pre-rendered in static HTML for instant loading,
 * search engines, and AI crawlers. This script only enhances interactions.
 */
(function () {
  'use strict';

  var qs = function (sel, root) {
    return (root || document).querySelector(sel);
  };
  var qsa = function (sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  };

  var docLang = document.documentElement.lang === 'en' ? 'en' : 'pl';

  /* ---------- 1. Remember manual language switch & preserve #hash ---------- */
  qsa('a.lang-btn').forEach(function (link) {
    link.addEventListener('click', function () {
      var targetLang = link.getAttribute('data-lang');
      if (targetLang === 'pl' || targetLang === 'en') {
        try {
          window.localStorage.setItem('czystydom_lang', targetLang);
        } catch (e) {
          /* ignore storage restrictions */
        }
      }
      var hash = window.location.hash;
      if (hash && link.getAttribute('href') && link.getAttribute('href').indexOf('#') === -1) {
        link.setAttribute('href', link.getAttribute('href') + hash);
      }
    });
  });

  /* ---------- 2. Mobile menu toggle ---------- */
  var menuBtn = qs('#mobile-menu-toggle');
  var mobileNav = qs('#mobile-nav');
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', function () {
      var isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
      mobileNav.hidden = isOpen;
    });
    qsa('a', mobileNav).forEach(function (a) {
      a.addEventListener('click', function () {
        menuBtn.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      });
    });
  }

  /* ---------- 3. FAQ #faq-... hash auto-open (native <details>) ---------- */
  function openFaqFromHash(shouldScroll) {
    var raw = window.location.hash || '';
    var id = raw.replace(/^#/, '').trim();
    if (!id || id.indexOf('faq-') !== 0) return;
    var el = document.getElementById(id);
    if (!el) return;
    var details = el.tagName.toLowerCase() === 'details' ? el : qs('details', el);
    if (!details) return;
    details.open = true;
    if (shouldScroll) {
      window.requestAnimationFrame(function () {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }
  openFaqFromHash(true);
  window.addEventListener('hashchange', function () {
    openFaqFromHash(true);
  });

  qsa('.faq-row-wrap > .faq-anchor').forEach(function (anchor) {
    anchor.addEventListener('click', function () {
      var wrap = anchor.closest('.faq-row-wrap');
      var details = wrap ? qs('details', wrap) : null;
      if (details) details.open = true;
    });
  });

  /* ---------- 4. Scenarios index filter ---------- */
  var scenFilters = qs('#scenarios-filters');
  var scenGrid = qs('#scenarios-index-grid');
  var scenCount = qs('#scenarios-index-count');
  if (scenFilters && scenGrid) {
    var cards = qsa('[data-category]', scenGrid);
    var btns = qsa('[data-cat]', scenFilters);
    var applyScenarioFilter = function (cat) {
      var visible = 0;
      cards.forEach(function (card) {
        var match = cat === 'all' || card.getAttribute('data-category') === cat;
        card.hidden = !match;
        if (match) visible += 1;
      });
      btns.forEach(function (btn) {
        var active = btn.getAttribute('data-cat') === cat;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      if (scenCount) {
        var tmpl = scenCount.getAttribute('data-count-tmpl') || '{n}';
        var noun = '';
        if (docLang === 'pl') {
          if (visible === 1) noun = 'sytuacja';
          else if (visible % 10 >= 2 && visible % 10 <= 4 && (visible % 100 < 12 || visible % 100 > 14)) noun = 'sytuacje';
          else noun = 'sytuacji';
        } else {
          noun = visible === 1 ? 'scenario' : 'scenarios';
        }
        scenCount.textContent = tmpl.replace('{n}', String(visible)).replace('{noun}', noun);
      }
    };
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyScenarioFilter(btn.getAttribute('data-cat') || 'all');
      });
    });
  }

  /* ---------- 5. Stores.json conditional Shop button reveal ---------- */
  var storesUrl = document.body.getAttribute('data-stores-url');
  var storeLinksMap = Object.create(null);

  function isSafeHttpUrl(url) {
    if (typeof url !== 'string') return false;
    var trimmed = url.trim();
    if (!trimmed) return false;
    try {
      var parsed = new URL(trimmed, window.location.href);
      return parsed.protocol === 'https:' || parsed.protocol === 'http:';
    } catch (e) {
      return false;
    }
  }

  function applyStoreLinks() {
    qsa('[data-store-slot]').forEach(function (slot) {
      var key = slot.getAttribute('data-store-slot');
      var url = key ? storeLinksMap[key] : '';
      if (isSafeHttpUrl(url)) {
        slot.setAttribute('href', url.trim());
        slot.hidden = false;
      } else {
        slot.removeAttribute('href');
        slot.hidden = true;
      }
    });
  }

  if (storesUrl && qsa('[data-store-slot]').length > 0) {
    fetch(storesUrl, { credentials: 'same-origin' })
      .then(function (res) {
        return res.ok ? res.json() : {};
      })
      .then(function (data) {
        if (data && typeof data === 'object') {
          Object.keys(data).forEach(function (k) {
            if (isSafeHttpUrl(data[k])) {
              storeLinksMap[k] = String(data[k]).trim();
            }
          });
          applyStoreLinks();
        }
      })
      .catch(function () {
        /* Keep shop buttons hidden when stores.json is unreachable or empty */
      });
  }

  /* ---------- 6. Category Tabs (Robots <-> Sticks) ---------- */
  var catTabs = qsa('[data-cat-tab]');
  var catPanels = {
    robots: qs('#robots-panel'),
    sticks: qs('#sticks-panel'),
    'ali-robots': qs('#ali-robots-panel'),
    'ali-sticks': qs('#ali-sticks-panel'),
  };
  var activeCategory = 'robots';

  function setCategory(next) {
    if (!catPanels[next]) return;
    activeCategory = next;
    catTabs.forEach(function (tab) {
      var isTarget = tab.getAttribute('data-cat-tab') === next;
      tab.classList.toggle('is-active', isTarget);
      tab.setAttribute('aria-selected', isTarget ? 'true' : 'false');
    });
    Object.keys(catPanels).forEach(function (key) {
      if (catPanels[key]) catPanels[key].hidden = key !== next;
    });
  }

  if (catTabs.length > 0) {
    catTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        setCategory(tab.getAttribute('data-cat-tab'));
      });
    });
    var params = new URLSearchParams(window.location.search);
    var catParam = params.get('cat');
    if (catParam && catPanels[catParam]) {
      setCategory(catParam);
    }
  }

  /* ---------- 7. Ranking engine over pre-rendered DOM <li> nodes ---------- */
  function createRankingController(cfg) {
    var listEl = qs(cfg.listSel);
    if (!listEl) return null;

    var items = qsa(':scope > li[data-key]', listEl);
    var originalOrder = items.slice();
    var countEl = qs(cfg.countSel);
    var resetBtn = qs(cfg.resetSel);
    var emptyEl = qs(cfg.emptySel);
    var emptyResetBtn = qs(cfg.emptyResetSel);
    var budgetEl = qs(cfg.budgetSel);
    var needBtns = qsa('[data-need]', qs(cfg.needsSel) || document.createElement('div'));
    var presetBtns = qsa('[data-preset]', qs(cfg.presetsSel) || document.createElement('div'));
    var sortBtns = qsa('[data-sort]', qs(cfg.sortsSel) || document.createElement('div'));
    var viewBtns = qsa('[data-view-mode]', qs(cfg.viewSel) || document.createElement('div'));
    var compareBar = qs(cfg.compareBarSel);
    var compareCount = qs(cfg.compareCountSel);
    var compareNames = qs(cfg.compareNamesSel);
    var compareClear = qs(cfg.compareClearSel);
    var compareOpen = qs(cfg.compareOpenSel);
    var modal = qs(cfg.modalSel);
    var modalBody = qs(cfg.modalBodySel);

    var state = {
      budget: 0,
      needs: new Set(),
      sortField: '',
      sortDir: 1,
      activePreset: '',
      selected: [],
    };

    var countPrefix = (countEl && countEl.getAttribute('data-prefix')) || '';
    var compareTmpl = (compareCount && compareCount.getAttribute('data-tmpl')) || '{n}/3';
    var compareNeedOne = (compareOpen && compareOpen.getAttribute('data-label-need')) || '+1';
    var compareReady = (compareOpen && compareOpen.getAttribute('data-label-open')) || 'Compare';

    function parseFeatures(el) {
      var raw = el.getAttribute('data-needs') || '';
      return raw ? raw.split(' ') : [];
    }

    function readMetric(el, field) {
      var val = el.getAttribute('data-' + field);
      if (val === null || val === '' || val === 'null') return null;
      var num = Number(val);
      return isNaN(num) ? null : num;
    }

    function render() {
      var visible = [];
      items.forEach(function (el) {
        var price = readMetric(el, 'cena') || 0;
        var ok = true;
        if (state.budget > 0 && price > state.budget) ok = false;
        if (ok && state.needs.size > 0) {
          var feats = parseFeatures(el);
          state.needs.forEach(function (n) {
            if (feats.indexOf(n) === -1) ok = false;
          });
        }
        el.hidden = !ok;
        if (ok) visible.push(el);
      });

      var ordered = state.sortField
        ? visible.slice().sort(function (a, b) {
            var x = readMetric(a, state.sortField);
            var y = readMetric(b, state.sortField);
            if (x === null || y === null) {
              return (x === null ? 1 : 0) - (y === null ? 1 : 0);
            }
            return (x - y) * state.sortDir;
          })
        : originalOrder.filter(function (el) {
            return !el.hidden;
          });

      var frag = document.createDocumentFragment();
      ordered.forEach(function (el, idx) {
        var rankEl = qs('[data-rank-num]', el);
        if (rankEl) {
          rankEl.textContent = String(idx + 1).padStart(2, '0');
        }
        frag.appendChild(el);
      });
      /* Keep hidden items attached after visible ones so DOM retains everything */
      items.forEach(function (el) {
        if (el.hidden) frag.appendChild(el);
      });
      listEl.appendChild(frag);

      if (countEl) {
        countEl.textContent = countPrefix + ' ' + ordered.length + '/' + items.length;
      }

      var hasFilters =
        state.budget > 0 || state.needs.size > 0 || Boolean(state.sortField);
      if (resetBtn) resetBtn.hidden = !hasFilters;
      if (emptyEl) emptyEl.hidden = ordered.length > 0;

      needBtns.forEach(function (btn) {
        var k = btn.getAttribute('data-need');
        btn.setAttribute('aria-pressed', state.needs.has(k) ? 'true' : 'false');
      });
      presetBtns.forEach(function (btn) {
        var id = btn.getAttribute('data-preset');
        btn.setAttribute('aria-pressed', state.activePreset === id ? 'true' : 'false');
      });
      sortBtns.forEach(function (btn) {
        var f = btn.getAttribute('data-sort') || '';
        var isActive = f === state.sortField;
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        var arrow = qs('[data-sort-arrow]', btn);
        if (arrow) {
          arrow.textContent = isActive && f ? (state.sortDir === 1 ? ' ↑' : ' ↓') : '';
        }
      });
    }

    function resetAll() {
      state.budget = 0;
      state.needs.clear();
      state.sortField = '';
      state.sortDir = 1;
      state.activePreset = '';
      if (budgetEl) budgetEl.value = '0';
      render();
    }

    function updateCompareUI() {
      var count = state.selected.length;
      qsa('[data-compare-key]', listEl).forEach(function (btn) {
        var k = btn.getAttribute('data-compare-key');
        var chosen = state.selected.indexOf(k) !== -1;
        btn.setAttribute('aria-pressed', chosen ? 'true' : 'false');
        btn.textContent = chosen
          ? btn.getAttribute('data-label-added') || '✓'
          : btn.getAttribute('data-label-add') || 'Compare';
        btn.disabled = !chosen && count >= 3;
      });
      if (compareBar) compareBar.hidden = count === 0;
      if (compareCount) {
        compareCount.textContent = compareTmpl.replace('{n}', String(count));
      }
      if (compareNames) {
        var names = state.selected.map(function (k) {
          var card = qs('li[data-key="' + k + '"]', listEl);
          return (card && card.getAttribute('data-name')) || k;
        });
        compareNames.textContent = names.join(' · ');
      }
      if (compareOpen) {
        compareOpen.disabled = count < 2;
        compareOpen.textContent = count < 2 ? compareNeedOne : compareReady;
      }
    }

    function openCompareModal() {
      if (!modal || !modalBody || state.selected.length < 2) return;
      var labelsRaw = modalBody.getAttribute('data-row-labels') || '[]';
      var rowDefs = [];
      try {
        rowDefs = JSON.parse(labelsRaw);
      } catch (e) {
        rowDefs = [];
      }

      var specsList = state.selected.map(function (k) {
        var card = qs('li[data-key="' + k + '"]', listEl);
        var raw = (card && card.getAttribute('data-spec')) || '{}';
        try {
          return JSON.parse(raw);
        } catch (e) {
          return { key: k, name: k };
        }
      });

      while (modalBody.firstChild) modalBody.removeChild(modalBody.firstChild);

      var table = document.createElement('table');
      table.className = 'compare-table';

      var thead = document.createElement('thead');
      var headRow = document.createElement('tr');
      var corner = document.createElement('th');
      corner.textContent = modalBody.getAttribute('data-param-header') || 'Spec';
      headRow.appendChild(corner);

      specsList.forEach(function (spec) {
        var th = document.createElement('th');
        th.className = 'compare-head-cell';
        var brand = document.createElement('div');
        brand.className = 'compare-head-brand';
        brand.textContent = spec.brand || '';
        var model = document.createElement('div');
        model.className = 'compare-head-model';
        model.textContent = spec.model || '';
        var rmBtn = document.createElement('button');
        rmBtn.type = 'button';
        rmBtn.className = 'compare-remove-btn';
        rmBtn.textContent = '×';
        rmBtn.setAttribute('aria-label', spec.name || spec.key);
        rmBtn.addEventListener('click', function () {
          state.selected = state.selected.filter(function (x) {
            return x !== spec.key;
          });
          updateCompareUI();
          if (state.selected.length < 2) {
            modal.hidden = true;
          } else {
            openCompareModal();
          }
        });
        th.appendChild(brand);
        th.appendChild(model);
        th.appendChild(rmBtn);
        headRow.appendChild(th);
      });
      thead.appendChild(headRow);
      table.appendChild(thead);

      var tbody = document.createElement('tbody');
      rowDefs.forEach(function (def) {
        var tr = document.createElement('tr');
        var labelTd = document.createElement('th');
        labelTd.scope = 'row';
        labelTd.textContent = def.label;
        tr.appendChild(labelTd);

        specsList.forEach(function (spec) {
          var td = document.createElement('td');
          if (def.field === 'offer') {
            var url = storeLinksMap[spec.key];
            if (isSafeHttpUrl(url)) {
              var a = document.createElement('a');
              a.href = url.trim();
              a.target = '_blank';
              a.rel = 'noopener noreferrer nofollow sponsored';
              a.className = 'shop-btn shop-btn--teal';
              a.textContent = def.shopLabel || 'Store';
              td.appendChild(a);
            } else {
              td.textContent = def.missingLabel || '-';
            }
          } else {
            td.textContent = spec[def.field] || '-';
          }
          tr.appendChild(td);
        });
        tbody.appendChild(tr);
      });
      table.appendChild(tbody);
      modalBody.appendChild(table);
      modal.hidden = false;
    }

    if (budgetEl) {
      budgetEl.addEventListener('change', function () {
        state.budget = Number(budgetEl.value) || 0;
        state.activePreset = '';
        render();
      });
    }

    needBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var k = btn.getAttribute('data-need');
        if (!k) return;
        if (state.needs.has(k)) state.needs.delete(k);
        else state.needs.add(k);
        state.activePreset = '';
        render();
      });
    });

    presetBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-preset') || '';
        if (state.activePreset === id) {
          resetAll();
          return;
        }
        state.activePreset = id;
        state.budget = Number(btn.getAttribute('data-budget')) || 0;
        state.needs.clear();
        var needsStr = btn.getAttribute('data-needs') || '';
        if (needsStr) {
          needsStr.split(' ').forEach(function (n) {
            if (n) state.needs.add(n);
          });
        }
        if (budgetEl) budgetEl.value = String(state.budget);
        render();
      });
    });

    sortBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var field = btn.getAttribute('data-sort') || '';
        var defaultStart = Number(btn.getAttribute('data-start')) || 1;
        if (field && state.sortField === field) {
          state.sortDir = state.sortDir * -1;
        } else {
          state.sortField = field;
          state.sortDir = defaultStart;
        }
        render();
      });
    });

    viewBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var mode = btn.getAttribute('data-view-mode');
        listEl.classList.toggle('is-list', mode === 'list');
        listEl.classList.toggle('is-tiles', mode !== 'list');
        viewBtns.forEach(function (b) {
          b.setAttribute(
            'aria-pressed',
            b.getAttribute('data-view-mode') === mode ? 'true' : 'false'
          );
        });
      });
    });

    if (resetBtn) resetBtn.addEventListener('click', resetAll);
    if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetAll);

    qsa('[data-compare-key]', listEl).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var k = btn.getAttribute('data-compare-key');
        if (!k) return;
        var idx = state.selected.indexOf(k);
        if (idx !== -1) state.selected.splice(idx, 1);
        else if (state.selected.length < 3) state.selected.push(k);
        updateCompareUI();
      });
    });

    if (compareClear) {
      compareClear.addEventListener('click', function () {
        state.selected = [];
        updateCompareUI();
      });
    }
    if (compareOpen) {
      compareOpen.addEventListener('click', openCompareModal);
    }

    return { resetAll: resetAll };
  }

  var controllers = {
    robots: createRankingController({
      listSel: '#odk-list',
      countSel: '#odk-count',
      resetSel: '#odk-reset-top',
      emptySel: '#odk-empty',
      emptyResetSel: '#odk-empty-reset',
      budgetSel: '#odk-budzet',
      needsSel: '#odk-needs',
      presetsSel: '#odk-presets',
      sortsSel: '#odk-sorts',
      viewSel: '#robot-view-toggle',
      compareBarSel: '#compare-bar',
      compareCountSel: '#compare-count',
      compareNamesSel: '#compare-names',
      compareClearSel: '#compare-clear',
      compareOpenSel: '#compare-open',
      modalSel: '#compare-modal',
      modalBodySel: '#compare-modal-body',
    }),
    sticks: createRankingController({
      listSel: '#stick-list',
      countSel: '#stick-count',
      resetSel: '#stick-reset-top',
      emptySel: '#stick-empty',
      emptyResetSel: '#stick-empty-reset',
      budgetSel: '#stick-budget',
      needsSel: '#stick-needs',
      presetsSel: '#stick-presets',
      sortsSel: '#stick-sorts',
      viewSel: '#stick-view-toggle',
      compareBarSel: '#stick-compare-bar',
      compareCountSel: '#stick-compare-count',
      compareNamesSel: '#stick-compare-names',
      compareClearSel: '#stick-compare-clear',
      compareOpenSel: '#stick-compare-open',
      modalSel: '#stick-compare-modal',
      modalBodySel: '#stick-compare-modal-body',
    }),
    'ali-robots': createRankingController({
      listSel: '#ali-r-list',
      countSel: '#ali-r-count',
      resetSel: '#ali-r-reset-top',
      emptySel: '#ali-r-empty',
      emptyResetSel: '#ali-r-empty-reset',
      budgetSel: '#ali-r-budget',
      needsSel: '#ali-r-needs',
      presetsSel: '#ali-r-presets',
      sortsSel: '#ali-r-sorts',
      viewSel: '#ali-r-view-toggle',
      compareBarSel: '#ali-r-compare-bar',
      compareCountSel: '#ali-r-compare-count',
      compareNamesSel: '#ali-r-compare-names',
      compareClearSel: '#ali-r-compare-clear',
      compareOpenSel: '#ali-r-compare-open',
      modalSel: '#ali-r-compare-modal',
      modalBodySel: '#ali-r-compare-modal-body',
    }),
    'ali-sticks': createRankingController({
      listSel: '#ali-s-list',
      countSel: '#ali-s-count',
      resetSel: '#ali-s-reset-top',
      emptySel: '#ali-s-empty',
      emptyResetSel: '#ali-s-empty-reset',
      budgetSel: '#ali-s-budget',
      needsSel: '#ali-s-needs',
      presetsSel: '#ali-s-presets',
      sortsSel: '#ali-s-sorts',
      viewSel: '#ali-s-view-toggle',
      compareBarSel: '#ali-s-compare-bar',
      compareCountSel: '#ali-s-compare-count',
      compareNamesSel: '#ali-s-compare-names',
      compareClearSel: '#ali-s-compare-clear',
      compareOpenSel: '#ali-s-compare-open',
      modalSel: '#ali-s-compare-modal',
      modalBodySel: '#ali-s-compare-modal-body',
    }),
  };

  /* Close modals via button, backdrop click, or Escape */
  qsa('[data-close-modal]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = btn.getAttribute('data-close-modal');
      var m = id ? document.getElementById(id) : null;
      if (m) m.hidden = true;
    });
  });
  qsa('.modal-backdrop').forEach(function (backdrop) {
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) backdrop.hidden = true;
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      qsa('.modal-backdrop').forEach(function (m) {
        m.hidden = true;
      });
    }
  });

  /* ---------- 8. 3-Question Advisor ("Robot vs Stick") ---------- */
  var advisorBox = qs('#advisor-box');
  if (advisorBox) {
    var cfgRaw = advisorBox.getAttribute('data-advisor-copy') || '{}';
    var advCopy = null;
    try {
      advCopy = JSON.parse(cfgRaw);
    } catch (e) {
      advCopy = null;
    }
    var advState = {
      floorType: 'mixed',
      homeNeeds: 'full-house',
      budgetTier: 'mid',
    };
    var resCard = qs('#advisor-result', advisorBox);
    var resTitle = qs('#advisor-result-title', advisorBox);
    var resBody = qs('#advisor-result-body', advisorBox);
    var resCta = qs('#advisor-result-cta', advisorBox);

    function recommend(inp) {
      if (inp.homeNeeds === 'full-house') {
        return inp.budgetTier === 'budget' && inp.floorType === 'thick-rugs'
          ? 'stick'
          : 'both';
      }
      if (inp.homeNeeds === 'stairs-car' || inp.floorType === 'thick-rugs') {
        return inp.homeNeeds === 'daily-auto' && inp.budgetTier !== 'budget'
          ? 'both'
          : 'stick';
      }
      if (inp.homeNeeds === 'daily-auto' && inp.floorType === 'hard') {
        return 'robot';
      }
      return inp.budgetTier === 'premium' ? 'both' : 'robot';
    }

    function renderAdvisor() {
      if (!advCopy) return;
      var rec = recommend(advState);
      if (resCard) {
        resCard.classList.remove(
          'advisor-result--robot',
          'advisor-result--stick',
          'advisor-result--both'
        );
        resCard.classList.add('advisor-result--' + rec);
      }
      if (resTitle) resTitle.textContent = advCopy.titles[rec] || '';
      if (resBody) resBody.textContent = advCopy.bodies[rec] || '';
      if (resCta) {
        resCta.textContent = (advCopy.ctas[rec] || '') + ' →';
        resCta.setAttribute(
          'href',
          rec === 'both' ? '#duety' : '#ranking'
        );
        resCta.setAttribute('data-advisor-target', rec);
      }
      qsa('[data-adv-q]', advisorBox).forEach(function (btn) {
        var q = btn.getAttribute('data-adv-q');
        var v = btn.getAttribute('data-adv-val');
        btn.setAttribute('aria-pressed', advState[q] === v ? 'true' : 'false');
      });
    }

    qsa('[data-adv-q]', advisorBox).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var q = btn.getAttribute('data-adv-q');
        var v = btn.getAttribute('data-adv-val');
        if (q && v) {
          advState[q] = v;
          renderAdvisor();
        }
      });
    });

    if (resCta) {
      resCta.addEventListener('click', function (e) {
        var target = resCta.getAttribute('data-advisor-target');
        if (target === 'robot' || target === 'stick') {
          e.preventDefault();
          setCategory(target === 'robot' ? 'robots' : 'sticks');
          var sec = qs('#ranking');
          if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }
  }

  /* ---------- 9. Jump-to-model buttons from Versus/Duets ---------- */
  qsa('[data-jump-cat]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cat = btn.getAttribute('data-jump-cat');
      var key = btn.getAttribute('data-jump-key');
      if (cat === 'robots' || cat === 'sticks') {
        setCategory(cat);
        if (controllers[cat]) controllers[cat].resetAll();
      }
      window.requestAnimationFrame(function () {
        var el = key ? document.getElementById('item-' + key) : qs('#ranking');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: key ? 'center' : 'start' });
          if (key) {
            el.classList.add('is-highlight-pulse');
            window.setTimeout(function () {
              el.classList.remove('is-highlight-pulse');
            }, 2400);
          }
        }
      });
    });
  });

  /* ---------- 10. Optional .htaccess preview dialog (live preview footer) ---------- */
  var htBtn = qs('#htaccess-open-btn');
  var htDialog = qs('#htaccess-dialog');
  var htCode = qs('#htaccess-code');
  var htCopy = qs('#htaccess-copy-btn');
  var htClose = qs('#htaccess-close-btn');
  if (htBtn && htDialog && htCode) {
    var htLoaded = false;
    htBtn.addEventListener('click', function () {
      if (!htLoaded) {
        fetch(htBtn.getAttribute('data-htaccess-url') || '/htaccess-sample.txt')
          .then(function (r) {
            return r.text();
          })
          .then(function (txt) {
            htCode.textContent = txt;
            htLoaded = true;
          })
          .catch(function () {
            htCode.textContent = '';
          });
      }
      if (typeof htDialog.showModal === 'function') {
        htDialog.showModal();
      }
    });
    if (htClose) {
      htClose.addEventListener('click', function () {
        htDialog.close();
      });
    }
    if (htCopy) {
      htCopy.addEventListener('click', function () {
        if (navigator.clipboard && htCode.textContent) {
          navigator.clipboard.writeText(htCode.textContent).then(function () {
            var orig = htCopy.textContent;
            htCopy.textContent = htCopy.getAttribute('data-copied') || 'OK';
            window.setTimeout(function () {
              htCopy.textContent = orig;
            }, 1800);
          });
        }
      });
    }
  }
})();
