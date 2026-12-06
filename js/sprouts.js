/* Живые ростки на canvas: растут, качаются, разлетаются от курсора как от ветра. */
(() => {
  const DPR = Math.min(window.devicePixelRatio || 1, 2);
  const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // общий указатель (мышь или палец)
  const P = { x: -9999, y: -9999, vx: 0, vy: 0, t: 0 };
  function move(x, y) {
    const now = performance.now();
    if (P.t && now - P.t < 120) { P.vx = x - P.x; P.vy = y - P.y; }
    P.x = x; P.y = y; P.t = now;
  }
  addEventListener('pointermove', e => move(e.clientX, e.clientY), { passive: true });
  addEventListener('touchmove', e => { const t = e.touches[0]; if (t) move(t.clientX, t.clientY); }, { passive: true });
  document.addEventListener('mouseleave', () => { P.x = P.y = -9999; });

  const KINDS = {
    pea:       { stem: ['#8FC25A', '#A3CF6C'], leaf: ['#5E9B34', '#6FAE3E'], w: 0.62, L: 1.0, tendril: true, seed: '#C9B27A' },
    sunflower: { stem: ['#DCE8B2', '#CFE09C'], leaf: ['#4F8E2C', '#5D9F33'], w: 0.55, L: 1.35, thick: 1.45, seed: '#3A332B' },
    radish:    { stem: ['#C1437A', '#A8366A', '#D0588C'], leaf: ['#4C8A2E', '#5A7F2A', '#7A3B6E'], w: 0.95, L: 0.95, seed: '#6B4A33' },
    cress:     { stem: ['#D6E6A8', '#C8DD92'], leaf: ['#77AE42', '#86BC4C'], w: 0.85, L: 0.75, seed: '#8A5A2E' },
    broccoli:  { stem: ['#E6EDCB', '#D9E6B5'], leaf: ['#3F7A33', '#4A8A3A'], w: 0.95, L: 0.95, seed: '#5B4030' }
  };
  const PALE_STEM = [236, 230, 186], PALE_LEAF = [226, 214, 140];

  const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const mix = (a, b, t) => `rgb(${Math.round(a[0] + (b[0] - a[0]) * t)},${Math.round(a[1] + (b[1] - a[1]) * t)},${Math.round(a[2] + (b[2] - a[2]) * t)})`;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const easeOut = t => 1 - Math.pow(1 - t, 3);
  const pick = a => a[Math.floor(Math.random() * a.length)];

  class Meadow {
    constructor(canvas, o = {}) {
      this.c = canvas;
      this.ctx = canvas.getContext('2d');
      this.o = Object.assign({
        density: 0.2, hMin: 0.4, hMax: 0.9, leaf: 14, kinds: Object.keys(KINDS),
        ground: 'mat', groundH: 16, matColor: '#D8CA9B', radius: 120, wind: true,
        tray: false, pad: 40, seeds: false
      }, o);
      this.G = 0; this.target = 0; this.ease = 0.03;
      this.green = 1; this.mat = 1; this.wet = 0; this.water = 0; this.seedFrac = 1;
      this.visible = true; this.running = false;
      this.loop = this.loop.bind(this);
      new ResizeObserver(() => this.resize()).observe(canvas);
      new IntersectionObserver(es => {
        this.visible = es[0].isIntersecting;
        if (this.visible) this.kick();
      }, { rootMargin: '100px' }).observe(canvas);
      this.resize();
    }

    resize() {
      const r = this.c.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) return;
      if (Math.abs(r.width - (this.w || 0)) < 1 && Math.abs(r.height - (this.h || 0)) < 1) return;
      this.w = r.width; this.h = r.height;
      this.c.width = Math.round(r.width * DPR);
      this.c.height = Math.round(r.height * DPR);
      this.ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      this.gen();
      this.kick();
    }

    gen() {
      const o = this.o, W = this.w, H = this.h;
      if (o.tray) {
        this.base = Math.round(H * 0.7);
        this.x0 = o.pad; this.x1 = W - o.pad;
      } else {
        this.base = H - o.groundH;
        this.x0 = -10; this.x1 = W + 10;
      }
      const span = this.x1 - this.x0;
      const n = Math.round(span * o.density);
      const avail = this.base - 8;
      this.s = [];
      for (let i = 0; i < n; i++) {
        const z = Math.random();
        const k = KINDS[pick(o.kinds)];
        const x = this.x0 + Math.random() * span;
        const hh = avail * (o.hMin + (o.hMax - o.hMin) * Math.random()) * (0.7 + 0.3 * z);
        const stem = pick(k.stem), leafA = pick(k.leaf), leafB = pick(k.leaf);
        this.s.push({
          x, z, h: hh, k,
          lean: (Math.random() - 0.5) * 0.28,
          curl: (Math.random() - 0.5),
          ph: Math.random() * 6.283,
          bend: 0, vel: 0, tx: x,
          delay: Math.random() * 0.28 + ((x - this.x0) / span) * 0.12,
          rank: Math.random(),
          leaf: o.leaf * (0.6 + 0.6 * z) * k.L * (0.85 + Math.random() * 0.3),
          lw: (0.9 + 1.5 * z) * (k.thick || 1),
          stemRGB: hex(stem), leafARGB: hex(leafA), leafBRGB: hex(leafB),
          stem, leafA, leafB, w: k.w, tendril: k.tendril, flip: Math.random() < 0.5 ? -1 : 1,
          seed: k.seed
        });
      }
      this.s.sort((a, b) => a.z - b.z);
      // волокна агроваты
      const tc = document.createElement('canvas');
      tc.width = 120; tc.height = 40;
      const t = tc.getContext('2d');
      for (let i = 0; i < 90; i++) {
        t.strokeStyle = `rgba(${Math.random() < 0.5 ? '255,255,240' : '120,100,60'},${0.12 + Math.random() * 0.18})`;
        t.lineWidth = 0.6;
        const x = Math.random() * 120, y = Math.random() * 40, a = Math.random() * Math.PI;
        t.beginPath(); t.moveTo(x, y); t.lineTo(x + Math.cos(a) * 7, y + Math.sin(a) * 3); t.stroke();
      }
      this.fiber = this.ctx.createPattern(tc, 'repeat');
    }

    kick() {
      if (!this.running && this.visible) { this.running = true; requestAnimationFrame(this.loop); }
    }

    loop(t) {
      if (!this.visible) { this.running = false; return; }
      this.step();
      this.draw(t);
      requestAnimationFrame(this.loop);
    }

    step() {
      this.G += (this.target - this.G) * this.ease;
      if (Math.abs(this.target - this.G) < 0.0008) this.G = this.target;
      P.vx *= 0.86; P.vy *= 0.86;
      if (!this.o.wind || REDUCE) return;
      const r = this.c.getBoundingClientRect();
      const mx = P.x - r.left, my = P.y - r.top, R = this.o.radius, base = this.base;
      const near = mx > -R && mx < this.w + R && my > -R && my < this.h + R;
      for (const s of this.s) {
        if (near && s.g > 0.05) {
          const H = s.h * s.g;
          const k = clamp((base - my) / H);
          const px = s.x + (s.tx - s.x) * k, py = base - H * k;
          const d = Math.hypot(mx - px, my - py);
          if (d < R && my > base - H - 40) {
            const f = 1 - d / R;
            s.vel += (P.vx * 0.0026 + Math.sign(px - mx) * 0.011) * f * f * (0.5 + s.z);
          }
        }
        s.vel += -s.bend * 0.035;
        s.vel *= 0.9;
        s.bend = clamp(s.bend + s.vel, -1.15, 1.15);
      }
    }

    drawGround() {
      const c = this.ctx, o = this.o, base = this.base;
      if (o.tray) {
        const x0 = this.x0 - 16, x1 = this.x1 + 16, top = base - 6, bot = base + 74;
        // корпус лотка
        c.fillStyle = '#1B241F';
        roundRect(c, x0, top, x1 - x0, bot - top, 14); c.fill();
        // вода в поддоне
        if (this.water > 0.01) {
          const wt = performance.now() / 600;
          c.save(); c.globalAlpha = this.water;
          const g = c.createLinearGradient(0, base + 30, 0, bot);
          g.addColorStop(0, 'rgba(120,190,220,0.85)'); g.addColorStop(1, 'rgba(40,110,150,0.9)');
          c.fillStyle = g;
          c.beginPath(); c.moveTo(x0 + 10, bot - 8);
          for (let x = x0 + 10; x <= x1 - 10; x += 8) c.lineTo(x, base + 36 + Math.sin(x / 30 + wt) * 3);
          c.lineTo(x1 - 10, bot - 8); c.closePath(); c.fill();
          c.restore();
        }
        // агровата
        c.save(); c.globalAlpha = this.mat;
        c.fillStyle = mix([234, 223, 190], [196, 178, 128], this.wet);
        c.fillRect(this.x0 - 4, base, this.x1 - this.x0 + 8, 26);
        c.fillStyle = this.fiber; c.fillRect(this.x0 - 4, base, this.x1 - this.x0 + 8, 26);
        c.restore();
      } else if (o.ground === 'mat') {
        c.fillStyle = o.matColor; c.fillRect(0, base, this.w, this.h - base);
        c.fillStyle = this.fiber; c.fillRect(0, base, this.w, this.h - base);
      }
    }

    draw(t) {
      const c = this.ctx, base = this.base, G = REDUCE ? this.target : this.G;
      c.clearRect(0, 0, this.w, this.h);
      this.drawGround();
      const green = this.green, pale = green < 0.999;
      c.lineCap = 'round';
      for (const s of this.s) {
        const g = easeOut(clamp((G - s.delay) / 0.6));
        s.g = g;
        if (g <= 0.002) {
          if (this.o.seeds && s.rank < this.seedFrac) {
            c.globalAlpha = 0.9; c.fillStyle = s.seed;
            c.beginPath(); c.ellipse(s.x, base + 2, 1.6 + s.z * 1.4, 1.2 + s.z, 0, 0, 6.283); c.fill();
          }
          continue;
        }
        const H = s.h * g;
        const sway = REDUCE ? 0 :
          Math.sin(t * 0.0011 + s.x * 0.006 + s.ph) * 0.045 * (0.4 + s.z) + Math.sin(t * 0.0023 + s.ph * 2) * 0.012;
        const a = s.lean * g + s.bend + sway;
        const tx = s.x + Math.sin(a) * H, ty = base - Math.cos(a) * H;
        const cx = s.x + Math.sin(a * 0.4 + s.curl * 0.12) * H * 0.5, cy = base - H * 0.55;
        s.tx = tx;
        c.globalAlpha = (this.o.tray ? 0.75 : 0.42) + (this.o.tray ? 0.25 : 0.58) * s.z;
        c.strokeStyle = pale ? mix(PALE_STEM, s.stemRGB, green) : s.stem;
        c.lineWidth = s.lw;
        c.beginPath(); c.moveTo(s.x, base + 1); c.quadraticCurveTo(cx, cy, tx, ty); c.stroke();
        // семядоли
        const open = clamp((g - 0.45) / 0.55);
        const L = s.leaf * (0.35 + 0.65 * Math.max(open, 0.2)) * (0.5 + 0.5 * g);
        const dir = Math.atan2(ty - cy, tx - cx);
        const spread = 0.16 + open * 1.05;
        for (let side = -1; side <= 1; side += 2) {
          const ang = dir + side * spread * s.flip;
          const ex = tx + Math.cos(ang) * L * 0.5, ey = ty + Math.sin(ang) * L * 0.5;
          const rgb = side < 0 ? s.leafARGB : s.leafBRGB;
          c.fillStyle = pale ? mix(PALE_LEAF, rgb, green) : (side < 0 ? s.leafA : s.leafB);
          c.beginPath(); c.ellipse(ex, ey, L * 0.5, L * 0.5 * s.w, ang, 0, 6.283); c.fill();
          if (open > 0.3 && L > 7) {
            c.strokeStyle = 'rgba(255,255,255,0.18)'; c.lineWidth = 0.7;
            c.beginPath(); c.moveTo(tx, ty); c.lineTo(tx + Math.cos(ang) * L * 0.8, ty + Math.sin(ang) * L * 0.8); c.stroke();
          }
        }
        // усик гороха
        if (s.tendril && open > 0.5) {
          const d = s.flip * (L * 0.35);
          c.strokeStyle = pale ? mix(PALE_STEM, s.stemRGB, green) : s.stem;
          c.lineWidth = Math.max(0.7, s.lw * 0.5);
          c.beginPath(); c.moveTo(tx, ty);
          c.quadraticCurveTo(tx + d * 1.2, ty - L * 0.9, tx + d * 0.4, ty - L * 1.25);
          const ex = tx + d * 0.4, ey = ty - L * 1.25;
          if (s.flip > 0) c.arc(ex + 2.5, ey, 2.5, Math.PI, Math.PI * 2.5);
          else c.arc(ex - 2.5, ey, 2.5, 0, -Math.PI * 1.5, true);
          c.stroke();
        }
      }
      c.globalAlpha = 1;
      // прозрачная передняя стенка лотка
      if (this.o.tray) {
        c.fillStyle = 'rgba(16,26,20,0.38)';
        roundRect(c, this.x0 - 16, base - 2, this.x1 - this.x0 + 32, 80, 12); c.fill();
        c.strokeStyle = 'rgba(255,255,255,0.08)'; c.lineWidth = 1;
        c.beginPath(); c.moveTo(this.x0 - 8, base - 1); c.lineTo(this.x1 + 8, base - 1); c.stroke();
      }
    }
  }

  function roundRect(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }

  window.Meadow = Meadow;
  window.SPROUT_REDUCE = REDUCE;
})();
