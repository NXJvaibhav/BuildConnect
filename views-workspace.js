import { Icons } from './icons.js';
import { PROJECT_TIMELINE_MILESTONES } from './data.js';
import { renderSplineChart } from './charts.js';
import { renderFooter } from './views-home.js';

const KANBAN_STAGES = ['New', 'Quotation pending', 'Scheduled', 'In progress', 'Completed'];

export function renderDashboardView(state) {
  const { role, tab, sidebarCollapsed } = state.dashboard;
  const isPro = role === 'contractor';

  const kpis = isPro
    ? [
        { label: 'Active Pipeline', value: state.kanbanProjects.length, sub: 'Across 5 workflow stages' },
        { label: 'Pending Quotations', value: state.kanbanProjects.filter((p) => p.stage === 'Quotation pending').length, sub: 'Avg response < 2 hrs' },
        { label: 'On-Time Milestones', value: '96%', sub: 'Illustrative demo SLA' },
        { label: 'Projected Pipeline', value: '₹28.4L', sub: 'Illustrative demo value' }
      ]
    : [
        { label: 'My Active Projects', value: state.kanbanProjects.length, sub: 'Tracked end-to-end' },
        { label: 'Quotes Received', value: '4', sub: 'Ready for comparison' },
        { label: 'Next Milestone', value: 'Dec 10', sub: 'Subfloor laser inspection' },
        { label: 'Saved Pros', value: state.savedIds.length, sub: 'Shortlisted studios' }
      ];

  return `
    <div class="dash-shell ${sidebarCollapsed ? 'collapsed' : ''}">
      <aside class="dash-sidebar" aria-label="Workspace navigation">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <span class="dash-label-text" style="font-size:0.78rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-subtle);">
            Workspace
          </span>
          <button type="button" class="icon-btn" id="btn-toggle-sidebar" aria-label="Toggle sidebar">
            <span class="icon-slot">${Icons.sidebarToggle}</span>
          </button>
        </div>

        <nav style="display:flex;flex-direction:column;gap:4px;">
          <button type="button" class="dash-nav-btn ${tab === 'overview' ? 'active' : ''}" data-dash-tab="overview">
            <span class="icon-slot">${Icons.trendingUp}</span>
            <span class="dash-label-text">Overview &amp; Analytics</span>
          </button>
          <button type="button" class="dash-nav-btn ${tab === 'board' ? 'active' : ''}" data-dash-tab="board">
            <span class="icon-slot">${Icons.grid}</span>
            <span class="dash-label-text">Project Board</span>
          </button>
          <button type="button" class="dash-nav-btn ${tab === 'timeline' ? 'active' : ''}" data-dash-tab="timeline">
            <span class="icon-slot">${Icons.calendar}</span>
            <span class="dash-label-text">Project Timeline</span>
          </button>
          <button type="button" class="dash-nav-btn ${tab === 'messages' ? 'active' : ''}" data-dash-tab="messages">
            <span class="icon-slot">${Icons.message}</span>
            <span class="dash-label-text">Messages</span>
          </button>
        </nav>

        <div class="dash-label-text" style="margin-top:auto;padding:14px;border-radius:14px;background:var(--grey-bg);border:1px solid var(--border);font-size:0.8rem;">
          <strong>${isPro ? 'Studio Kora View' : 'Customer View'}</strong>
          <p style="color:var(--text-subtle);margin-top:4px;">
            ${isPro ? 'Manage inbound leads, issue quotes & update milestones.' : 'Compare quotes, track progress & message contractors.'}
          </p>
        </div>
      </aside>

      <div class="dash-main">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;">
          <div>
            <span class="section-eyebrow" style="margin-bottom:4px;">BuildConnect Workspace</span>
            <h1 style="font-size:clamp(1.45rem,2.4vw,1.95rem);">
              ${isPro ? 'Contractor Operations Hub' : 'Customer Project Hub'}
            </h1>
          </div>

          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <div class="role-switch" role="group" aria-label="Workspace mode">
              <button type="button" class="${role === 'customer' ? 'active' : ''}" data-dash-role="customer">Customer</button>
              <button type="button" class="${role === 'contractor' ? 'active' : ''}" data-dash-role="contractor">Contractor</button>
            </div>
            <button type="button" class="btn btn-primary btn-sm" id="dash-new-project">
              ${Icons.plus} New Enquiry
            </button>
          </div>
        </div>

        <div class="dash-kpis">
          ${kpis.map((k) => `
            <div class="dash-kpi-card">
              <div style="font-size:0.82rem;color:var(--text-subtle);font-weight:600;">${k.label}</div>
              <div style="font-family:var(--font-display);font-size:1.85rem;font-weight:800;margin:6px 0 4px;">${k.value}</div>
              <div style="font-size:0.78rem;color:var(--blue);font-weight:600;">${k.sub}</div>
            </div>
          `).join('')}
        </div>

        ${tab === 'overview' ? `
          <div style="display:grid;grid-template-columns:1.35fr 0.85fr;gap:20px;margin-top:22px;" class="dash-overview-grid">
            <div class="card-panel">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
                <div>
                  <h2 style="font-size:1.15rem;">${isPro ? 'Monthly Quotation &amp; Milestone Volume' : 'Project Spend &amp; Milestone Pacing'}</h2>
                  <p style="font-size:0.82rem;color:var(--text-subtle);">Hover points to inspect illustrative monthly figures</p>
                </div>
                <span class="fc-tag blue">Demo Trend</span>
              </div>
              <div id="dash-chart-slot"></div>
            </div>

            <div class="card-panel">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
                <h2 style="font-size:1.15rem;">Recent Activity</h2>
                <span class="live-dot" title="Live updates"></span>
              </div>
              <div style="display:grid;gap:10px;">
                ${state.activityFeed.slice(0, 5).map((act) => `
                  <div style="padding:12px;border-radius:12px;background:var(--grey-bg);border:1px solid var(--border);">
                    <div style="display:flex;justify-content:space-between;gap:8px;">
                      <strong style="font-size:0.88rem;">${act.title}</strong>
                      <span style="font-size:0.75rem;color:var(--text-subtle);">${act.time}</span>
                    </div>
                    <div style="font-size:0.81rem;color:var(--text-muted);margin-top:3px;">${act.detail}</div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        ` : ''}

        ${tab === 'board' || tab === 'overview' ? `
          <div class="card-panel" style="margin-top:22px;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
              <div>
                <h2 style="font-size:1.2rem;">Interactive Project Board</h2>
                <p style="font-size:0.84rem;color:var(--text-muted);">Drag cards between columns or use stage arrows (${isPro ? 'Contractor authorized actions enabled' : 'Customer stage tracking'})</p>
              </div>
              <span class="fc-tag orange">Drag &amp; Drop</span>
            </div>

            <div class="kanban-board">
              ${KANBAN_STAGES.map((stage) => {
                const items = state.kanbanProjects.filter((p) => p.stage === stage);
                return `
                  <div class="kanban-col" data-kanban-col="${stage}">
                    <div class="kanban-col-head">
                      <span>${stage}</span>
                      <span class="kanban-count">${items.length}</span>
                    </div>
                    ${items.map((p) => {
                      const stageIdx = KANBAN_STAGES.indexOf(p.stage);
                      return `
                        <article class="kanban-card" draggable="true" data-kanban-card="${p.id}">
                          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                            <span class="mono" style="font-size:0.72rem;color:var(--text-subtle);">${p.id}</span>
                            <span class="fc-tag blue" style="font-size:0.68rem;">${p.dueDate}</span>
                          </div>
                          <strong style="font-size:0.88rem;line-height:1.3;">${p.title}</strong>
                          <div style="font-size:0.78rem;color:var(--text-muted);">
                            ${isPro ? `Client: ${p.customerName}` : `Studio: ${p.proName}`} · ${p.location}
                          </div>
                          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:4px;padding-top:8px;border-top:1px solid var(--border);">
                            <span class="mono" style="font-size:0.76rem;font-weight:600;">${p.estimate}</span>
                            <div style="display:flex;gap:4px;">
                              ${stageIdx > 0 ? `<button type="button" class="icon-btn" style="min-width:28px;min-height:28px;padding:0;" data-move-prj="${p.id}" data-dir="-1" aria-label="Move to previous stage">${Icons.chevronLeft}</button>` : ''}
                              ${stageIdx < KANBAN_STAGES.length - 1 ? `<button type="button" class="icon-btn" style="min-width:28px;min-height:28px;padding:0;" data-move-prj="${p.id}" data-dir="1" aria-label="Move to next stage">${Icons.chevronRight}</button>` : ''}
                            </div>
                          </div>
                        </article>
                      `;
                    }).join('')}
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        ` : ''}

        ${tab === 'timeline' ? `
          <div class="card-panel" style="margin-top:22px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;flex-wrap:wrap;gap:12px;">
              <div>
                <h2 style="font-size:1.25rem;">Interactive Project Timeline · Cantilever Terrace Extension</h2>
                <p style="font-size:0.86rem;color:var(--text-muted);">Click a milestone status button to update live completion progress</p>
              </div>
              <span class="mono" style="font-weight:700;color:var(--blue);">Overall Progress: ${Math.round((state.milestones.filter((m) => m.status === 'done').length / state.milestones.length) * 100)}%</span>
            </div>

            <div style="height:10px;border-radius:999px;background:var(--grey-bg);overflow:hidden;margin-bottom:22px;">
              <div style="height:100%;width:${Math.round((state.milestones.filter((m) => m.status === 'done').length / state.milestones.length) * 100)}%;background:var(--blue);transition:width 320ms var(--ease-out);"></div>
            </div>

            <div style="display:grid;gap:12px;">
              ${state.milestones.map((m) => `
                <div style="padding:16px 18px;border:1px solid ${m.status === 'active' ? 'var(--blue)' : 'var(--border)'};border-radius:14px;display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;background:${m.status === 'active' ? 'var(--blue-soft)' : 'var(--surface-soft)'};">
                  <div>
                    <div style="display:flex;align-items:center;gap:10px;">
                      <span class="mono" style="font-size:0.78rem;color:var(--text-subtle);">${m.date}</span>
                      <strong style="font-size:0.98rem;">${m.phase}</strong>
                    </div>
                    <p style="font-size:0.85rem;color:var(--text-muted);margin-top:4px;">${m.note}</p>
                  </div>
                  <button type="button" class="btn btn-sm ${m.status === 'done' ? 'btn-secondary' : 'btn-primary'}" data-toggle-milestone="${m.id}">
                    ${m.status === 'done' ? `${Icons.check} Completed` : m.status === 'active' ? 'Mark Complete' : 'Start Milestone'}
                  </button>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        ${tab === 'messages' ? `
          <div class="card-panel" style="margin-top:22px;">
            <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:14px;border-bottom:1px solid var(--border);margin-bottom:16px;">
              <div>
                <h2 style="font-size:1.2rem;">Project Conversation · Studio Kora</h2>
                <p style="font-size:0.82rem;color:var(--text-subtle);">Baner 3BHK Living &amp; Dining Renovation</p>
              </div>
              <span class="fc-tag green">Connected</span>
            </div>

            <div style="display:flex;flex-direction:column;gap:10px;max-height:320px;overflow-y:auto;padding:12px;background:var(--grey-100);border-radius:14px;border:1px solid var(--border);" id="dash-msg-list">
              ${state.chatMessages.map((msg) => `
                <div class="msg-bubble ${msg.sender === 'me' ? 'user' : 'bot'}">
                  <div>${msg.text}</div>
                  <div style="font-size:0.7rem;opacity:0.78;margin-top:4px;text-align:right;">
                    ${msg.time} ${msg.sender === 'me' ? `· ${msg.status}` : ''}
                  </div>
                </div>
              `).join('')}
            </div>

            <form id="dash-msg-form" style="display:flex;gap:10px;margin-top:14px;">
              <label for="dash-msg-input" class="sr-only">Send message</label>
              <input id="dash-msg-input" type="text" placeholder="Write a project update or ask about materials..." style="flex:1;border:1px solid var(--border-strong);border-radius:12px;padding:0 14px;min-height:46px;" />
              <button type="submit" class="btn btn-primary">${Icons.send} Send</button>
            </form>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

export function mountDashboardInteractions(root, app) {
  const chartSlot = root.querySelector('#dash-chart-slot');
  if (chartSlot) {
    const isPro = app.state.dashboard.role === 'contractor';
    renderSplineChart(
      chartSlot,
      isPro ? [320, 480, 410, 620, 740, 890] : [140, 210, 290, 450, 380, 640],
      ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    );
  }

  root.querySelector('#btn-toggle-sidebar')?.addEventListener('click', () => {
    app.state.dashboard.sidebarCollapsed = !app.state.dashboard.sidebarCollapsed;
    app.renderCurrentView(false);
  });

  root.querySelectorAll('[data-dash-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      app.state.dashboard.tab = btn.dataset.dashTab;
      app.renderCurrentView(false);
    });
  });

  root.querySelectorAll('[data-dash-role]').forEach((btn) => {
    btn.addEventListener('click', () => {
      app.state.dashboard.role = btn.dataset.dashRole;
      app.showToast(`Switched workspace to ${btn.dataset.dashRole} view`);
      app.renderCurrentView(false);
    });
  });

  root.querySelector('#dash-new-project')?.addEventListener('click', () => {
    app.openQuotationModal(null);
  });

  // Kanban Drag & Drop + Button moves
  let draggedId = null;
  root.querySelectorAll('[data-kanban-card]').forEach((card) => {
    card.addEventListener('dragstart', () => {
      draggedId = card.dataset.kanbanCard;
      card.style.opacity = '0.55';
    });
    card.addEventListener('dragend', () => {
      card.style.opacity = '1';
    });
  });

  root.querySelectorAll('[data-kanban-col]').forEach((col) => {
    col.addEventListener('dragover', (e) => {
      e.preventDefault();
      col.classList.add('drag-over');
    });
    col.addEventListener('dragleave', () => col.classList.remove('drag-over'));
    col.addEventListener('drop', (e) => {
      e.preventDefault();
      col.classList.remove('drag-over');
      if (draggedId) {
        app.moveKanbanCard(draggedId, col.dataset.kanbanCol);
        draggedId = null;
      }
    });
  });

  root.querySelectorAll('[data-move-prj]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.movePrj;
      const dir = Number(btn.dataset.dir);
      const prj = app.state.kanbanProjects.find((p) => p.id === id);
      if (!prj) return;
      const idx = KANBAN_STAGES.indexOf(prj.stage) + dir;
      if (idx >= 0 && idx < KANBAN_STAGES.length) {
        app.moveKanbanCard(id, KANBAN_STAGES[idx]);
      }
    });
  });

  // Milestone toggles
  root.querySelectorAll('[data-toggle-milestone]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const m = app.state.milestones.find((item) => item.id === btn.dataset.toggleMilestone);
      if (!m) return;
      m.status = m.status === 'done' ? 'active' : 'done';
      app.addActivity('Milestone updated', `${m.phase} marked ${m.status === 'done' ? 'completed' : 'in progress'}`);
      app.renderCurrentView(false);
    });
  });

  // Messages
  const msgForm = root.querySelector('#dash-msg-form');
  msgForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = root.querySelector('#dash-msg-input');
    const text = input.value.trim();
    if (!text) return;
    app.sendDashboardMessage(text);
  });
}

export function renderEstimatorView(state) {
  const { serviceType, areaSqFt, finishTier, includeDesign } = state.estimator;
  const rates = {
    painting: { base: 34, label: 'Precision Interior Painting & Limewash', unit: 'sq.ft wall area' },
    flooring: { base: 195, label: 'Engineered Oak / Italian Stone Flooring', unit: 'sq.ft floor area' },
    renovation: { base: 1450, label: 'Full Interior Spatial Renovation', unit: 'sq.ft carpet area' }
  };
  const tierMult = { standard: 1, architectural: 1.28, bespoke: 1.58 }[finishTier] || 1;
  const chosen = rates[serviceType] || rates.renovation;
  const baseTotal = Math.round(areaSqFt * chosen.base * tierMult + (includeDesign ? areaSqFt * 65 : 0));
  const lowEst = Math.round(baseTotal * 0.92);
  const highEst = Math.round(baseTotal * 1.12);

  return `
    <section class="discover-hero">
      <div class="container">
        <span class="section-eyebrow">Interactive Planning Tool</span>
        <h1 class="section-title">Smart Cost Estimator</h1>
        <p class="section-subtitle">Configure surface area and finish grade to calculate an instant ballpark budget before requesting formal studio quotations.</p>
      </div>
    </section>

    <section class="container" style="padding-bottom:76px;">
      <div class="estimator-grid">
        <div class="card-panel" style="display:grid;gap:20px;">
          <div class="form-field">
            <label for="est-service">1. Select Work Category</label>
            <select id="est-service">
              <option value="renovation" ${serviceType === 'renovation' ? 'selected' : ''}>Full Interior Renovation</option>
              <option value="flooring" ${serviceType === 'flooring' ? 'selected' : ''}>Flooring &amp; Stonework</option>
              <option value="painting" ${serviceType === 'painting' ? 'selected' : ''}>Precision Painting &amp; Finishes</option>
            </select>
          </div>

          <div class="form-field">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <label for="est-area">2. Measurable Area (${chosen.unit})</label>
              <strong class="mono" id="est-area-readout">${areaSqFt.toLocaleString('en-IN')} sq.ft</strong>
            </div>
            <input id="est-area" type="range" min="200" max="4500" step="50" value="${areaSqFt}" class="range-slider" />
          </div>

          <div>
            <span style="display:block;font-size:0.85rem;font-weight:600;margin-bottom:8px;">3. Material &amp; Finish Tier</span>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;">
              ${[
                { id: 'standard', title: 'Essential', desc: 'Clean durable spec' },
                { id: 'architectural', title: 'Architectural', desc: 'Oak, stone & cove lights' },
                { id: 'bespoke', title: 'Bespoke', desc: 'Imported millwork' }
              ].map((t) => `
                <button type="button" class="feature-tab-btn ${finishTier === t.id ? 'active' : ''}" data-est-tier="${t.id}" style="padding:12px;">
                  <strong style="font-size:0.9rem;">${t.title}</strong>
                  <div style="font-size:0.75rem;color:var(--text-muted);margin-top:2px;">${t.desc}</div>
                </button>
              `).join('')}
            </div>
          </div>

          <label style="display:flex;align-items:center;gap:10px;padding:12px 14px;border:1px solid var(--border);border-radius:12px;cursor:pointer;">
            <input type="checkbox" id="est-3d-check" ${includeDesign ? 'checked' : ''} style="width:18px;height:18px;accent-color:var(--blue);" />
            <span style="font-size:0.9rem;font-weight:600;">Include 3D BIM Concept &amp; Material Moodboard (+₹65/sq.ft est.)</span>
          </label>
        </div>

        <div class="estimate-summary-box">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="fc-tag orange">Estimate Only</span>
            <span style="font-size:0.8rem;color:#9CA3AF;">${chosen.label}</span>
          </div>

          <div>
            <div style="font-size:0.85rem;color:#D1D5DB;">Estimated Cost Range</div>
            <div class="estimate-figure mono" id="est-range-output">
              ₹${lowEst.toLocaleString('en-IN')} – ₹${highEst.toLocaleString('en-IN')}
            </div>
            <p style="font-size:0.8rem;color:#9CA3AF;margin-top:6px;">
              Clearly labeled illustrative estimate based on standard regional material &amp; labor benchmarks. Actual quotes depend on site inspection.
            </p>
          </div>

          <div style="display:grid;gap:10px;padding:16px;border-radius:14px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);">
            <div style="display:flex;justify-content:space-between;font-size:0.88rem;">
              <span>Materials &amp; Finishes (~58%)</span>
              <span class="mono">₹${Math.round(baseTotal * 0.58).toLocaleString('en-IN')}</span>
            </div>
            <div style="display:flex;justify-content:space-between;font-size:0.88rem;">
              <span>Skilled Execution &amp; Supervision (~32%)</span>
              <span class="mono">₹${Math.round(baseTotal * 0.32).toLocaleString('en-IN')}</span>
            </div>
            <div style="display:flex;justify-content:space-between;font-size:0.88rem;">
              <span>Prep, Logistics &amp; Design (~10%)</span>
              <span class="mono">₹${Math.round(baseTotal * 0.10).toLocaleString('en-IN')}</span>
            </div>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:auto;">
            <button type="button" class="btn btn-primary" style="flex:1;" id="est-request-quotes">Find Matching Pros</button>
            <button type="button" class="btn btn-ghost-dark" id="est-send-ai">${Icons.sparkles} Prep AI Enquiry</button>
          </div>
        </div>
      </div>
    </section>

    ${renderFooter()}
  `;
}

export function mountEstimatorInteractions(root, app) {
  root.querySelector('#est-service')?.addEventListener('change', (e) => {
    app.state.estimator.serviceType = e.target.value;
    app.renderCurrentView(false);
  });

  root.querySelector('#est-area')?.addEventListener('input', (e) => {
    app.state.estimator.areaSqFt = Number(e.target.value);
    app.renderCurrentView(false);
  });

  root.querySelectorAll('[data-est-tier]').forEach((btn) => {
    btn.addEventListener('click', () => {
      app.state.estimator.finishTier = btn.dataset.estTier;
      app.renderCurrentView(false);
    });
  });

  root.querySelector('#est-3d-check')?.addEventListener('change', (e) => {
    app.state.estimator.includeDesign = e.target.checked;
    app.renderCurrentView(false);
  });

  root.querySelector('#est-request-quotes')?.addEventListener('click', () => {
    const mapCat = {
      painting: 'painting',
      flooring: 'flooring',
      renovation: 'interiors'
    };
    app.goDiscover({ category: mapCat[app.state.estimator.serviceType] || 'all' });
  });

  root.querySelector('#est-send-ai')?.addEventListener('click', () => {
    const { serviceType, areaSqFt, finishTier } = app.state.estimator;
    app.openAIAssistant(`Prepare an enquiry for ${areaSqFt} sq.ft ${serviceType} at ${finishTier} finish tier`);
  });
}
