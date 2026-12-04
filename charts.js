// Lightweight SVG Dashboard Charts with animated path reveal & hover tooltips

export function renderSplineChart(container, series, labels) {
  if (!container) return;
  const w = 520;
  const h = 190;
  const padX = 28;
  const padY = 22;
  const maxVal = Math.max(...series, 10) * 1.15;

  const pts = series.map((val, i) => {
    const x = padX + (i / (series.length - 1)) * (w - padX * 2);
    const y = h - padY - (val / maxVal) * (h - padY * 2);
    return { x, y, val, label: labels[i] };
  });

  const lineD = pts.map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`)).join(' ');
  const areaD = `${lineD} L ${pts[pts.length - 1].x} ${h - padY} L ${pts[0].x} ${h - padY} Z`;

  container.innerHTML = `
    <div class="svg-chart-wrap">
      <svg viewBox="0 0 ${w} ${h}" class="dash-svg-chart" role="img" aria-label="Monthly project activity trend">
        <defs>
          <linearGradient id="bcChartFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#3867F5" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="#3867F5" stop-opacity="0.01"/>
          </linearGradient>
        </defs>
        ${[0.25, 0.5, 0.75].map((f) => {
          const gy = h - padY - f * (h - padY * 2);
          return `<line x1="${padX}" y1="${gy}" x2="${w - padX}" y2="${gy}" stroke="rgba(255,255,255,0.10)" stroke-dasharray="4 4"/>`;
        }).join('')}
        <path d="${areaD}" fill="url(#bcChartFill)"/>
        <path d="${lineD}" fill="none" stroke="#4F7BFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" class="chart-line-anim"/>
        ${pts.map((p, idx) => `
          <g class="chart-pt-group" data-idx="${idx}">
            <circle cx="${p.x}" cy="${p.y}" r="11" fill="transparent" class="chart-hit"/>
            <circle cx="${p.x}" cy="${p.y}" r="4.2" fill="#111827" stroke="#4F7BFF" stroke-width="2.4" class="chart-dot"/>
            <text x="${p.x}" y="${h - 4}" text-anchor="middle" font-size="11" fill="#94A3B8">${p.label}</text>
          </g>
        `).join('')}
      </svg>
      <div class="chart-tooltip" hidden></div>
    </div>
  `;

  const tooltip = container.querySelector('.chart-tooltip');
  container.querySelectorAll('.chart-pt-group').forEach((g) => {
    const idx = Number(g.dataset.idx);
    const p = pts[idx];
    g.addEventListener('mouseenter', () => {
      tooltip.hidden = false;
      tooltip.textContent = `${p.label}: ₹${p.val.toLocaleString('en-IN')}k (Demo)`;
      tooltip.style.left = `${(p.x / w) * 100}%`;
      tooltip.style.top = `${Math.max(8, ((p.y - 26) / h) * 100)}%`;
    });
    g.addEventListener('mouseleave', () => {
      tooltip.hidden = true;
    });
  });
}
