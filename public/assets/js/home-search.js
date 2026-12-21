/**
 * Home Search — handles search submission and result rendering.
 * Extracted from index.astro for modularity.
 *
 * Exposes: window.HomeSearch = { init }
 */

(function () {
  'use strict';

  var _config = {
    synonyms: {},
    bestBets: {},
    queryRewrites: {},
    zipToCity: {},
    cityToCounty: {},
    totalPrograms: '0',
    searchFn: null, // async (query, options) => results[]
    rewriteQueryFn: null,
    expandSynonymsFn: null,
    getBestBetsFn: null,
    resolveLocationFn: null,
    buildCountiesFilterFn: null,
  };

  var detectedGeoPoint = null;

  // --- Search execution ---
  async function executeSearch(query, location) {
    var searchQuery = query;

    if (_config.rewriteQueryFn) {
      searchQuery = _config.rewriteQueryFn(searchQuery, _config.queryRewrites);
    }
    if (_config.expandSynonymsFn) {
      searchQuery = _config.expandSynonymsFn(searchQuery, _config.synonyms);
    }

    var bestBetIds = [];
    if (_config.getBestBetsFn) {
      bestBetIds = _config.getBestBetsFn(query, _config.bestBets);
    }

    var countiesFilter;
    if (location && _config.resolveLocationFn && _config.buildCountiesFilterFn) {
      var resolved = _config.resolveLocationFn(location, _config.zipToCity, _config.cityToCounty);
      if (resolved) {
        countiesFilter = _config.buildCountiesFilterFn(resolved.countySlug);
      }
    }

    var results = [];
    if (_config.searchFn) {
      results = await _config.searchFn(searchQuery, {
        limit: 12,
        counties: countiesFilter,
        geoPoint: detectedGeoPoint || undefined,
      });
    }

    // Promote best-bet results
    if (bestBetIds.length > 0) {
      var bestBetSet = new Set(bestBetIds);
      var bests = results.filter(function (r) {
        return bestBetSet.has(r.id);
      });
      var others = results.filter(function (r) {
        return !bestBetSet.has(r.id);
      });
      return bests.concat(others);
    }

    return results;
  }

  // --- DOM rendering (safe methods only) ---
  function renderResults(results, query, location) {
    var container = document.getElementById('search-results-section');
    if (!container) {
      container = document.createElement('section');
      container.id = 'search-results-section';
      container.setAttribute('aria-label', 'Search results');
      // Prefer inserting right under the search, but never silently drop the
      // results on the floor if that anchor is missing — a page redesign that
      // renames the hero would otherwise make search look broken with no error.
      var hero = document.getElementById('hero-section');
      if (hero && hero.parentNode) {
        hero.parentNode.insertBefore(container, hero.nextSibling);
      } else {
        (document.querySelector('main') || document.body).prepend(container);
      }
    }

    // Clear previous
    container.textContent = '';
    container.className = 'mt-6 mb-4';

    // Header
    var header = document.createElement('div');
    header.className = 'flex items-center justify-between mb-4 gap-3';

    var headerLeft = document.createElement('div');
    var heading = document.createElement('h2');
    heading.className = 'text-lg font-bold text-neutral-900 dark:text-white';
    heading.textContent = location
      ? 'Results for \u201c' + query + '\u201d in ' + location
      : 'Results for \u201c' + query + '\u201d';
    headerLeft.appendChild(heading);

    var countText = document.createElement('p');
    countText.className = 'text-sm text-neutral-600 dark:text-neutral-300';
    countText.textContent =
      results.length + ' program' + (results.length !== 1 ? 's' : '') + ' found';
    headerLeft.appendChild(countText);
    header.appendChild(headerLeft);

    var closeBtn = document.createElement('button');
    closeBtn.className =
      'flex-shrink-0 p-2 rounded-lg text-neutral-500 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors';
    closeBtn.setAttribute('aria-label', 'Clear search results');
    closeBtn.textContent = '\u2715';
    closeBtn.addEventListener('click', function () {
      container.remove();
    });
    header.appendChild(closeBtn);
    container.appendChild(header);

    // Grid
    var grid = document.createElement('div');
    grid.className = 'grid gap-3 sm:grid-cols-2 lg:grid-cols-3';

    results.forEach(function (r) {
      var card = document.createElement('a');
      card.href = r.link || '/programs/' + encodeURIComponent(r.id) + '/';
      // Program pages are internal; only an external link opens a new tab.
      if (r.link && !r.link.startsWith('/')) {
        card.target = '_blank';
        card.rel = 'noopener';
      }
      card.className =
        'block rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4 hover:border-primary-300 dark:hover:border-primary-600 hover:shadow-md transition-all no-underline';

      if (r.category) {
        var pill = document.createElement('span');
        pill.className =
          'inline-block text-[11px] font-medium uppercase tracking-wide text-primary-900 dark:text-primary-300 bg-primary-50 dark:bg-primary-900/40 px-2 py-0.5 rounded-md mb-2';
        pill.textContent = r.categoryLabel || r.category;
        card.appendChild(pill);
      }

      var name = document.createElement('h3');
      name.className = 'font-semibold text-sm text-neutral-900 dark:text-white leading-tight';
      name.textContent = r.name;
      card.appendChild(name);

      if (r.description) {
        var desc = document.createElement('p');
        desc.className = 'text-xs text-neutral-600 dark:text-neutral-300 mt-1 line-clamp-2';
        desc.textContent = r.description;
        card.appendChild(desc);
      }

      if (r.area || r.city) {
        var meta = document.createElement('div');
        meta.className = 'text-xs text-primary-700 dark:text-primary-400 mt-2';
        meta.textContent = r.area || r.city;
        card.appendChild(meta);
      }

      grid.appendChild(card);
    });

    container.appendChild(grid);

    // Suggestion
    var suggestion = document.createElement('p');
    suggestion.className = 'mt-4 text-center text-sm text-neutral-500 dark:text-neutral-400';
    suggestion.textContent =
      'Not finding what you need? Try fewer words, or browse by category below.';
    container.appendChild(suggestion);

    container.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function renderLoading(query, location) {
    var container = document.getElementById('search-results-section');
    if (!container) {
      container = document.createElement('section');
      container.id = 'search-results-section';
      // Prefer inserting right under the search, but never silently drop the
      // results on the floor if that anchor is missing — a page redesign that
      // renames the hero would otherwise make search look broken with no error.
      var hero = document.getElementById('hero-section');
      if (hero && hero.parentNode) {
        hero.parentNode.insertBefore(container, hero.nextSibling);
      } else {
        (document.querySelector('main') || document.body).prepend(container);
      }
    }
    container.textContent = '';
    container.className = 'mt-6 mb-4';

    var loading = document.createElement('div');
    loading.className =
      'rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-8 text-center';
    loading.setAttribute('role', 'status');
    loading.setAttribute('aria-label', 'Searching');

    var spinner = document.createElement('div');
    spinner.className =
      'inline-block w-6 h-6 border-2 border-primary-200 dark:border-primary-800 border-t-primary-600 dark:border-t-primary-400 rounded-full animate-spin mb-3';
    loading.appendChild(spinner);

    var text = document.createElement('p');
    text.className = 'text-sm text-neutral-600 dark:text-neutral-300';
    text.textContent =
      'Searching for \u201c' + query + '\u201d' + (location ? ' in ' + location : '') + '\u2026';
    loading.appendChild(text);

    container.appendChild(loading);
  }

  function renderError() {
    var container = document.getElementById('search-results-section');
    if (container) {
      container.textContent = '';
      var msg = document.createElement('div');
      msg.className =
        'rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-900/30 p-4 text-sm text-amber-800 dark:text-amber-200';
      msg.textContent =
        'Could not load the search index. Check your connection, or browse by category below.';
      container.appendChild(msg);
    }
  }

  // --- Main handler ---
  function handleSearch() {
    var input = document.getElementById('search-input');
    var query = input ? input.value.trim() : '';
    if (!query) {
      if (input) input.focus();
      return;
    }

    var locationInput = document.getElementById('location-input');
    var locationRaw = locationInput ? locationInput.value.trim() : '';
    var location = /^near\s+me$/i.test(locationRaw) ? '' : locationRaw;

    var cleanQuery = query;
    if (location) {
      cleanQuery = query.replace(/\s*near\s+me\s*/gi, ' ').trim() || query;
    }

    var displayQuery = location ? cleanQuery : query;
    renderLoading(displayQuery, location);

    executeSearch(displayQuery, location)
      .then(function (results) {
        renderResults(results, displayQuery, location);
      })
      .catch(function () {
        renderError();
      });
  }

  // --- Location detection ---
  //
  // This used to ask for the geolocation permission, receive real coordinates,
  // write "Near me" into the box — and then handleSearch treated "Near me" as an
  // empty location, so the search ran with NO county filter. The coordinates
  // went to the search function as `geoPoint`, which never read them. Pressing
  // the button prompted for a sensitive permission and then did strictly less
  // than typing your own city.
  //
  // Now it resolves the fix to a county and puts that county's name in the box,
  // so the filter that already works does the work, and the person can see what
  // we concluded about them and correct it.
  function handleDetectLocation() {
    var input = document.getElementById('location-input');
    var btn = document.getElementById('detect-location-btn');
    if (!input) return;

    if (!_config.detectCountyFn) {
      setLocationStatus(input, btn, '', 'Location lookup unavailable — type a city or ZIP');
      return;
    }

    var previous = input.value;
    input.value = '';
    input.placeholder = 'Finding your location\u2026';
    if (btn) btn.disabled = true;

    _config
      .detectCountyFn()
      .then(function (result) {
        if (btn) btn.disabled = false;
        if (result && result.ok) {
          // Prefer the city: the field asks "Where are you?" and says "A city
          // or ZIP code", so answering it with "Alameda County" is both a
          // different question and, for anyone in Oakland, a surprising
          // description of where they are.
          //
          // The county polygon stays the authority. The city label is only
          // used when our own city-to-county table agrees with the county the
          // polygon found — that rejects a reverse-geocode that drifted over a
          // border or returned a place we do not cover, and falls back to the
          // county we are certain of.
          var city = result.city;
          var mapped = city ? _config.cityToCounty[city.toLowerCase()] : null;
          var county = result.county.name + ' County';
          input.value = mapped && mapped.toLowerCase() === county.toLowerCase() ? city : county;
          input.placeholder = 'City or ZIP';
          handleSearch();
          return;
        }
        // Say what actually happened rather than guessing a county. Someone in
        // Sacramento should be told this covers the Bay Area, not quietly handed
        // Solano's programs.
        var why = (result && result.reason) || 'denied';
        var message =
          why === 'outside-bay-area'
            ? "You're outside the nine Bay Area counties — type a city or ZIP"
            : why === 'unsupported'
              ? 'This browser cannot share location — type a city or ZIP'
              : why === 'lookup-unavailable'
                ? 'Could not load county data — type a city or ZIP'
                : 'Location not shared — type a city or ZIP';
        input.value = previous;
        setLocationStatus(input, btn, previous, message);
      })
      .catch(function () {
        if (btn) btn.disabled = false;
        input.value = previous;
        setLocationStatus(input, btn, previous, 'Location unavailable — type a city or ZIP');
      });
  }

  /** Announce a location problem without stealing focus mid-task. */
  function setLocationStatus(input, btn, value, message) {
    if (btn) btn.disabled = false;
    input.value = value || '';
    input.placeholder = 'City or ZIP';
    var id = 'location-status';
    var el = document.getElementById(id);
    if (!el) {
      el = document.createElement('p');
      el.id = id;
      el.setAttribute('role', 'status');
      el.className = 'finder__hint';
      if (input.parentNode && input.parentNode.parentNode) {
        input.parentNode.parentNode.appendChild(el);
      }
    }
    el.textContent = message;
  }

  function legacyDetectLocation() {
    var input = document.getElementById('location-input');
    if (!input || !navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      function (pos) {
        input.value = 'Near me';
        detectedGeoPoint = [pos.coords.latitude, pos.coords.longitude];
      },
      function () {
        input.value = '';
        input.placeholder = 'Location unavailable';
        detectedGeoPoint = null;
      },
      { timeout: 5000 }
    );
  }

  // --- Init ---
  function init(config) {
    Object.assign(_config, config);

    // Enter searches from EITHER field. Binding only the query box meant that
    // typing a city and pressing Enter — the obvious way to use a "Where" box —
    // did nothing at all, with no error to explain why.
    ['search-input', 'location-input'].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          handleSearch();
        }
      });
    });

    var submitBtn = document.getElementById('search-submit-btn');
    if (submitBtn) {
      submitBtn.addEventListener('click', handleSearch);
    }

    var detectBtn = document.getElementById('detect-location-btn');
    if (detectBtn) {
      detectBtn.addEventListener('click', handleDetectLocation);
    }
  }

  window.HomeSearch = { init: init };
})();
