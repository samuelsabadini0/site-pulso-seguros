/* Pulso Seguros · Home */
(() => {
  const doc = document.documentElement;
  doc.classList.remove('no-js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------- Menu do computador: painel largo com o índice ---------- */
  const triggers = $$('[data-panel]');
  const scrim = $('[data-scrim]');
  let openId = null;
  const setPanel = (id) => {
    openId = id;
    triggers.forEach((t) => t.setAttribute('aria-expanded', String(t.dataset.panel === id)));
    $$('.mpanel').forEach((p) => p.classList.toggle('is-open', p.id === id));
    scrim.classList.toggle('is-on', !!id);
  };
  triggers.forEach((t) => t.addEventListener('click', (e) => {
    e.stopPropagation();
    setPanel(openId === t.dataset.panel ? null : t.dataset.panel);
    if (openId) setTimeout(() => $(`#${openId} [data-search]`)?.focus({ preventScroll: true }), 50);
  }));
  scrim.addEventListener('click', () => setPanel(null));
  document.addEventListener('click', (e) => { if (openId && !e.target.closest('.mpanel, [data-panel]')) setPanel(null); });
  // fecha ao rolar a página
  let lastY = scrollY;
  addEventListener('scroll', () => { if (openId && Math.abs(scrollY - lastY) > 80) setPanel(null); if (!openId) lastY = scrollY; }, { passive: true });

  /* ---------- Menu do celular: tela cheia ---------- */
  const burger = $('.header__burger');
  const mmenu = $('#mobile-menu');
  mmenu.hidden = false;
  function setMenu(open) {
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) $('[data-menu-close]', mmenu).focus();
    else burger.focus({ preventScroll: true });
  }
  burger.addEventListener('click', () => setMenu(true));
  $('[data-menu-close]', mmenu).addEventListener('click', () => setMenu(false));
  $$('a', mmenu).forEach((a) => a.addEventListener('click', () => setMenu(false)));

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (openId) { const t = $(`[data-panel="${openId}"]`); setPanel(null); t.focus(); }
    if (document.body.classList.contains('menu-open')) setMenu(false);
  });

  /* "Mais seguros": abre o menu */
  $$('[data-open-menu]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault(); e.stopPropagation();
    if (innerWidth <= 991) { setMenu(true); return; }
    setPanel('menu-voce');
  }));

  /* ---------- Busca no índice: filtra enquanto a pessoa digita ---------- */
  const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  $$('[data-search]').forEach((input) => {
    const scope = input.closest('.mpanel, .mmenu');
    const items = $$('[data-search-item]', scope);
    const empty = $('[data-search-empty]', scope);
    const help = $('.mpanel__help', scope);
    input.addEventListener('input', () => {
      const q = norm(input.value.trim());
      let shown = 0;
      items.forEach((a) => { const on = !q || norm(a.dataset.searchItem).includes(q); a.parentElement.hidden = !on; shown += on; });
      if (empty) { empty.hidden = shown > 0; if (help) help.hidden = shown === 0; }
      // no celular, abre os grupos que têm resultado
      if (scope.classList.contains('mmenu')) $$('.mmenu__group', scope).forEach((d) => { d.open = !!q && $$('li:not([hidden])', d).length > 0; });
    });
  });

  /* ---------- Depoimentos: lista de nomes como navegação ---------- */
  $$('[data-testi]').forEach((root) => {
    const tabs = $$('[data-testi-go]', root);
    const quotes = $$('.testi__quote', root);
    const show = (n) => {
      tabs.forEach((t, k) => {
        const on = k === n;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        const ul = t.closest('ul');
        if (on && ul.scrollWidth > ul.clientWidth) ul.scrollTo({ left: t.parentElement.offsetLeft - 20, behavior: reduce ? 'auto' : 'smooth' });
      });
      quotes.forEach((q, k) => { q.hidden = k !== n; q.classList.toggle('is-active', k === n); });
    };
    tabs.forEach((t, k) => {
      t.addEventListener('click', () => show(k));
      t.addEventListener('keydown', (e) => {
        const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (!d) return;
        e.preventDefault();
        const n = (k + d + tabs.length) % tabs.length;
        show(n); tabs[n].focus();
      });
    });
  });

  /* ---------- Carrossel de logos ---------- */
  $$('[data-marquee] .marquee__track').forEach((tr) => {
    [...tr.children].forEach((li) => { const c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true'); tr.appendChild(c); });
  });

  /* ---------- Imprensa: desligada no lançamento (?imprensa=1 para ver) ---------- */
  if (new URLSearchParams(location.search).has('imprensa')) { const s = $('#imprensa'); if (s) s.hidden = false; }

  /* ---------- Voltar ao topo ---------- */
  $$('.footer__totop').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  }));

  /* ---------- Cotar seguro fixo no celular ---------- */
  const sticky = $('#sticky-cta');
  const hero = $('.hero');
  const ends = [$('#fechamento'), $('.footer')];
  let heroOut = false; const endIn = new Set();
  const setSticky = () => sticky.classList.toggle('is-visible', heroOut && endIn.size === 0);
  new IntersectionObserver(([e]) => { heroOut = !e.isIntersecting; setSticky(); }, { threshold: .1 }).observe(hero);
  const endObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? endIn.add(e.target) : endIn.delete(e.target)));
    setSticky();
  }, { threshold: .1 });
  ends.forEach((el) => el && endObs.observe(el));
})();
