# Onda 06 · Audit técnico final (depois)

Alvo: `birthhub360/BirthHub360_Landing.html` + `birthhub360/landing.css` (HTML/CSS/JS estático, sem CDN, fontes locais).
Evidência: `impeccable detect --json` (22 achados, exit 2; antes: 66), capturas 1440×900, 768×1024, 390×844 e 320×640 nos dois temas, contraste composto (`cr2`), anel de foco (`focus`), reflow a 320px com espaçamento de texto WCAG 1.4.12, diálogo, menu, movimento reduzido e regressão funcional. Tudo por `file://` em Chromium headless (`impeccable-redesign/evidencias/onda06/`).

| # | Dimensão | Nota | Antes | Achado principal |
|---|----------|------|-------|------------------|
| 1 | Acessibilidade | 4 | 1 | Diálogo nativo com foco gerenciado, Esc e retorno de foco; 0 falhas de contraste AA nos dois temas (1440 e 390); 26 focáveis com anel ≥3:1; reflow a 320px e espaçamento de texto sem vazamento nem corte (corrigido nesta onda); h1→h2→h3 corretos; skip link e landmarks |
| 2 | Performance | 4 | 2 | Sem Tailwind CDN nem lucide@latest; CSS local de 36KB; Plex Mono em woff2 com subset (peso da página ~662KB → ~313KB); nenhuma animação contínua; 0 requisições externas |
| 3 | Theming | 3 | 1 | Claro e escuro por tokens (`html.light`/`html.dark`) com seletor de tema; restam 38 hex em `landing.css`, quase todos nas superfícies sempre escuras (placa e CTA) e documentados em `DESIGN.md` (Plate Ink) |
| 4 | Responsivo | 4 | 2 | Menu abaixo de 1400px; overflow 0 em 1440/768/390/320 nos dois temas; alvos de toque de 44px; placa fixa só a partir de 1024×640 |
| 5 | Integridade de implementação | 3 | 1 | Composição editorial própria (rótulos na margem, linhas finas, tabela de especificação); nenhum dado inventado; restam a inconsistência "11 módulos" vs 8 capacidades e uma página longa com 10 âncoras |
| **Total** | | **18/20** | **7/20** | **Excellent** |

## Veredito de integridade de implementação

**Aprovado com ressalvas.** A sopa de cards saiu: cada seção agora tem uma forma ligada ao conteúdo (linhas de problema, camadas da plataforma, tabela de 8 capacidades, régua de 5 etapas, placas de produto). O detector não acusa mais `gradient-text`, `pulsing-dot`, `dark-glow`, `codex-grid-background` nem `nested-cards`. O alerta `ai-color-palette` que sobra é a paleta oficial da marca (ciano #00D4FF e íris #8B7DFF sobre #0D0D0D), definida no próprio repositório e que a missão manda preservar. Ressalvas: o CTA "Conhecer os 11 módulos" leva a uma seção com 8 capacidades, e a página segue longa.

## Resumo executivo

- Nota: **18/20 (Excellent)**, de 7/20 (Poor).
- Achados: P0 0 · P1 0 · P2 2 · P3 4.
- Detector: 66 → 22. Dos 22, 19 são `cramped-padding` em seções cujo conteúdo tem recuo pelo contêiner interno (falso positivo verificado nas capturas), 1 `flat-type-hierarchy` (o detector lê 16px em todos os títulos porque o tamanho vem de `clamp()` no CSS; nas capturas o h2 tem ~36px), 1 `wide-tracking` (0.08em em rótulos curtos em mono maiúsculo) e 1 `ai-color-palette` (paleta da marca).
- Próximos passos: decisões do Marcelo sobre "11 módulos" e sobre os links de Privacidade/Termos; teste com leitor de tela e em aparelho real.

## Achados por severidade

### P2
- **[P2] "11 módulos" no CTA, 8 capacidades no destino** · `a.lp-btn--quiet[href="#pilares"]` (L111) · Integridade · o número não se confirma na página. Trocar exige saber o número real do produto. **Decisão humana.** → `/impeccable clarify` depois da resposta.
- **[P2] Navegação com 10 âncoras** · `nav.lp-nav` · Carga cognitiva · cada item leva a uma seção real; reduzir significa agrupar ou cortar seções. **Decisão humana** (conteúdo existente preservado de propósito). → `/impeccable distill`.

### P3
- **[P3] "Privacidade & LGPD" e "Termos de Uso" sem link** · rodapé (L398) · pré-existente; não há páginas reais no repositório. **Decisão humana.**
- **[P3] Hex crus nas superfícies sempre escuras** · `landing.css` (38) · Theming · documentados como regra Plate Ink em `DESIGN.md`; poderiam virar tokens `--lp-plate-*`. → `/impeccable extract`.
- **[P3] Nome da marca quebra em duas linhas a 320px** · `.lp-brand__name` · cosmético, efeito da correção de reflow; legível e sem corte.
- **[P3] Falsos positivos do detector** · `cramped-padding` ×19, `flat-type-hierarchy` · ruído para próximas auditorias.

## Padrões sistêmicos
- Especificidade: regras da landing precisam do prefixo `.lp` para vencer os padrões dos componentes (aprendido nas Ondas 02 e 05).
- `n1-neon.css` é só leitura; ajustes do hero entram em `landing.css` com escopo `.lp-hero`.

## Pontos positivos
- Identidade preservada (paleta neon, Sora/Inter/Plex Mono locais, placa N1) e aplicada nos dois temas.
- Honestidade mantida: demonstrações rotuladas como simulação, login simulado com aviso inline.
- Diálogo nativo, menu móvel e tema funcionam por teclado.
- `DESIGN.md` e `.impeccable/design.json` documentam tokens, componentes e regras para a próxima pessoa.

## Ações recomendadas
1. **[P2] `/impeccable clarify`**: corrigir "11 módulos" quando o Marcelo disser o número certo (ou trocar por "Conhecer as 8 capacidades").
2. **[P2] `/impeccable distill`**: se ele quiser, agrupar a navegação em menos itens.
3. **[P3] `/impeccable extract`**: hex das placas para tokens `--lp-plate-*`.
4. Teste manual com leitor de tela (NVDA/VoiceOver) e em celular real antes de publicar.
