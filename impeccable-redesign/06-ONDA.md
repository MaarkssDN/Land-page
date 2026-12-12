# Onda 06 · Audit e critique finais

## O que mudou
- **Reflow (WCAG 1.4.10 e 1.4.12)**, achado na auditoria final: a 320px a página vazava 4px (botões do topo e a etiqueta "que acontece.") e, com espaçamento de texto ampliado, 45px. Correção só em `landing.css`, sem tocar em `n1-neon.css`:
  - `.lp-hero .n1-row` quebra linha; a etiqueta desce para baixo da palavra quando não cabe.
  - Abaixo de 400px a marca do topo encolhe e o nome pode quebrar, em vez de empurrar os botões de 44px para fora.
  - Acima de 400px nada muda: diff de estilos computados em 390/1024/1440 × claro/escuro deu 0 diferenças.
- Audit final (`06-AUDIT-DEPOIS.md`) e crítica final em modo degradado (`06-CRITIQUE-DEPOIS.md`), também salvos em `.impeccable/audit/` e `.impeccable/critique/`.

## Antes e depois

| Medida | Onda 01 | Onda 06 |
|--------|---------|---------|
| Audit Impeccable | 7/20 (Poor) | 18/20 (Excellent) |
| Crítica (Nielsen, 8 heurísticas) | 17/32 | 26/32 |
| Achados do detector | 66 | 22 (19 falsos positivos de `cramped-padding`, 1 `flat-type-hierarchy` estático, 1 `wide-tracking` em rótulo mono, 1 `ai-color-palette` = paleta da marca) |
| P1 no audit | 6 | 0 |
| Falhas de contraste AA medidas | 18 | 0 |
| Requisições externas | Tailwind CDN + lucide@latest | 0 |
| Peso da página (fontes + CSS + HTML) | ~662KB | ~313KB |
| Overflow horizontal | 0 em 3 larguras, menu ausente < 1280px | 0 em 1440/768/390/320, claro e escuro, com e sem espaçamento de texto |

## Testes desta onda (todos por `file://` em Chromium headless)
- Reflow 320px × claro/escuro × com/sem espaçamento de texto: overflow 4/45px antes → 0 depois; 0 textos cortados; 0 erros.
- Overflow 1440/768/390 × claro/escuro: 0.
- Contraste composto (`cr2`) 1440 e 390 × claro/escuro: 0 falhas.
- Anel de foco: 26 focáveis, todos ≥3:1, nos dois temas.
- Diálogo: foco no e-mail, Esc fecha e devolve o foco, e-mail inválido barrado, status inline, 0 `alert()`, fecha por botão e clique fora.
- Menu móvel, movimento reduzido (sem autoplay) e regressão funcional: sem mudanças; 0 requisições externas; 0 erros.
- Detector: 22 (igual à Onda 05).

## O que não foi verificado
- Leitor de tela real (NVDA, VoiceOver, TalkBack).
- Celular e tablet reais; zoom real do navegador (o teste de 320px é o equivalente de 400% em 1280px).
- Servido por HTTP real e Lighthouse com rede: o proxy bloqueia CDN e servidor local; a versão original não renderiza sem a CDN, então não há comparação de desempenho com rede.
- Safari e Firefox (só Chromium).

## Decisões que ficam com o Marcelo
1. ~~"Conhecer os 11 módulos" leva a uma seção com 8 capacidades.~~ Resolvido: o Marcelo confirmou 11 e pediu para adicionar os 3 que faltavam (ver abaixo).
2. "Privacidade & LGPD" e "Termos de Uso" no rodapé seguem sem link (pré-existente; não há páginas no repositório).
3. Publicar: nada foi enviado ao GitHub. Push, merge e deploy esperam o sim dele.

## Complemento: os 11 módulos
- O Marcelo confirmou que o produto tem 11 módulos e pediu para adicioná-los.
- Fonte: `PRODUCT.md` ("onze módulos organizados em oito pilares e três complementares") e os conceitos do próprio repositório (`concept-n1`, `concept-b2`, `mission-06/n1-final`), que listam M09 Admin & Operations, M10 Mobile & Field Sales e M11 Social Selling.
- A seção `#pilares` agora se chama "Os 11 módulos do Birth Hub 360º", com dois grupos: "8 pilares operacionais" (inalterados) e "3 módulos complementares" (código e nome, no mesmo estilo de linha fina).
- Os conceitos não trazem descrição desses 3 módulos, então nenhuma foi inventada. Se ele quiser descrições como as dos pilares, o texto precisa vir dele.
- Testes depois da mudança: reflow 320px com e sem espaçamento de texto (0 vazamento), overflow 0 em 1440/768/390 nos dois temas, 0 falhas de contraste, 26 focáveis com anel ≥3:1, regressão funcional sem erros, detector 22. Capturas `mod-*.png`.
- Depois, o Marcelo pediu para criar o texto dos 3 complementares. As descrições abaixo foram escritas por Claude, no tom e no tamanho dos pilares, sem número nem integração que o repositório não sustente, e pedem revisão dele:
  - M09 Admin & Operations: "Gestão de usuários, permissões e configurações da operação comercial, com governança centralizada da plataforma."
  - M10 Mobile & Field Sales: "Operação comercial no celular para registrar visitas, atividades e avanços de oportunidade direto do campo."
  - M11 Social Selling: "Prospecção e relacionamento em redes profissionais, conectados ao histórico comercial de cada conta."
  - Testes repetidos depois do texto: mesmos resultados (reflow e overflow 0, contraste 0 falhas, foco ok, sem erros, detector 22). Capturas `modtxt-*.png`.
