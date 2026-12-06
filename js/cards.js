/* Иллюстрации-заглушки для карточек (пока нет фото). */
(() => {
  const ST = {
    pea:       { stem: ['#8FC25A', '#A3CF6C'], leaf: ['#5E9B34', '#6FAE3E'], w: .62, L: 30, h: 150, n: 16, tendril: 1 },
    sunflower: { stem: ['#E0EAB8', '#D3E2A2'], leaf: ['#4F8E2C', '#5D9F33'], w: .55, L: 42, h: 130, n: 13 },
    arugula:   { stem: ['#D8E6B0'], leaf: ['#5E9A36', '#6CA83E'], w: .85, L: 24, h: 120, n: 22 },
    cress:     { stem: ['#D6E6A8'], leaf: ['#77AE42', '#86BC4C'], w: .85, L: 18, h: 95, n: 30 },
    parsley:   { stem: ['#C9DD9A'], leaf: ['#4E8C34', '#5A9A3C'], w: .45, L: 22, h: 110, n: 24 },
    radish:    { stem: ['#C1437A', '#A8366A', '#D0588C'], leaf: ['#4C8A2E', '#7A3B6E', '#5A7F2A'], w: .95, L: 26, h: 120, n: 22 },
    daikon:    { stem: ['#F1F2E2', '#E6EBCD'], leaf: ['#5C9A3A', '#6AA944'], w: .9, L: 26, h: 125, n: 22 },
    broccoli:  { stem: ['#E6EDCB', '#D9E6B5'], leaf: ['#3F7A33', '#4A8A3A'], w: .95, L: 24, h: 110, n: 22 },
    mizuna:    { stem: ['#E5EDC8'], leaf: ['#5B9B3B', '#68A845'], w: .45, L: 30, h: 130, n: 20 },
    kohlrabi:  { stem: ['#8E4C9A', '#7B3F88', '#9B5AA6'], leaf: ['#4C7F3A', '#5A8C40'], w: .95, L: 26, h: 115, n: 22 },
    cilantro:  { stem: ['#D2E3A0'], leaf: ['#5F9E3E', '#6BAA46'], w: .4, L: 30, h: 130, n: 20 },
    fennel:    { stem: ['#DDE9B6'], leaf: ['#6BA548'], thread: 1, L: 30, h: 130, n: 18 },
    chervil:   { stem: ['#D6E6AE'], leaf: ['#6AA64A', '#78B254'], w: .55, L: 22, h: 110, n: 24 },
    basil:     { stem: ['#7FA857'], leaf: ['#3E8A2E', '#4C9A36'], w: .7, L: 50, h: 120, n: 9, big: 1 },
    sorrel:    { stem: ['#8E2B3B'], leaf: ['#4E7F35', '#5A8A3C'], w: .55, L: 56, h: 120, n: 9, big: 1, vein: '#A3283E' },
    lettuce:   { stem: ['#B9D27F'], leaf: ['#8DBB4B', '#A0C95A', '#8E3F4E'], w: .85, L: 62, h: 95, n: 8, big: 1 },
    wheatgrass:{ grass: 1, leaf: ['#5FAE3A', '#6CBB44', '#4E9A30', '#7CC651'], h: 175, n: 46 },
    mix:       { multi: ['pea', 'radish', 'sunflower', 'broccoli'] }
  };
  function rng(seedStr) {
    let h = 2166136261;
    for (const ch of seedStr) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
    return () => { h += 0x6D2B79F5; let t = h; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  const f1 = v => Math.round(v * 10) / 10;

  function stemSVG(st, x, G, R, ox) {
    const p = a => a[Math.floor(R() * a.length)];
    const h = st.h * (0.72 + R() * 0.4), lean = (R() - 0.5) * 0.4;
    const tx = x + Math.sin(lean) * h, ty = G - Math.cos(lean) * h;
    const cx = x + Math.sin(lean * 0.3) * h * 0.5, cy = G - h * 0.55;
    const ang = Math.atan2(ty - cy, tx - cx) * 180 / Math.PI + 90;
    const L = st.L * (0.8 + R() * 0.4);
    const amp = (1.5 + R() * 2.5).toFixed(1), dl = (-R() * 4).toFixed(2);
    let leaves = '';
    if (st.thread) {
      for (let i = 0; i < 6; i++) {
        const a = -70 + i * 28 + (R() - 0.5) * 10;
        leaves += `<path d="M0 0 q${f1(L * 0.15)} ${f1(-L * 0.5)} 0 ${f1(-L)}" transform="rotate(${f1(a)})" stroke="${p(st.leaf)}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
      }
    } else {
      const spread = st.big ? 40 + R() * 20 : 55 + R() * 20;
      for (const side of [-1, 1]) {
        const col = p(st.leaf);
        leaves += `<g transform="rotate(${f1(side * spread)})"><ellipse cx="0" cy="${f1(-L / 2)}" rx="${f1(L / 2 * st.w)}" ry="${f1(L / 2)}" fill="${col}"/>` +
          `<path d="M0 0 L0 ${f1(-L * 0.85)}" stroke="${st.vein || 'rgba(255,255,255,.22)'}" stroke-width="${st.vein ? 1.6 : 0.9}"/></g>`;
      }
    }
    let tendril = '';
    if (st.tendril) tendril = `<path d="M0 0 q8 -14 3 -26 a4 4 0 1 1 6 -3" stroke="${p(st.stem)}" stroke-width="1.3" fill="none"/>`;
    return `<g class="st" style="--a:${amp}deg;animation-delay:${dl}s;transform-origin:${f1(x)}px ${G}px">` +
      `<path d="M${f1(x)} ${G} Q${f1(cx)} ${f1(cy)} ${f1(tx)} ${f1(ty)}" stroke="${p(st.stem)}" stroke-width="${st.big ? 3 : 2.2}" fill="none" stroke-linecap="round"/>` +
      `<g transform="translate(${f1(tx)} ${f1(ty)}) rotate(${f1(ang)})">${leaves}${tendril}</g></g>`;
  }

  function sproutSVG(kind, seed) {
    const R = rng(seed), W = 400, G = 236;
    let body = '';
    if (kind === 'ginger') {
      body += `<g class="st" style="--a:1.5deg;transform-origin:200px 236px">`;
      for (let i = 0; i < 5; i++) {
        const x = 120 + i * 40 + (R() - .5) * 20, h = 90 + R() * 70;
        body += `<path d="M${x} 200 Q${x + 6} ${200 - h / 2} ${x + (R() - .5) * 30} ${200 - h}" stroke="#6FAE3E" stroke-width="3" fill="none" stroke-linecap="round"/>` +
          `<ellipse cx="${x + 8}" cy="${200 - h * 0.6}" rx="5" ry="22" fill="#5E9B34" transform="rotate(30 ${x + 8} ${200 - h * 0.6})"/>`;
      }
      body += `</g><g fill="#D9B77A" stroke="#B98F4E" stroke-width="2">` +
        `<ellipse cx="150" cy="214" rx="46" ry="26"/><ellipse cx="205" cy="208" rx="38" ry="24"/><ellipse cx="255" cy="216" rx="44" ry="25"/>` +
        `<ellipse cx="120" cy="200" rx="18" ry="14"/><ellipse cx="290" cy="198" rx="20" ry="15"/></g>`;
      return wrap(body, '#F4EBD6', '#E8D8B4', false);
    }
    if (kind === 'salt') {
      let flecks = '';
      for (let i = 0; i < 70; i++) {
        const a = R() * Math.PI, r = R() * 110, x = 200 + Math.cos(a) * r, y = 150 - Math.sin(a) * r * 0.32;
        const c = R() < 0.6 ? '#FFFFFF' : (R() < 0.5 ? '#6FAE3E' : '#D9A857');
        flecks += `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(3 + R() * 4)}" height="${f1(3 + R() * 4)}" fill="${c}" transform="rotate(${f1(R() * 90)} ${f1(x)} ${f1(y)})"/>`;
      }
      body = `<ellipse cx="200" cy="156" rx="130" ry="40" fill="#E9E3D2"/>${flecks}` +
        `<path d="M70 156 Q75 240 200 246 Q325 240 330 156 Z" fill="#2E4A33"/><ellipse cx="200" cy="156" rx="130" ry="40" fill="none" stroke="#3C5E41" stroke-width="5"/>` +
        `<g class="st" style="--a:3deg;transform-origin:300px 120px"><path d="M300 125 q10 -30 30 -40" stroke="#8FC25A" stroke-width="2.4" fill="none"/><ellipse cx="333" cy="80" rx="9" ry="15" fill="#5E9B34" transform="rotate(50 333 80)"/></g>`;
      return wrap(body, '#F3EFE3', '#E4DDC8', false);
    }
    if (kind === 'wheatgrass') {
      const st = ST.wheatgrass;
      for (let i = 0; i < st.n; i++) {
        const x = 30 + (W - 60) * (i + R() * 0.9) / st.n, h = st.h * (0.65 + R() * 0.45), lean = (R() - .5) * 0.5;
        const tx = x + Math.sin(lean) * h, ty = G - Math.cos(lean) * h;
        const col = st.leaf[Math.floor(R() * st.leaf.length)];
        body += `<g class="st" style="--a:${(1.5 + R() * 2.5).toFixed(1)}deg;animation-delay:${(-R() * 4).toFixed(2)}s;transform-origin:${f1(x)}px ${G}px">` +
          `<path d="M${f1(x - 3)} ${G} Q${f1(x + (tx - x) * 0.3)} ${f1(G - h * 0.5)} ${f1(tx)} ${f1(ty)} Q${f1(x + (tx - x) * 0.3 + 5)} ${f1(G - h * 0.5)} ${f1(x + 3)} ${G}Z" fill="${col}"/></g>`;
      }
      return wrap(body, '#EFF5E0', '#D5E8B5', true);
    }
    const kinds = kind === 'mix' ? ST.mix.multi : [kind];
    const st0 = ST[kinds[0]] || ST.cress;
    const n = kind === 'mix' ? 22 : st0.n;
    const xs = [];
    for (let i = 0; i < n; i++) xs.push(28 + (W - 56) * (i + R() * 0.9) / n);
    xs.sort(() => R() - 0.5);
    for (const x of xs) {
      const st = ST[kinds[Math.floor(R() * kinds.length)]] || st0;
      body += stemSVG(st, x, G, R);
    }
    const bg = kinds.includes('radish') || kind === 'kohlrabi' ? ['#F6EEF0', '#EBDDE3'] : ['#F1F4E4', '#DCE8C2'];
    return wrap(body, bg[0], bg[1], true);
  }
  function wrap(body, c1, c2, mat) {
    const id = 'g' + Math.random().toString(36).slice(2, 8);
    const matSvg = mat ? `<rect x="0" y="236" width="400" height="64" fill="#E3D6AE"/><rect x="0" y="236" width="400" height="3" fill="#CDBE8E"/>` : '';
    return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">` +
      `<defs><radialGradient id="${id}" cx="50%" cy="20%" r="85%"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient></defs>` +
      `<rect width="400" height="300" fill="url(#${id})"/>${matSvg}${body}</svg>`;
  }
  window.sproutSVG = sproutSVG;
})();
