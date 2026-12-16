/* Pulso Seguros · Home */
(() => {
  const doc = document.documentElement;
  doc.classList.remove('no-js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  // apaga a busca e devolve a lista inteira
  const clearSearch = (input) => { if (input.value) { input.value = ''; input.dispatchEvent(new Event('input')); } };

  /* ---------- Menu do computador: painel largo com o índice ---------- */
  const triggers = $$('[data-panel]');
  const scrim = $('[data-scrim]');
  let openId = null;
  const setPanel = (id) => {
    if (id !== openId) $$('.mpanel [data-search]').forEach(clearSearch);
    openId = id;
    triggers.forEach((t) => t.setAttribute('aria-expanded', String(t.dataset.panel === id)));
    $$('.mpanel').forEach((p) => p.classList.toggle('is-open', p.id === id));
    scrim.classList.toggle('is-on', !!id);
  };
  let swapped = -1e4;
  triggers.forEach((t) => {
    t.addEventListener('click', (e) => {
      e.stopPropagation();
      if (performance.now() - swapped < 500) return; // o mouse já trocou de painel: o clique não pode fechar
      setPanel(openId === t.dataset.panel ? null : t.dataset.panel);
      // só quem abre pelo teclado recebe o foco, e na lista; com o mouse, nada disputa a primeira leitura
      if (openId && e.detail === 0) setTimeout(() => $(`#${openId} [data-lists] a`)?.focus({ preventScroll: true }), 50);
    });
    // com um painel aberto, passar o mouse no outro item troca
    t.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse' || !openId || openId === t.dataset.panel) return;
      swapped = performance.now();
      setPanel(t.dataset.panel);
    });
  });
  document.addEventListener('focusin', (e) => { if (openId && !e.target.closest('.mpanel, [data-panel]')) setPanel(null); });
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
    else {
      burger.focus({ preventScroll: true });
      setMenuSearch(false);
      groups.forEach((d) => { d.open = false; });
      menuScroll.scrollTop = 0;
    }
  }
  // busca atrás do ícone, no topo do menu
  const menuScroll = $('[data-menu-scroll]', mmenu);
  const searchBtn = $('[data-search-toggle]', mmenu);
  const searchRow = $('#mmenu-busca');
  function setMenuSearch(on) {
    searchRow.hidden = !on;
    searchBtn.setAttribute('aria-expanded', String(on));
    const input = $('[data-search]', searchRow);
    if (on) input.focus(); else clearSearch(input);
  }
  searchBtn.addEventListener('click', () => setMenuSearch(searchRow.hidden));
  // um grupo aberto por vez, com o título dele no topo
  const groups = $$('.mmenu__group', mmenu);
  groups.forEach((d) => d.addEventListener('toggle', () => {
    if (!d.open) return;
    groups.forEach((o) => { if (o !== d) o.open = false; });
    menuScroll.scrollTop += d.getBoundingClientRect().top - menuScroll.getBoundingClientRect().top;
  }));
  // o foco não sai do menu enquanto ele está aberto
  mmenu.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const f = $$('a, button, input, summary', mmenu).filter((x) => x.getClientRects().length);
    const [edge, other] = e.shiftKey ? [f[0], f[f.length - 1]] : [f[f.length - 1], f[0]];
    if (document.activeElement === edge) { e.preventDefault(); other.focus(); }
  });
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
    const lists = $('[data-lists]', scope);
    const results = $('[data-results]', scope);
    const list = $('.results__list', results);
    const empty = $('[data-search-empty]', results);
    const help = $('.mpanel__side .mpanel__help', scope);
    const items = $$('[data-search-item]', results);
    input.addEventListener('input', () => {
      const q = norm(input.value.trim());
      let shown = 0;
      items.forEach((a) => { const on = norm(a.dataset.searchItem).includes(q); a.parentElement.hidden = !on; shown += on; });
      lists.classList.toggle('is-off', !!q);
      results.hidden = !q;
      list.hidden = !shown;
      empty.hidden = shown > 0;
      if (help) help.style.visibility = q && !shown ? 'hidden' : ''; // a mesma linha aparece maior no lugar da lista
    });
    // Enter abre o primeiro resultado
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && input.value.trim()) { e.preventDefault(); $('li:not([hidden]) a', list)?.click(); }
    });
  });

  /* ---------- Rodapé: no celular, as listas começam fechadas ---------- */
  const small = matchMedia('(max-width: 760px)');
  const setFoot = () => $$('[data-foot]').forEach((d) => { d.open = !small.matches; $('summary', d).tabIndex = small.matches ? 0 : -1; });
  small.addEventListener('change', setFoot);
  setFoot();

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

  /* ---------- Cotar seguro fixo no celular ---------- */
  const sticky = $('#sticky-cta');
  const hero = $('.hero, [data-hero]');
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
