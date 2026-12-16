// Movimento inspirado no site da Spark Advisors (sparkadvisors.com), só nas versões editoriais (/ e /v2).
// Cada efeito tem um número (M1 a M10), igual em src/styles/movimento.css e em docs/movimento.md.
// Para tirar um efeito, apague o bloco dele aqui e no CSS. Para tirar todos, apague a linha
// `import '../../scripts/movimento'` e o import de movimento.css em components/editorial/Pagina.astro.
// Com "reduzir movimento" ligado no sistema, nada daqui roda.
import Lenis from 'lenis';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];

if (!reduce) {
  document.documentElement.classList.add('mv');

  // M1 · Rolagem suave (Lenis, mesma curva e duração da Spark). Só na roda do mouse e no trackpad; no toque é a nativa.
  const header = () => document.querySelector<HTMLElement>('.header')?.offsetHeight ?? 80;
  const lenis = new Lenis({
    duration: 1,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    autoRaf: true,
    anchors: { offset: -header() },
    // menus e listas que rolam por dentro continuam com a rolagem deles
    prevent: (node) => !!node.closest?.('.mpanel, .mmenu, .search, [data-lenis-prevent]'),
  });
  // menu aberto trava a página (main.js); a rolagem suave para junto
  new MutationObserver(() => (document.body.classList.contains('menu-open') ? lenis.stop() : lenis.start()))
    .observe(document.body, { attributes: true, attributeFilter: ['class'] });

  // M2 e M3 · Texto entra palavra por palavra, subindo por trás de uma máscara (SplitType + GSAP na Spark).
  const split = (el: HTMLElement) => {
    let i = 0;
    const walk = (node: Node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === Node.TEXT_NODE) {
          const parts = n.textContent!.split(/(\s+)/);
          const frag = document.createDocumentFragment();
          parts.forEach((p) => {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.append(p); return; }
            const w = document.createElement('span'); w.className = 'mv-w';
            const inner = document.createElement('span'); inner.textContent = p; inner.style.setProperty('--i', String(i++));
            w.append(inner); frag.append(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === Node.ELEMENT_NODE) walk(n);
      });
    };
    walk(el);
    el.classList.add('mv-split');
  };

  // M2 · Abertura: título palavra por palavra, depois o texto e o botão sobem; a foto assenta (de 115% para 100%).
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  if (hero) {
    const title = hero.querySelector<HTMLElement>('.ed-open__title');
    if (title) split(title);
    hero.classList.add('mv-hero');
    requestAnimationFrame(() => requestAnimationFrame(() => hero.classList.add('is-in')));
  }

  // M3 · Títulos das seções entram palavra por palavra quando chegam a 70% da tela; voltam ao estado inicial se a pessoa rolar para cima.
  const titles = $$('.ed-h1, .ed-call__title, .ed-final__title');
  titles.forEach(split);
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) e.target.classList.add('is-in');
    else if (e.boundingClientRect.top > 0) e.target.classList.remove('is-in');
  }), { rootMargin: '0px 0px -30% 0px' });
  titles.forEach((t) => io.observe(t));

  // M4 · Seletor "Para você | Para a sua empresa": a pílula desliza, os painéis correm de lado e os cards entram em cascata.
  $$('.ed-switch').forEach((sw) => {
    const root = sw.closest<HTMLElement>('[data-tabs]')!;
    const panels = $$('.ed-cards', root);
    const tabs = $$<HTMLButtonElement>('[role="tab"]', sw);
    const pill = document.createElement('span'); pill.className = 'mv-pill'; pill.setAttribute('aria-hidden', 'true');
    pill.style.setProperty('--n', String(tabs.length));
    sw.prepend(pill);
    const view = document.createElement('div'); view.className = 'mv-view';
    const track = document.createElement('div'); track.className = 'mv-track';
    panels[0].before(view); view.append(track); track.append(...panels);
    root.classList.add('mv-tabs');
    let atual = Math.max(0, tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true'));
    const place = (n: number) => {
      sw.style.setProperty('--on', String(n));
      track.style.setProperty('--on', String(n));
      panels.forEach((p, i) => { p.inert = i !== n; });
    };
    place(atual);
    root.addEventListener('abas:troca', ((e: CustomEvent<{ para: number }>) => {
      const para = e.detail.para;
      if (para === atual) return;
      const dir = para > atual ? 1 : -1;
      panels[atual].animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: 'forwards' });
      panels[para].animate([{ opacity: 0 }, { opacity: 1 }], { duration: 1550, delay: 400, easing: 'cubic-bezier(.16, 1, .3, 1)', fill: 'backwards' });
      $$('.ed-cards__cell, .ed-card--more', panels[para]).forEach((c, k) => c.animate(
        [{ transform: `translateX(${dir * 64}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }],
        { duration: 1500, delay: k * 50, easing: 'cubic-bezier(.77, 0, .175, 1)', fill: 'backwards' },
      ));
      atual = para;
      place(para);
    }) as EventListener);
  });

  // M5 · Botões: no hover o texto rola para cima e uma cópia entra por baixo; ao clicar, o botão aperta (95%).
  $$('.btn').forEach((b) => {
    const label = b.querySelector(':scope > span');
    if (!label) return;
    const text = label.textContent!;
    label.className = 'mv-roll';
    label.innerHTML = '';
    const a = document.createElement('span'); a.textContent = text;
    const c = document.createElement('span'); c.textContent = text; c.setAttribute('aria-hidden', 'true');
    label.append(a, c);
    // como na Spark, o efeito fica ao menos 0,4 s, para não tremer quando o mouse só passa
    let t = 0;
    b.addEventListener('mouseenter', () => { b.classList.add('is-hover'); clearTimeout(t); t = window.setTimeout(() => { if (!b.matches(':hover')) b.classList.remove('is-hover'); }, 400); });
    b.addEventListener('mouseleave', () => { clearTimeout(t); t = window.setTimeout(() => { if (!b.matches(':hover')) b.classList.remove('is-hover'); }, 400); });
  });

  // M6 · Setas: um círculo preenchido entra pela esquerda trazendo a seta, e a seta antiga sai pela direita.
  $$('.ed-arrows button').forEach((b) => {
    const svg = b.querySelector('svg');
    if (!svg) return;
    const wrap = document.createElement('span'); wrap.className = 'mv-arw';
    const a = document.createElement('span'); a.className = 'mv-arw__a'; a.append(svg.cloneNode(true));
    const c = document.createElement('span'); c.className = 'mv-arw__b'; c.append(svg.cloneNode(true));
    wrap.append(a, c);
    svg.replaceWith(wrap);
  });

  // M7 · Depoimentos: o novo depoimento entra deslizando do lado para onde a pessoa andou (como o carrossel da Spark).
  $$('.ed-testi [data-tabs]').forEach((root) => {
    const panels = $$('.ed-dep', root);
    let atual = panels.findIndex((p) => !p.hidden);
    root.addEventListener('abas:troca', ((e: CustomEvent<{ para: number }>) => {
      const para = e.detail.para;
      if (para === atual) return;
      const dir = para > atual ? 1 : -1;
      [...panels[para].children].forEach((el, k) => (el as HTMLElement).animate(
        [{ transform: `translateX(${dir * 48}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }],
        { duration: 700, delay: k * 80, easing: 'cubic-bezier(.16, 1, .3, 1)', fill: 'backwards' },
      ));
      atual = para;
    }) as EventListener);
  });

  // M9 · Fotos grandes com paralaxe: a foto anda e diminui um pouco dentro da moldura conforme a rolagem.
  const fotos = $$('.ed-steps__photo, .ed-care__photo');
  if (fotos.length) {
    fotos.forEach((f) => f.classList.add('mv-plx'));
    let queued = false;
    const update = () => {
      queued = false;
      const vh = innerHeight;
      fotos.forEach((f) => {
        const r = f.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) return;
        const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
        f.style.setProperty('--p', p.toFixed(4));
      });
    };
    const ask = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    update();
  }

  // M10 · Cards sobem meio rem no hover: só CSS (movimento.css).
}
