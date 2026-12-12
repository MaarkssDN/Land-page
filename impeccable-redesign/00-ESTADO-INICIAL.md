# Redesign Impeccable · Onda 01 · Estado inicial (antes de qualquer alteração)

Data: 2026-12-12 · Branch de trabalho: `claude/project-thread-na4l8o` (criada a partir de `main` @ `97de81c`).
Registro feito por leitura estática do repositório. Nenhum arquivo do projeto foi alterado nesta etapa.

## Estado Git

- `main` e `claude/project-thread-na4l8o` no mesmo commit `97de81c` ("feat(birthhub360): adiciona base oficial com camada visual N1").
- Árvore limpa (`git status`: nothing to commit). Nenhuma alteração local preexistente.
- `.git` com ~149 MB; dois zips versionados na raiz (`birthhub360-b-v2-entrega.zip` 11 MB, `birthhub360-hero-lab-capturas.zip` 3,8 MB).
- `index.html` aponta para publicação em GitHub Pages (`https://maarkssdn.github.io/Land-page/`): qualquer push em `main` pode publicar.

## Natureza do projeto

Site estático (HTML/CSS/JS puro), sem `package.json`, sem bundler, sem testes automatizados versionados.
Servido com `python -m http.server 5400` (README). Não há `AGENTS.md`/`CLAUDE.md` neste repositório.

## Rotas / páginas

| Caminho | Papel |
|---|---|
| `index.html` | Índice do Hero Lab (comparação dos conceitos) |
| `concept-a/`, `concept-b/`, `concept-b2/`, `concept-c/` | Conceitos de Hero A, B, B V2, C |
| `concept-n1/`, `concept-n2/`, `concept-n3/` | Estudos neon N1, N2, N3 |
| `compare.html`, `compare-neon.html` | Comparativos B×B2 e B2×N1/N2/N3 |
| `mission-05/` (n1, n2, n3) | Refino da missão 05 |
| `mission-06/n1-final/index.html` | N1 Final Candidate, expandida para landing (commit `2fd682f`) |
| `mission-06/light-alt-a/`, `light-alt-b/`, `compare.html` | Estudos de tema claro |
| `birthhub360/BirthHub360_Landing.html` | **Landing completa mais recente** ("base oficial com camada visual N1") |
| `birthhub360/BirthHub360_Login.html` | Tela de login (simulada) |
| `birthhub360/BirthHub360_Personagens.html`, `preview-29.html` | Sistema visual dos personagens |

## Landing oficial (`birthhub360/BirthHub360_Landing.html`, 1283 linhas)

Seções: header fixo com navegação (10 âncoras, visível só em `xl`), `#hero`, `#problema`, `#plataforma`,
`#pilares`, `#fluxo`, `#ia`, `#automacao`, `#performance`, `#previsibilidade`, `#ecossistema`,
`#command-center`, `#cta`, rodapé, modal de login.

Funcionalidades existentes (a preservar):
- CTA principal abre modal de login (`openLoginModal`); envio é simulado (`alert` + fecha modal).
- Botão "Reproduzir sequência" anima o palco do Hero (`replayN1Hero`) com status `aria-live`.
- Revelação da grade de capacidades via `IntersectionObserver`, desligada com `prefers-reduced-motion`.
- Regras `html.dark` no CSS (tema escuro por classe).

Dependências externas em tempo de execução: Tailwind via CDN (`cdn.tailwindcss.com`, não recomendado para produção)
e `lucide@latest` via unpkg (versão não fixada).

## Identidade visual

Fontes da verdade: `PRODUCT.md`, `DESIGN.md`, `birthhub360/tokens/birthhub360.{css,json,ts}`, `birthhub360/n1-neon.css`,
logos em `birthhub360/logos/` e `assets/brand/`, fontes locais em `assets/fonts/`.
Paleta neon: Ciano `#00D4FF`, Rosa `#FF2D9B`, Dourado `#FFC107`, Íris `#8B7DFF`; fundos `#0D0D0D` / `#F4F7FB`.
Tipografia: Sora (títulos), Inter (texto), IBM Plex Mono (indicadores).
Regra de produto: nada de métricas, depoimentos ou integrações inventadas; interfaces de produto rotuladas como simulação.

## Comandos de qualidade disponíveis

| Verificação | Disponível? |
|---|---|
| lint | Não existe (sem `package.json`/config de lint) |
| typecheck | Não aplicável (sem TypeScript compilável no site; `tokens/*.ts` são só exportação) |
| build | Não existe (site estático) |
| testes | Não existem testes versionados; há scripts de captura (`mission-05/capture.mjs`, `mission-06/capture_m06.mjs`, `shots-n/capture.mjs`) |
| detector Impeccable | Previsto no projeto (`.devin/skills/impeccable`), mas o binário do motor não está no repositório |

## Achados preexistentes (observação estática, a validar no navegador)

- Navegação principal some abaixo de `xl` e não há menu mobile.
- Modal de login sem `role="dialog"`, `aria-modal`, foco inicial, retenção de foco nem fechamento por Esc; botão de fechar sem rótulo acessível.
- Envio de login usa `alert()`.
- Tailwind por CDN e `lucide@latest` sem versão fixa (risco de desempenho e de quebra).
- Várias cores hex escritas direto nas classes (`text-[#475569]`, `bg-[#F8FAFC]`) em vez de tokens.

## Evidências visuais

Capturas "antes" ainda não geradas nesta sessão (servidor local + navegador headless pendentes).
Capturas históricas existentes: `shots/`, `shots-n/`, `mission-06/evidence/`, `birthhub360/shots/`.

## Skill Impeccable

Vendorizada em `.devin/skills/impeccable` (skill 4.9.1, motor 0.1.24). O launcher baixa o motor de
`github.com/pbakaus/impeccable/releases` (tag `engine-v0.1.24`) e confere o SHA-256 em `scripts/engine-checksums.txt`.
O motor não está presente nesta sessão; aguardando autorização para baixá-lo.
