# Derycash - Composicao global e relatorios

Data: 2026-06-29
Status: aprovado para prototipo funcional
Escopo: fundacao visual do sistema inteiro, com dashboard, metas e relatorios como primeiras telas-modelo

## Objetivo

O Derycash precisa deixar de parecer um conjunto de telas isoladas e passar a parecer um produto financeiro unico. A mudanca nao e trocar a identidade visual: o app continua escuro, denso, com acentos neon e tom humano. A mudanca principal e de composicao, hierarquia e fluxo.

O usuario deve sentir que cada pagina responde uma pergunta clara:

- Entender: como esta minha vida financeira?
- Registrar: que dado novo mudou minha grana?
- Planejar: posso tomar essa decisao com seguranca?
- Configurar: como deixo o sistema do meu jeito?

Dashboard, Metas e Relatorios entram primeiro porque sao as telas mais importantes para validar a nova sensacao do produto. Depois o mesmo padrao se espalha para Rendas, Gastos, Contas, Cartoes, Posso Gastar, Investimentos, Indicadores, Configuracoes e Admin.

## Principios de produto

1. O app deve parecer fluido, nao engessado.
2. Toda pagina deve ter uma composicao reconhecivel dentro do Derycash.
3. Formularios nao devem aparecer soltos; precisam mostrar o impacto do que o usuario esta registrando.
4. Cards devem responder perguntas praticas, nao apenas listar numeros.
5. Acoes devem aparecer perto do contexto de decisao.
6. A pagina de relatorios deve existir no app antes do PDF, para o PDF parecer extensao natural da analise.
7. Nomes e microcopy podem ser ajustados depois que o prototipo estiver rodando.

## Navegacao global

A sidebar deve deixar claro que o sistema tem grupos de intencao:

- Entender: Dashboard, Relatorios, Indicadores
- Registrar: Rendas, Gastos, Contas, Cartoes
- Planejar: Metas, Posso gastar?, Investimentos
- Sistema: Configuracoes, Admin

Essa organizacao ainda pode ser validada no prototipo. A primeira versao pode manter a ordem atual se isso reduzir risco, mas a arquitetura visual deve suportar agrupamento por intencao.

Relatorios deve entrar como nova rota interna em `/relatorios`.

## Anatomia padrao de pagina

Toda pagina interna deve seguir uma anatomia comum:

1. PageHeader:
   - eyebrow curto;
   - titulo claro;
   - descricao orientada a decisao;
   - ajuda contextual;
   - acao principal;
   - filtro de periodo quando fizer sentido.

2. Resumo superior:
   - 3 ou 4 indicadores principais;
   - primeiro card com mais peso quando houver indicador dominante;
   - descricoes curtas que expliquem impacto, nao so origem do dado.

3. Conteudo principal:
   - lista, grafico, tabela, cards de decisao ou simulador;
   - densidade desktop-first;
   - padrao visual consistente de borda, radius, sombra e espacamento.

4. Painel contextual:
   - formulario, ajuda, explicacao do calculo ou proximo passo;
   - aparece quando a pagina precisa de acao;
   - nao deve competir com o conteudo principal.

5. Estado vazio:
   - explica o que falta registrar;
   - mostra o beneficio depois do primeiro dado;
   - oferece uma acao clara.

## Familias de tela

### Entender

Paginas: Dashboard, Relatorios, Indicadores.

Composicao:

- leitura principal no topo;
- cards de contexto;
- grafico, fluxo, distribuicao ou tabela;
- pouca entrada manual;
- acoes como exportar, ver detalhes ou abrir ajuda.

### Registrar

Paginas: Rendas, Gastos, Contas, Cartoes.

Composicao:

- resumo do mes no topo;
- lista/historico como area principal;
- formulario de registro como painel lateral ou bloco contextual;
- destaque para como o novo registro altera dashboard, fatura ou grana livre.

### Planejar e decidir

Paginas: Metas, Posso gastar?, Investimentos.

Composicao:

- fluxo guiado;
- comparacao antes/depois;
- recomendacao ou leitura explicavel;
- acao final perto da decisao;
- breakdown de calculo quando houver resultado.

### Sistema

Paginas: Configuracoes, Admin.

Composicao:

- secoes compactas e previsiveis;
- metricas somente quando ajudam;
- formularios claros;
- tabelas ou listas com acoes compactas.

## Telas-modelo da primeira entrega

### Dashboard

Objetivo: transformar o dashboard em uma leitura do mes, nao uma pilha de metricas.

Estrutura proposta:

- topo com Score Derycash ou Saude financeira;
- previsao do mes;
- caixa/grana livre atual;
- fluxo do periodo com entradas, saidas, investimentos e reservas;
- saude financeira com barra de poupanca ou margem;
- acoes rapidas sem competir com os indicadores.

O gauge atual pode ser reduzido ou incorporado como score/saude. A ideia e preservar a importancia de "grana livre agora", mas dar contexto antes de mostrar muitos cards.

### Metas

Objetivo: cada meta deve ajudar o usuario a decidir quanto aportar.

Estrutura proposta:

- resumo: total reservado, metas ativas, cumpridas;
- card de meta com progresso, prazo e tempo restante;
- aportes recomendados por semana, mes e ano;
- simulador simples de aporte extra;
- acoes no proprio card: aportar, marcar cumprida, editar/remover.

O formulario de criar meta deve continuar existindo, mas nao pode dominar a tela quando ja existem metas.

### Relatorios

Objetivo: criar uma pagina de analise por periodo e exportacao PDF.

Estrutura proposta:

- rota `/relatorios`;
- filtros de periodo: mes atual, ano inteiro, ano;
- KPIs: receita bruta, despesa geral, saldo liquido, investimentos;
- taxa de poupanca;
- progresso medio das metas;
- comparativo com periodo anterior quando houver dados;
- fluxo mensal ou por periodo;
- distribuicao por categoria;
- maiores receitas e gastos;
- progresso das metas;
- dividas, pendencias ou faturas relevantes;
- botao Exportar PDF.

O PDF deve ser gerado com dados reais do backend. A primeira versao pode usar HTML/CSS para previsualizacao no front e endpoint backend para dados estruturados. A exportacao em PDF deve ser implementada no backend ou em uma rota server-side que nao dependa de regra financeira duplicada.

## Backend para relatorios

Criar uma camada de relatorios que reaproveite servicos existentes:

- dashboard summary;
- rendas;
- gastos;
- metas;
- investimentos;
- contas/faturas;
- transacoes por periodo.

Endpoints propostos:

- `GET /api/reports/financial?period=month&year=2026&month=6`
- `GET /api/reports/financial.pdf?period=month&year=2026&month=6`

O primeiro endpoint retorna dados estruturados para a pagina. O segundo gera o arquivo PDF.

Se a geracao de PDF no backend exigir dependencia nova, ela deve ser pequena e testavel. O layout do PDF deve seguir a identidade do Derycash, nao copiar o FinSys literalmente.

## Componentes globais

Criar ou evoluir:

- `PageHeader` 2.0;
- `MetricGrid`;
- `MetricCard` com pesos e tons consistentes;
- `SectionCard` com densidade ajustada;
- `FlowPanel`;
- `ActionPanel`;
- `DataList` ou `DataTable`;
- `ReportPeriodControls`;
- `EmptyState` padronizado por familia;
- `CalculationBreakdownCard` reutilizavel.

Esses componentes devem nascer para uso nas telas-modelo e depois serem reaplicados nas paginas restantes.

## Rollout proposto

1. Fundacao visual:
   - ajustar tokens e componentes globais;
   - adicionar rota e item de navegacao de Relatorios;
   - manter identidade escura/neon atual.

2. Prototipo funcional das tres telas-modelo:
   - Dashboard reorganizado;
   - Metas reorganizada;
   - Relatorios com dados reais e estado de exportacao.

3. Relatorio PDF:
   - endpoint de dados;
   - endpoint/exportacao PDF;
   - botao no front;
   - layout do PDF verificado visualmente.

4. Propagacao para demais paginas:
   - Rendas;
   - Gastos;
   - Contas;
   - Cartoes;
   - Posso gastar?;
   - Investimentos;
   - Indicadores;
   - Configuracoes;
   - Admin.

## Validacao visual

Antes de considerar a primeira entrega pronta:

- rodar o frontend localmente;
- abrir dashboard, metas e relatorios no navegador;
- verificar desktop primeiro;
- validar que textos nao quebram em cards;
- validar estados vazios;
- validar fluxo de exportar PDF;
- comparar visualmente se as tres telas parecem do mesmo produto;
- ajustar nomes no app rodando se parecerem artificiais.

## Fora de escopo inicial

- trocar completamente a paleta visual;
- redesenhar landing page;
- mudar login;
- implementar todos os ajustes de todas as paginas na primeira passada;
- criar recomendacao financeira automatica;
- copiar layout, nomes ou marca do sistema de referencia.

## Criterio de aceite do prototipo

O prototipo inicial sera considerado aprovado quando:

- Dashboard, Metas e Relatorios estiverem navegaveis dentro do AppShell;
- a sidebar incluir Relatorios;
- as tres telas usarem a mesma anatomia visual;
- a pagina de Relatorios mostrar dados reais do usuario;
- o PDF puder ser gerado ou baixado;
- a experiencia estiver boa o bastante para validar nomes e usabilidade rodando;
- os demais modulos tiverem caminho claro para herdar a mesma linguagem.
