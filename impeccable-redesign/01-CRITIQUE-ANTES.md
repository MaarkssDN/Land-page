⚠️ DEGRADED: single-context (as instruções desta sessão não permitem abrir sub-agentes sem pedido explícito do usuário; Avaliação A feita e registrada antes de ler o detector, depois Avaliação B)

# Onda 01 · Crítica de design (antes)

Alvo: `birthhub360/BirthHub360_Landing.html` · modo Persuade (landing de apresentação e conversão).
Avaliação B: detector CLI (66 achados) + capturas próprias em Chromium headless por `file://` (overlay ao vivo não injetado: servidor local não iniciado nesta sessão).

## Veredito de especificidade

**Genérico abaixo do Hero.** A primeira dobra é do Birth Hub 360° (placa editorial escura, três linhas com acentos ciano/íris/dourado, demonstração rotulada). O resto da página poderia ser de qualquer CRM com IA trocando o logo: pílula de kicker, título centralizado, 3–4 cards iguais, repetido nove vezes. A página tem conteúdo bom (oito pilares com foco declarado, fluxo de cinco etapas, ecossistema nomeado), mas a forma esconde a diferença.

## Heurísticas de Nielsen

| # | Heurística | Nota | Observação |
|---|------------|------|------------|
| 1 | Visibilidade do status | 3 | Replay do Hero anuncia etapas em `aria-live`; login simulado não dá retorno inline |
| 2 | Correspondência com o mundo real | 3 | Vocabulário comercial correto (pipeline, cadência, forecast) |
| 3 | Controle e liberdade | 1 | Modal não fecha com Esc nem clicando fora; sem menu no mobile |
| 4 | Consistência e padrões | 2 | "11 módulos" no CTA, 8 pilares na seção; marcas de seção mudam de estilo a cada bloco |
| 5 | Prevenção de erros | 2 | Inputs sem `type` adequado de validação visível |
| 6 | Reconhecer em vez de lembrar | 3 | Âncoras nomeadas; some no mobile |
| 7 | Flexibilidade e eficiência | n/a | Página de apresentação, sem fluxo recorrente |
| 8 | Estética e minimalismo | 1 | Excesso de cards, blobs, pulsos, glows e grid de fundo competindo |
| 9 | Recuperação de erros | 2 | Sem mensagens de erro no formulário |
| 10 | Ajuda e documentação | n/a | Não se aplica a uma landing |

**Total: 17/32** (2 heurísticas n/a).

## Carga cognitiva
- Falha: cada seção apresenta 3–8 blocos de mesmo peso; nada diz qual é o principal.
- Falha: a navegação tem 10 itens no desktop (acima de 4 opções visíveis por decisão).
- Ok: um CTA principal consistente ("Acessar Plataforma").

## Jornada emocional
Pico no Hero (forte, autoral). Vale longo entre Problema e Ecossistema, onde a página vira inventário. O fim (CTA rosa + linha de confiança) é correto mas chega cansado. Momento de alto risco (login) parece frágil: `alert()` do navegador.

## Pontos fortes
1. Proposta "Dados que conectam. Inteligência que decide. Execução que acontece." com tipografia e cor de marca.
2. Honestidade: demonstrações rotuladas como simulação, sem números inventados de clientes.
3. Conteúdo de produto rico e organizado (pilares com foco, fluxo em etapas).

## Problemas prioritários
1. **Sopa de cards**: nove seções com a mesma grade; nenhuma composição carrega o conteúdo. → layout, distill.
2. **Contraste e cor**: dourado e azul abaixo de AA no claro; escuro por remendo; logomarca com gradiente fora da paleta. → colorize.
3. **Mobile sem navegação e Hero com rótulos colidindo**. → adapt, layout.
4. **Login simulado inacessível e com `alert()`**. → harden.
5. **Decoração sem propósito**: blobs com blur, pulsos, gradient text, grid de fundo. → quieter/distill.

## Alertas por persona
- **Diretor comercial no celular**: não acha o menu, vê o pipeline do Hero quebrado, desiste antes dos pilares.
- **Usuário de teclado/leitor de tela**: entra no modal e não consegue sair com Esc; campos sem nome acessível.
- **Avaliador técnico**: estilos e ícones dependem de CDN sem versão; página sem rede fica crua.

## Observações menores
- Copy duplicada/concatenada em "os melhores CRM´S do mercado".
- "Privacidade & LGPD" e "Termos de Uso" parecem links mas não são.
- Kickers em pílula acima de todo título (proibido pelo craft floor da skill).

## Perguntas
1. O que atacar primeiro? (a) composição das seções, (b) acessibilidade do login e mobile, (c) cor/contraste.
2. Tom abaixo do Hero: (a) manter a placa editorial escura como fio condutor, (b) página clara com placas escuras só nos painéis de produto, (c) tudo escuro.
3. Escopo: (a) todos os problemas, (b) só os 3 primeiros, (c) só os P1.
