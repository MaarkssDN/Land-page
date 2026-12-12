# Onda 02 · Shape (brief)

Sem rodada de entrevista: o usuário entregou um brief explícito (arquivo de missão 10) e não está acompanhando em tempo real. Suposições marcadas com (S).

1. **Público e modo:** diretoria e gestão comercial avaliando o Birth Hub 360° (PRODUCT.md). Modo Persuade: a página é julgada pelo design.
2. **Resultado e prova:** entender a proposta "Dados que conectam. Inteligência que decide. Execução que acontece." na primeira dobra e acionar "Acessar Plataforma" (login simulado, ação real existente). Prova: a demonstração do Centro de Comando, rotulada como simulação, e o conteúdo real dos 8 pilares, do fluxo e do ecossistema. Nada de métricas, logos de clientes ou depoimentos.
3. **Direção:** refinamento dentro do mundo "Neon Editorial Cinematic" já aprovado (DESIGN.md): página clara ou escura por tokens, placas editoriais escuras como material de produto (Hero, Copiloto, Cockpit, CTA), neon como tinta de precisão. Tese estrutural: cada seção ganha a forma que o conteúdo pede (lista com fios, bandas de arquitetura, tabela de pilares, linha do tempo, tabela de conectores) em vez da grade de cards repetida. Rótulo de seção vai na margem esquerda, ao lado do título, nunca acima dele.
4. **Escopo:** só `birthhub360/BirthHub360_Landing.html` e arquivos novos `landing.css`/`landing.js`. `n1-neon.css` e `tokens/` ficam intactos porque outras páginas usam (S). Login, conceitos e páginas de missão não mudam.
5. **Estados:** tema claro/escuro com seletor persistido (padrão: preferência do sistema) (S); menu móvel; modal de login com foco, Esc e mensagem inline; demonstração com replay e `aria-live`; movimento reduzido.
6. **Layout:** container 1240px, ritmo 4px, hierarquia h1→h2→h3, Hero em duas colunas ≥1100px e coluna única abaixo, sem overflow em 390px.
7. **Decisões que não invento:** veracidade de AES-256/RLS e dos nomes de integrações (conteúdo existente, mantido); links de Privacidade/Termos (não existem páginas; ficam como texto).
