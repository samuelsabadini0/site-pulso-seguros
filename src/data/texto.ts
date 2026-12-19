// Regra da marca: nenhum título ou frase termina com uma palavra sozinha na última linha.
// O text-wrap: balance/pretty não funciona em todo navegador (iPhones mais antigos), então
// as duas últimas palavras ficam presas por um espaço que não quebra.
export const amarra = (s: string) => s.replace(/ ([^ ]+)$/, '\u00A0$1');
