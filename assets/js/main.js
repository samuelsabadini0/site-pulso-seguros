/* Pulso Seguros · Home */
(() => {
  const doc = document.documentElement;
  doc.classList.remove('no-js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------- Burst: raios do pulso ---------- */
  const SVGNS = 'http://www.w3.org/2000/svg';
  const PRESETS = {
    hero:  { rays: 34, r1: 250, r2: [400, 500], w: 15, colors: ['#FF4D2E', '#FFB9A6'], op: [.55, 1] },
    card:  { rays: 30, r1: 210, r2: [330, 470], w: 12, colors: ['#FF4D2E', '#FFB9A6'], op: [.35, .9] },
    green: { rays: 40, r1: 240, r2: [360, 490], w: 10, colors: ['#AECF5E', '#E1EEBE'], op: [.3, .8] },
    coral: { rays: 36, r1: 240, r2: [380, 495], w: 16, colors: ['#FFB9A6', '#D43007'], op: [.5, .95] },
    ring:  { rays: 64, r1: 330, r2: [450, 490], w: 9, colors: ['#000000'], op: [.85, 1] },
    ring2: { rays: 64, r1: 330, r2: [450, 490], w: 9, colors: ['#F9F3E6', '#E1EEBE'], op: [.8, 1] },
  };
  // pseudo-aleatório determinístico para o desenho ficar sempre igual
  const rng = (seed) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

  function buildBurst(el) {
    const p = PRESETS[el.dataset.burst];
    if (!p) return;
    const rand = rng(p.rays * 97 + p.r1);
    const svg = document.createElementNS(SVGNS, 'svg');
    svg.setAttribute('viewBox', '0 0 1000 1000');
    const rays = document.createElementNS(SVGNS, 'g');
    rays.setAttribute('class', 'rays');
    const pulse = document.createElementNS(SVGNS, 'g');
    pulse.setAttribute('class', 'pulse');
    for (let i = 0; i < p.rays; i++) {
      const a = (i / p.rays) * Math.PI * 2 + (rand() - .5) * .04;
      const r2 = p.r2[0] + rand() * (p.r2[1] - p.r2[0]);
      const r1 = p.r1 + rand() * 30;
      const line = document.createElementNS(SVGNS, 'line');
      line.setAttribute('x1', (500 + Math.cos(a) * r1).toFixed(1));
      line.setAttribute('y1', (500 + Math.sin(a) * r1).toFixed(1));
      line.setAttribute('x2', (500 + Math.cos(a) * r2).toFixed(1));
      line.setAttribute('y2', (500 + Math.sin(a) * r2).toFixed(1));
      line.setAttribute('pathLength', '1');
      line.setAttribute('stroke-dasharray', '1');
      line.setAttribute('class', 'ray');
      line.setAttribute('stroke', p.colors[i % p.colors.length]);
      line.setAttribute('stroke-width', p.w);
      line.setAttribute('opacity', (p.op[0] + rand() * (p.op[1] - p.op[0])).toFixed(2));
      line.style.animationDelay = (i / p.rays) * .6 + 's';
      pulse.appendChild(line);
    }
    rays.appendChild(pulse);
    svg.appendChild(rays);
    el.appendChild(svg);
  }
  $$('[data-burst]').forEach(buildBurst);

  /* ---------- Reveal + desenhar raios ---------- */
  const drawObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-drawn'); drawObs.unobserve(e.target); }
    });
  }, { threshold: .05 });
  $$('[data-burst]').forEach((b) => drawObs.observe(b));

  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      $$('[data-count]', e.target).forEach(countUp);
      revealObs.unobserve(e.target);
    });
  }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  $$('[data-reveal]').forEach((el) => revealObs.observe(el));

  const onceObs = (sel, threshold) => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold });
    $$(sel).forEach((el) => io.observe(el));
  };
  onceObs('[data-steps]', .45);
  onceObs('[data-rings]', .35);

  /* ---------- Contadores ---------- */
  function countUp(el) {
    if (el.dataset.done) return;
    el.dataset.done = '1';
    const target = +el.dataset.count;
    if (reduce) { el.textContent = target.toLocaleString('pt-BR'); return; }
    const dur = 1600; const t0 = performance.now();
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      const v = Math.round(target * (1 - Math.pow(1 - k, 4)));
      el.textContent = v.toLocaleString('pt-BR');
      if (k < 1) requestAnimationFrame(tick);
    };
    el.textContent = '0';
    requestAnimationFrame(tick);
  }

  /* ---------- Header ---------- */
  const header = $('#header');
  const pillInner = [$('.header__nav-logo'), $('.header__nav-cta')];
  let scrolled = null;
  const onScroll = () => {
    const s = scrollY > 50;
    if (s !== scrolled) {
      scrolled = s;
      header.classList.toggle('is-scrolled', s);
      pillInner.forEach((a) => a && (a.tabIndex = s ? 0 : -1));
    }
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Dropdowns ---------- */
  const drops = $$('.has-drop');
  const closeAll = (except) => drops.forEach((d) => {
    if (d === except) return;
    d.classList.remove('is-open');
    $('.header__item', d).setAttribute('aria-expanded', 'false');
  });
  const openDrop = (d) => { closeAll(d); d.classList.add('is-open'); $('.header__item', d).setAttribute('aria-expanded', 'true'); };
  const canHover = matchMedia('(hover: hover)').matches;
  drops.forEach((d) => {
    const btn = $('.header__item', d);
    let timer;
    btn.addEventListener('click', (ev) => {
      ev.stopPropagation();
      d.classList.contains('is-open') ? closeAll() : openDrop(d);
    });
    if (canHover) {
      d.addEventListener('mouseenter', () => { clearTimeout(timer); openDrop(d); });
      d.addEventListener('mouseleave', () => { timer = setTimeout(() => closeAll(), 160); });
    }
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('.has-drop')) closeAll(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeAll(); setMenu(false); } });

  /* ---------- Menu mobile ---------- */
  const burger = $('.header__burger');
  const mmenu = $('#mobile-menu');
  mmenu.hidden = false;
  function setMenu(open) {
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  $$('a', mmenu).forEach((a) => a.addEventListener('click', () => setMenu(false)));

  /* ---------- Carrosséis ---------- */
  const carousels = {};
  $$('[data-carousel]').forEach((root) => {
    const name = root.dataset.carousel;
    const prev = $(`[data-prev="${name}"]`);
    const next = $(`[data-next="${name}"]`);
    const track = () => $$('[data-track]', root).find((t) => !t.hidden);
    const step = () => {
      const t = track(); const first = t.children[0];
      const gap = parseFloat(getComputedStyle(t).columnGap) || 16;
      return first.getBoundingClientRect().width + gap;
    };
    const update = () => {
      const t = track(); if (!t) return;
      const max = t.scrollWidth - t.clientWidth - 2;
      if (prev) prev.disabled = t.scrollLeft <= 2;
      if (next) next.disabled = t.scrollLeft >= max;
    };
    prev && prev.addEventListener('click', () => track().scrollBy({ left: -step(), behavior: 'smooth' }));
    next && next.addEventListener('click', () => track().scrollBy({ left: step(), behavior: 'smooth' }));
    $$('[data-track]', root).forEach((t) => t.addEventListener('scroll', update, { passive: true }));
    addEventListener('resize', update);
    update();
    carousels[name] = { update };
  });

  /* ---------- Abas de produtos ---------- */
  const tabs = $$('.tabs__btn');
  const pill = $('.tabs__pill');
  const placePill = () => {
    const a = tabs.find((t) => t.classList.contains('is-active'));
    if (!a || !pill) return;
    pill.style.width = a.offsetWidth + 'px';
    pill.style.transform = `translateX(${a.offsetLeft - 5}px)`;
  };
  tabs.forEach((t) => t.addEventListener('click', () => {
    if (t.classList.contains('is-active')) return;
    tabs.forEach((x) => { const on = x === t; x.classList.toggle('is-active', on); x.setAttribute('aria-selected', String(on)); });
    placePill();
    $$('.products__track').forEach((tr) => {
      const on = tr.id === 'track-' + t.dataset.tab;
      tr.hidden = !on;
      if (on) {
        tr.scrollLeft = 0;
        $$('[data-reveal]', tr).forEach((el) => el.classList.add('is-in'));
        tr.classList.remove('is-swap'); void tr.offsetWidth; tr.classList.add('is-swap');
      }
    });
    carousels.products && carousels.products.update();
  }));
  // cards de empresas já ficam visíveis ao trocar de aba
  $$('#track-empresas .pcard').forEach((c) => c.classList.add('is-in'));
  addEventListener('resize', placePill);
  document.fonts && document.fonts.ready.then(placePill);
  placePill();

  $$('[data-open-drop]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault(); e.stopPropagation();
    if (innerWidth <= 991) { setMenu(true); $$('.mmenu__group')[1].open = true; return; }
    const d = $('#' + a.dataset.openDrop).closest('.has-drop');
    openDrop(d);
  }));

  /* ---------- Marquee contínuo ---------- */
  $$('[data-marquee] .marquee__track').forEach((tr) => {
    [...tr.children].forEach((li) => { const c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true'); tr.appendChild(c); });
  });

  /* ---------- Imprensa: oculta no lançamento (?imprensa=1 para ver) ---------- */
  if (new URLSearchParams(location.search).has('imprensa')) {
    const s = $('#imprensa'); if (s) s.hidden = false;
  }

  /* ---------- Parallax leve na foto do atendimento ---------- */
  const careImg = $('.care__media img');
  const care = $('.care');
  if (careImg && !reduce) {
    let ticking = false;
    const par = () => {
      const r = care.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) {
        const k = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
        careImg.style.transform = `translate3d(0, ${(-8 + k * 10).toFixed(2)}%, 0)`;
      }
      ticking = false;
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(par); } }, { passive: true });
    par();
  }

  /* ---------- CTA fixo no celular ---------- */
  const sticky = $('#sticky-cta');
  const hero = $('.hero');
  const finalSec = $('#quiz');
  const footer = $('.footer');
  let heroOut = false; let endIn = false;
  const setSticky = () => sticky.classList.toggle('is-visible', heroOut && !endIn);
  new IntersectionObserver(([e]) => { heroOut = !e.isIntersecting; setSticky(); }, { threshold: .15 }).observe(hero);
  const endObs = new Set();
  new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? endObs.add(e.target) : endObs.delete(e.target)));
    endIn = endObs.size > 0; setSticky();
  }, { threshold: .2 }).observe(finalSec);
  // o rodapé tem os botões, então o CTA fixo some lá também
  new IntersectionObserver(([e]) => { e.isIntersecting ? endObs.add(footer) : endObs.delete(footer); endIn = endObs.size > 0; setSticky(); }, { threshold: .05 }).observe(footer);
})();
