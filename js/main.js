(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M7 17 17 7M9 7h8v8"/></svg>';

  /* меню */
  const nav = $('.nav');
  $('.burger')?.addEventListener('click', () => nav.classList.toggle('open'));
  $$('.menu a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

  /* карточки товаров */
  const prodHTML = (c, rv = '') => {
    const ph = c.photo ? `<img src="${c.photo}" alt="${c.name}" loading="lazy">` : window.sproutSVG(c.kind, c.id);
    return `<article class="prod ${rv}" data-group="${c.group}">
      <div class="ph">${ph}${c.note ? `<span class="tag">${c.note}</span>` : ''}</div>
      <div class="row"><h3>${c.name}</h3><span class="price">${c.price}</span></div>
      <p class="taste">${c.taste}</p>
      <p class="use">Подойдёт: ${c.use}</p>
    </article>`;
  };
  const prodTrack = $('#prod-track');
  if (prodTrack && window.CULTURES) {
    const ids = ['goroh', 'redis', 'podsolnuh', 'brokkoli', 'bazilik', 'shavel', 'kinza', 'vitgrass', 'sol'];
    prodTrack.innerHTML = ids.map(id => prodHTML(CULTURES.find(c => c.id === id))).join('');
  }
  const catGrid = $('#cat-grid');
  if (catGrid && window.CULTURES) {
    catGrid.innerHTML = CULTURES.map(c => prodHTML(c, 'rv')).join('');
    const tabs = $('#tabs');
    tabs.innerHTML = GROUPS.map(g => `<button data-g="${g.id}">${g.label}</button>`).join('');
    const pick = g => {
      if (!GROUPS.some(x => x.id === g)) g = 'all';
      $$('button', tabs).forEach(b => b.classList.toggle('on', b.dataset.g === g));
      $$('.prod', catGrid).forEach(p => p.classList.toggle('hide', g !== 'all' && p.dataset.group !== g));
    };
    tabs.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { pick(b.dataset.g); history.replaceState(null, '', '#' + b.dataset.g); } });
    pick(location.hash.slice(1));
  }
  const evTrack = $('#events-track');
  if (evTrack && window.EVENTS) {
    evTrack.innerHTML = EVENTS.map(e => `<article class="event">
      <div class="ph">${e.photo ? `<img src="${e.photo}" alt="${e.title}" loading="lazy">` : '<div class="ph-empty"><span>фото скоро</span></div>'}</div>
      <div class="ev-body"><h3>${e.title}</h3><p>${e.text}</p></div></article>`).join('');
  }

  /* появление */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
  $$('.rv, [data-lines]').forEach(el => io.observe(el));
  const start = () => document.body.classList.add('is-in');
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => requestAnimationFrame(start));
  setTimeout(start, 1200);

  /* видео: играют только на экране */
  const vio = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (v.closest('.grow-right')) return;
    if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
  }), { threshold: 0.1 });
  $$('video').forEach(v => { v.muted = true; vio.observe(v); });

  /* счётчики */
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, to = +el.dataset.to, from = +(el.dataset.from || 0), t0 = performance.now(), dur = 1800;
    const tick = t => {
      const k = clamp((t - t0) / dur), v = Math.round(from + (to - from) * (1 - Math.pow(1 - k, 4)));
      el.textContent = v;
      if (k < 1) requestAnimationFrame(tick);
    };
    REDUCE ? (el.textContent = to) : requestAnimationFrame(tick);
    cio.unobserve(el);
  }), { threshold: 0.5 });
  $$('[data-to]').forEach(el => cio.observe(el));

  /* текст, проявляющийся словами */
  $$('[data-scrub] p').forEach(p => {
    const wrapWords = (text, cls) => text.split(/(\s+)/).map(t => /\S/.test(t) ? `<span class="w${cls}">${t}</span>` : t).join('');
    p.innerHTML = [...p.childNodes].map(n => n.nodeType === 3 ? wrapWords(n.textContent, '') : wrapWords(n.textContent, ' hl')).join('');
  });

  /* фильм */
  const film = $('.film-box');
  film?.addEventListener('click', () => {
    film.insertAdjacentHTML('beforeend', `<iframe src="${film.dataset.embed}" title="Фильм о ферме" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`);
    film.classList.add('playing');
  }, { once: true });

  /* карусели */
  const cursor = $('.cursor');
  $$('[data-carousel]').forEach(car => {
    const track = $('.track', car), bars = $('.bars', car);
    const items = [...track.children];
    if (bars) bars.innerHTML = items.map(() => '<span></span>').join('');
    const step = () => (items[1] ? items[1].offsetLeft - items[0].offsetLeft : track.clientWidth);
    const go = d => track.scrollBy({ left: d * step(), behavior: 'smooth' });
    $('[data-prev]', car)?.addEventListener('click', () => go(-1));
    $('[data-next]', car)?.addEventListener('click', () => go(1));
    const upd = () => {
      const max = track.scrollWidth - track.clientWidth;
      let i = Math.round(track.scrollLeft / step());
      if (track.scrollLeft >= max - 4) i = items.length - 1;
      $$('span', bars).forEach((s, k) => s.classList.toggle('on', k === Math.min(i, items.length - 1)));
    };
    track.addEventListener('scroll', upd, { passive: true });
    upd();
    // перетаскивание мышью и «Далее» у курсора
    let down = null, moved = false;
    track.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = { x: e.clientX, s: track.scrollLeft }; moved = false; track.style.scrollSnapType = 'none'; });
    addEventListener('pointermove', e => {
      if (down) { const dx = e.clientX - down.x; if (Math.abs(dx) > 5) moved = true; track.scrollLeft = down.s - dx; }
    });
    addEventListener('pointerup', () => { if (down) { down = null; track.style.scrollSnapType = ''; } });
    track.addEventListener('click', e => { if (moved) { e.preventDefault(); return; } if (!e.target.closest('a')) go(1); });
    if (cursor && track.dataset.cursor && matchMedia('(pointer:fine)').matches) {
      track.addEventListener('mouseenter', () => { cursor.textContent = track.dataset.cursor; cursor.classList.add('on'); });
      track.addEventListener('mouseleave', () => cursor.classList.remove('on'));
      track.addEventListener('mousemove', e => { cursor.style.left = e.clientX + 'px'; cursor.style.top = e.clientY + 'px'; });
    }
  });

  /* ростки */
  if (window.Meadow) {
    const alive = $('#alive-meadow');
    if (alive) {
      const m = new Meadow(alive, { density: 0.26, hMin: 0.35, hMax: 0.95, leaf: 17, matColor: '#2A3A22', groundH: 12, radius: 140 });
      m.ease = 0.02;
      new IntersectionObserver(es => { if (es[0].isIntersecting) { m.target = 1; m.kick(); } }, { threshold: 0.25 }).observe(alive);
    }
    const band = $('#band-meadow');
    if (band) {
      const m = new Meadow(band, { density: 0.2, hMin: 0.4, hMax: 0.95, leaf: 13, matColor: '#D8CDA4', groundH: 8, radius: 110 });
      m.ease = 0.025;
      setTimeout(() => { m.target = 1; m.kick(); }, 300);
    }
  }
  // плашки следуют за курсором с разной глубиной
  const floats = $$('[data-depth]');
  let mx = 0, my = 0;
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; }, { passive: true });

  /* липкий блок «как растим» */
  const track = $('.grow-track');
  const steps = $$('.steps li'), medias = $$('.grow-right .media'), dots = $$('.grow-right .dots span');
  const dayEl = $('#day');
  const growStatic = matchMedia('(max-width: 820px)'); // на телефоне шаги — обычные карточки
  let cur = -1;
  const setStep = i => {
    if (i === cur) return;
    cur = i;
    steps.forEach((s, k) => s.classList.toggle('on', k === i));
    dots.forEach((s, k) => s.classList.toggle('on', k === i));
    medias.forEach((m, k) => {
      m.classList.toggle('on', k === i);
      const v = $('video', m);
      if (!v) return;
      if (k === i) { v.currentTime = 0; v.play().catch(() => {}); } else v.pause();
    });
  };
  steps.forEach((s, k) => s.addEventListener('click', () => {
    if (growStatic.matches) return;
    const r = track.getBoundingClientRect();
    scrollTo({ top: scrollY + r.top + (r.height - innerHeight) * ((k + 0.5) / steps.length), behavior: 'smooth' });
  }));

  /* всё, что зависит от скролла */
  const reel = $('.reel-row');
  const scrubs = $$('[data-scrub]');
  const pars = $$('[data-par]');
  let ticking = false;
  function frame() {
    ticking = false;
    const vh = innerHeight;
    if (reel) reel.style.transform = `translate3d(${(-scrollY * 0.35).toFixed(1)}px,0,0)`;
    if (track && steps.length && !growStatic.matches) {
      const r = track.getBoundingClientRect();
      const p = clamp(-r.top / (r.height - vh));
      setStep(Math.min(steps.length - 1, Math.floor(p * steps.length)));
      if (dayEl) dayEl.textContent = Math.round(clamp((p - 2 / 6) / (4 / 6)) * 7);
    }
    scrubs.forEach(s => {
      const r = s.getBoundingClientRect();
      const p = clamp((vh * 0.82 - r.top) / (r.height + vh * 0.25));
      const ws = $$('.w', s), n = Math.round(p * ws.length);
      ws.forEach((w, i) => w.classList.toggle('on', i < n));
    });
    pars.forEach(el => {
      const r = el.parentElement.getBoundingClientRect();
      const k = (r.top + r.height / 2 - vh / 2) / vh;
      el.style.transform = `translate3d(0,${(k * -60).toFixed(1)}px,0)`;
    });
    floats.forEach(f => {
      const d = +f.dataset.depth, r = f.parentElement.getBoundingClientRect();
      const sy = (r.top / vh) * d * -60;
      f.style.transform = `translate3d(${(mx * d * 50).toFixed(1)}px,${(my * d * 40 + sy).toFixed(1)}px,0)`;
    });
  }
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  addEventListener('scroll', req, { passive: true });
  addEventListener('resize', req);
  addEventListener('pointermove', req, { passive: true });
  frame();

  $$('.year').forEach(el => el.textContent = new Date().getFullYear());
})();
