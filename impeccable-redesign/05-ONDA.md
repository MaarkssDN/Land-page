# Onda 05 · polish, document

Data: 2026-12-12 · Branch: `claude/project-thread-na4l8o`

## O que mudou

### polish
- **Acentos por papel (defeito corrigido):** o HTML marca cada bloco com `data-ink` (dourado, íris, rosa, ok, perigo, ciano), mas regras como `.lp-rows li`, `.lp-pillar`, `.lp-section__head` e `.lp-principles li` tinham especificidade maior ou vinham depois, então quase tudo saía em ciano (ou dourado, em Previsibilidade). O seletor de papel virou `.lp [data-ink]`. Agora aparecem as cores planejadas: no Problema, ciano, dourado e vermelho; nos pilares, uma tinta por domínio; em Performance, uma por leitura; e em Previsibilidade o item 2 volta ao ciano, como no original. São 47 elementos com cor alterada; o contraste foi conferido (ver testes).
- **Placa nas seções divididas (IA e Cockpit):** a partir de 1024px a placa fica fixa ao rolar (`sticky`, topo 104px) enquanto o texto ao lado corre, em vez de ficar sozinha no topo com um vazio embaixo. No celular continua estática.
- **Foco na banda escura da CTA no tema claro:** o anel de foco usa o ciano neon dentro da banda (antes era o ciano escurecido do tema claro, 3,3:1).
- **Raio dos links da navegação:** 8px virou o token `--radius-control` (12px).
- Mantidos de propósito: "Command Center" no cabeçalho e "Business Command Center" no rodapé (os dois nomes já estavam no original).

### document
- `DESIGN.md` foi mesclado, não sobrescrito: todas as linhas anteriores continuam no arquivo, reagrupadas nas seções do formato DESIGN.md (Overview, Colors, Typography, Layout, Elevation & Depth, Shapes, Components, Do's and Don'ts). Entraram o frontmatter com os tokens reais (cores dos dois temas, tintas por papel, placa, tipografia, raios, espaçamento, componentes), as regras nomeadas (Plate Ink, Role Accent, Margin Label) e a descrição dos componentes da landing.
- `.impeccable/design.json` (sidecar): sombras, movimento, breakpoints, 6 componentes de referência (botão primário, discreto, ícone, campo, cabeçalho de seção com rótulo na margem, placa) e a narrativa.

## Testes rodados

| Verificação | Resultado |
|---|---|
| `impeccable detect --json` | 22, o mesmo conjunto das Ondas 02 a 04. Ao ganhar frontmatter, o DESIGN.md fez o detector apontar 10 valores fora dos tokens (avisos); 1 era desvio local (raio 8px, corrigido) e 9 eram valores reais da demonstração N1, agora documentados |
| Contraste composto (fundo translúcido somado ao de baixo), 2 temas × 390 e 1440px | 0 falhas AA. O script foi testado antes com um caso ruim conhecido e acusou as 2 falhas |
| Anel de foco, 26 elementos focáveis por Tab, 2 temas | todos ≥ 3:1 |
| Placa fixa (1440px) | fixa em 104px durante a seção e solta no fim; estática a 390px |
| Diálogo, 2 temas | Esc fecha, fundo fecha, status inline, 0 `alert()`, sem erros |
| Menu 390 / 1024 / 1440 px | sem erros, comportamento da Onda 03 |
| Movimento reduzido / normal | sem autoplay / autoplay uma vez |
| Funcional (tema persiste, âncoras, IDs, requisições externas) | sem regressão; 0 requisições externas; 0 erros |
| Overflow horizontal 3 larguras × 2 temas | 0 |
| `node --check landing.js` | ok |
| Frontmatter do DESIGN.md | YAML válido; todas as linhas do DESIGN.md anterior presentes |

## Pendências

- Audit e critique finais, com tendência → Onda 06.

## Evidências

`evidencias/onda05/`: `depois-*.png`, seções `sec-{light,dark}-{problema,pilares,performance,previsibilidade,ia,command-center}.jpg`, `antes-light-{problema,previsibilidade}.jpg` (acentos antes da correção), `detect-depois.json`.
