---
name: Birth Hub 360°
description: Sistema operacional comercial. Dados que conectam, inteligência que decide, execução que acontece.
colors:
  neon-cyan: "#00D4FF"
  neon-iris: "#8B7DFF"
  neon-gold: "#FFC107"
  neon-pink: "#FF2D9B"
  ink-cyan-light: "#0369A1"
  ink-iris-light: "#5A4BD6"
  ink-gold-light: "#A16207"
  ink-pink-light: "#BE185D"
  ink-ok-dark: "#4ADE80"
  ink-ok-light: "#15803D"
  ink-danger-dark: "#F87171"
  ink-danger-light: "#B91C1C"
  action-light: "#D91B7C"
  action-hover-dark: "#FF4FAE"
  action-hover-light: "#C0166D"
  bg-dark: "#0D0D0D"
  surface-dark: "#14141A"
  text-dark: "#F8F9FF"
  muted-dark: "#A1A1B5"
  bg-light: "#F4F7FB"
  surface-light: "#FFFFFF"
  text-light: "#0F172A"
  secondary-light: "#475569"
  plate: "#10131E"
  plate-2: "#151928"
  plate-line: "#252A40"
  plate-ink: "#F2F5FF"
  plate-ink-2: "#C8D0EE"
  plate-ink-3: "#A6B1D8"
  cta-band: "#0B0D16"
  plate-border: "#333954"
  plate-border-top: "#178EB2"
  plate-border-strong: "#4E5675"
  plate-rule: "#2B3454"
  plate-cyan-soft: "#8FE9FF"
  plate-iris-soft: "#C7BEFF"
  plate-gold-soft: "#FFD666"
typography:
  display:
    fontFamily: "Sora, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(34px, 4.6vw, 64px)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Sora, system-ui, -apple-system, sans-serif"
    fontSize: "20px"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  lede:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(17px, 1.35vw, 20px)"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontSize: "12px"
    fontWeight: 500
    letterSpacing: "0.14em"
rounded:
  control: "12px"
  card: "16px"
  modal: "20px"
  pill: "9999px"
  n1-stage: "18px"
  n1-control: "9px"
spacing:
  s1: "4px"
  s2: "8px"
  s3: "12px"
  s4: "16px"
  s5: "24px"
  s6: "32px"
  s7: "48px"
  s8: "64px"
  s9: "96px"
  s10: "128px"
components:
  button-primary:
    backgroundColor: "{colors.neon-pink}"
    textColor: "{colors.bg-dark}"
    rounded: "{rounded.pill}"
    height: "52px"
    padding: "0 24px"
  button-primary-hover:
    backgroundColor: "{colors.action-hover-dark}"
  button-primary-light:
    backgroundColor: "{colors.action-light}"
    textColor: "{colors.surface-light}"
    rounded: "{rounded.pill}"
  button-primary-light-hover:
    backgroundColor: "{colors.action-hover-light}"
  icon-button:
    rounded: "{rounded.control}"
    size: "44px"
  plate:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.plate-ink-2}"
    rounded: "{rounded.modal}"
  input:
    rounded: "{rounded.control}"
    height: "50px"
    padding: "0 16px"
  dialog:
    rounded: "{rounded.modal}"
    width: "min(440px, calc(100vw - 32px))"
---

# Birth Hub 360° — Design System

## Overview

**Creative North Star: "Neon Editorial Cinematic"**

Neon Editorial Cinematic: uma capa editorial escura ou clara onde a tipografia monumental carrega a proposta e o neon oficial funciona como tinta de precisão, não como névoa.

A landing (`birthhub360/BirthHub360_Landing.html`, `landing.css`, `landing.js`) é a primeira superfície completa deste mundo nos dois temas. Ela organiza o conteúdo como uma publicação: rótulo na margem esquerda, título ao lado, texto e listas em fios (hairlines), e placas escuras só onde o produto aparece. Tokens base em `birthhub360/tokens/birthhub360.css`; papéis e componentes da landing em `birthhub360/landing.css` (inventário no topo do arquivo).

**Key Characteristics:**
- Tipografia monumental em Sora; corpo em Inter; dados e códigos em IBM Plex Mono.
- Neon como tinta de título e acento por papel, nunca como fundo difuso.
- Fios e grades de linha no lugar de cards; placa escura reservada à demonstração do produto.
- Um único momento de movimento autoral (o replay do hero).
- Tema claro e escuro com a mesma estrutura; o claro troca as tintas por variantes escurecidas que passam AA.

## Colors

- Ciano `#00D4FF`: dados, conexão, telemetria.
- Íris `#8B7DFF`: inteligência, copiloto, foco.
- Dourado `#FFC107`: execução, assinatura, alerta de simulação.
- Rosa `#FF2D9B`: conversão e ação primária.
- Dark BG `#0D0D0D`; Light BG `#F4F7FB`; superfícies elevadas em `#10131E`/`#12151F` no dark e `#FFFFFF`/`#EFF4FB` no light.

### Tintas por papel (landing)

Cada bloco de conteúdo recebe um acento pelo atributo `data-ink` (`cyan`, `iris`, `gold`, `pink`, `ok`, `danger`), que define `--accent`. No escuro, a tinta é o neon puro (`ok` `#4ADE80`, `danger` `#F87171`). No claro, a landing usa variantes escurecidas, todas ≥ 4.5:1 sobre `#F4F7FB` e `#FFFFFF`: ciano `#0369A1`, íris `#5A4BD6`, dourado `#A16207`, rosa `#BE185D`, ok `#15803D`, perigo `#B91C1C`. Ação primária: `#FF2D9B` com texto `#0D0D0D` no escuro; `#D91B7C` com texto `#FFFFFF` no claro.

Dentro da placa: borda `#333954` com topo `#178EB2` (ciano 55% misturado à borda), divisórias `#2B3454`, borda forte `#4E5675`, e tintas suaves `#8FE9FF`, `#C7BEFF` e `#FFD666` para as etiquetas da headline N1 e os selos da CTA. Esses valores vêm da demonstração N1 (`n1-neon.css`).

### Named Rules

**The Plate Ink Rule.** Placas e a banda de CTA são escuras nos dois temas, então dentro delas as tintas voltam ao neon (`html.light .lp-plate`, `.n1-plate`, `.lp-cta`). Nunca usar a tinta escurecida do tema claro sobre placa escura.

**The Role Accent Rule.** Cor de acento sempre vem de `data-ink`; o acento padrão de um componente é só o valor de partida. O seletor de papel tem especificidade `.lp [data-ink]` para vencer padrões como `.lp-rows li`.

## Typography

- Sora: títulos, palavras monumentais e CTAs.
- Inter: texto, navegação e corpo.
- IBM Plex Mono: indicadores técnicos, códigos de módulos, telemetria e notas de simulação.

Todas as fontes são locais em `assets/fonts/` (sem CDN). Plex Mono é servida em woff2 com subconjunto latino (`ibm-plex-mono-{400,500,600}-latin.woff2`, ≈16 KB cada); as regras ficam em `landing.css` e substituem os TTF de `n1-neon.css` na landing.

### Hierarchy
- **Display** (700, `clamp(34px, 4.6vw, 64px)`, 1.04, `-.04em`): títulos de seção e da banda de CTA. O hero usa a headline N1 de `n1-neon.css`.
- **Headline** (600, 20px, 1.3, `-.02em`): títulos de item (princípios, papéis, regras).
- **Body** (400, 16px, 1.6): texto corrido, largura máxima perto de 60ch.
- **Lede** (400, `clamp(17px, 1.35vw, 20px)`, 1.6): abertura do hero, máx. 58ch.
- **Label** (Plex Mono 500, 12px, `.14em`, caixa alta): códigos de pilar, chaves de leitura, rótulos de coluna.

### Named Rules

**The Margin Label Rule.** O rótulo da seção fica na coluna da margem, ao lado do título, nunca acima dele como eyebrow.

## Layout

- Container: `max-width: 1240px` mais gutter `clamp(20px, 5vw, 56px)` (`.lp-wrap`).
- Seções: `padding-block: clamp(72px, 9vw, 128px)`, separadas por fio de 1px.
- Escala de espaço `--lp-s1` a `--lp-s10` (4 → 128px), ver frontmatter.
- Cabeçalho fixo de 72px; navegação completa a partir de 1400px, menu em painel abaixo disso.
- Split (IA, Cockpit): duas colunas a partir de 1024px; a placa fica fixa ao rolar (`position: sticky; top: 104px`) enquanto o texto ao lado corre.
- Grades de conteúdo usam `repeat(auto-fit, minmax(...))` e fios, não cards de tamanho igual.
- Sem overflow horizontal em 390, 768/1024 e 1440px.

### Composition

- Hero Persuade em duas colunas: editorial à esquerda, demonstração do produto à direita.
- O produto aparece como Centro de Comando rotulado (`Simulação`, `Interface ilustrativa · dados simulados`).
- Hairlines e faixas arquitetônicas organizam o painel; evitar cards dentro de cards.
- Light mode usa uma capa editorial escura para preservar a intensidade neon sem neon sobre papel claro.

## Elevation & Depth

Plano por padrão: profundidade vem de fios, tom de superfície e da placa escura. Sombras só em três lugares: a placa (`0 30px 60px -36px rgba(4, 8, 24, .8)`), o botão primário (sombra tingida da própria cor, que cresce no hover) e o diálogo (`0 40px 80px -30px rgba(4, 8, 24, .55)`, com fundo `rgba(8, 10, 20, .62)` e blur de 3px). O cabeçalho usa blur de fundo só quando o navegador suporta.

## Shapes

Raios do token: controle 12px, card 16px, modal/placa 20px, pílula 9999px. A demonstração N1 (`n1-neon.css`) usa 18px no palco da headline e 9px no botão de replay. Botões de ação são pílulas; botões de ícone e campos usam 12px. Grades de pilares, ficha técnica e tabela de ecossistema não têm raio: são fios retos.

## Components

### Buttons
- **Primário** (`.lp-btn--primary`): pílula, 52px de altura, Sora 600 16px, cor de ação do tema. Hover sobe 1px e a seta avança 3px; foco com anel ciano de 2px.
- **Discreto** (`.lp-btn--quiet`): texto com fio inferior que vira rosa no hover.
- **Ícone** (`.lp-icon-btn`): 44×44px, borda de fio; usado no tema e no menu.

### Navigation
- Cabeçalho com marca oficial (`logos/birthhub360-icone.svg`), 10 âncoras de seção e botão de tema. Abaixo de 1400px, botão de menu com `aria-expanded` abre um painel (1 coluna no celular, grade no tablet) que fecha com Esc, clique fora ou escolha de seção.

### Plate (demonstração)
- Superfície `#10131E` com gradiente sutil, borda `#333954` com topo ciano, raio 20px. Sempre escura. Mostra rótulo de simulação.

### Inputs / Dialog
- Diálogo de acesso é `<dialog>` nativo: foco no e-mail ao abrir, Esc e clique no fundo fecham, foco volta a quem abriu. Campos de 50px com borda forte; foco troca a borda para ciano com halo de 3px; inválido usa a tinta de perigo. A resposta do envio aparece inline numa região `role="status"`.

### Content patterns
`.lp-rows` (problema), `.lp-stack` (camadas), `.lp-pillars` (8 pilares em grade de fios), `.lp-flow` (5 etapas), `.lp-checks`, `.lp-rules`, `.lp-readouts`, `.lp-principles`, `.lp-table` (ecossistema), `.lp-roles` (Cockpit), `.lp-trust` (selos da CTA).

### Motion

- Um momento autoral por viewport: palavras revelam, anel 360° desenha, placa entra e pipeline acende.
- `prefers-reduced-motion` e o botão `Reduzir movimento` desligam toda a coreografia.

Na landing, a sequência do hero roda uma vez quando aparece na tela e pode ser repetida pelo botão "Reproduzir sequência". Com `prefers-reduced-motion: reduce` nada roda sozinho, a rolagem por âncora não é suave e as transições ficam praticamente instantâneas.

## Do's and Don'ts

### Do:
- **Do** usar `bg`/tinta de ação com o texto de ação do tema (`#0D0D0D` no escuro, `#FFFFFF` no claro).
- **Do** dar acento por `data-ink` e manter o rótulo na margem.
- **Do** rotular toda interface de produto como demonstração.
- **Do** manter alvos de toque ≥ 44px e foco visível ≥ 3:1 em todos os fundos.

### Don't:
- **Don't** pôr eyebrow ou pílula acima do título.
- **Don't** usar gradiente em texto, glass decorativo, blobs com blur ou pontos pulsantes.
- **Don't** usar glifos Unicode como ícone; os ícones vêm do sprite SVG.
- **Don't** carregar fonte, ícone ou estilo de CDN.

### Boundaries

- Não inventar métricas, depoimentos, integrações ou resultados comerciais.
- Toda interface de produto é demonstração ilustrativa e deve ser rotulada.
- Respeitar WCAG AA, foco visível, alvos de toque ≥44px e ausência de overflow horizontal.
