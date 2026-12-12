⚠️ DEGRADED: single-context (as instruções desta sessão não permitem abrir sub-agentes sem pedido explícito do usuário; Avaliação A escrita a partir das capturas antes de ler o detector, depois Avaliação B)

# Onda 06 · Crítica de design final (depois)

Alvo: `birthhub360/BirthHub360_Landing.html` · modo Persuade (landing de apresentação e conversão).
Avaliação B: detector CLI (22 achados, antes 66) + capturas próprias em Chromium headless por `file://` em 1440, 768, 390 e 320px, claro e escuro (overlay ao vivo não injetado: sem servidor local nesta sessão).

## Veredito de especificidade

**Autoral do começo ao fim.** A placa N1 deixou de ser uma ilha: o mesmo vocabulário (rótulo em mono na margem, linhas finas, acentos ciano/íris/dourado por papel) atravessa Problema, Plataforma, 8 capacidades, Fluxo, IA, Automação, Performance, Previsibilidade e Ecossistema. Trocar o logo não basta para passar por outro produto: a tabela de capacidades com código, foco e etiqueta, a régua de cinco etapas e as placas de produto rotuladas como simulação são deste produto. O que ainda soa de modelo é a extensão: dez seções de peso parecido seguidas.

## Heurísticas de Nielsen

| # | Heurística | Nota | Antes | Observação |
|---|------------|------|-------|------------|
| 1 | Visibilidade do status | 4 | 3 | Replay anuncia etapas em `aria-live`; login simulado responde inline em `role="status"` |
| 2 | Correspondência com o mundo real | 3 | 3 | Vocabulário comercial correto; "11 módulos" não bate com o que a página mostra |
| 3 | Controle e liberdade | 4 | 1 | Diálogo fecha por Esc, botão e clique fora, com foco devolvido; menu móvel; seletor de tema |
| 4 | Consistência e padrões | 3 | 2 | Um só sistema de seção e de acento; resta a contagem 11 vs 8 |
| 5 | Prevenção de erros | 3 | 2 | E-mail inválido é barrado antes do envio, com mensagem; fluxo segue simulado |
| 6 | Reconhecer em vez de lembrar | 3 | 3 | Âncoras nomeadas no desktop e no menu móvel; dez itens ainda pedem leitura |
| 7 | Flexibilidade e eficiência | n/a | n/a | Página de apresentação, sem fluxo recorrente |
| 8 | Estética e minimalismo | 3 | 1 | Blobs, pulsos, gradient text e grid de fundo saíram; o comprimento cansa no fim |
| 9 | Recuperação de erros | 3 | 2 | Mensagem inline diz o que corrigir; não há fluxo real para recuperar |
| 10 | Ajuda e documentação | n/a | n/a | Não se aplica a uma landing |

**Total: 26/32** (2 heurísticas n/a), de 17/32.

## Carga cognitiva
- Ok: cada seção tem um elemento dominante (título com rótulo na margem) e uma forma só.
- Ok: um CTA principal consistente ("Acessar Plataforma", rosa no claro e no escuro).
- Falha leve: dez âncoras na navegação de desktop.

## Jornada emocional
Pico no Hero, agora sustentado: a placa à direita conta o produto e fica fixa ao lado do texto nas seções de IA e Cockpit. O vale do meio virou leitura de catálogo bem organizada, não inventário. O fim (CTA em placa escura + linha de confiança) chega com energia. O momento de risco (login) passa confiança: diálogo nativo, aviso claro de simulação.

## Pontos fortes
1. Identidade da marca aplicada nos dois temas sem perder contraste (0 falhas AA medidas).
2. Honestidade: tudo que é demonstração diz que é, nenhum número de cliente inventado.
3. Funciona de 320px a 1440px, com teclado, com movimento reduzido e com espaçamento de texto ampliado.

## Problemas prioritários
1. **"Conhecer os 11 módulos" leva a 8 capacidades.** Decisão do Marcelo: qual é o número real? → clarify.
2. **Página longa com dez seções de peso igual.** Agrupar ou encurtar é decisão de conteúdo. → distill.
3. **Rodapé com "Privacidade & LGPD" e "Termos de Uso" sem destino.** Precisa das páginas reais. → decisão humana.

## Alertas por persona
- **Diretor comercial no celular**: acha o menu, lê o Hero inteiro, e a placa de produto aparece logo abaixo; pode desistir antes do Ecossistema pela extensão.
- **Usuário de teclado/leitor de tela**: skip link, diálogo e menu funcionam; leitor de tela real não foi testado.
- **Avaliador técnico**: sem CDN, ~313KB, sem erros de console; vai perguntar pelos 11 módulos.

## Observações menores
- O nome da marca quebra em duas linhas a 320px (legível).
- O detector ainda acusa `cramped-padding` ×19 e `flat-type-hierarchy` por leitura estática; as capturas mostram recuo e escala corretos.

## Perguntas
Questions skipped: o Marcelo não respondeu às perguntas da Onda 01; segui os padrões (tudo, na ordem da skill, placa escura como fio condutor). As duas decisões que sobram (número de módulos e links do rodapé) vão no relatório final.
