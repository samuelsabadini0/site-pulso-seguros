# Movimento inspirado na Spark Advisors

Animações e microinterações levantadas no site da Spark (sparkadvisors.com) e aplicadas nas versões editoriais da Home: a V1 em `/` e a V2 em `/v2`. A `/luiza` não recebe nenhuma delas.

Todo o código fica em dois arquivos, com o mesmo número em cada efeito:

- `src/styles/movimento.css`
- `src/scripts/movimento.ts`

Para tirar **um** efeito, apague o bloco com o número dele nos dois arquivos. Para tirar **todos**, apague as duas linhas que importam esses arquivos em `src/components/editorial/Pagina.astro` e, se quiser, remova o pacote `lenis` do `package.json`.

Quem tem "reduzir movimento" ligado no sistema não vê nenhum desses efeitos.

## O que a Spark usa

GSAP com ScrollTrigger (animações e gatilhos de rolagem), SplitType (quebra o texto em linhas, palavras e letras), Lenis (rolagem suave), Swiper (carrossel), Barba (transição entre páginas) e interações do Webflow.

## Aplicados na Pulso

| # | Efeito | Como é na Spark | Onde ficou na Pulso |
|---|---|---|---|
| M1 | Rolagem suave | Lenis, 1 s, curva exponencial, só na roda do mouse e no trackpad | Página inteira. No celular a rolagem continua a nativa. Para quando o menu abre. |
| M2 | Abertura | O texto e o botão sobem logo depois do título; a foto assenta, de 115% para 100% | Abertura: texto, botão "Cotar seguro" e a foto da máscara. O título mantém a entrada que já tinha (sobe inteiro). |
| M4 | Seletor de abas | A pílula escura desliza até a aba escolhida (1,25 s); os painéis correm de lado; o painel que sai some e os cards do novo entram em cascata, vindo do lado da troca | Seletor "Para você / Para a sua empresa", em Seguros. |
| M5 | Botões | No hover o texto rola para cima e uma cópia entra por baixo (fica ao menos 0,4 s, para não tremer); ao clicar, o botão aperta para 95% | Todos os botões em cápsula: "Cotar seguro" (cabeçalho, abertura, chamada coral, fechamento e barra fixa do celular) e "Fale com o nosso time" (chamada coral e fechamento). |
| M6 | Setas | Um círculo preenchido entra pela esquerda trazendo a seta, a seta antiga sai pela direita e cresce para 110% | Setas anterior e próximo dos Depoimentos. |
| M7 | Lista de depoimentos | Nomes com 20% de opacidade, 40% no hover e 100% no escolhido; o depoimento troca deslizando | Depoimentos: os nomes usam as opacidades da Spark e o novo depoimento entra deslizando do lado para onde a pessoa andou. |
| M8 | Links do menu | Sublinhado que cresce da esquerda para a direita | Links do cabeçalho: "Para você", "Para empresas", "Blog" e "Sobre a Pulso". |
| M9 | Paralaxe nas fotos | A foto anda e diminui um pouco dentro da moldura conforme a rolagem | Fotos grandes de Passos (carro) e Atendimento (telefone). |
| M10 | Cards que sobem | O card sobe meio rem no hover (só com mouse) | Cards de Seguros e os cards "Cliente desde" e "Com a Pulso há" dos Depoimentos. |
| M11 | Foto que abre da elipse | Só na V2. A foto começa recortada numa elipse (mais ou menos metade dela) e abre até a tela cheia conforme sobe, até encostar no menu | Foto dos Passos (elipse presa à direita) e foto do Atendimento (presa à esquerda). CSS em editorial.css ("V2: as fotos grandes começam numa elipse"), script em Pagina.astro ("V2: a elipse das fotos grandes"). |

## Da Spark, mas não aplicados

| Efeito | Por quê |
|---|---|
| Transição entre páginas (Barba) e tela de carregamento | O site é uma página só. |
| Cursor "Drag" que segue o mouse no carrossel de depoimentos | Os depoimentos da Pulso não são arrastáveis; trocam por clique e pelas setas. |
| Depoimentos que andam de lado com a rolagem | Combina com o carrossel arrastável da Spark, não com a lista de nomes da Pulso. |
| Cards da abertura e cards de números em loop contínuo | São ilustrações do produto da Spark; a Pulso não tem um equivalente. |
| Barra de abas fixa que some na rolagem e menu de âncoras que recolhe | A Pulso não tem esses componentes. |
| Títulos entrando palavra por palavra (era o M3) e o título da abertura palavra por palavra | Aplicados e retirados a pedido em 16/12: a quebra em palavras desmontava o título dos Diferenciais. O título do Atendimento continua com o efeito próprio dele, de acender palavra por palavra com a rolagem. |
| Letras que aparecem uma a uma dentro de cada palavra | Pesaria muito nos títulos grandes. |
