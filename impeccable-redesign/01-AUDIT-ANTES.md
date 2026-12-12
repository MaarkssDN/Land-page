# Onda 01 · Audit técnico (antes)

Alvo: `birthhub360/BirthHub360_Landing.html` (1283 linhas, HTML estático + Tailwind via CDN + lucide@latest via unpkg).
Evidência: `impeccable detect --json` (66 achados, exit 2, salvo em `impeccable-redesign/evidencias/detect-antes.json`) e capturas em 1440×900, 768×1024 e 390×844, claro e escuro (`impeccable-redesign/evidencias/antes/`).

| # | Dimensão | Nota | Achado principal |
|---|----------|------|------------------|
| 1 | Acessibilidade | 1 | Modal de login sem `role="dialog"`, sem foco gerenciado, sem Esc, labels soltos dos inputs, botão de fechar sem nome; 18 contrastes abaixo de AA |
| 2 | Performance | 2 | Tailwind compilado no navegador (CDN JIT) e `lucide@latest` sem versão fixa; 3 blobs com `blur-[120px]` e `animate-pulse` em 8 cards |
| 3 | Theming | 1 | Tokens existem (`tokens/birthhub360.css`), mas o markup usa centenas de hex crus (`text-[#0F172A]`, `bg-[#FFF]`) e o escuro depende de um bloco de overrides `html.dark ...`; não há seletor de tema na página |
| 4 | Responsivo | 2 | Sem overflow horizontal nas 3 larguras, mas o menu some abaixo de 1280px (`hidden xl:flex`) sem alternativa; rótulos do pipeline do Hero colidem no mobile e no tablet |
| 5 | Integridade de implementação | 1 | Estrutura de template: 9 seções seguidas com "eyebrow + título centralizado + grade de 3–4 cards iguais"; gradient text, grid de fundo, pulsing dots, glows |
| **Total** | | **7/20** | **Poor (major overhaul)** |

## Veredito de integridade de implementação

**Reprovado.** O Hero N1 (placa editorial escura com as três linhas da proposta) é específico do Birth Hub 360°. Daí para baixo a página é intercambiável com qualquer SaaS: kicker em pílula, título centralizado, grade de cards ícone+título+texto, repetida em Problema, Plataforma, Pilares, Automação, Performance, Previsibilidade, Ecossistema e Command Center. O detector confirma `ai-color-palette`, `gradient-text`, `pulsing-dot`, `dark-glow`, `codex-grid-background` e 2× `nested-cards`.

## Resumo executivo

- Nota: **7/20 (Poor)**.
- Achados: P0 0 · P1 6 · P2 6 · P3 3.
- Críticos: modal de login inacessível; contraste abaixo de AA em títulos dourados/azuis; ausência de navegação abaixo de 1280px; dependência de CDNs não fixados para estilo e ícones; estrutura de cards repetida.
- Próximos passos: Onda 02 (shape, layout, typeset, colorize, bolder) para recompor a página; Onda 04 (harden) para o modal e estados.

## Achados por severidade

### P1
- **[P1] Modal de login inacessível** · `#login-modal` (≈L1185–1230) · A11y · `div` sem `role="dialog"`/`aria-modal`, sem retorno de foco, sem Esc, foco não fica preso, `<label>` sem `for`, botão de fechar só com ícone. WCAG 4.1.2, 2.1.2, 1.3.1, 3.3.2. → `/impeccable harden`.
- **[P1] Contraste abaixo de AA** · 13 warnings + 5 advisories · A11y · `#d97706` em fundos claros (2.8–3.2:1) e `#0472ab` em superfícies escuras (2.6–3.5:1). WCAG 1.4.3. → `/impeccable colorize`.
- **[P1] Sem navegação abaixo de 1280px** · `<nav class="hidden xl:flex">` · Responsivo · tablet e celular não acessam as 10 âncoras. → `/impeccable adapt`.
- **[P1] Estilo depende de CDN em runtime** · `cdn.tailwindcss.com` + config inline · Performance/robustez · sem rede para a CDN a página renderiza sem estilo (reproduzido neste ambiente); o próprio Tailwind desaconselha a CDN em produção. → `/impeccable optimize`.
- **[P1] Ícones via `lucide@latest`** · `unpkg.com/lucide@latest` · Performance/robustez · versão não fixada, quebra silenciosa se a API mudar; sem rede não há ícones. → `/impeccable optimize`.
- **[P1] Hierarquia de títulos quebrada** · Hero usa `h2`/`h3` dentro da demonstração antes da primeira seção; `#fluxo` pula de `h2` para `h4`. WCAG 1.3.1. → `/impeccable typeset`.

### P2
- **[P2] Rótulos do pipeline colidem** · `.track li` no Hero · "Contato realizadReunião agendada" em 390px e 768px. → `/impeccable layout`.
- **[P2] Grade de capacidades invisível até o observer disparar** · `.capability-pill` começa com `opacity:0`; em captura de página inteira e em leitores que não rolam, o conteúdo some. → `/impeccable animate`.
- **[P2] Tema escuro forçado por overrides** · bloco `html.dark .text-[#0F172A]{...}` · Theming · frágil, fácil de esquecer um hex; sem seletor de tema. → `/impeccable colorize`.
- **[P2] Hex crus no markup** · centenas de classes `[#...]` · Theming. → `/impeccable extract`.
- **[P2] Cards aninhados** · detector `nested-cards` ×2 (Command Center e IA). → `/impeccable distill`.
- **[P2] Copy com concatenação quebrada** · "os melhores CRM´S do mercado. e CRMs integrados." e "Gatilhos & os melhores CRM´S do mercado." · Integridade. → `/impeccable clarify`.

### P3
- **[P3] Logomarca com gradiente fora da paleta** (`#0284C7`→`#7C3AED`) no header. → `/impeccable colorize`.
- **[P3] `alert()` no envio do login simulado** · interrompe e não é estilizável. → `/impeccable harden`.
- **[P3] "Privacidade & LGPD" e "Termos de Uso" como texto sem link** · rodapé. Não há páginas reais no repo; decisão humana. → `/impeccable clarify`.

## Padrões sistêmicos
- Grade de cards iguais como estrutura de 9 seções.
- Cor escrita à mão no markup em vez de tokens; o tema escuro é remendo.
- Interação crítica (login) sem semântica nem teclado.

## Pontos positivos
- Tokens oficiais bem definidos em `tokens/birthhub360.css`, com variantes de título para o claro.
- Fontes locais (Sora, Inter, IBM Plex Mono) já servidas de `assets/fonts`.
- Hero N1 com identidade própria, demonstração rotulada como simulação, `aria-live` no replay e `prefers-reduced-motion` respeitado nas capacidades.
- Sem overflow horizontal nas 3 larguras testadas.

## Ações recomendadas
1. **[P1] `/impeccable harden`**: modal de login como diálogo acessível, mensagem inline no lugar do `alert()`.
2. **[P1] `/impeccable colorize`**: trocar títulos dourados/azuis pelas variantes AA do token, tema claro/escuro por tokens, seletor de tema.
3. **[P1] `/impeccable adapt`**: navegação para tablet e celular.
4. **[P1] `/impeccable optimize`**: CSS local no lugar do Tailwind CDN e ícones SVG locais no lugar do lucide@latest.
5. **[P1] `/impeccable typeset`**: hierarquia h1→h2→h3 correta.
6. **[P2] `/impeccable layout` + `/impeccable distill`**: trocar a sopa de cards por composições editoriais e corrigir o pipeline do Hero.
7. **[P2] `/impeccable clarify`**: copy quebrada.
8. **`/impeccable polish`** ao final.
