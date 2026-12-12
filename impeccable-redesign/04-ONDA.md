# Onda 04 · harden, optimize, extract

Data: 2026-12-12 · Branch: `claude/project-thread-na4l8o`

## O que mudou

- **harden:** o modal de acesso virou `<dialog>` nativo (`showModal()`, com recuo para o atributo `open`): a página por trás fica inerte, o foco vai para o e-mail ao abrir, Esc e clique no fundo fecham, e o foco volta para quem abriu. O `alert()` do envio saiu: a mensagem "Autenticação simulada. No ambiente integrado, isso abre a aplicação autenticada." aparece dentro do diálogo, numa região `role="status"`/`aria-live="polite"`, e o diálogo continua aberto. E-mail inválido marca a borda de perigo (`:user-invalid`) e bloqueia o envio. Textos longos quebram em vez de vazar (`overflow-wrap: break-word`). O login continua simulado, como antes; nenhum dado é enviado.
- **optimize:** IBM Plex Mono passou de 3 TTF (≈134 KB cada, carregados por `n1-neon.css`) para 3 woff2 com subconjunto latino (≈16 KB cada), em `assets/fonts/ibm-plex-mono-{400,500,600}-latin.woff2`. Fonte sob SIL OFL 1.1, que permite o subconjunto. As novas regras `@font-face` ficam em `landing.css`, depois de `n1-neon.css`, então vencem sem editar `n1-neon.css`; os TTF continuam no repositório e deixam de ser baixados pela landing. Peso total da página: ≈662 KB → ≈313 KB (medido no navegador). Todos os 73 caracteres exibidos em fonte mono estão no subconjunto. Nenhuma requisição externa.
- **extract:** `landing.css` foi reorganizado por componente, com um inventário no topo (fundação, ação, shell, hero/placa, seções, fecho, diálogo, movimento). Os blocos que estavam no fim do arquivo por onda (menu, delight, diálogo nativo, placa escura) foram para a seção do componente; regras duplicadas da seta do botão foram unidas. A reorganização não mudou nenhum estilo: comparei os estilos computados de todos os elementos antes e depois, em 3 larguras × 2 temas, com 0 diferenças.

## Componentes da landing

| Grupo | Classes |
|---|---|
| Fundação | `.lp-wrap`, `.lp-icon` (sprite SVG), `.lp-skip`, `.lp-visually-hidden`, `[data-ink]` |
| Ação | `.lp-btn` (`--primary`, `--quiet`, `--sm`), `.lp-icon-btn` |
| Shell | `.lp-header`, `.lp-brand`, `.lp-nav` (`.is-open`), `.lp-menu-btn`, `.lp-theme` |
| Hero | `.lp-hero`, `.lp-lede`, `.lp-specs`, `.lp-plate` |
| Seções | `.lp-section` e os padrões `.lp-rows`, `.lp-stack`, `.lp-pillars`, `.lp-flow`, `.lp-split`, `.lp-checks`, `.lp-rules`, `.lp-readouts`, `.lp-principles`, `.lp-table`, `.lp-roles` |
| Fecho | `.lp-cta`, `.lp-trust`, `.lp-footer` |
| Diálogo | `.lp-dialog`, `.lp-field`, `.lp-dialog__status` |

## Testes rodados

| Verificação | Resultado |
|---|---|
| `impeccable detect --json` | 22 (igual às Ondas 02 e 03; mesmos falsos positivos e itens fora do escopo de `02-ONDA.md`) |
| Diálogo, claro e escuro | abre com foco no e-mail; Esc fecha e devolve o foco ao CTA; e-mail inválido bloqueia; envio mostra o status inline, diálogo segue aberto, 0 `alert()`; botão fechar e clique no fundo fecham; sem erros |
| Tab dentro do diálogo | circula pelos campos; um passo sai para a interface do navegador (comportamento nativo do `<dialog>` modal; a página por trás fica inerte) |
| Estilos computados antes × depois da reorganização | 0 diferenças em 3 larguras × 2 temas |
| Fontes carregadas | Sora, Inter, IBM Plex Mono 400/500/600 (woff2); TTF não requisitados |
| Menu 390 / 1024 / 1440 px | igual à Onda 03 |
| Movimento reduzido / normal | sem autoplay / autoplay uma vez |
| Funcional (tema persiste, replay, âncoras, IDs, ordem de títulos) | sem regressão; nenhum erro de página; nenhuma requisição externa |
| Overflow horizontal 3 larguras × 2 temas | 0 |
| Contraste (sonda nos dois temas) | só os falsos positivos conhecidos das pílulas translúcidas (a sonda não compõe fundo transparente) |
| `node --check landing.js` | ok |

Não comparo desempenho com a página original: os CDNs dela (Tailwind, lucide) estão bloqueados neste ambiente, então a medição "antes" não seria válida.

## Pendências

- Polimento final e `DESIGN.md` → Onda 05.
- Audit e critique finais → Onda 06.

## Evidências

`evidencias/onda04/`: `depois-*.png`, `dialog-{light,dark}.png`, `menu-390-light.png`, `menu-1024-dark.png`, `detect-depois.json`.
