// Lightweight custom 3D Architectural Pavilion / Villa Viewer (zero external dependencies)
// Supports smooth mouse/touch orbit, wireframe/shaded/cutaway modes, and reduced-motion.

export class Architectural3DViewer {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.yaw = options.yaw ?? 0.65;
    this.pitch = options.pitch ?? 0.38;
    this.zoom = options.zoom ?? 1.05;
    this.autoRotate = options.autoRotate ?? !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.mode = options.mode ?? 'shaded'; // 'shaded' | 'blueprint'
    this.exploded = false;
    this.explodeFactor = 0;
    this.targetExplode = 0;
    this.dragging = false;
    this.lastX = 0;
    this.lastY = 0;
    this.velX = 0;
    this.velY = 0;
    this.rafId = null;
    this.onChange = options.onChange || null;

    this._bindEvents();
    this._resize();
    this._start();
  }

  _bindEvents() {
    this._onPointerDown = (e) => {
      this.dragging = true;
      this.lastX = e.clientX;
      this.lastY = e.clientY;
      this.canvas.setPointerCapture?.(e.pointerId);
    };
    this._onPointerMove = (e) => {
      if (!this.dragging) return;
      const dx = e.clientX - this.lastX;
      const dy = e.clientY - this.lastY;
      this.lastX = e.clientX;
      this.lastY = e.clientY;
      this.velX = dx * 0.008;
      this.velY = dy * 0.008;
      this.yaw += this.velX;
      this.pitch = Math.max(-0.15, Math.min(1.25, this.pitch + this.velY));
    };
    this._onPointerUp = () => {
      this.dragging = false;
    };
    this._onResize = () => this._resize();

    this.canvas.addEventListener('pointerdown', this._onPointerDown);
    window.addEventListener('pointermove', this._onPointerMove);
    window.addEventListener('pointerup', this._onPointerUp);
    window.addEventListener('resize', this._onResize);
  }

  _resize() {
    const rect = this.canvas.parentElement?.getBoundingClientRect();
    if (!rect) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = Math.max(280, rect.width);
    this.height = Math.max(260, rect.height);
    this.canvas.width = this.width * dpr;
    this.canvas.height = this.height * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  setMode(mode) {
    this.mode = mode;
  }

  setExploded(val) {
    this.exploded = val;
    this.targetExplode = val ? 1 : 0;
  }

  setAutoRotate(val) {
    this.autoRotate = val;
  }

  resetView() {
    this.yaw = 0.65;
    this.pitch = 0.38;
    this.zoom = 1.05;
    this.exploded = false;
    this.targetExplode = 0;
  }

  _boxFaces(cx, cy, cz, w, h, d, layerOffset, palette) {
    const yOff = cy + layerOffset;
    const hw = w / 2, hh = h / 2, hd = d / 2;
    const v = [
      [cx - hw, yOff - hh, cz - hd],
      [cx + hw, yOff - hh, cz - hd],
      [cx + hw, yOff + hh, cz - hd],
      [cx - hw, yOff + hh, cz - hd],
      [cx - hw, yOff - hh, cz + hd],
      [cx + hw, yOff - hh, cz + hd],
      [cx + hw, yOff + hh, cz + hd],
      [cx - hw, yOff + hh, cz + hd]
    ];
    return [
      { pts: [v[3], v[2], v[6], v[7]], color: palette.top, normal: [0, 1, 0] },
      { pts: [v[0], v[1], v[5], v[4]], color: palette.side, normal: [0, -1, 0] },
      { pts: [v[4], v[5], v[6], v[7]], color: palette.front, normal: [0, 0, 1] },
      { pts: [v[1], v[0], v[3], v[2]], color: palette.front, normal: [0, 0, -1] },
      { pts: [v[5], v[1], v[2], v[6]], color: palette.side, normal: [1, 0, 0] },
      { pts: [v[0], v[4], v[7], v[3]], color: palette.side, normal: [-1, 0, 0] }
    ];
  }

  _project(pt) {
    const [x, y, z] = pt;
    const cosY = Math.cos(this.yaw), sinY = Math.sin(this.yaw);
    const cosP = Math.cos(this.pitch), sinP = Math.sin(this.pitch);

    const x1 = x * cosY - z * sinY;
    const z1 = x * sinY + z * cosY;
    const y2 = y * cosP - z1 * sinP;
    const z2 = y * sinP + z1 * cosP;

    const fov = 560 * this.zoom;
    const dist = 8.2;
    const scale = fov / (dist - z2);
    return {
      x: this.width / 2 + x1 * scale,
      y: this.height / 2 + 18 - y2 * scale,
      z: z2
    };
  }

  _draw() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    // Subtle architectural grid floor
    ctx.save();
    ctx.strokeStyle = this.mode === 'blueprint' ? 'rgba(56, 103, 245, 0.24)' : 'rgba(255, 255, 255, 0.07)';
    ctx.lineWidth = 1;
    for (let i = -3; i <= 3; i++) {
      const a = this._project([i * 0.9, -0.78, -2.7]);
      const b = this._project([i * 0.9, -0.78, 2.7]);
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();

      const c = this._project([-2.7, -0.78, i * 0.9]);
      const d = this._project([2.7, -0.78, i * 0.9]);
      ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(d.x, d.y); ctx.stroke();
    }
    ctx.restore();

    const exp = this.explodeFactor;
    const basePal = { top: '#334155', front: '#1E293B', side: '#0F172A' };
    const concretePal = { top: '#F3F5F9', front: '#E2E8F0', side: '#CBD5E1' };
    const timberPal = { top: '#F4A261', front: '#E08B46', side: '#C87332' };
    const glassPal = { top: 'rgba(56,103,245,0.34)', front: 'rgba(56,103,245,0.25)', side: 'rgba(56,103,245,0.22)' };
    const roofPal = { top: '#FFFFFF', front: '#CBD5E1', side: '#94A3B8' };

    const faces = [
      // Foundation plinth
      ...this._boxFaces(0, -0.62, 0, 4.1, 0.26, 3.0, -0.45 * exp, basePal),
      // Reflecting pool / courtyard deck
      ...this._boxFaces(1.15, -0.48, 0.72, 1.45, 0.06, 1.15, -0.45 * exp, { top: '#3867F5', front: '#254EDB', side: '#1E40AF' }),
      // Ground floor concrete core
      ...this._boxFaces(-0.55, 0.0, -0.25, 2.4, 0.96, 2.1, 0, concretePal),
      // Glass living pavilion
      ...this._boxFaces(0.95, -0.02, -0.2, 1.45, 0.92, 1.65, 0, glassPal),
      // Warm timber feature accent wall
      ...this._boxFaces(-0.55, 0.0, 0.85, 1.85, 0.86, 0.14, 0, timberPal),
      // Upper floor cantilever volume
      ...this._boxFaces(-0.15, 0.86, -0.1, 3.2, 0.78, 2.0, 0.65 * exp, concretePal),
      // Upper terrace glass parapet
      ...this._boxFaces(1.1, 0.72, 0.45, 0.95, 0.34, 1.0, 0.65 * exp, glassPal),
      // Cantilevered floating roof overhang
      ...this._boxFaces(0.0, 1.34, 0.0, 3.85, 0.16, 2.55, 1.25 * exp, roofPal),
      // Solar / skylight feature
      ...this._boxFaces(-0.4, 1.46, -0.15, 1.4, 0.08, 0.95, 1.25 * exp, { top: '#3867F5', front: '#1D4ED8', side: '#1E3A8A' })
    ];

    const projected = faces.map((f) => {
      const pPts = f.pts.map((pt) => this._project(pt));
      const avgZ = pPts.reduce((s, p) => s + p.z, 0) / pPts.length;
      return { ...f, pPts, avgZ };
    }).sort((a, b) => a.avgZ - b.avgZ);

    for (const face of projected) {
      ctx.beginPath();
      ctx.moveTo(face.pPts[0].x, face.pPts[0].y);
      for (let i = 1; i < face.pPts.length; i++) {
        ctx.lineTo(face.pPts[i].x, face.pPts[i].y);
      }
      ctx.closePath();

      if (this.mode === 'blueprint') {
        ctx.fillStyle = 'rgba(56, 103, 245, 0.08)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(147, 197, 253, 0.72)';
        ctx.lineWidth = 1.15;
        ctx.stroke();
      } else {
        ctx.fillStyle = face.color;
        ctx.fill();
        ctx.strokeStyle = 'rgba(17, 24, 39, 0.25)';
        ctx.lineWidth = 0.9;
        ctx.stroke();
      }
    }
  }

  _start() {
    const tick = () => {
      if (!this.dragging) {
        if (this.autoRotate) this.yaw += 0.0042;
        this.yaw += this.velX;
        this.velX *= 0.92;
      }
      this.explodeFactor += (this.targetExplode - this.explodeFactor) * 0.1;
      this._draw();
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  destroy() {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    this.canvas.removeEventListener('pointerdown', this._onPointerDown);
    window.removeEventListener('pointermove', this._onPointerMove);
    window.removeEventListener('pointerup', this._onPointerUp);
    window.removeEventListener('resize', this._onResize);
  }
}
