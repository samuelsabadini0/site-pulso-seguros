// Microanimações inspiradas no site da Spark Advisors (sparkadvisors.com), só na Home editorial.
// Cada efeito tem um número, igual em src/styles/movimento.css e em docs/movimento.md.
// Calibradas no retorno de 18/12: menos efeitos ao mesmo tempo (saíram M1, M4, M9, M10 e M11; o M3 já tinha saído).
// Para tirar um efeito, apague o bloco dele aqui e no CSS. Para tirar todos, apague a linha
// `import '../../scripts/movimento'` e o import de movimento.css em components/editorial/Pagina.astro.
// Com "reduzir movimento" ligado no sistema, nada daqui roda.

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];

if (!reduce) {
  document.documentElement.classList.add('mv');

  // M2 · Abertura: o texto e o botão sobem e a foto assenta (de 115% para 100%). O título fica com a entrada própria dele.
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  if (hero) {
    hero.classList.add('mv-hero');
    requestAnimationFrame(() => requestAnimationFrame(() => hero.classList.add('is-in')));
  }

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

}
