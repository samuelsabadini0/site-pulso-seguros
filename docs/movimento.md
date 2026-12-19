# Movimento inspirado na Spark Advisors

Animações e microinterações levantadas no site da Spark (sparkadvisors.com) e aplicadas na Home editorial, em `/`. A V2 saiu no retorno da Luiza (dez/2026). A `/luiza` não recebe nenhuma delas.

Todo o código fica em dois arquivos, com o mesmo número em cada efeito:

- `src/styles/movimento.css`
- `src/scripts/movimento.ts`

Para tirar **um** efeito, apague o bloco com o número dele nos dois arquivos. Para tirar **todos**, apague as duas linhas que importam esses arquivos em `src/components/editorial/Pagina.astro`.

Quem tem "reduzir movimento" ligado no sistema não vê nenhum desses efeitos.

## O que a Spark usa

GSAP com ScrollTrigger (animações e gatilhos de rolagem), SplitType (quebra o texto em linhas, palavras e letras), Lenis (rolagem suave), Swiper (carrossel), Barba (transição entre páginas) e interações do Webflow.

## Aplicados na Pulso

| # | Efeito | Como é na Spark | Onde ficou na Pulso |
|---|---|---|---|
| M2 | Abertura | O texto e o botão sobem logo depois do título; a foto assenta, de 115% para 100% | Abertura: texto, botão "Cotar seguro" e a foto da máscara. O título mantém a entrada que já tinha (sobe inteiro). |
| M5 | Botões | No hover o texto rola para cima e uma cópia entra por baixo (fica ao menos 0,4 s, para não tremer); ao clicar, o botão aperta para 95% | Todos os botões em cápsula: "Cotar seguro" (cabeçalho, abertura, chamada coral, fechamento e barra fixa do celular) e "Fale com o nosso time" (chamada coral e fechamento). |
| M6 | Setas | Um círculo preenchido entra pela esquerda trazendo a seta, a seta antiga sai pela direita e cresce para 110% | Setas anterior e próximo dos Depoimentos. |
| M7 | Lista de depoimentos | Nomes com 20% de opacidade, 40% no hover e 100% no escolhido; o depoimento troca deslizando | Depoimentos: os nomes usam as opacidades da Spark e o novo depoimento entra deslizando do lado para onde a pessoa andou. |
| M8 | Links do menu | Sublinhado que cresce da esquerda para a direita | Links do cabeçalho: "Para você", "Para empresas", "Blog" e "Sobre a Pulso". |

## Tirados no retorno da Luiza

- **M1, rolagem suave (Lenis):** desligada, a rolagem é a nativa do navegador. O pacote `lenis` saiu do projeto.
- **M4, seletor de abas:** Seguros não tem mais abas.
- **M9, paralaxe nas fotos** e **M11, foto que abre da elipse:** a foto do Passos é estática e o Atendimento não tem foto.
- **M10, cards que sobem:** os cards de Seguros agora crescem na largura e ficam coral no hover ou no foco, um de cada vez.
- Nenhuma seção segura a rolagem (a Chamada e o Atendimento não pausam mais).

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
