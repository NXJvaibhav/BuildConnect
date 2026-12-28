import { Icons } from './icons.js';
import {
  PROFESSIONALS,
  SERVICE_CATEGORIES,
  INITIAL_KANBAN_PROJECTS,
  INITIAL_ACTIVITY,
  INITIAL_NOTIFICATIONS,
  PROJECT_TIMELINE_MILESTONES
} from './data.js';
import { renderHomeView, mountHomeInteractions } from './views-home.js';
import {
  renderDiscoverView,
  mountDiscoverInteractions,
  renderProfileView,
  mountProfileInteractions
} from './views-marketplace.js';
import {
  renderDashboardView,
  mountDashboardInteractions,
  renderEstimatorView,
  mountEstimatorInteractions
} from './views-workspace.js';
import {
  applyLanguage,
  getSavedLanguage,
  observeLanguageChanges,
  setLanguage
} from './i18n.js';

class BuildConnectApp {
  constructor() {
    this.viewRoot = document.getElementById('view-root');
    this.cleanupView = null;
    this.revealObserver = null;
    this.lastFocusedEl = null;

    this.state = {
      language: getSavedLanguage(),
      route: 'home',
      activeProfileId: 'studio-kora',
      profilePortfolioCat: 'All',
      savedIds: ['studio-kora'],
      compareIds: ['studio-kora', 'nordic-craft'],
      recentSearches: ['Interior renovation', 'Herringbone oak'],
      savedFilterPresets: [
        { label: 'Pune Interiors 4.7+', category: 'interiors', location: 'Baner, Pune', minRating: 4.7 }
      ],
      discover: {
        query: '',
        category: 'all',
        location: 'All Locations',
        minRating: 0,
        viewMode: 'grid',
        savedOnly: false,
        activeMapProId: 'studio-kora'
      },
      dashboard: {
        role: 'customer',
        tab: 'overview',
        sidebarCollapsed: false
      },
      estimator: {
        serviceType: 'renovation',
        areaSqFt: 1200,
        finishTier: 'architectural',
        includeDesign: true
      },
      kanbanProjects: INITIAL_KANBAN_PROJECTS.map((p) => ({ ...p })),
      activityFeed: INITIAL_ACTIVITY.map((a) => ({ ...a })),
      notifications: INITIAL_NOTIFICATIONS.map((n) => ({ ...n })),
      milestones: PROJECT_TIMELINE_MILESTONES.map((m) => ({ ...m })),
      chatMessages: [
        { sender: 'pro', text: 'Hi Aarav, we uploaded the revised living room lighting elevation and oak flooring sample sheet.', time: '10:15 AM', status: 'Read' },
        { sender: 'me', text: 'Looks super clean! Can we review the cove LED dimming spec during Thursday’s site check?', time: '10:22 AM', status: 'Delivered · Read' }
      ],
      aiMessages: [
        {
          sender: 'bot',
          text: 'Hello! Describe your renovation or construction idea (room type, approximate sq.ft, and city). I will identify the right category, recommend verified studios, and prep an enquiry.'
        }
      ]
    };

    this._initShell();
    applyLanguage(document.body, this.state.language);
    this.renderCurrentView(false);
    observeLanguageChanges(() => this.state.language);
  }

  _initShell() {
    const mark = document.getElementById('brand-mark-slot');
    if (mark) mark.innerHTML = Icons.logo;

    document.querySelectorAll('[data-icon]').forEach((el) => {
      const name = el.dataset.icon;
      if (Icons[name]) el.innerHTML = Icons[name];
    });

    this.bindRouteTriggers(document);

    document.querySelectorAll('[data-language-select]').forEach((select) => {
      select.value = this.state.language;
      select.addEventListener('change', () => {
        this.state.language = setLanguage(select.value);
      });
    });

    // Mobile menu
    const mobileBtn = document.getElementById('btn-mobile-menu');
    const mobileNav = document.getElementById('mobile-nav');
    mobileBtn?.addEventListener('click', () => {
      const next = mobileNav.hidden;
      mobileNav.hidden = !next;
      mobileBtn.setAttribute('aria-expanded', String(next));
    });

    document.getElementById('mobile-join-pro')?.addEventListener('click', () => {
      mobileNav.hidden = true;
      this.openJoinProModal();
    });

    document.getElementById('btn-join-pro')?.addEventListener('click', () => this.openJoinProModal());

    // Notifications slide panel
    const notifPanel = document.getElementById('notification-panel');
    document.getElementById('btn-notifications')?.addEventListener('click', () => {
      this._renderNotifications();
      notifPanel.hidden = false;
      document.getElementById('btn-notifications')?.setAttribute('aria-expanded', 'true');
    });

    document.getElementById('btn-mark-all-read')?.addEventListener('click', () => {
      this.state.notifications.forEach((n) => (n.unread = false));
      this._renderNotifications();
      this._updateUnreadDot();
      this.showToast('All notifications marked as read');
    });

    document.querySelectorAll('[data-close-panel]').forEach((el) => {
      el.addEventListener('click', () => {
        const target = document.getElementById(el.dataset.closePanel);
        if (target) target.hidden = true;
        document.getElementById('btn-notifications')?.setAttribute('aria-expanded', 'false');
      });
    });

    // Compare tray
    document.getElementById('btn-clear-compare')?.addEventListener('click', () => {
      this.state.compareIds = [];
      this._syncCompareTray();
      if (this.state.route === 'home' || this.state.route === 'discover') {
        this.renderCurrentView(false);
      }
    });
    document.getElementById('btn-open-compare')?.addEventListener('click', () => this.openCompareModal());

    // AI Assistant drawer
    document.getElementById('btn-open-ai')?.addEventListener('click', () => this.openAIAssistant());
    document.getElementById('btn-close-ai')?.addEventListener('click', () => {
      document.getElementById('ai-drawer').hidden = true;
    });
    document.getElementById('ai-input-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('ai-input');
      const val = input.value.trim();
      if (!val) return;
      input.value = '';
      this._handleAIQuery(val);
    });
    document.querySelectorAll('[data-ai-prompt]').forEach((btn) => {
      btn.addEventListener('click', () => this._handleAIQuery(btn.dataset.aiPrompt));
    });

    // Modal close handlers
    document.getElementById('modal-close-btn')?.addEventListener('click', () => this.closeModal());
    document.getElementById('modal-backdrop')?.addEventListener('click', () => this.closeModal());
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const modal = document.getElementById('modal-root');
        if (!modal.hidden) this.closeModal();
        const notif = document.getElementById('notification-panel');
        if (!notif.hidden) notif.hidden = true;
        const ai = document.getElementById('ai-drawer');
        if (!ai.hidden) ai.hidden = true;
      }
    });

    this._updateUnreadDot();
    this._syncCompareTray();
  }

  bindRouteTriggers(container) {
    container.querySelectorAll('[data-route]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mobileNav = document.getElementById('mobile-nav');
        if (mobileNav) mobileNav.hidden = true;
        this.navigate(btn.dataset.route);
      });
    });

    container.querySelectorAll('[data-open-pro]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.state.activeProfileId = btn.dataset.openPro;
        this.state.profilePortfolioCat = 'All';
        this.navigate('profile');
      });
    });

    container.querySelectorAll('[data-quote-pro]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pro = PROFESSIONALS.find((p) => p.id === btn.dataset.quotePro);
        this.openQuotationModal(pro);
      });
    });

    container.querySelectorAll('[data-save-pro]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleSavePro(btn.dataset.savePro);
      });
    });

    container.querySelectorAll('[data-compare-pro]').forEach((input) => {
      input.addEventListener('change', () => {
        this.toggleComparePro(input.dataset.comparePro, input);
      });
    });

    container.querySelector('#footer-open-ai')?.addEventListener('click', () => this.openAIAssistant());
    container.querySelector('.footer-join-pro')?.addEventListener('click', () => this.openJoinProModal());
    container.querySelectorAll('.footer-cat-jump').forEach((btn) => {
      btn.addEventListener('click', () => this.goDiscover({ category: btn.dataset.cat }));
    });
  }

  navigate(route) {
    if (this.state.route === route && route !== 'profile') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    this.state.route = route;
    document.querySelectorAll('.nav-link').forEach((link) => {
      link.classList.toggle('active', link.dataset.route === route);
    });
    window.scrollTo({ top: 0, behavior: 'instant' });
    this.renderCurrentView(true);
  }

  goDiscover(filters = {}) {
    this.state.discover = {
      ...this.state.discover,
      ...filters
    };
    if (filters.query) this.recordSearch(filters.query);
    this.navigate('discover');
  }

  setDiscoverFilter(patch, rerender = true) {
    this.state.discover = { ...this.state.discover, ...patch };
    if (rerender) this.renderCurrentView(false);
  }

  recordSearch(term) {
    if (!term) return;
    this.state.recentSearches = [term, ...this.state.recentSearches.filter((t) => t !== term)].slice(0, 5);
  }

  saveCurrentFilterPreset() {
    const { category, location, minRating } = this.state.discover;
    const catLabel = category === 'all' ? 'All' : (SERVICE_CATEGORIES.find((c) => c.id === category)?.title.split(' ')[0] || category);
    const locLabel = location === 'All Locations' ? 'All Cities' : location.split(',')[0];
    const label = `${catLabel} · ${locLabel}${minRating ? ` ${minRating}+★` : ''}`;
    this.state.savedFilterPresets.unshift({ label, category, location, minRating });
    this.state.savedFilterPresets = this.state.savedFilterPresets.slice(0, 4);
    this.showToast(`Saved search preset "${label}"`);
    this.renderCurrentView(false);
  }

  applyFilterPreset(idx) {
    const preset = this.state.savedFilterPresets[idx];
    if (!preset) return;
    this.setDiscoverFilter({
      category: preset.category,
      location: preset.location,
      minRating: preset.minRating
    });
  }

  renderCurrentView(withSkeleton = false) {
    if (this.cleanupView) {
      this.cleanupView();
      this.cleanupView = null;
    }

    const paint = () => {
      let html = '';
      if (this.state.route === 'home') html = renderHomeView(this.state);
      else if (this.state.route === 'discover') html = renderDiscoverView(this.state);
      else if (this.state.route === 'profile') html = renderProfileView(this.state);
      else if (this.state.route === 'dashboard') html = renderDashboardView(this.state);
      else if (this.state.route === 'estimator') html = renderEstimatorView(this.state);

      this.viewRoot.innerHTML = html;
      applyLanguage(this.viewRoot, this.state.language);
      this.bindRouteTriggers(this.viewRoot);

      if (this.state.route === 'home') this.cleanupView = mountHomeInteractions(this.viewRoot, this);
      else if (this.state.route === 'discover') this.cleanupView = mountDiscoverInteractions(this.viewRoot, this);
      else if (this.state.route === 'profile') this.cleanupView = mountProfileInteractions(this.viewRoot, this);
      else if (this.state.route === 'dashboard') this.cleanupView = mountDashboardInteractions(this.viewRoot, this);
      else if (this.state.route === 'estimator') this.cleanupView = mountEstimatorInteractions(this.viewRoot, this);

      this._setupScrollAnimations();
      this._syncCompareTray();
    };

    if (withSkeleton && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.viewRoot.innerHTML = `
        <div class="container skeleton-page" aria-busy="true" aria-label="Loading view">
          <div class="skeleton-box" style="height:26px;width:220px;margin-bottom:14px;"></div>
          <div class="skeleton-box" style="height:44px;width:min(540px,100%);"></div>
          <div class="skeleton-grid">
            ${[1, 2, 3].map(() => `
              <div class="skeleton-card">
                <div class="skeleton-box" style="height:170px;margin-bottom:14px;"></div>
                <div class="skeleton-box" style="height:20px;width:70%;margin-bottom:8px;"></div>
                <div class="skeleton-box" style="height:14px;width:90%;"></div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
      setTimeout(paint, 170);
    } else {
      paint();
    }
  }

  _setupScrollAnimations() {
    this.revealObserver?.disconnect();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const reveals = this.viewRoot.querySelectorAll('.reveal, .reveal-mask');
    const counters = this.viewRoot.querySelectorAll('[data-counter]');

    if (reduced) {
      reveals.forEach((el) => el.classList.add('is-visible'));
      counters.forEach((el) => {
        el.textContent = `${Number(el.dataset.counter).toLocaleString('en-IN')}${el.dataset.suffix || ''}`;
      });
      return;
    }

    this.revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        this.revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12 });

    reveals.forEach((el) => this.revealObserver.observe(el));

    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.counter);
        const suffix = el.dataset.suffix || '';
        const duration = 900;
        const start = performance.now();
        const step = (now) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = `${Math.round(target * eased).toLocaleString('en-IN')}${suffix}`;
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        counterObserver.unobserve(el);
      });
    }, { threshold: 0.25 });

    counters.forEach((el) => counterObserver.observe(el));
  }

  toggleSavePro(id) {
    const exists = this.state.savedIds.includes(id);
    if (exists) {
      this.state.savedIds = this.state.savedIds.filter((i) => i !== id);
      this.showToast('Removed from saved professionals');
    } else {
      this.state.savedIds.push(id);
      this.showToast('Saved professional to your shortlist');
    }
    this.renderCurrentView(false);
  }

  toggleComparePro(id, checkboxEl) {
    const exists = this.state.compareIds.includes(id);
    if (exists) {
      this.state.compareIds = this.state.compareIds.filter((i) => i !== id);
    } else {
      if (this.state.compareIds.length >= 3) {
        if (checkboxEl) checkboxEl.checked = false;
        this.showToast('You can compare up to 3 professionals at once');
        return;
      }
      this.state.compareIds.push(id);
    }
    this._syncCompareTray();
  }

  _syncCompareTray() {
    const tray = document.getElementById('compare-tray');
    const countEl = document.getElementById('compare-count');
    const namesEl = document.getElementById('compare-names');
    if (!tray) return;

    const count = this.state.compareIds.length;
    tray.hidden = count === 0;
    if (countEl) countEl.textContent = String(count);
    if (namesEl) {
      const names = this.state.compareIds
        .map((id) => PROFESSIONALS.find((p) => p.id === id)?.shortName)
        .filter(Boolean);
      namesEl.textContent = names.join(' · ') || 'Select up to 3 professionals';
    }
  }

  openCompareModal() {
    const pros = this.state.compareIds.map((id) => PROFESSIONALS.find((p) => p.id === id)).filter(Boolean);
    if (!pros.length) return;

    this.openModal('Compare Professionals (Illustrative Demo)', `
      <p style="font-size:0.86rem;color:var(--text-muted);margin-bottom:14px;">
        Side-by-side comparison across verified credentials and illustrative baseline quotations.
      </p>
      <div style="overflow-x:auto;">
        <table class="compare-table">
          <thead>
            <tr>
              <th>Attribute</th>
              ${pros.map((p) => `<th>${p.shortName}</th>`).join('')}
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Category</strong></td>${pros.map((p) => `<td>${p.categoryLabel}</td>`).join('')}</tr>
            <tr><td><strong>Experience</strong></td>${pros.map((p) => `<td>${p.experienceYears} years</td>`).join('')}</tr>
            <tr><td><strong>Rating</strong></td>${pros.map((p) => `<td>${p.rating.toFixed(1)} ★ (${p.reviewsCount})</td>`).join('')}</tr>
            <tr><td><strong>Portfolio</strong></td>${pros.map((p) => `<td>${p.portfolioCount} projects</td>`).join('')}</tr>
            <tr><td><strong>Service Area</strong></td>${pros.map((p) => `<td>${p.location}</td>`).join('')}</tr>
            <tr><td><strong>Baseline Quote (Demo)</strong></td>${pros.map((p) => `<td class="mono"><strong>${p.quotationDisplay}</strong></td>`).join('')}</tr>
            <tr>
              <td><strong>Action</strong></td>
              ${pros.map((p) => `<td><button type="button" class="btn btn-primary btn-sm" data-modal-quote="${p.id}">Request Quote</button></td>`).join('')}
            </tr>
          </tbody>
        </table>
      </div>
    `);

    document.querySelectorAll('[data-modal-quote]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pro = PROFESSIONALS.find((p) => p.id === btn.dataset.modalQuote);
        this.openQuotationModal(pro);
      });
    });
  }

  openPortfolioLightbox(pro, item) {
    this.openModal(`${item.title} · ${pro.shortName}`, `
      <img src="${item.image}" alt="${item.title}" style="width:100%;max-height:420px;object-fit:cover;border-radius:14px;" />
      <div style="margin-top:16px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;">
        <div>
          <div class="pro-cat">${item.category} · ${item.year}</div>
          <p style="margin-top:6px;color:var(--text-muted);">${item.summary}</p>
        </div>
        <div style="display:flex;gap:14px;align-items:center;">
          <span class="fc-tag blue">${item.area}</span>
          <span class="fc-tag orange">${item.duration}</span>
        </div>
      </div>
    `);
  }

  openContactModal(pro) {
    this.openModal(`Contact ${pro.shortName}`, `
      <form class="form-grid" id="contact-pro-form">
        <div class="form-field">
          <label for="contact-name">Your Name</label>
          <input id="contact-name" type="text" required value="Aarav Mehta" />
        </div>
        <div class="form-field">
          <label for="contact-msg">Message to ${pro.name}</label>
          <textarea id="contact-msg" rows="4" required placeholder="Share your site area, target start month, or questions..."></textarea>
        </div>
        <button type="submit" class="btn btn-primary">Send Message</button>
      </form>
    `);

    document.getElementById('contact-pro-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      this.closeModal();
      this.addActivity('New customer message', `Enquiry sent to ${pro.shortName}`);
      this.showToast(`Message delivered to ${pro.shortName}`);
    });
  }

  openQuotationModal(pro) {
    const targetPro = pro || PROFESSIONALS[0];
    this.openModal(`Request Quotation · ${targetPro.shortName}`, `
      <form class="form-grid" id="quote-req-form">
        <div class="form-field">
          <label for="qr-title">Project Title</label>
          <input id="qr-title" type="text" required placeholder="e.g., Living & Dining Room Oak Renovation" />
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
          <div class="form-field">
            <label for="qr-city">Neighborhood / City</label>
            <input id="qr-city" type="text" required value="Baner, Pune" />
          </div>
          <div class="form-field">
            <label for="qr-budget">Estimated Budget (₹)</label>
            <input id="qr-budget" type="text" required value="₹4,50,000 (Est.)" />
          </div>
        </div>
        <div class="form-field">
          <label for="qr-file">Floorplan / Inspiration Photo (Optional demo upload)</label>
          <input id="qr-file" type="file" />
          <div class="upload-progress-bar" id="qr-upload-bar" hidden>
            <div class="upload-progress-fill" id="qr-upload-fill"></div>
          </div>
          <span id="qr-upload-label" style="font-size:0.78rem;color:var(--text-subtle);"></span>
        </div>
        <div class="form-field">
          <label for="qr-notes">Scope Notes</label>
          <textarea id="qr-notes" rows="3" placeholder="Mention room area, material preferences, and desired timeline..."></textarea>
        </div>
        <button type="submit" class="btn btn-primary" id="qr-submit-btn">Send Quotation Request</button>
      </form>
    `);

    document.getElementById('qr-file')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const bar = document.getElementById('qr-upload-bar');
      const fill = document.getElementById('qr-upload-fill');
      const label = document.getElementById('qr-upload-label');
      bar.hidden = false;
      let pct = 0;
      const timer = setInterval(() => {
        pct = Math.min(100, pct + 25);
        fill.style.width = `${pct}%`;
        label.textContent = pct < 100 ? `Uploading ${file.name} (${pct}%)...` : `Attached ${file.name} · Ready`;
        if (pct >= 100) clearInterval(timer);
      }, 90);
    });

    document.getElementById('quote-req-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('qr-title').value.trim() || 'Custom Renovation Enquiry';
      const city = document.getElementById('qr-city').value.trim();
      const budget = document.getElementById('qr-budget').value.trim();
      const btn = document.getElementById('qr-submit-btn');
      btn.disabled = true;
      btn.textContent = 'Sending quotation request...';

      setTimeout(() => {
        const newId = `PRJ-${205 + this.state.kanbanProjects.length}`;
        this.state.kanbanProjects.unshift({
          id: newId,
          title,
          location: city,
          category: targetPro.categoryLabel,
          proName: targetPro.shortName,
          customerName: 'Aarav Mehta',
          estimate: budget,
          stage: 'Quotation pending',
          dueDate: 'Dec 22',
          progress: 15
        });
        this.addActivity('Quotation requested', `${title} · ${targetPro.shortName}`);
        this.state.notifications.unshift({
          id: `n-${Date.now()}`,
          title: 'Quotation request sent',
          body: `${targetPro.shortName} received your brief for ${title}.`,
          time: 'Just now',
          unread: true
        });
        this._updateUnreadDot();

        document.getElementById('modal-body').innerHTML = `
          <div style="text-align:center;padding:24px 12px;">
            <svg viewBox="0 0 52 52" fill="none" class="success-check-svg" aria-hidden="true">
              <circle cx="26" cy="26" r="24" stroke="currentColor" stroke-width="2.5" opacity="0.22"/>
              <path d="M15 27L22.5 34.5L37 19" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" class="success-check-path"/>
            </svg>
            <h3 style="margin-top:14px;font-size:1.3rem;">Quotation Request Sent!</h3>
            <p style="color:var(--text-muted);margin:8px 0 20px;">
              Added <strong>${title}</strong> (${newId}) to your Workspace under <em>Quotation pending</em>.
            </p>
            <div style="display:flex;justify-content:center;gap:10px;">
              <button type="button" class="btn btn-secondary" id="qr-done-close">Close</button>
              <button type="button" class="btn btn-primary" id="qr-done-dash">View in Workspace</button>
            </div>
          </div>
        `;
        document.getElementById('qr-done-close')?.addEventListener('click', () => this.closeModal());
        document.getElementById('qr-done-dash')?.addEventListener('click', () => {
          this.closeModal();
          this.state.dashboard.tab = 'board';
          this.navigate('dashboard');
        });
      }, 360);
    });
  }

  openJoinProModal() {
    this.openModal('Join BuildConnect as a Professional', `
      <form class="form-grid" id="join-pro-form">
        <div class="form-field">
          <label for="jp-studio">Studio or Business Name</label>
          <input id="jp-studio" type="text" required placeholder="e.g., Horizon Design & Build" />
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
          <div class="form-field">
            <label for="jp-cat">Primary Specialty</label>
            <select id="jp-cat">
              ${SERVICE_CATEGORIES.map((c) => `<option value="${c.id}">${c.title}</option>`).join('')}
            </select>
          </div>
          <div class="form-field">
            <label for="jp-city">Primary City</label>
            <input id="jp-city" type="text" required value="Pune" />
          </div>
        </div>
        <div class="form-field">
          <label for="jp-email">Work Email</label>
          <input id="jp-email" type="email" required placeholder="studio@example.com" />
        </div>
        <button type="submit" class="btn btn-primary">Submit Verification Application (Demo)</button>
      </form>
    `);

    document.getElementById('join-pro-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('jp-studio').value.trim();
      this.closeModal();
      this.showToast(`Application received for ${name} — verification preview ready!`);
    });
  }

  moveKanbanCard(id, targetStage) {
    const prj = this.state.kanbanProjects.find((p) => p.id === id);
    if (!prj || prj.stage === targetStage) return;
    prj.stage = targetStage;
    this.addActivity(`Moved to ${targetStage}`, `${prj.title} (${prj.id})`);
    this.showToast(`${prj.id} moved to ${targetStage}`);
    this.renderCurrentView(false);
  }

  sendDashboardMessage(text) {
    this.state.chatMessages.push({
      sender: 'me',
      text,
      time: 'Just now',
      status: 'Sending...'
    });
    this.renderCurrentView(false);
    setTimeout(() => {
      const latest = this.state.chatMessages[this.state.chatMessages.length - 1];
      if (latest) latest.status = 'Delivered · Read';
      this.addActivity('New customer message', 'Studio Kora conversation · Just now');
      this.renderCurrentView(false);
    }, 350);
  }

  addActivity(title, detail) {
    this.state.activityFeed.unshift({ id: `act-${Date.now()}`, title, detail, time: 'Just now', tone: 'blue' });
  }

  _renderNotifications() {
    const list = document.getElementById('notif-list');
    if (!list) return;
    list.innerHTML = this.state.notifications.map((n) => `
      <div class="notif-item ${n.unread ? 'unread' : ''}">
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <strong style="font-size:0.9rem;">${n.title}</strong>
          <span style="font-size:0.74rem;color:var(--text-subtle);">${n.time}</span>
        </div>
        <p style="font-size:0.83rem;color:var(--text-muted);margin-top:4px;">${n.body}</p>
      </div>
    `).join('');
  }

  _updateUnreadDot() {
    const hasUnread = this.state.notifications.some((n) => n.unread);
    document.getElementById('notif-unread-dot')?.classList.toggle('hidden', !hasUnread);
  }

  openAIAssistant(initialPrompt = '') {
    const drawer = document.getElementById('ai-drawer');
    drawer.hidden = false;
    this._renderAIMessages();
    if (initialPrompt) {
      this._handleAIQuery(initialPrompt);
    }
    document.getElementById('ai-input')?.focus();
  }

  _renderAIMessages() {
    const box = document.getElementById('ai-messages');
    if (!box) return;
    box.innerHTML = this.state.aiMessages.map((m) => `
      <div class="msg-bubble ${m.sender}">
        <div>${m.text}</div>
        ${m.ctaCategory ? `
          <div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary btn-sm" data-ai-go="${m.ctaCategory}" data-ai-loc="${m.ctaLocation || 'All Locations'}">View Matching Pros</button>
          </div>
        ` : ''}
      </div>
    `).join('');
    box.scrollTop = box.scrollHeight;

    box.querySelectorAll('[data-ai-go]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.getElementById('ai-drawer').hidden = true;
        this.goDiscover({ category: btn.dataset.aiGo, location: btn.dataset.aiLoc });
      });
    });
  }

  _handleAIQuery(query) {
    this.state.aiMessages.push({ sender: 'user', text: query });
    const q = query.toLowerCase();
    let cat = 'interiors';
    let catName = 'Interior Renovation';
    if (q.includes('kitchen') || q.includes('cabinet')) { cat = 'kitchen'; catName = 'Bespoke Kitchens & Joinery'; }
    else if (q.includes('floor') || q.includes('oak') || q.includes('marble')) { cat = 'flooring'; catName = 'Flooring & Stonework'; }
    else if (q.includes('paint') || q.includes('limewash')) { cat = 'painting'; catName = 'Precision Painting & Finishes'; }
    else if (q.includes('villa') || q.includes('architect')) { cat = 'architecture'; catName = 'Architectural Design'; }

    let loc = 'All Locations';
    if (q.includes('baner')) loc = 'Baner, Pune';
    else if (q.includes('wakad')) loc = 'Wakad, Pune';
    else if (q.includes('koregaon')) loc = 'Koregaon Park, Pune';
    else if (q.includes('mumbai') || q.includes('bandra')) loc = 'Bandra West, Mumbai';
    else if (q.includes('bengaluru') || q.includes('indiranagar')) loc = 'Indiranagar, Bengaluru';

    const matchCount = PROFESSIONALS.filter((p) => p.category === cat).length;

    setTimeout(() => {
      this.state.aiMessages.push({
        sender: 'bot',
        text: `Recommended Category: <strong>${catName}</strong>${loc !== 'All Locations' ? ` in <strong>${loc}</strong>` : ''}. We found ${matchCount} verified specialist studio(s) ready for brief review and milestone quotes.`,
        ctaCategory: cat,
        ctaLocation: loc
      });
      this._renderAIMessages();
    }, 240);

    this._renderAIMessages();
  }

  openModal(title, html) {
    this.lastFocusedEl = document.activeElement;
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = html;
    const root = document.getElementById('modal-root');
    root.hidden = false;
    document.getElementById('modal-close-btn')?.focus();
  }

  closeModal() {
    const root = document.getElementById('modal-root');
    root.hidden = true;
    this.lastFocusedEl?.focus?.();
  }

  showToast(message) {
    const region = document.getElementById('toast-region');
    if (!region) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    region.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new BuildConnectApp();
});
