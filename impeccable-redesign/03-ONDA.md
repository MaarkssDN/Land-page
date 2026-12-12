# Onda 03 · distill, clarify, adapt, animate, delight

Data: 2026-12-12 · Branch: `claude/project-thread-na4l8o`

## O que mudou

- **clarify:** "CRM´S" (acento agudo no lugar de apóstrofo, em caixa alta) virou "CRMs" nas 6 ocorrências. A frase quebrada da Etapa 01 ("…com os melhores CRM´S do mercado. e CRMs integrados.") virou "…ou sincronização direta com os CRMs integrados." A etiqueta do pilar P07 ("Gatilhos & os melhores CRM´S do mercado.") ficou "Gatilhos & CRMs", no formato curto das outras etiquetas. O subtítulo do "CRM Central" no Ecossistema ficou "Melhores CRMs do mercado". As afirmações do texto (inclusive "melhores") foram mantidas como estavam.
- **adapt:** menu de seções abaixo de 1400px: botão com `aria-expanded`/`aria-controls`, painel sob o header (1 coluna no celular, grade no tablet), fecha com Esc (o foco volta ao botão), ao escolher uma seção, ao clicar fora e ao passar para ≥1400px. Antes não havia navegação nenhuma abaixo de 1280px.
- **animate:** um momento de movimento: a sequência da demonstração do hero roda uma vez quando aparece na tela; o botão "Reproduzir sequência" continua. Com `prefers-reduced-motion: reduce` nada roda sozinho, o clique não anima e a rolagem por âncora deixa de ser suave.
- **delight:** a seta do CTA avança 3px no hover e o ícone do tema gira de leve ao clicar, só sem movimento reduzido. Com movimento reduzido, todas as transições da landing ficam praticamente instantâneas.
- **distill:** na Onda 02 já tinham saído o eyebrow acima do título, os pontos pulsantes, os glifos Unicode e o hover "CONECTADO →". Nesta onda o enxugamento foi de texto (etiqueta P07 e frase da Etapa 01). Nenhuma seção, função ou dado foi removido.

## Testes rodados

| Verificação | Resultado |
|---|---|
| `impeccable detect --json` | 22 (igual à Onda 02; mesmos falsos positivos e itens fora do escopo descritos em `02-ONDA.md`) |
| Menu a 390px (claro) e 1024px (escuro) | abre (`aria-expanded=true`), Esc fecha e devolve o foco ao botão, link de seção fecha e navega (`#ecossistema`) |
| Menu a 1440px | botão oculto, nav visível |
| Movimento reduzido | sem autoplay, clique não anima, `scroll-behavior: auto` |
| Sem movimento reduzido | sequência roda sozinha uma vez (status passa por "Pipeline em andamento", "Oportunidade qualificada", "Copiloto prepara próximo passo") |
| Funcional (tema, modal, âncoras, IDs, ordem de títulos) | igual à Onda 02, sem regressão; nenhum erro de página |
| Overflow horizontal 3 larguras × 2 temas | 0 |
| `node --check landing.js` | ok |

Observação: o aviso do navegador sobre o preload das fontes só aparece abrindo por `file://`; os caminhos de `@font-face` batem com os do preload.

## Pendências

- Modal: `<dialog>`, foco preso e devolvido, Esc, mensagem inline no lugar do `alert()` → Onda 04.
- Extrair tokens/componentes da landing e documentar → Ondas 04 e 05.

## Evidências

`evidencias/onda03/`: `depois-*.png`, `menu-390-light.png`, `menu-1024-dark.png`, `detect-depois.json`.
