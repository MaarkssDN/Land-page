# Onda 02 · shape, layout, typeset, colorize, bolder

Data: 2026-12-12 · Branch: `claude/project-thread-na4l8o` · Brief: `02-SHAPE-BRIEF.md`

## O que mudou

- **Página reescrita** (`birthhub360/BirthHub360_Landing.html`) sobre `tokens/birthhub360.css` + `n1-neon.css` (intocados) + novos `landing.css` e `landing.js`. Sem Tailwind CDN, sem `lucide@latest`: ícones num sprite SVG local no traço do Lucide.
- **shape/layout:** cada seção ganhou estrutura própria em vez do cartão repetido:
  Problema em linhas com régua; Plataforma em camadas; Pilares numa grade com régua (código P01–P08, "Foco" em `dl`); Fluxo em linha do tempo (vertical no celular, 5 colunas no desktop); IA e Cockpit em split com placa escura; Automação em regras; Performance em leituras; Previsibilidade em princípios numerados (a sequência importa); Ecossistema numa tabela real (`caption`, `th scope`), empilhada no celular; CTA numa faixa escura nos dois temas.
- **Rótulo de seção** sai de cima do título (eyebrow banida) para a margem esquerda ao lado do título (≥960px) ou abaixo da introdução.
- **typeset:** Sora/Inter/Plex Mono locais; escala real medida no navegador: corpo 16px → h3 23px → h2 50px → h1 (hero N1) até 110px.
- **colorize:** tintas por papel (`--lp-ink-*`) por tema; ação rosa `#D91B7C` (claro, texto branco) / `#FF2D9B` (escuro, texto `#0D0D0D`). Placas escuras usam tintas neon nos dois temas (corrige o ciano `#0472AB` sobre fundo escuro que vinha de `n1-neon.css`). Texto secundário do tema claro sobe para `#475569` só na landing (o token dá 4,4:1).
- **bolder:** hero com o título N1 e a demonstração lado a lado; CTA final em faixa própria.
- **Hierarquia de títulos:** h1 → h2 → h3 sem saltos; os "h2/h3" internos da demonstração viraram texto com o mesmo visual.
- **Tema:** claro/escuro pelo sistema, botão no header, escolha salva em `localStorage` (`bh360-theme`) e aplicada antes da pintura.
- **Logo:** SVG oficial `logos/birthhub360-icone.svg` no lugar do SVG embutido com gradiente fora da paleta.
- Removido como decoração: pontos pulsantes, glifos Unicode e o hover "CONECTADO →" dos pilares. Nenhum texto de conteúdo removido; textos mantidos literalmente (correção de "CRM´S" fica para a Onda 03, clarify).

## Testes rodados

| Verificação | Resultado |
|---|---|
| `impeccable detect --json` | 66 → 22 achados. Contraste 18 → 0, nested-cards 2 → 0, skipped-heading/gradient-text/pulsing-dot/dark-glow/codex-grid 0 |
| Restantes do detector | 19 `cramped-padding` e `flat-type-hierarchy`: falso positivo do detector estático (não resolve `var()`/`clamp()`); medido no navegador: `.lp-section` 128px, linhas 32px, escala 16/23/50px. `wide-tracking` vem de `.data-label` em `n1-neon.css` (fora do escopo, intocado). `ai-color-palette`: o violeta é cor da identidade |
| Contraste real (script no Chromium, 2 temas) | sem falhas de texto opaco; o que sobra são selos com fundo translúcido sobre placa escura, que o script não compõe (neon sobre placa: ≥ 8:1) |
| Overflow horizontal 1440/768/390 × claro/escuro | 0 em todos |
| Erros de página / requisições falhas | nenhum |
| Funcional | tema troca, salva e persiste após recarregar; "Reproduzir sequência" anima; modal abre, fecha, envio mostra o aviso simulado e fecha; todas as âncoras existem; IDs de seção preservados |
| Recursos externos | nenhum (só `landing.js` e o logo local) |

## Pendências para as próximas ondas

- Menu no celular/tablet (nav só aparece ≥1400px; antes era ≥1280px e sem menu algum) → Onda 03 adapt.
- Copy "CRM´S" e frases quebradas → Onda 03 clarify.
- Modal: `<dialog>`, foco, Esc e mensagem inline no lugar do `alert()` → Onda 04 harden.

## Evidências

`evidencias/onda02/`: `depois-{desktop,tablet,mobile}-{light,dark}.png` (comparar com `evidencias/antes/`), `sec-{light,dark}-<seção>.jpg`, modal e rodapé, `detect-depois.json`.
