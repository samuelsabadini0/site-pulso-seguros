// Confere no código as regras de docs/design-system.md que dá para checar sozinho.
// Não substitui olhar a tela: contraste, elipse, foto e ritmo são conferidos à mão.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const TOKENS = join('src', 'styles', 'tokens.css');
const tokens = readFileSync(TOKENS, 'utf8');
const palette = new Set([...tokens.matchAll(/#[0-9a-f]{6}\b/gi)].map((m) => m[0].toUpperCase()));
const files = readdirSync('src', { recursive: true }).map((f) => join('src', f))
  .filter((f) => /\.(css|astro)$/.test(f) && f !== TOKENS);

const rules = [
  [/font-weight:\s*(\d+|bold\w*|light\w*)/gi, (m) => !['400', '600'].includes(m[1]), 'peso fora de 400 e 600'],
  [/(?:box|text)-shadow:\s*([^;]+)/gi, (m) => m[1].trim() !== 'none', 'sombra'],
  [/drop-shadow\(/gi, () => true, 'sombra'],
  [/backdrop-filter:\s*([^;]+)/gi, (m) => m[1].trim() !== 'none', 'vidro'],
  [/\bblur\((?!0\))/gi, () => true, 'desfoque'],
  [/border-radius:\s*(\d+)px/gi, (m) => +m[1] > 20 && +m[1] !== 999, 'canto acima de 20 px'],
  [/text-transform:\s*uppercase/gi, () => true, 'caixa alta'],
  [/background(?:-color)?:\s*(?:var\(--white\)|white|#fff(?:fff)?)\b/gi, () => true, 'fundo branco puro'],
];

let total = 0;
for (const file of files) {
  // apaga comentários sem mexer na numeração das linhas
  const text = readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->/g, (c) => c.replace(/[^\n]/g, ' '));
  text.split('\n').forEach((line, i) => {
    const report = (msg) => { total++; console.log(`${file}:${i + 1}  ${msg}  →  ${line.trim().slice(0, 90)}`); };
    for (const [re, bad, msg] of rules) for (const m of line.matchAll(re)) if (bad(m)) report(msg);
    for (const m of line.matchAll(/(?<![&\w(])#([0-9a-f]{6}|[0-9a-f]{3})\b(?!-)/gi)) {
      if (/href=["'{`]*$/.test(line.slice(0, m.index))) continue; // âncora, não cor
      if (!palette.has(m[0].toUpperCase())) report(`cor fora da paleta (${m[0]})`);
      else if (file.endsWith('.css')) report(`cor solta (${m[0]}): use o token`);
    }
  });
}
console.log(total ? `\n${total} ponto(s) fora do design system.` : 'Tudo dentro do design system.');
process.exitCode = total ? 1 : 0;
