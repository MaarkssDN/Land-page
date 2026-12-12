# Onda 07 · Deliberações do Marcelo (12/12/2026)

Base: `8a278a9` (PR #1). Branch: `claude/project-thread-na4l8o`.
Pedido: manter os 11 módulos (8 pilares operacionais e 3 complementares), usar as três redações aprovadas, preparar as páginas de Privacidade e Termos de Uso para revisão antes da publicação e eliminar links sem destino.

## O que mudou

| Arquivo | Mudança |
|---|---|
| `birthhub360/BirthHub360_Landing.html` | Seção "Os 11 módulos" agora tem dois grupos com título próprio: "8 pilares operacionais" e "3 módulos complementares". Os textos de Admin & Operations, Mobile & Field Sales e Social Selling são exatamente os aprovados. Rodapé: "Privacidade & LGPD" e "Termos de Uso" deixaram de ser `span` sem destino e viraram links para as novas páginas. |
| `birthhub360/privacidade.html` (novo) | Rascunho da política de privacidade, com aviso no topo, `noindex`, mesmo cabeçalho, tema e rodapé da landing. |
| `birthhub360/termos.html` (novo) | Rascunho dos termos de uso, nas mesmas condições. |
| `birthhub360/landing.css` | Estilos dos grupos de módulos, da lista de links do rodapé (alvo de 44px) e das páginas legais (`.lp-legal*`). |

Nenhum link sem destino sobrou nas três páginas: todo `<a>` tem `href` para arquivo existente ou âncora existente, sem links externos.

## Disponibilidade real das funcionalidades

A aprovação dos textos veio condicionada à disponibilidade real. Conferi no código do Birthub-360 (clone local em `7f34e45d`, merge do PR #746; só leitura):

- **Admin & Operations:** `src/features/team`, controle de acesso por módulo e `settings` existem. Sustenta "usuários, permissões e configurações".
- **Mobile & Field Sales:** `src/features/mobile` tem gravação de reunião de campo ligada à oportunidade (`dealId`), sincronização offline, e o repositório tem o app Android (`android/`). Sustenta "oportunidades, visitas e atividades pelo celular".
- **Social Selling:** `src/features/social-selling` gera abordagens e registra interações na linha do tempo do lead (`POST /interactions`, `timelineEventId`). Sustenta "conectando as interações ao histórico comercial".

Ressalva: isso prova que o código existe nesse clone, que é antigo. Não prova que os três módulos estão liberados em produção para todos os planos.

## Páginas legais: o que falta para publicar

São rascunhos. Cada página diz isso no topo e "Versão preliminar · 12/12/2026". O que descrevem com certeza vem do próprio site: a landing não usa cookies, analytics nem anúncios, não faz requisição a terceiros, guarda só a preferência de tema (`bh360-theme`) no navegador, e o formulário de login é demonstrativo e não envia nada. O resto está marcado como **[a definir]** para o Marcelo e um advogado preencherem:

**Privacidade (11):** controlador; encarregado (DPO); dados de cadastro; dados de leads e contatos no CRM; gravações e transcrições; bases legais por finalidade; operadores e países; prazos de retenção; canal de solicitações; prazo de resposta; medidas de segurança divulgáveis.

**Termos (8):** empresa responsável; módulos por plano; limites como operador dos dados; titular da propriedade intelectual; disponibilidade, suporte e responsabilidade; encerramento, exportação e exclusão; foro; contato.

As páginas não citam nenhuma pessoa nem empresa real e têm `noindex`. Elas não devem ir ao ar antes dessa revisão.

## Verificações (Chromium headless via `file://`)

| Verificação | Landing | Privacidade | Termos |
|---|---|---|---|
| Overflow horizontal em 1440, 768 e 390, claro e escuro | 0 em 6 | 0 em 6 | 0 em 6 |
| Reflow 320px com e sem espaçamento WCAG 1.4.12 | 0 vazamento, 0 corte | 0 / 0 | 0 / 0 |
| Contraste AA composto (1440 e 390, dois temas) | 0 falhas | 0 falhas | 0 falhas |
| Anel de foco ≥3:1 | 28 focáveis OK | 6 OK | 7 OK |
| Erros de console e requisições externas | 0 / 0 | 0 / 0 | 0 / 0 |
| Funcional | diálogo (Esc, retorno de foco, validação), menu, movimento reduzido OK | tema alterna e persiste, H1→H2, voltar leva à landing | idem |
| Impeccable `detect` | 22 (igual à Onda 06) | 2 | 2 |

Achados do detector nesta onda e o que fiz:
- `side-tab` no aviso de rascunho (borda esquerda de 3px com raio): corrigido para borda uniforme de 1px em dourado.
- `design-system-radius` no destaque `[a definir]` (raio de 4px fora da escala do `DESIGN.md`): corrigido para o raio pílula da escala.
- Restam `flat-type-hierarchy` (falso positivo: o tamanho vem de `clamp()`) e `ai-color-palette` (paleta oficial da marca), os mesmos já explicados na Onda 06. Na landing, os 19 `cramped-padding` seguem sendo falso positivo do recuo pelo contêiner interno.

Correção feita durante o teste: "Rascunho para revisão." em dourado dava 4,23:1 no tema claro a 390px; passou para a cor de texto principal.

## Auditoria final (Impeccable, mesmas 5 dimensões)

| Dimensão | Onda 06 | Onda 07 | Motivo |
|---|---|---|---|
| Acessibilidade | 4 | 4 | Sem regressão; novas páginas com 0 falhas de contraste e foco visível |
| Performance | 4 | 4 | Páginas legais reutilizam CSS, fontes e JS locais; 0 requisições externas |
| Theming | 3 | 3 | Páginas legais seguem os tokens dos dois temas |
| Responsivo | 4 | 4 | 0 overflow em todas as larguras, inclusive 320px |
| Integridade de implementação | 3 | 4 | Saíram as duas ressalvas: "11 módulos" agora se confirma na página e os links do rodapé têm destino |
| **Total** | **18/20** | **19/20** | |

## O que não foi verificado

- Leitor de tela real (NVDA, VoiceOver, TalkBack).
- Aparelhos físicos, Safari e Firefox: "navegador real" aqui é Chromium headless em três tamanhos de tela.
- Servidor HTTP real e Lighthouse: tudo rodou por `file://`.
- O conteúdo jurídico das páginas legais.

## Evidências

`impeccable-redesign/evidencias/onda07/`: `antes/` (landing em `8a278a9`), `depois/` (landing, privacidade e termos em 1440, 768, 390 e 320, nos dois temas, com e sem espaçamento de texto), `legal-sheet.png` e os JSON do detector.
