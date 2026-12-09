/* Pulso Seguros · Home */
(() => {
  const doc = document.documentElement;
  doc.classList.remove('no-js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];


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

  /* ---------- Depoimentos: lista de pessoas + citação ---------- */
  $$('[data-testi]').forEach((root) => {
    const slides = $$('.testi__slide', root);
    const people = $$('.testi__person', root);
    let i = 0;
    const show = (n) => {
      i = (n + slides.length) % slides.length;
      slides.forEach((s, k) => {
        const on = k === i;
        s.classList.toggle('is-active', on);
        on ? s.removeAttribute('aria-hidden') : s.setAttribute('aria-hidden', 'true');
      });
      people.forEach((p, k) => {
        const on = k === i;
        p.classList.toggle('is-active', on);
        p.setAttribute('aria-pressed', String(on));
        // no celular a lista rola na horizontal: traz a pessoa ativa para a vista
        const ul = p.closest('ul');
        if (on && ul.scrollWidth > ul.clientWidth) ul.scrollTo({ left: p.parentElement.offsetLeft - 20, behavior: 'smooth' });
      });
    };
    $('[data-testi-prev]', root).addEventListener('click', () => show(i - 1));
    $('[data-testi-next]', root).addEventListener('click', () => show(i + 1));
    people.forEach((p) => p.addEventListener('click', () => show(+p.dataset.testiGo)));
  });

  /* ---------- Diferenciais: módulos à esquerda, texto e foto à direita ---------- */
  $$('[data-diff]').forEach((root) => {
    const tabsD = $$('[data-diff-go]', root);
    const panels = $$('.diff__panel', root);
    const imgs = $$('[data-diff-img]', root);
    let cur = 0;
    const show = (n) => {
      n = (n + tabsD.length) % tabsD.length;
      if (n === cur) return;
      cur = n;
      tabsD.forEach((t, k) => {
        const on = k === n;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
      });
      panels.forEach((p, k) => { const on = k === n; p.hidden = !on; p.classList.toggle('is-active', on); });
      imgs.forEach((im, k) => im.classList.toggle('is-active', k === n));
    };
    tabsD.forEach((t, k) => {
      t.addEventListener('click', () => show(k));
      t.addEventListener('mouseenter', () => { if (matchMedia('(hover: hover)').matches) show(k); });
      t.addEventListener('keydown', (e) => {
        const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (!d) return;
        e.preventDefault(); show(cur + d); tabsD[cur].focus();
      });
    });
  });

  /* ---------- Abas de produtos ---------- */
  const tabs = $$('.tabs__btn');
  const pill = $('.tabs__pill');
  const placePill = () => {
    const a = tabs.find((t) => t.classList.contains('is-active'));
    if (!a || !pill) return;
    pill.style.width = a.offsetWidth + 'px';
    pill.style.transform = `translateX(${a.offsetLeft}px)`;
  };
  tabs.forEach((t) => t.addEventListener('click', () => {
    if (t.classList.contains('is-active')) return;
    tabs.forEach((x) => { const on = x === t; x.classList.toggle('is-active', on); x.setAttribute('aria-selected', String(on)); });
    placePill();
    $$('.products__track').forEach((tr) => {
      const on = tr.id === 'track-' + t.dataset.tab;
      tr.hidden = !on;
      if (on) {
        tr.classList.remove('is-swap'); void tr.offsetWidth; tr.classList.add('is-swap');
      }
    });
  }));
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

  /* ---------- Voltar ao topo ---------- */
  $$('.footer__totop').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  }));

  /* ---------- WhatsApp flutuante: balão aparece depois de uns segundos ---------- */
  const wa = $('[data-wa]');
  if (wa) {
    const bubble = $('[data-wa-bubble]', wa);
    const badge = $('[data-wa-badge]', wa);
    const KEY = 'pulso-wa-fechado';
    let closed = false;
    try { closed = sessionStorage.getItem(KEY) === '1'; } catch (e) { /* sem storage */ }
    if (closed) badge.hidden = true;
    else setTimeout(() => { bubble.hidden = false; }, 3000);
    $('[data-wa-close]', wa).addEventListener('click', () => {
      bubble.hidden = true; badge.hidden = true;
      try { sessionStorage.setItem(KEY, '1'); } catch (e) { /* sem storage */ }
    });
  }

  /* ---------- CTA fixo no celular ---------- */
  const sticky = $('#sticky-cta');
  const hero = $('.hero');
  const finalSec = $('#quiz');
  const footer = $('.footer');
  let heroOut = false; let endIn = false;
  const setSticky = () => {
    const on = heroOut && !endIn;
    sticky.classList.toggle('is-visible', on);
    doc.classList.toggle('has-sticky', on); // o botão do WhatsApp sobe para não ficar atrás
  };
  new IntersectionObserver(([e]) => { heroOut = !e.isIntersecting; setSticky(); }, { threshold: .15 }).observe(hero);
  const endObs = new Set();
  new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? endObs.add(e.target) : endObs.delete(e.target)));
    endIn = endObs.size > 0; setSticky();
  }, { threshold: .2 }).observe(finalSec);
  // o rodapé tem os botões, então o CTA fixo some lá também
  new IntersectionObserver(([e]) => { e.isIntersecting ? endObs.add(footer) : endObs.delete(footer); endIn = endObs.size > 0; setSticky(); }, { threshold: .05 }).observe(footer);
})();
