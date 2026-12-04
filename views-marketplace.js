import { Icons } from './icons.js';
import {
  PROFESSIONALS,
  SERVICE_CATEGORIES,
  POPULAR_SEARCHES,
  LOCATION_SUGGESTIONS
} from './data.js';
import {
  renderFooter,
  renderProfessionalCard,
  renderBeforeAfterSlider,
  bindBeforeAfterSliders
} from './views-home.js';
import { Architectural3DViewer } from './engine3d.js';

function filterProfessionals(state) {
  const { query, category, location, minRating, savedOnly } = state.discover;
  const q = query.trim().toLowerCase();

  return PROFESSIONALS.filter((pro) => {
    if (category && category !== 'all' && pro.category !== category) return false;
    if (location && location !== 'All Locations' && !pro.location.toLowerCase().includes(location.split(',')[0].toLowerCase())) {
      return false;
    }
    if (minRating && pro.rating < Number(minRating)) return false;
    if (savedOnly && !state.savedIds.includes(pro.id)) return false;
    if (q) {
      const hay = `${pro.name} ${pro.categoryLabel} ${pro.location} ${pro.tagline}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function renderDiscoverView(state) {
  const filtered = filterProfessionals(state);
  const { query, category, location, minRating, viewMode, savedOnly } = state.discover;
  const activeMapPro = filtered.find((p) => p.id === state.discover.activeMapProId) || filtered[0] || null;

  return `
    <section class="discover-hero">
      <div class="container">
        <span class="section-eyebrow">Discover &amp; Compare</span>
        <h1 class="section-title">Explore verified construction &amp; design studios</h1>
        <p class="section-subtitle">Search by trade, neighborhood, or rating. Save favorites or select up to 3 professionals to compare side-by-side.</p>

        <div class="discover-search-wrap">
          <div class="discover-search-row">
            <div class="search-box">
              <span class="icon-slot" style="color:var(--text-subtle);">${Icons.search}</span>
              <label for="disc-search" class="sr-only">Search professionals or services</label>
              <input id="disc-search" type="text" value="${query}" placeholder="Search interior design, herringbone flooring, Baner..." autocomplete="off" />
            </div>

            <div class="search-box" style="flex:0 0 220px;min-width:190px;">
              <span class="icon-slot" style="color:var(--blue);">${Icons.mapPin}</span>
              <label for="disc-loc" class="sr-only">Filter by location</label>
              <select id="disc-loc" style="border:none;outline:none;background:transparent;width:100%;">
                ${LOCATION_SUGGESTIONS.map((loc) => `<option value="${loc}" ${location === loc ? 'selected' : ''}>${loc}</option>`).join('')}
              </select>
            </div>

            <div class="search-box" style="flex:0 0 175px;min-width:160px;">
              <span class="icon-slot" style="color:var(--orange);">${Icons.star}</span>
              <label for="disc-rating" class="sr-only">Minimum rating</label>
              <select id="disc-rating" style="border:none;outline:none;background:transparent;width:100%;">
                <option value="0" ${minRating === 0 ? 'selected' : ''}>Any Rating</option>
                <option value="4.7" ${minRating === 4.7 ? 'selected' : ''}>4.7+ Stars</option>
                <option value="4.8" ${minRating === 4.8 ? 'selected' : ''}>4.8+ Stars</option>
              </select>
            </div>

            <button type="button" class="btn btn-secondary" id="btn-save-filter" title="Save current filter preset">
              ${Icons.sliders} Save Filter
            </button>
          </div>

          <div class="autocomplete-dropdown" id="disc-autocomplete" hidden></div>
        </div>

        <div class="filter-chips-bar" aria-label="Category filters">
          <button type="button" class="chip-btn ${category === 'all' ? 'active' : ''}" data-cat-chip="all">All Categories</button>
          ${SERVICE_CATEGORIES.map((c) => `
            <button type="button" class="chip-btn ${category === c.id ? 'active' : ''}" data-cat-chip="${c.id}">${c.title}</button>
          `).join('')}
          <button type="button" class="chip-btn ${savedOnly ? 'active' : ''}" id="btn-saved-only">
            Saved (${state.savedIds.length})
          </button>
        </div>

        <div style="margin-top:14px;display:flex;flex-wrap:wrap;gap:14px;align-items:center;font-size:0.8rem;color:var(--text-subtle);">
          <span><strong>Popular:</strong> ${POPULAR_SEARCHES.slice(0, 3).map((s) => `<button type="button" class="btn-link" style="min-height:28px;padding:2px 6px;font-size:0.8rem;" data-quick-search="${s.split('·')[0].trim()}">${s}</button>`).join(' ')}</span>
          ${state.recentSearches.length ? `<span><strong>Recent:</strong> ${state.recentSearches.slice(0, 3).map((s) => `<button type="button" class="btn-link" style="min-height:28px;padding:2px 6px;font-size:0.8rem;" data-quick-search="${s}">${s}</button>`).join(' ')}</span>` : ''}
          ${state.savedFilterPresets.length ? `<span><strong>Saved Presets:</strong> ${state.savedFilterPresets.map((p, i) => `<button type="button" class="chip-btn" style="min-height:28px;padding:0 10px;font-size:0.76rem;" data-apply-preset="${i}">${p.label}</button>`).join(' ')}</span>` : ''}
        </div>
      </div>
    </section>

    <section class="container" style="padding-bottom:76px;">
      <div class="discover-toolbar">
        <div>
          <strong>${filtered.length}</strong> ${filtered.length === 1 ? 'professional' : 'professionals'} matching your filters
        </div>
        <div class="view-toggle-group" role="group" aria-label="Layout mode">
          <button type="button" class="view-toggle-btn ${viewMode === 'grid' ? 'active' : ''}" data-view-mode="grid">${Icons.grid} Grid</button>
          <button type="button" class="view-toggle-btn ${viewMode === 'list' ? 'active' : ''}" data-view-mode="list">${Icons.list} List</button>
          <button type="button" class="view-toggle-btn ${viewMode === 'map' ? 'active' : ''}" data-view-mode="map">${Icons.map} Map</button>
        </div>
      </div>

      ${filtered.length === 0 ? `
        <div class="card-panel" style="text-align:center;padding:54px 24px;">
          <h3>No matching professionals found</h3>
          <p style="color:var(--text-muted);margin:10px 0 20px;">Try clearing your location or rating filter to explore all verified specialists.</p>
          <button type="button" class="btn btn-primary" id="btn-reset-filters">Reset all filters</button>
        </div>
      ` : viewMode === 'map' ? `
        <div class="map-view-grid">
          <div class="interactive-map-canvas" role="region" aria-label="Interactive professional locations map">
            <div style="position:absolute;top:14px;left:14px;padding:6px 12px;border-radius:999px;background:rgba(11,17,32,0.88);border:1px solid var(--border-strong);color:var(--text-main);font-size:0.78rem;font-weight:600;">
              Interactive Service Area Map · Click a pin
            </div>
            ${filtered.map((pro) => `
              <button type="button" class="map-pin ${activeMapPro && activeMapPro.id === pro.id ? 'active' : ''}" style="left:${pro.coords.x}%;top:${pro.coords.y}%;" data-map-pin="${pro.id}">
                <span>${pro.shortName}</span>
                <span class="mono">${pro.rating.toFixed(1)}★</span>
              </button>
            `).join('')}
          </div>
          <div class="map-sidebar-card">
            ${activeMapPro ? `
              <img src="${activeMapPro.coverImage}" alt="${activeMapPro.name}" style="height:175px;width:100%;object-fit:cover;border-radius:14px;" />
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
                <div>
                  <div class="pro-cat">${activeMapPro.categoryLabel}</div>
                  <h3 style="margin-top:4px;">${activeMapPro.name}</h3>
                </div>
                <span class="pro-rating">${Icons.star} ${activeMapPro.rating.toFixed(1)}</span>
              </div>
              <p style="font-size:0.88rem;color:var(--text-muted);">${activeMapPro.tagline}</p>
              <div class="pro-meta-row">
                <span class="pro-meta-item">${Icons.mapPin} ${activeMapPro.location}</span>
                <span class="pro-meta-item">${Icons.clock} Responds ${activeMapPro.responseTime}</span>
              </div>
              <div style="display:flex;gap:8px;margin-top:auto;">
                <button type="button" class="btn btn-secondary" style="flex:1;" data-open-pro="${activeMapPro.id}">View Profile</button>
                <button type="button" class="btn btn-primary" style="flex:1;" data-quote-pro="${activeMapPro.id}">Request Quote</button>
              </div>
            ` : ''}
          </div>
        </div>
      ` : `
        <div class="pro-grid ${viewMode === 'list' ? 'list-mode' : ''}">
          ${filtered.map((pro) => renderProfessionalCard(pro, state)).join('')}
        </div>
      `}
    </section>

    ${renderFooter()}
  `;
}

export function mountDiscoverInteractions(root, app) {
  const searchInput = root.querySelector('#disc-search');
  const autoBox = root.querySelector('#disc-autocomplete');

  const updateAutocomplete = (val) => {
    const q = val.trim().toLowerCase();
    if (!q) {
      autoBox.hidden = true;
      return;
    }
    const matches = [
      ...PROFESSIONALS.filter((p) => p.name.toLowerCase().includes(q) || p.location.toLowerCase().includes(q))
        .map((p) => ({ label: p.name, sub: `${p.categoryLabel} · ${p.location}`, value: p.shortName })),
      ...POPULAR_SEARCHES.filter((s) => s.toLowerCase().includes(q))
        .map((s) => ({ label: s, sub: 'Popular search', value: s.split('·')[0].trim() }))
    ].slice(0, 5);

    if (!matches.length) {
      autoBox.hidden = true;
      return;
    }
    autoBox.hidden = false;
    autoBox.innerHTML = matches.map((m) => `
      <button type="button" class="autocomplete-item" data-ac-val="${m.value}">
        <span><strong>${m.label}</strong></span>
        <span style="font-size:0.78rem;color:var(--text-subtle);">${m.sub}</span>
      </button>
    `).join('');

    autoBox.querySelectorAll('[data-ac-val]').forEach((item) => {
      item.addEventListener('click', () => {
        app.setDiscoverFilter({ query: item.dataset.acVal });
        app.recordSearch(item.dataset.acVal);
      });
    });
  };

  let searchTimer = null;
  searchInput?.addEventListener('input', (e) => {
    updateAutocomplete(e.target.value);
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      app.setDiscoverFilter({ query: e.target.value }, false);
    }, 240);
  });

  searchInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      app.recordSearch(searchInput.value.trim());
      app.setDiscoverFilter({ query: searchInput.value });
    }
  });

  root.querySelector('#disc-loc')?.addEventListener('change', (e) => {
    app.setDiscoverFilter({ location: e.target.value });
  });

  root.querySelector('#disc-rating')?.addEventListener('change', (e) => {
    app.setDiscoverFilter({ minRating: Number(e.target.value) });
  });

  root.querySelectorAll('[data-cat-chip]').forEach((chip) => {
    chip.addEventListener('click', () => app.setDiscoverFilter({ category: chip.dataset.catChip }));
  });

  root.querySelector('#btn-saved-only')?.addEventListener('click', () => {
    app.setDiscoverFilter({ savedOnly: !app.state.discover.savedOnly });
  });

  root.querySelectorAll('[data-quick-search]').forEach((btn) => {
    btn.addEventListener('click', () => app.setDiscoverFilter({ query: btn.dataset.quickSearch }));
  });

  root.querySelector('#btn-save-filter')?.addEventListener('click', () => {
    app.saveCurrentFilterPreset();
  });

  root.querySelectorAll('[data-apply-preset]').forEach((btn) => {
    btn.addEventListener('click', () => app.applyFilterPreset(Number(btn.dataset.applyPreset)));
  });

  root.querySelectorAll('[data-view-mode]').forEach((btn) => {
    btn.addEventListener('click', () => app.setDiscoverFilter({ viewMode: btn.dataset.viewMode }));
  });

  root.querySelectorAll('[data-map-pin]').forEach((pin) => {
    pin.addEventListener('click', () => app.setDiscoverFilter({ activeMapProId: pin.dataset.mapPin }));
  });

  root.querySelector('#btn-reset-filters')?.addEventListener('click', () => {
    app.setDiscoverFilter({ query: '', category: 'all', location: 'All Locations', minRating: 0, savedOnly: false });
  });
}

export function renderProfileView(state) {
  const pro = PROFESSIONALS.find((p) => p.id === state.activeProfileId) || PROFESSIONALS[0];
  const isSaved = state.savedIds.includes(pro.id);
  const categories = ['All', ...new Set(pro.portfolio.map((item) => item.category))];
  const activeCat = state.profilePortfolioCat || 'All';
  const visiblePortfolio = activeCat === 'All' ? pro.portfolio : pro.portfolio.filter((p) => p.category === activeCat);

  return `
    <section class="container">
      <div style="padding-top:20px;">
        <button type="button" class="btn btn-secondary btn-sm" data-route="discover">
          ${Icons.chevronLeft} Back to Professionals
        </button>
      </div>

      <div class="profile-hero-banner">
        <img src="${pro.coverImage}" alt="${pro.name} featured architecture" />
      </div>

      <div class="profile-header-card">
        <div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap;">
          <div class="profile-avatar">${pro.initials}</div>
          <div>
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
              <span class="pro-cat">${pro.categoryLabel}</span>
              <span class="fc-tag blue">${Icons.shieldCheck} Verified Studio</span>
            </div>
            <h1 style="font-size:clamp(1.45rem,2.5vw,2rem);margin-top:4px;">${pro.name}</h1>
            <div class="pro-meta-row" style="margin-top:8px;">
              <span class="pro-meta-item">${Icons.mapPin} ${pro.location}</span>
              <span class="pro-meta-item">${Icons.star} ${pro.rating.toFixed(1)} (${pro.reviewsCount} reviews)</span>
              <span class="pro-meta-item">${Icons.clock} Responds ${pro.responseTime}</span>
            </div>
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
          <button type="button" class="icon-btn" data-save-pro="${pro.id}" aria-pressed="${isSaved}" title="Save professional">
            <span class="icon-slot" style="${isSaved ? 'color:#E11D48;' : ''}">${Icons.heart}</span>
            <span>${isSaved ? 'Saved' : 'Save'}</span>
          </button>
          <button type="button" class="btn btn-secondary" id="btn-contact-pro">Contact Studio</button>
          <button type="button" class="btn btn-primary" data-quote-pro="${pro.id}">Request Quotation</button>
        </div>
      </div>

      <div class="profile-layout">
        <div style="display:flex;flex-direction:column;gap:24px;">
          <!-- Portfolio Gallery -->
          <div class="card-panel">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:18px;">
              <div>
                <h2 style="font-size:1.35rem;">Project Portfolio</h2>
                <p style="font-size:0.88rem;color:var(--text-muted);">Click any project to inspect details in full-screen viewer</p>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:6px;">
                ${categories.map((cat) => `
                  <button type="button" class="chip-btn ${activeCat === cat ? 'active' : ''}" data-profile-cat="${cat}">${cat}</button>
                `).join('')}
              </div>
            </div>

            <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:16px;">
              ${visiblePortfolio.map((item) => `
                <article class="pro-card" style="cursor:pointer;" data-open-lightbox="${item.id}">
                  <div class="pro-cover" style="height:165px;">
                    <img src="${item.image}" alt="${item.title}" loading="lazy" />
                    <span class="pro-verified-pill">${Icons.maximize} View Fullscreen</span>
                  </div>
                  <div class="pro-body" style="padding:14px;">
                    <div class="pro-cat">${item.category} · ${item.year}</div>
                    <h3 style="font-size:1rem;">${item.title}</h3>
                    <p style="font-size:0.82rem;color:var(--text-muted);">${item.area} · ${item.duration}</p>
                  </div>
                </article>
              `).join('')}
            </div>
          </div>

          <!-- Before & After Comparison -->
          <div class="card-panel">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
              <div>
                <h2 style="font-size:1.35rem;">Before &amp; After Transformation</h2>
                <p style="font-size:0.88rem;color:var(--text-muted);">Drag the divider to inspect structural and finishing execution</p>
              </div>
              <span class="fc-tag orange">Interactive Slider</span>
            </div>
            ${renderBeforeAfterSlider({
              id: `profile-ba-${pro.id}`,
              beforeImg: pro.beforeImage,
              afterImg: pro.afterImage
            })}
          </div>

          <!-- Interactive 3D Spatial Preview -->
          <div class="card-panel" style="background:#070B14;border-color:var(--border-strong);color:var(--white);">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:14px;">
              <div>
                <h2 style="font-size:1.35rem;color:var(--white);">3D Spatial Concept Preview</h2>
                <p style="font-size:0.86rem;color:#9CA3AF;">Rotate architectural model to review massing and daylight orientation</p>
              </div>
              <div class="viewer3d-controls">
                <button type="button" class="pill-toggle active" data-p3d-mode="shaded">Shaded</button>
                <button type="button" class="pill-toggle" data-p3d-mode="blueprint">Blueprint</button>
                <button type="button" class="pill-toggle" id="btn-p3d-explode">Explode</button>
              </div>
            </div>
            <div class="viewer3d-box">
              <canvas id="profile-3d-canvas" aria-label="Interactive 3D studio concept model"></canvas>
            </div>
          </div>
        </div>

        <aside style="display:flex;flex-direction:column;gap:20px;">
          <div class="card-panel">
            <h2 style="font-size:1.2rem;margin-bottom:10px;">About the Practice</h2>
            <p style="font-size:0.92rem;color:var(--text-muted);">${pro.about}</p>
            <div style="margin-top:16px;display:flex;flex-wrap:wrap;gap:8px;">
              ${pro.badges.map((b) => `<span class="fc-tag blue">${b}</span>`).join('')}
            </div>
          </div>

          <div class="card-panel">
            <h2 style="font-size:1.2rem;margin-bottom:12px;">Studio Guarantees</h2>
            <div style="display:grid;gap:10px;">
              ${pro.highlights.map((h) => `
                <div style="display:flex;align-items:center;gap:10px;font-size:0.9rem;">
                  <span style="color:var(--emerald);">${Icons.checkCircle}</span>
                  <span>${h}</span>
                </div>
              `).join('')}
            </div>
            <div style="margin-top:18px;padding-top:16px;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;">
              <div>
                <div style="font-size:0.78rem;color:var(--text-subtle);">Baseline Consultation (Demo)</div>
                <div class="mono" style="font-size:1.25rem;font-weight:700;">${pro.quotationDisplay}</div>
              </div>
              <button type="button" class="btn btn-primary btn-sm" data-quote-pro="${pro.id}">Get Quote</button>
            </div>
          </div>
        </aside>
      </div>
    </section>

    ${renderFooter()}
  `;
}

export function mountProfileInteractions(root, app) {
  bindBeforeAfterSliders(root);
  const pro = PROFESSIONALS.find((p) => p.id === app.state.activeProfileId) || PROFESSIONALS[0];

  root.querySelectorAll('[data-profile-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      app.state.profilePortfolioCat = btn.dataset.profileCat;
      app.renderCurrentView(false);
    });
  });

  root.querySelectorAll('[data-open-lightbox]').forEach((card) => {
    card.addEventListener('click', () => {
      const item = pro.portfolio.find((i) => i.id === card.dataset.openLightbox);
      if (item) app.openPortfolioLightbox(pro, item);
    });
  });

  root.querySelector('#btn-contact-pro')?.addEventListener('click', () => {
    app.openContactModal(pro);
  });

  const canvas = root.querySelector('#profile-3d-canvas');
  let viewer = null;
  if (canvas) {
    viewer = new Architectural3DViewer(canvas);
    root.querySelectorAll('[data-p3d-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        root.querySelectorAll('[data-p3d-mode]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        viewer.setMode(btn.dataset.p3dMode);
      });
    });
    const expBtn = root.querySelector('#btn-p3d-explode');
    expBtn?.addEventListener('click', () => {
      const next = !viewer.exploded;
      viewer.setExploded(next);
      expBtn.classList.toggle('active', next);
    });
  }

  return () => viewer?.destroy();
}
