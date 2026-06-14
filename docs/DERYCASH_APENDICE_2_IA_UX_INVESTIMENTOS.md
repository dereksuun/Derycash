# Derycash — Apêndice 2  
## IA em Background, Arquitetura de Informação e Módulo de Investimentos

**Data:** 11/06/2026  
**Status:** Decisão arquitetural e funcional consolidada  
**Objetivo:** documentar as decisões tomadas sobre uso de IA no Derycash, organização das páginas, comportamento dinâmico de cards/tabelas e estrutura inicial do módulo de investimentos.

---

## 1. Visão geral da decisão

O Derycash deve usar IA como uma **camada de inteligência em background**, e não como um chatbot principal do produto.

A IA deve trabalhar de forma invisível para o usuário, enriquecendo as informações exibidas nas telas, organizando dados vindos de APIs financeiras, resumindo notícias, interpretando indicadores e gerando insights estruturados para cards, gráficos, alertas e tabelas.

A experiência principal do usuário deve continuar sendo visual, objetiva e organizada por páginas, evitando que o app vire um “carnaval de informação”.

### Decisão central

> A IA será usada para interpretar, organizar, resumir, classificar e explicar dados.  
> Os cálculos financeiros continuarão sendo feitos pelo backend com fórmulas determinísticas, testáveis e auditáveis.

---

## 2. Estrutura geral de páginas

O Derycash deve ser separado em páginas com funções claras. Cada página precisa responder a uma pergunta principal do usuário.

### 2.1 Página Inicial — Overview do usuário

**Pergunta principal:**  
> Como está minha vida financeira agora?

A página inicial deve funcionar como um painel geral, mostrando apenas os dados mais importantes do momento.

Possíveis blocos:

- saldo geral;
- entradas do mês;
- gastos do mês;
- fatura atual ou faturas próximas;
- reserva/poupança acumulada;
- patrimônio total;
- resumo dos investimentos;
- alertas importantes;
- evolução mensal;
- insights automáticos gerados pela IA.

Exemplo de cards:

```txt
Saldo atual
Gastos do mês
Fatura atual
Reserva acumulada
Investimentos totais
Variação patrimonial
Alertas importantes
Resumo inteligente do mês
```

A página inicial não deve tentar mostrar todos os detalhes. Ela deve ser uma camada de leitura rápida, com links ou cards expansíveis para aprofundamento.

---

### 2.2 Página de Controle Financeiro

**Pergunta principal:**  
> O que entrou, saiu e está previsto?

Essa página será focada na parte operacional da vida financeira do usuário.

Escopo principal:

- contas;
- gastos;
- faturas;
- cartões;
- entradas;
- despesas fixas;
- despesas variáveis;
- poupanças;
- reserva de emergência;
- metas;
- categorias;
- movimentações recorrentes.

Filtros recomendados:

- mês;
- categoria;
- cartão;
- conta;
- tipo de movimentação;
- status: pago, pendente, vencido, previsto;
- recorrência;
- valor mínimo/máximo.

Essa página deve permitir uma análise mais detalhada dos gastos, mas sem misturar informações de investimentos de forma excessiva.

---

### 2.3 Página de Investimentos

**Pergunta principal:**  
> Como meus investimentos estão evoluindo?

Essa página deve ser separada da página de controle financeiro, com foco exclusivo em ativos, carteira, indicadores, notícias e análises.

Escopo principal:

- carteira de investimentos;
- rentabilidade;
- distribuição por tipo de ativo;
- ações;
- fundos;
- renda fixa;
- cripto, caso entre no escopo futuro;
- evolução patrimonial investida;
- comparação entre ativos;
- notícias relacionadas;
- análise inteligente;
- índice de risco;
- índice de tendência;
- índice de atratividade;
- pontos positivos e pontos de atenção.

A IA terá maior impacto nessa página, principalmente para transformar dados crus em leitura clara para o usuário.

---

### 2.4 Página de Configurações

**Pergunta principal:**  
> Como quero organizar e personalizar o Derycash?

Possíveis áreas:

- categorias;
- contas;
- cartões;
- preferências de visualização;
- metas;
- integração com APIs;
- preferências de alertas;
- configurações de privacidade;
- configurações de IA, se necessário no futuro.

---

## 3. Regra de organização visual

O Derycash deve usar uma lógica de **camadas de informação**.

```txt
1. Resumo visual rápido
2. Cards compactos
3. Cards expansíveis
4. Tabelas detalhadas
5. Análise inteligente complementar
```

Essa estrutura permite que o usuário veja o essencial rapidamente, mas também consiga aprofundar quando quiser.

---

## 4. Cards dinâmicos

Os cards devem ter estados diferentes para evitar poluição visual.

### 4.1 Card fechado

Mostra apenas o essencial.

Exemplo de ativo:

```txt
PETR4
+1,2% hoje
Risco médio
```

Exemplo de fatura:

```txt
Nubank
R$ 1.842,35
Vence em 7 dias
```

---

### 4.2 Card expandido

Mostra informações detalhadas.

Exemplo de ativo:

```txt
PETR4
Preço atual
Variação diária
Variação 7 dias
Variação 30 dias
Dividend Yield
P/L
ROE
Resumo inteligente
Notícias relacionadas
Pontos positivos
Pontos de atenção
```

Exemplo de fatura:

```txt
Nubank
Valor atual
Valor previsto até fechamento
Compras recentes
Parcelas futuras
Categorias com maior impacto
Alerta de aumento de gasto
```

---

### 4.3 Estados recomendados para cards

- compacto;
- expandido;
- carregando;
- vazio;
- erro;
- alerta;
- destacado;
- fixado pelo usuário.

---

## 5. Tabelas dinâmicas

As tabelas também devem permitir leitura rápida e detalhamento progressivo.

Funcionalidades recomendadas:

- busca;
- filtros;
- ordenação;
- colunas configuráveis;
- modo compacto;
- modo detalhado;
- agrupamento por categoria;
- linha expansível;
- exportação futura, se fizer sentido;
- destaque para valores fora do padrão.

### Exemplo de linha fechada

```txt
iFood | Alimentação | R$ 42,90 | Cartão Nubank
```

### Exemplo de linha expandida

```txt
Data
Forma de pagamento
Parcela
Categoria
Observação
Recorrência
Impacto no orçamento
```

---

## 6. Papel da IA no Derycash

A IA deve funcionar como um módulo de inteligência auxiliar, podendo ser chamado de:

```txt
AI Investment Engine
```

ou

```txt
Investment Intelligence
```

Ela não será o centro da experiência em forma de chat. A IA ficará no backend, processando dados e entregando resultados estruturados para a interface.

---

## 7. Usos principais da IA

### 7.1 Orquestração de APIs financeiras

A IA pode ajudar a identificar quais informações precisam ser buscadas com base no contexto.

Exemplo:

Usuário abre a tela de um ativo específico.

O sistema pode consultar:

- cotação atual;
- histórico de preço;
- dividendos;
- indicadores fundamentalistas;
- notícias recentes;
- setor;
- pares comparáveis;
- dados macroeconômicos relacionados.

A IA pode ajudar a organizar a intenção e sugerir quais dados são necessários, mas quem executa as consultas é o backend.

---

### 7.2 Enriquecimento da análise de investimentos

A IA deve transformar dados financeiros crus em explicações úteis para o usuário.

Exemplo de dados crus:

```txt
Preço: R$ X
Variação: -1,4%
Dividend Yield: X%
P/L: X
ROE: X
```

Exemplo de saída enriquecida:

```txt
O ativo caiu no curto prazo, mas ainda apresenta indicadores interessantes de dividendos. O principal ponto de atenção é a volatilidade recente e a dependência do setor em relação ao cenário macroeconômico.
```

---

### 7.3 Notícias relacionadas aos ativos

A IA poderá classificar notícias por impacto.

Classificações possíveis:

- positivo;
- negativo;
- neutro;
- risco;
- oportunidade;
- curto prazo;
- longo prazo.

Exemplo:

```json
{
  "title": "Empresa anuncia aumento de investimentos",
  "impact": "positive",
  "horizon": "long_term",
  "reason": "Pode contribuir para crescimento futuro, embora aumente a necessidade de capital no curto prazo."
}
```

---

### 7.4 Resumos e insights para o dashboard

Na página inicial, a IA pode gerar pequenos resumos como:

```txt
Seus gastos com alimentação aumentaram em relação ao mês anterior, enquanto sua reserva permaneceu estável. A fatura atual está dentro do padrão, mas há aumento em compras parceladas futuras.
```

Na página de investimentos:

```txt
Sua carteira teve queda no curto prazo, puxada principalmente por ativos de maior volatilidade. No longo prazo, a distribuição ainda permanece equilibrada entre renda variável e ativos conservadores.
```

---

## 8. O que a IA não deve fazer

A IA não deve ser responsável por cálculos financeiros finais.

Devem continuar no backend:

- rentabilidade;
- CAGR;
- dividend yield;
- P/L;
- EV/EBITDA;
- ROE;
- margem líquida;
- volatilidade;
- beta;
- drawdown;
- correlação;
- simulações;
- rankings quantitativos;
- índices internos.

A IA pode explicar o número, mas não deve inventar nem calcular o valor final.

---

## 9. Índices internos do Derycash

O Derycash pode ter índices próprios para facilitar a leitura do usuário.

### 9.1 Índice de tendência

Pode considerar:

- variação diária;
- variação em 7 dias;
- variação em 30 dias;
- médias móveis;
- volume;
- notícias recentes.

Saídas possíveis:

```txt
Alta
Queda
Lateral
Indefinido
```

---

### 9.2 Índice de risco

Pode considerar:

- volatilidade;
- endividamento;
- queda recente;
- concentração de receita;
- notícias negativas;
- risco setorial;
- baixa liquidez.

Saídas possíveis:

```txt
Baixo
Médio
Alto
```

---

### 9.3 Índice de atratividade

Pode considerar:

- preço atual em relação à média histórica;
- dividend yield;
- P/L;
- ROE;
- crescimento de receita;
- crescimento de lucro;
- comparação com setor;
- consistência dos resultados.

Saídas possíveis:

```txt
Baixa
Moderada
Alta
```

---

### Regra importante

Os índices devem ser calculados pelo backend. A IA apenas explica por que o índice ficou daquele jeito.

Exemplo:

```txt
O índice de risco subiu porque o ativo apresentou aumento de volatilidade, queda recente e notícias negativas no setor.
```

---

## 10. Integração com NVIDIA

A decisão inicial é testar a NVIDIA como provedora de IA por meio da API cloud, usando a chave configurada no backend.

### 10.1 O que já foi feito

- A chave da NVIDIA foi obtida.
- O `.env` do backend foi configurado.
- O pacote `openai` foi instalado com `npm install openai`.

### 10.2 O que não será usado agora

Não será necessário instalar NIM Operator, GPU Operator, Helm, Kubernetes ou ImagePullSecret neste momento.

Essas instruções são voltadas para self-host/deploy em infraestrutura própria com GPU/Kubernetes. Para o Derycash, o caminho inicial será consumir a API cloud da NVIDIA pelo backend.

---

## 11. Variáveis de ambiente sugeridas

```env
NVIDIA_API_KEY=sua_chave_aqui
NVIDIA_BASE_URL=https://integrate.api.nvidia.com/v1
NVIDIA_MAIN_MODEL=nvidia/llama-3.3-nemotron-super-49b-v1.5
NVIDIA_FALLBACK_MODEL=nvidia/llama-3.3-nemotron-super-49b-v1
NVIDIA_LIGHT_MODEL=nvidia/nvidia-nemotron-nano-9b-v2
```

### Regra de segurança

A chave da NVIDIA deve ficar apenas no backend.

Nunca expor em:

- frontend;
- variáveis públicas do Next/Vite/React;
- repositório Git;
- prints;
- logs;
- respostas da API.

O `.gitignore` deve conter:

```gitignore
.env
.env.local
.env.production
```

---

## 12. Modelos NVIDIA definidos para teste

### 12.1 Modelo principal

```txt
nvidia/llama-3.3-nemotron-super-49b-v1.5
```

Uso previsto:

- análise de investimentos;
- interpretação de dados financeiros;
- geração de insights;
- classificação de notícias;
- geração de JSON estruturado;
- apoio à orquestração de APIs.

---

### 12.2 Modelo fallback

```txt
nvidia/llama-3.3-nemotron-super-49b-v1
```

Uso previsto:

- alternativa caso o modelo principal tenha erro, instabilidade ou limitação.

---

### 12.3 Modelo leve

```txt
nvidia/nvidia-nemotron-nano-9b-v2
```

Uso previsto futuro:

- tarefas simples;
- classificação curta;
- resumo breve;
- geração de labels;
- categorização;
- análises mais baratas e rápidas.

---

### 12.4 RAG futuro

Modelos para uma fase futura:

```txt
nvidia/llama-nemotron-embed-1b-v2
nvidia/llama-nemotron-rerank-1b-v2
```

Uso previsto:

- busca semântica;
- indexação de notícias;
- busca em relatórios;
- recuperação de trechos relevantes;
- reranking de documentos;
- respostas baseadas em fontes.

---

## 13. Estrutura técnica sugerida

Estrutura sugerida para o backend:

```txt
src/
  ai/
    providers/
      base-ai.provider.ts
      nvidia-ai.provider.ts
    prompts/
      investment-analysis.prompt.ts
      news-impact.prompt.ts
      dashboard-summary.prompt.ts
    schemas/
      investment-analysis.schema.ts
      news-impact.schema.ts
      dashboard-insight.schema.ts
    services/
      ai-orchestrator.service.ts

  investments/
    providers/
      brapi.provider.ts
      alpha-vantage.provider.ts
      yahoo-finance.provider.ts
    calculators/
      profitability.calculator.ts
      dividends.calculator.ts
      valuation.calculator.ts
      risk.calculator.ts
      trend.calculator.ts
    services/
      investment-intelligence.service.ts
      investment-data.service.ts
      investment-news.service.ts
```

---

## 14. Fluxo do módulo de investimentos

```txt
Usuário abre a página de investimentos
        ↓
Backend identifica carteira/ativo solicitado
        ↓
Providers buscam dados em APIs financeiras
        ↓
Calculators geram métricas e índices determinísticos
        ↓
News service busca notícias relacionadas
        ↓
AI Investment Engine interpreta os dados
        ↓
Backend valida a resposta estruturada
        ↓
Frontend exibe cards, gráficos, alertas e resumos
```

---

## 15. Formato estruturado de resposta da IA

A IA deve sempre responder em formato validável.

Exemplo:

```json
{
  "summary": "O ativo apresenta queda no curto prazo, mas mantém indicadores interessantes de dividendos.",
  "trend": "down",
  "riskLevel": "medium",
  "opportunityLevel": "moderate",
  "positivePoints": [
    "Dividend yield acima da média",
    "ROE saudável"
  ],
  "attentionPoints": [
    "Volatilidade recente elevada",
    "Dependência de fatores macroeconômicos"
  ],
  "relatedNewsImpact": [
    {
      "title": "Notícia relacionada ao setor",
      "impact": "negative",
      "horizon": "short_term",
      "reason": "Pode pressionar o preço do ativo no curto prazo."
    }
  ]
}
```

O backend deve validar:

- se o JSON é válido;
- se os campos obrigatórios existem;
- se os enums são aceitos;
- se o texto não contém recomendação direta de compra/venda;
- se não há números inventados pela IA.

---

## 16. Exemplo de contrato para análise de ativo

### Input para IA

```json
{
  "ticker": "PETR4",
  "marketData": {
    "price": 38.45,
    "dailyChangePercent": -1.4,
    "change7dPercent": -2.8,
    "change30dPercent": 4.1
  },
  "fundamentals": {
    "dividendYield": 8.2,
    "pl": 7.4,
    "roe": 18.0
  },
  "internalIndexes": {
    "riskScore": 62,
    "trendScore": 44,
    "attractivenessScore": 71
  },
  "news": [
    {
      "title": "Petróleo cai no mercado internacional",
      "source": "Fonte X",
      "publishedAt": "2026-06-11"
    }
  ]
}
```

### Output esperado

```json
{
  "summary": "Resumo do cenário do ativo.",
  "trendExplanation": "Explicação da tendência.",
  "riskExplanation": "Explicação do risco.",
  "positivePoints": [],
  "attentionPoints": [],
  "newsAnalysis": []
}
```

---

## 17. UX da página de investimentos

A tela de investimentos pode conter:

```txt
Resumo da carteira
Rentabilidade geral
Distribuição por tipo de ativo
Ativos em destaque
Maiores altas
Maiores quedas
Alertas de risco
Notícias relevantes
Análise inteligente
Tabela de ativos
Comparação entre ativos
```

### Exemplo de card de ativo compacto

```txt
PETR4
R$ 38,45
-1,4% hoje
Risco médio
```

### Exemplo de card de ativo expandido

```txt
PETR4
Preço atual: R$ 38,45
Variação 7 dias: -2,8%
Variação 30 dias: +4,1%
Dividend Yield: 8,2%
P/L: 7,4
ROE: 18%

Resumo inteligente:
O ativo apresenta queda no curto prazo, mas ainda mantém indicadores atrativos de dividendos.

Pontos positivos:
- Dividend yield elevado
- ROE saudável

Pontos de atenção:
- Volatilidade recente
- Dependência do setor

Notícias relacionadas:
- Petróleo cai no mercado internacional
```

---

## 18. UX da página financeira

A página financeira pode conter:

```txt
Resumo do mês
Entradas
Saídas
Faturas
Contas
Categorias
Metas
Poupanças
Reserva de emergência
Tabela de movimentações
```

### Exemplo de insight gerado em background

```txt
Seus gastos com alimentação subiram em relação ao mês anterior. A maior concentração está em compras pequenas e recorrentes durante a semana.
```

### Exemplo de alerta

```txt
Sua fatura atual está 18% acima da média dos últimos três meses.
```

---

## 19. UX da página inicial

A página inicial deve ser o resumo mais limpo possível.

Blocos recomendados:

```txt
Overview financeiro
Resumo de gastos
Resumo de faturas
Resumo de reserva
Resumo de investimentos
Alertas principais
Insight do mês
```

Exemplo:

```txt
Resumo do mês:
Você manteve sua reserva estável, mas os gastos com cartão aumentaram. Seus investimentos tiveram leve queda no curto prazo, puxada por ativos de maior volatilidade.
```

---

## 20. Regras de responsabilidade financeira

O Derycash deve evitar linguagem que pareça promessa ou recomendação garantida.

Evitar frases como:

```txt
Compre esse ativo.
Esse investimento vai subir.
Essa ação é garantida.
Esse ativo vai performar melhor.
```

Preferir frases como:

```txt
O ativo apresenta sinais positivos segundo os indicadores analisados.
Há pontos de atenção no curto prazo.
A análise sugere maior risco relativo.
Essa informação não representa recomendação de compra ou venda.
```

---

## 21. Cache, custo e performance

Como a IA pode gerar custo e latência, o backend deve usar estratégias de controle.

Recomendações:

- cachear análises por ativo e data;
- evitar chamar IA em toda atualização de tela;
- usar IA apenas quando dados relevantes mudarem;
- ter fallback em caso de erro;
- ter timeout;
- limitar tamanho do input;
- registrar custo/uso por operação;
- separar modelo principal e modelo leve;
- validar resposta antes de salvar/exibir.

---

## 22. Plano de implementação sugerido

### Fase 1 — Organização visual e estrutura de páginas

- Criar páginas principais:
  - Início;
  - Controle Financeiro;
  - Investimentos;
  - Configurações.
- Criar cards compactos e expansíveis.
- Criar tabelas dinâmicas.
- Trabalhar inicialmente com mock data.

---

### Fase 2 — Dados financeiros determinísticos

- Implementar providers de APIs financeiras.
- Criar calculators para indicadores.
- Criar índices internos iniciais:
  - risco;
  - tendência;
  - atratividade.
- Validar fórmulas com testes.

---

### Fase 3 — NVIDIA AI Provider

- Criar provider da NVIDIA no backend.
- Usar SDK `openai` com `baseURL` da NVIDIA.
- Criar chamada de teste.
- Criar serviço `InvestmentIntelligenceService`.
- Forçar saída estruturada em JSON.
- Validar schema antes de enviar ao frontend.

---

### Fase 4 — Notícias e análise contextual

- Integrar notícias relacionadas a ativos.
- Classificar impacto das notícias.
- Exibir notícias com impacto provável.
- Criar resumos inteligentes para a página de investimentos.

---

### Fase 5 — RAG futuro

- Adicionar embeddings.
- Indexar notícias e relatórios.
- Implementar busca semântica.
- Implementar reranking.
- Responder com base em fontes recuperadas.

---

## 23. Checklist imediato

- [x] Definir IA como camada em background.
- [x] Definir que não haverá chat principal com agente neste momento.
- [x] Separar páginas principais do app.
- [x] Definir cards e tabelas dinâmicas.
- [x] Definir uso da NVIDIA para teste.
- [x] Obter API key da NVIDIA.
- [x] Configurar `.env` do backend.
- [x] Instalar pacote `openai`.
- [ ] Criar `nvidia-ai.provider.ts`.
- [ ] Criar teste simples de chamada à NVIDIA.
- [ ] Criar schema de resposta para análise de investimento.
- [ ] Criar `investment-intelligence.service.ts`.
- [ ] Conectar análise estruturada aos cards do frontend.

---

## 24. Critérios de aceite

Essa decisão estará bem implementada quando:

- o usuário conseguir navegar sem excesso de informação;
- cada página tiver um propósito claro;
- cards puderem expandir/recolher;
- tabelas puderem filtrar, ordenar e detalhar informações;
- a IA gerar insights úteis sem aparecer como chatbot;
- cálculos financeiros forem feitos pelo backend;
- a IA não inventar números;
- respostas da IA forem validadas por schema;
- notícias forem classificadas com impacto contextual;
- a tela de investimentos parecer mais analítica, mas ainda simples de entender.

---

## 25. Referências oficiais para consulta

- NVIDIA NIM for Large Language Models — API Reference:  
  https://docs.nvidia.com/nim/large-language-models/latest/api-reference.html

- NVIDIA NIM for Large Language Models — Getting Started:  
  https://docs.nvidia.com/nim/large-language-models/latest/getting-started.html

- NVIDIA Build — llama-3.3-nemotron-super-49b-v1.5:  
  https://build.nvidia.com/nvidia/llama-3_3-nemotron-super-49b-v1_5

- NVIDIA NIM — Tool Calling and MCP Integration:  
  https://docs.nvidia.com/nim/large-language-models/latest/advanced-use-cases/tool-calling-and-mcp.html

---

## 26. Conclusão

O Derycash deve evoluir como um produto financeiro organizado, visual e inteligente, sem depender de um chatbot como interface principal.

A melhor direção é manter a IA como motor auxiliar em background, responsável por enriquecer os dados que já serão exibidos naturalmente na interface.

Com isso, o usuário continua tendo uma experiência simples e clara, enquanto o sistema ganha profundidade analítica, principalmente na área de investimentos.

