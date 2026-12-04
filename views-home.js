import { Icons } from './icons.js';
import {
  DEMO_STATS,
  SERVICE_CATEGORIES,
  PROFESSIONALS,
  LOCATION_SUGGESTIONS,
  FAQS
} from './data.js';
import { Architectural3DViewer } from './engine3d.js';

export function renderFooter() {
  return `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="footer-brand">BuildConnect</div>
            <p style="margin-top:12px;font-size:0.9rem;color:#9CA3AF;max-width:300px;">
              Every project starts with the right connection. Modern marketplace &amp; project workspace for construction and architectural renovation.
            </p>
          </div>
          <div class="footer-col">
            <h4>Platform</h4>
            <div class="footer-links">
              <button type="button" data-route="discover">Discover Professionals</button>
              <button type="button" data-route="estimator">Smart Cost Estimator</button>
              <button type="button" data-route="dashboard">Project Workspace</button>
              <button type="button" id="footer-open-ai">BuildConnect AI Brief</button>
            </div>
          </div>
          <div class="footer-col">
            <h4>Services</h4>
            <div class="footer-links">
              ${SERVICE_CATEGORIES.slice(0, 4).map((c) => `
                <button type="button" class="footer-cat-jump" data-cat="${c.id}">${c.title}</button>
              `).join('')}
            </div>
          </div>
          <div class="footer-col">
            <h4>Company &amp; Trust</h4>
            <div class="footer-links">
              <a href="#trust-section">Verification Standards</a>
              <a href="#faq-section">Help &amp; FAQ</a>
              <button type="button" class="footer-join-pro">Join as a Professional</button>
              <a href="mailto:hello@buildconnect.demo">hello@buildconnect.demo</a>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© 2026 BuildConnect — Interactive Design Demonstration (Illustrative metrics &amp; estimates)</span>
          <span>Privacy · Terms · Verification Policy</span>
        </div>
      </div>
    </footer>
  `;
}

export function renderBeforeAfterSlider({ id = 'home-ba', beforeImg, afterImg, beforeLabel = 'Before · Raw Shell', afterLabel = 'After · Completed' }) {
  return `
    <div class="ba-slider" id="${id}">
      <img src="${afterImg}" alt="${afterLabel}" class="ba-img" loading="lazy" />
      <div class="ba-before-wrap" data-ba-before>
        <img src="${beforeImg}" alt="${beforeLabel}" class="ba-img" loading="lazy" />
      </div>
      <span class="ba-label left">${beforeLabel}</span>
      <span class="ba-label right">${afterLabel}</span>
      <div class="ba-handle" data-ba-handle aria-hidden="true">
        <div class="ba-knob">${Icons.moveHorizontal}</div>
      </div>
      <label class="sr-only" for="${id}-range">Compare before and after renovation</label>
      <input id="${id}-range" type="range" min="5" max="95" value="50" class="ba-range-overlay" data-ba-range />
    </div>
  `;
}

export function bindBeforeAfterSliders(root = document) {
  root.querySelectorAll('.ba-slider').forEach((slider) => {
    const range = slider.querySelector('[data-ba-range]');
    const beforeWrap = slider.querySelector('[data-ba-before]');
    const handle = slider.querySelector('[data-ba-handle]');
    if (!range || !beforeWrap || !handle) return;

    const update = (val) => {
      const pct = Math.max(5, Math.min(95, Number(val)));
      beforeWrap.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
      handle.style.left = `${pct}%`;
    };
    update(range.value);
    range.addEventListener('input', (e) => update(e.target.value));
  });
}

export function renderProfessionalCard(pro, state) {
  const isSaved = state.savedIds.includes(pro.id);
  const isCompared = state.compareIds.includes(pro.id);

  return `
    <article class="pro-card">
      <div class="pro-cover">
        <img src="${pro.coverImage}" alt="${pro.name} showcase" loading="lazy" />
        <div class="pro-cover-actions">
          <button type="button" class="heart-btn ${isSaved ? 'saved' : ''}" data-save-pro="${pro.id}" aria-label="${isSaved ? 'Remove from saved' : 'Save professional'}" aria-pressed="${isSaved}">
            ${Icons.heart}
          </button>
        </div>
        ${pro.verified ? `<span class="pro-verified-pill">${Icons.shieldCheck} Verified Pro</span>` : ''}
      </div>
      <div class="pro-body">
        <div class="pro-head">
          <div>
            <div class="pro-cat">${pro.categoryLabel}</div>
            <h3 class="pro-name">${pro.name}</h3>
          </div>
          <span class="pro-rating" title="Rating">${Icons.star} ${pro.rating.toFixed(1)}</span>
        </div>
        <p class="pro-tagline">${pro.tagline}</p>
        <div class="pro-meta-row">
          <span class="pro-meta-item">${Icons.mapPin} ${pro.location}</span>
          <span class="pro-meta-item">${Icons.award} ${pro.experienceYears} yrs exp</span>
          <span class="pro-meta-item">${Icons.briefcase} ${pro.portfolioCount} projects</span>
        </div>
        <div class="pro-actions">
          <label class="compare-check">
            <input type="checkbox" data-compare-pro="${pro.id}" ${isCompared ? 'checked' : ''} />
            <span>Compare</span>
          </label>
          <div style="display:flex;gap:8px;">
            <button type="button" class="btn btn-secondary btn-sm" data-open-pro="${pro.id}">View Profile</button>
            <button type="button" class="btn btn-primary btn-sm" data-quote-pro="${pro.id}">Quote</button>
          </div>
        </div>
      </div>
    </article>
  `;
}

export function renderHomeView(state) {
  const featuredPros = PROFESSIONALS.slice(0, 3);

  return `
    <!-- 01 · HERO -->
    <section class="hero-section">
      <div class="hero-bg-media" aria-hidden="true">
        <img src="./assets/hero-architecture.jpg" alt="" fetchpriority="high" />
        <div class="hero-bg-scrim"></div>
      </div>

      <div class="container hero-grid">
        <div>
          <span class="hero-badge">
            <span class="live-dot" aria-hidden="true"></span>
            BuildConnect · Live Marketplace &amp; Workspace Concept
          </span>
          <h1 class="hero-headline">
            Every project starts with the <span class="accent">right connection.</span>
          </h1>
          <p class="hero-supporting">
            Find skilled professionals, explore exceptional work, and turn your construction and renovation ideas into reality.
          </p>

          <form class="hero-search-bar" id="hero-search-form">
            <div class="hero-search-field">
              <span class="icon-slot" style="color:var(--text-subtle);">${Icons.search}</span>
              <label for="hero-q" class="sr-only">Search service or professional</label>
              <input id="hero-q" type="text" placeholder="Interior renovation, kitchen, flooring..." autocomplete="off" />
            </div>
            <div class="hero-divider" aria-hidden="true"></div>
            <div class="hero-location-field">
              <span class="icon-slot" style="color:var(--blue);">${Icons.mapPin}</span>
              <label for="hero-loc" class="sr-only">Select location</label>
              <select id="hero-loc">
                ${LOCATION_SUGGESTIONS.map((loc) => `<option value="${loc}">${loc}</option>`).join('')}
              </select>
            </div>
            <button type="submit" class="btn btn-primary">Search</button>
          </form>

          <div class="hero-cta-row">
            <button type="button" class="btn btn-navy btn-lg" data-route="discover">
              Explore Professionals ${Icons.arrowRight}
            </button>
            <button type="button" class="btn btn-secondary btn-lg" id="hero-join-pro">
              Join as a Professional
            </button>
          </div>
        </div>

        <div class="hero-visual-stage">
          <div class="hero-photo-frame">
            <img src="./assets/hero-architecture.jpg" alt="Modern minimalist architectural residence interior and courtyard" fetchpriority="high" />
          </div>

          <div class="floating-card fc-top">
            <div class="fc-header">
              <span class="fc-tag blue">Live concept</span>
              <span class="mono" style="font-size:0.72rem;color:var(--text-subtle);">BuildConnect</span>
            </div>
            <div class="fc-title">New project enquiry</div>
            <div class="fc-meta">Interior renovation · Baner, Pune</div>
          </div>

          <div class="floating-card fc-mid">
            <div class="fc-header">
              <span class="fc-tag orange">New</span>
              <span style="font-size:0.72rem;color:var(--text-subtle);">Just now</span>
            </div>
            <div class="fc-title">Quotation requested</div>
            <div class="fc-meta">Studio Kora · Verified Pro</div>
          </div>

          <div class="floating-card fc-bottom">
            <div class="fc-header">
              <span class="fc-tag green">Professional connected</span>
            </div>
            <div class="fc-title">A new project opportunity</div>
            <div class="fc-meta">3D model &amp; milestone schedule synced</div>
          </div>
        </div>
      </div>
    </section>

    <!-- 02 · TRUST -->
    <section class="page-section" id="trust-section">
      <div class="container">
        <div class="trust-top-bar reveal">
          <div>
            <span class="section-eyebrow">02 · Platform Credibility</span>
            <h2 class="section-title">A connected professional ecosystem</h2>
          </div>
          <span class="demo-disclaimer-pill">
            ${Icons.shieldCheck} Design demonstration · Illustrative figures
          </span>
        </div>

        <div class="stats-grid">
          ${DEMO_STATS.map((s, idx) => `
            <div class="stat-card reveal" style="--delay:${idx * 80}ms">
              <div class="stat-value" data-counter="${s.target}" data-suffix="${s.suffix}">0${s.suffix}</div>
              <div class="stat-label">${s.label}</div>
              <div class="stat-note">${s.note}</div>
            </div>
          `).join('')}
        </div>

        <div class="trust-pillars">
          <div class="pillar-card reveal" style="--delay:60ms">
            <div class="pillar-icon">${Icons.shieldCheck}</div>
            <div>
              <h3>Verified Credentials</h3>
              <p>Identity, license, and portfolio audits checked before professionals go live.</p>
            </div>
          </div>
          <div class="pillar-card reveal" style="--delay:140ms">
            <div class="pillar-icon">${Icons.layers}</div>
            <div>
              <h3>Transparent Quotations</h3>
              <p>Side-by-side comparison across experience, portfolio depth, and illustrative estimates.</p>
            </div>
          </div>
          <div class="pillar-card reveal" style="--delay:220ms">
            <div class="pillar-icon">${Icons.calendar}</div>
            <div>
              <h3>Milestone Accountability</h3>
              <p>Track inspections, approvals, and progress photos from initial brief to handover.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 03 · DISCOVERY -->
    <section class="page-section soft-bg">
      <div class="container">
        <div class="section-header-row reveal">
          <div>
            <span class="section-eyebrow">03 · Explore Services</span>
            <h2 class="section-title">Everything your project needs</h2>
            <p class="section-subtitle">Visual service discovery built around real architectural photography and vetted specialist trades.</p>
          </div>
          <button type="button" class="btn btn-secondary" data-route="discover">
            Browse all categories ${Icons.arrowRight}
          </button>
        </div>

        <div class="category-grid">
          ${SERVICE_CATEGORIES.map((cat, idx) => `
            <button type="button" class="category-card reveal" style="--delay:${idx * 75}ms" data-discover-cat="${cat.id}">
              <div class="category-media reveal-mask">
                <img src="${cat.image}" alt="${cat.title}" loading="lazy" />
                <span class="category-tag">${cat.popularTag}</span>
              </div>
              <div class="category-body">
                <div>
                  <h3 class="category-title">${cat.title}</h3>
                  <p class="category-desc">${cat.description}</p>
                </div>
                <div class="category-footer">
                  <span>${cat.servicesCount} listed services (Demo)</span>
                  <span class="category-arrow">${Icons.arrowRight}</span>
                </div>
              </div>
            </button>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- 04 · PROFESSIONALS -->
    <section class="page-section">
      <div class="container">
        <div class="section-header-row reveal">
          <div>
            <span class="section-eyebrow">04 · Skilled Professionals</span>
            <h2 class="section-title">Meet studios &amp; master contractors</h2>
            <p class="section-subtitle">Save favorites, select up to three to compare side-by-side, or open full business-grade profiles.</p>
          </div>
          <button type="button" class="btn btn-primary" data-route="discover">
            Explore full directory ${Icons.arrowRight}
          </button>
        </div>

        <div class="pro-grid">
          ${featuredPros.map((pro) => renderProfessionalCard(pro, state)).join('')}
        </div>
      </div>
    </section>

    <!-- 05 · WORKFLOW -->
    <section class="page-section soft-bg">
      <div class="container">
        <div class="reveal" style="max-width:640px;margin-bottom:36px;">
          <span class="section-eyebrow">05 · How BuildConnect Works</span>
          <h2 class="section-title">From idea to completion</h2>
          <p class="section-subtitle">A structured workflow designed to replace scattered WhatsApp threads and opaque spreadsheets.</p>
        </div>

        <div class="workflow-grid">
          <div class="workflow-step reveal" style="--delay:60ms">
            <div class="step-num">01</div>
            <h3>Scope &amp; AI Brief</h3>
            <p>Use our Smart Cost Estimator or BuildConnect AI Assistant to define dimensions, room scope, and preferred style in minutes.</p>
          </div>
          <div class="workflow-step reveal" style="--delay:150ms">
            <div class="step-num">02</div>
            <h3>Compare &amp; Connect</h3>
            <p>Explore portfolios, inspect before-and-after sliders, rotate 3D concepts, and compare up to 3 professionals side-by-side.</p>
          </div>
          <div class="workflow-step reveal" style="--delay:240ms">
            <div class="step-num">03</div>
            <h3>Track Every Milestone</h3>
            <p>Manage quotations, Kanban stages, timelines, and contractor updates inside one unified customer &amp; pro workspace.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 06 · PLATFORM FEATURES -->
    <section class="page-section">
      <div class="container">
        <div class="reveal" style="margin-bottom:34px;">
          <span class="section-eyebrow">06 · Platform Features</span>
          <h2 class="section-title">Everything in one workspace</h2>
          <p class="section-subtitle">Interactive tools connecting quotations, messaging, scheduling, and smart cost estimation.</p>
        </div>

        <div class="workspace-showcase">
          <div class="feature-tabs-list" role="tablist" aria-label="Workspace features">
            <button type="button" class="feature-tab-btn active" role="tab" aria-selected="true" data-ftab="quotes">
              <h3>Structured Quotations &amp; Comparison</h3>
              <p>Compare experience, ratings, service areas, and itemized baseline quotations without guesswork.</p>
            </button>
            <button type="button" class="feature-tab-btn" role="tab" aria-selected="false" data-ftab="board">
              <h3>Live Project Kanban &amp; Timeline</h3>
              <p>Move projects smoothly across New, Quotation pending, Scheduled, In progress, and Completed.</p>
            </button>
            <button type="button" class="feature-tab-btn" role="tab" aria-selected="false" data-ftab="estimator">
              <h3>Smart Cost Estimator &amp; AI Scoping</h3>
              <p>Instant animated estimates for painting, flooring, and full-room renovation scopes.</p>
            </button>
          </div>

          <div class="feature-preview-panel" id="home-feature-preview"></div>
        </div>
      </div>
    </section>

    <!-- 07 · SHOWCASE (DARK SECTION: BEFORE/AFTER + 3D ARCHITECTURAL VIEWER) -->
    <section class="page-section dark-bg">
      <div class="container">
        <div class="section-header-row reveal">
          <div>
            <span class="section-eyebrow on-dark">07 · Interactive Showcase</span>
            <h2 class="section-title on-dark">Discover completed projects &amp; 3D spaces</h2>
            <p class="section-subtitle on-dark">Drag the before-and-after divider to inspect real transformation quality, or orbit our live 3D pavilion model.</p>
          </div>
          <button type="button" class="btn btn-ghost-dark" data-route="discover">
            Explore Portfolios ${Icons.arrowUpRight}
          </button>
        </div>

        <div class="showcase-grid">
          <div class="showcase-card reveal">
            <div class="showcase-card-head">
              <div>
                <h3>Before &amp; After Transformation</h3>
                <p class="showcase-card-sub">Baner Horizon Living Room · Studio Kora</p>
              </div>
              <span class="fc-tag orange">Drag slider</span>
            </div>
            ${renderBeforeAfterSlider({
              id: 'home-showcase-ba',
              beforeImg: './assets/reno-before.jpg',
              afterImg: './assets/reno-after.jpg'
            })}
          </div>

          <div class="showcase-card reveal" style="--delay:120ms">
            <div class="showcase-card-head">
              <div>
                <h3>Interactive 3D Architectural Model</h3>
                <p class="showcase-card-sub">Drag to orbit · Inspect structural layers</p>
              </div>
              <div class="viewer3d-controls">
                <button type="button" class="pill-toggle active" data-3d-mode="shaded">Shaded</button>
                <button type="button" class="pill-toggle" data-3d-mode="blueprint">Blueprint</button>
                <button type="button" class="pill-toggle" id="btn-3d-explode">Explode Layers</button>
              </div>
            </div>
            <div class="viewer3d-box">
              <canvas id="home-3d-canvas" aria-label="Interactive 3D architectural pavilion model"></canvas>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 08 · PROFESSIONALS CTA -->
    <section class="page-section">
      <div class="container">
        <div class="pro-cta-card reveal">
          <div>
            <span class="section-eyebrow on-dark">08 · For Studios &amp; Contractors</span>
            <h2 class="section-title on-dark">Grow your business with BuildConnect</h2>
            <p class="section-subtitle on-dark" style="margin-bottom:24px;">
              Launch a storefront-grade profile, showcase 3D &amp; before/after portfolios, and manage every client quote and milestone from one dashboard.
            </p>
            <div style="display:flex;flex-wrap:wrap;gap:12px;">
              <button type="button" class="btn btn-primary btn-lg" id="cta-join-pro">Register Your Practice</button>
              <button type="button" class="btn btn-ghost-dark btn-lg" data-route="dashboard">Preview Pro Dashboard</button>
            </div>
          </div>

          <div class="pro-cta-perks">
            <div class="perk-item">${Icons.checkCircle} Qualified local leads matched by scope &amp; city</div>
            <div class="perk-item">${Icons.box3d} Interactive 3D &amp; Before/After portfolio embeds</div>
            <div class="perk-item">${Icons.trendingUp} Pipeline Kanban board &amp; milestone tracking</div>
          </div>
        </div>
      </div>
    </section>

    <!-- 09 · FAQ -->
    <section class="page-section soft-bg" id="faq-section">
      <div class="container">
        <div style="text-align:center;margin-bottom:36px;" class="reveal">
          <span class="section-eyebrow">09 · Questions &amp; Answers</span>
          <h2 class="section-title">Frequently asked questions</h2>
        </div>

        <div class="faq-list">
          ${FAQS.map((item, idx) => `
            <div class="faq-item ${idx === 0 ? 'open' : ''}">
              <button type="button" class="faq-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}" data-faq-idx="${idx}">
                <span>${item.q}</span>
                <span class="faq-chevron">${Icons.chevronDown}</span>
              </button>
              <div class="faq-answer" ${idx === 0 ? '' : 'hidden'}>${item.a}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- 10 · FOOTER -->
    ${renderFooter()}
  `;
}

export function mountHomeInteractions(root, app) {
  bindBeforeAfterSliders(root);

  // Hero search
  root.querySelector('#hero-search-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = root.querySelector('#hero-q').value.trim();
    const loc = root.querySelector('#hero-loc').value;
    app.goDiscover({ query: q, location: loc });
  });

  root.querySelector('#hero-join-pro')?.addEventListener('click', () => app.openJoinProModal());
  root.querySelector('#cta-join-pro')?.addEventListener('click', () => app.openJoinProModal());

  // Category jumps
  root.querySelectorAll('[data-discover-cat]').forEach((btn) => {
    btn.addEventListener('click', () => app.goDiscover({ category: btn.dataset.discoverCat }));
  });

  // Feature tabs preview
  const previewBox = root.querySelector('#home-feature-preview');
  const featureTemplates = {
    quotes: `
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <strong>Illustrative Comparison · Baner, Pune</strong>
          <span class="fc-tag blue">Demo Comparison</span>
        </div>
        <table class="compare-table">
          <thead><tr><th>Attribute</th><th>Studio Kora</th><th>NordicCraft</th></tr></thead>
          <tbody>
            <tr><td>Experience</td><td>8 years</td><td>5 years</td></tr>
            <tr><td>Rating</td><td>4.8 ★</td><td>4.6 ★</td></tr>
            <tr><td>Portfolio</td><td>24 projects</td><td>18 projects</td></tr>
            <tr><td>Service area</td><td>Baner</td><td>Wakad</td></tr>
            <tr><td>Baseline Quote</td><td class="mono">₹45,000</td><td class="mono">₹42,000</td></tr>
          </tbody>
        </table>
      </div>
      <div style="margin-top:18px;display:flex;justify-content:space-between;align-items:center;gap:12px;">
        <span style="font-size:0.78rem;color:var(--text-subtle);">Illustrative comparison data, not an active offer.</span>
        <button type="button" class="btn btn-primary btn-sm" data-route="discover">Try Comparison</button>
      </div>
    `,
    board: `
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <strong>Project Stages &amp; Live Activity</strong>
          <span class="fc-tag green">Synced</span>
        </div>
        <div style="display:grid;gap:10px;">
          <div style="padding:12px 14px;border:1px solid var(--border);border-radius:12px;display:flex;justify-content:space-between;align-items:center;">
            <div><strong>Quotation submitted</strong><div style="font-size:0.8rem;color:var(--text-subtle);">Interior renovation · 10 mins ago</div></div>
            <span class="fc-tag blue">Quotation pending</span>
          </div>
          <div style="padding:12px 14px;border:1px solid var(--border);border-radius:12px;display:flex;justify-content:space-between;align-items:center;">
            <div><strong>New customer message</strong><div style="font-size:0.8rem;color:var(--text-subtle);">Furniture project · 30 mins ago</div></div>
            <span class="fc-tag orange">Scheduled</span>
          </div>
          <div style="padding:12px 14px;border:1px solid var(--border);border-radius:12px;display:flex;justify-content:space-between;align-items:center;">
            <div><strong>Project milestone completed</strong><div style="font-size:0.8rem;color:var(--text-subtle);">Painting project · 2 hours ago</div></div>
            <span class="fc-tag green">In progress</span>
          </div>
        </div>
      </div>
      <div style="margin-top:18px;display:flex;justify-content:flex-end;">
        <button type="button" class="btn btn-primary btn-sm" data-route="dashboard">Open Interactive Board</button>
      </div>
    `,
    estimator: `
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <strong>Smart Area Cost Estimator</strong>
          <span class="fc-tag orange">Estimate Only</span>
        </div>
        <div style="padding:18px;border-radius:14px;background:var(--grey-bg);border:1px solid var(--border);">
          <div style="font-size:0.84rem;color:var(--text-muted);">Sample 1,200 sq.ft Herringbone Oak + Interior Limewash</div>
          <div class="mono" style="font-size:1.75rem;font-weight:800;color:var(--text-main);margin:8px 0;">₹2,88,000 – ₹3,36,000</div>
          <div style="font-size:0.8rem;color:var(--text-subtle);">Includes surface leveling, primer, materials &amp; dust-free application estimate.</div>
        </div>
      </div>
      <div style="margin-top:18px;display:flex;justify-content:flex-end;">
        <button type="button" class="btn btn-primary btn-sm" data-route="estimator">Launch Estimator</button>
      </div>
    `
  };

  const setFTab = (key) => {
    if (!previewBox) return;
    previewBox.innerHTML = featureTemplates[key] || featureTemplates.quotes;
    app.bindRouteTriggers(previewBox);
  };
  setFTab('quotes');

  root.querySelectorAll('[data-ftab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      root.querySelectorAll('[data-ftab]').forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      setFTab(tab.dataset.ftab);
    });
  });

  // 3D Viewer
  const canvas3d = root.querySelector('#home-3d-canvas');
  let viewer3d = null;
  if (canvas3d) {
    viewer3d = new Architectural3DViewer(canvas3d);
    root.querySelectorAll('[data-3d-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        root.querySelectorAll('[data-3d-mode]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        viewer3d.setMode(btn.dataset['3dMode']);
      });
    });
    const explodeBtn = root.querySelector('#btn-3d-explode');
    explodeBtn?.addEventListener('click', () => {
      const next = !viewer3d.exploded;
      viewer3d.setExploded(next);
      explodeBtn.classList.toggle('active', next);
    });
  }

  // FAQ Accordion
  root.querySelectorAll('.faq-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const answer = item.querySelector('.faq-answer');
      const isOpen = item.classList.contains('open');
      item.classList.toggle('open', !isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
      answer.hidden = isOpen;
    });
  });

  return () => {
    viewer3d?.destroy();
  };
}
