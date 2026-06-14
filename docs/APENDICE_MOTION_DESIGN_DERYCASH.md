# Apêndice — Motion Design para Tabelas, Gráficos e Indicadores

> **Projeto:** Bufunfômetro  
> **Tipo:** Apêndice complementar ao plano técnico inicial  
> **Tema:** Uso de Anime.js em gráficos, tabelas, indicadores e interações financeiras  
> **Objetivo:** Refinar a direção visual e técnica do front-end, priorizando animações úteis para leitura de dados e interação  

---

## 1. Objetivo deste apêndice

Este apêndice complementa o plano inicial do **Bufunfômetro** com uma definição mais precisa sobre o uso de **Anime.js** no front-end.

A ideia não é usar animações apenas como decoração. O foco será usar movimento para melhorar a experiência com dados financeiros, tornando tabelas, gráficos, indicadores e simulações mais claros, chamativos e agradáveis de usar.

A direção principal será:

```text
Anime.js como camada de interação para dados financeiros.
```

Ou seja, a biblioteca será usada principalmente para:

```text
Animar indicadores
Destacar mudanças de valores
Dar vida a tabelas
Melhorar transições em gráficos
Reforçar alertas de risco
Mostrar impacto de decisões financeiras
Criar microinterações úteis
```

O background poderá ter movimentos sutis, mas ele não será o foco principal.

---

## 2. Direção geral

O Bufunfômetro deve manter uma estética:

```text
Dark
Moderna
Colorida
Tecnológica
Financeira
Divertida
Clara
Interativa
```

A experiência visual deve evitar aparência de planilha.

No entanto, as animações devem respeitar uma regra central:

```text
Toda animação precisa ajudar o usuário a entender uma mudança de dinheiro, status ou prioridade.
```

Isso significa que as animações precisam ter função.

Elas devem responder a acontecimentos como:

```text
Um valor mudou
Uma conta foi paga
Uma fatura aumentou
Uma meta avançou
Um risco subiu
Um filtro foi aplicado
Uma compra foi simulada
Uma tabela foi reorganizada
Um indicador mudou de estado
```

---

## 3. Papel do Anime.js no projeto

O Anime.js será utilizado como biblioteca principal para microinterações, transições e animações de componentes.

No plano inicial, ele já aparecia como ferramenta para motion design. Neste apêndice, o uso será refinado para priorizar:

```text
Tabelas
Gráficos
Indicadores
Cards financeiros
Simuladores
Estados de risco
Transições de dados
```

A ideia é evitar o uso exagerado em elementos puramente decorativos.

### 3.1 Uso recomendado

```text
Bom uso:
- Animar valores numéricos.
- Destacar uma linha recém-adicionada.
- Mostrar mudança de status.
- Animar barras de progresso.
- Dar entrada suave a cards e gráficos.
- Reforçar feedback após uma ação.
- Mostrar impacto visual em uma simulação.
```

### 3.2 Uso não recomendado

```text
Evitar:
- Elementos pulando sem motivo.
- Partículas em excesso.
- Background muito chamativo.
- Animações longas em telas de uso diário.
- Movimento que atrapalhe leitura.
- Efeitos que atrasem a navegação.
- Animação só para "ficar bonito", sem função.
```

---

## 4. Prioridade visual

A prioridade visual do motion design deve seguir esta ordem:

```text
1. Indicadores
2. Gráficos
3. Tabelas
4. Simuladores
5. Background
```

Isso significa que o esforço principal deve estar nos elementos que ajudam o usuário a entender a situação financeira.

O background deve existir apenas como apoio estético.

---

## 5. Gráficos

### 5.1 Estratégia técnica

Os gráficos devem ser construídos com:

```text
Recharts
```

E animados/complementados com:

```text
Anime.js
```

A divisão de responsabilidade será:

```text
Recharts = estrutura do gráfico
Anime.js = entrada, destaque, transição e feedback visual
```

Não é recomendado construir todos os gráficos manualmente com Anime.js, porque isso aumenta a complexidade desnecessariamente.

### 5.2 Aplicações em gráficos

O Anime.js pode ser usado para:

```text
Animar entrada do container do gráfico
Destacar alteração de mês
Animar cards de legenda
Criar transição suave ao trocar filtro
Destacar categoria selecionada
Animar número total relacionado ao gráfico
Animar tooltip ou painel lateral de detalhe
```

### 5.3 Exemplos de gráficos do Bufunfômetro

```text
Gastos por categoria
Fluxo de caixa mensal
Fatura por mês
Evolução dos cofrinhos
Projeção de investimento
Comparativo renda x gastos
Distribuição de contas fixas
```

### 5.4 Ideias de animação

#### Gráfico de gastos por categoria

```text
Ao carregar:
- O card do gráfico entra com fade + slide.
- As legendas aparecem em sequência.
- O total geral conta de 0 até o valor final.
```

#### Gráfico de faturas futuras

```text
Ao simular compra:
- As barras dos próximos meses recebem destaque.
- Os valores novos piscam suavemente.
- A diferença aparece como badge animado.
```

#### Gráfico de evolução da meta

```text
Ao adicionar aporte:
- A linha ou barra de progresso avança.
- O percentual conta até o novo valor.
- O card da meta recebe destaque temporário.
```

#### Gráfico de investimento

```text
Ao mudar prazo ou aporte:
- A projeção recalcula.
- O valor final anima.
- A curva entra suavemente.
```

---

## 6. Tabelas

### 6.1 Objetivo

As tabelas financeiras não devem parecer secas ou estáticas.

O Anime.js deve ser usado para melhorar:

```text
Entrada das linhas
Feedback visual após ações
Mudança de status
Filtros e ordenação
Destaque de itens importantes
```

### 6.2 Tabelas principais

```text
Tabela de contas fixas
Tabela de gastos avulsos
Tabela de compras no cartão
Tabela de parcelas futuras
Tabela de investimentos
Tabela de metas/cofrinhos
Tabela de indicadores financeiros
```

### 6.3 Interações animadas em tabelas

#### Entrada de linhas

Quando uma tabela carrega:

```text
Linhas entram em sequência.
Cada linha aparece com leve fade + deslocamento vertical.
```

#### Nova despesa adicionada

Quando o usuário adiciona um gasto:

```text
A nova linha aparece no topo.
Ela recebe destaque colorido por alguns segundos.
O total do card principal é atualizado com animação.
```

#### Conta marcada como paga

Quando uma conta é marcada como paga:

```text
A linha recebe destaque verde/ciano.
O status muda para "Pago".
A linha pode deslizar para uma seção de contas pagas.
O card de contas pendentes recalcula com número animado.
```

#### Conta atrasada

Quando uma conta está atrasada:

```text
Badge "Atrasado" aparece em destaque.
A linha pode ter borda ou brilho sutil em warning/danger.
O card de alertas recebe atualização.
```

#### Ordenação e filtros

Ao aplicar filtro:

```text
Linhas antigas saem suavemente.
Linhas filtradas entram em sequência.
O contador de resultados anima.
```

### 6.4 Exemplo conceitual

```text
Boletos inevitáveis

Internet        R$ 120    vence dia 15    Pendente
Luz             R$ 180    vence dia 12    Atenção
Academia        R$ 99     vence dia 20    Pago
```

Ao marcar "Internet" como paga:

```text
- Linha fica ciano/verde rapidamente.
- Status muda para Pago.
- Total pendente reduz com AnimatedNumber.
- Card "Contas pendentes" atualiza.
```

---

## 7. Indicadores

### 7.1 Objetivo

Os indicadores são uma das partes mais importantes do Bufunfômetro.

Eles devem ser claros, chamativos e animados de forma útil.

Indicadores principais:

```text
Bufunfa livre real
Fatura atual
Meta protegida
Contas pendentes
Próximo pagamento
Risco do mês
Investido no mês
Gastos do mês
Valor livre até o próximo pagamento
```

### 7.2 Animações recomendadas

```text
Número contando até o valor final
Badge mudando de status com transição
Gauge preenchendo
Barra de risco animada
Card recebendo brilho sutil quando muda
Seta de tendência subindo/descendo
Microinteração no hover
Feedback visual após recalcular
```

### 7.3 Exemplo de indicador

```text
Bufunfa livre
R$ 420,00

Status:
Respirando, mas sem gracinha.
```

Quando o valor mudar após um gasto:

```text
R$ 620,00 → R$ 420,00
```

O comportamento visual pode ser:

```text
Número anima de 620 para 420
Borda do card muda de verde para amarelo
Badge muda de "Saudável" para "Atenção"
Mensagem é atualizada
```

### 7.4 Tipos de status

```text
Saudável
Atenção
Perigoso
Caótico
```

### 7.5 Cards que devem ter animação prioritária

```text
Bufunfa livre real
Monstro da fatura
Meta do mês
Contas pendentes
Próximo pagamento
Risco do mês
```

---

## 8. Tela “Posso Gastar?”

### 8.1 Objetivo

Essa tela deve ser uma das experiências mais marcantes do app.

O usuário informa uma possível compra, e o sistema mostra o impacto antes da decisão.

### 8.2 Fluxo visual

```text
1. Usuário informa valor, categoria, forma de pagamento e parcelas.
2. Usuário clica em simular.
3. Cards de análise aparecem em sequência:
   - contas pendentes
   - fatura atual
   - parcelas futuras
   - meta protegida
   - margem de segurança
   - bufunfa livre final
4. O sistema mostra o resultado.
```

### 8.3 Animações recomendadas

```text
Cards aparecendo um por um
Valores contando até o resultado
Mini gráfico de impacto nas próximas faturas
Status final entrando com destaque
Badge de risco mudando de cor
Botão para salvar compra surgindo após a simulação
```

### 8.4 Exemplo de resultado

```text
Compra simulada: R$ 350 em 3x

Impacto:
Julho: +R$ 116,66
Agosto: +R$ 116,66
Setembro: +R$ 116,68

Resultado:
Pode, mas com atenção.
```

### 8.5 Classificações visuais

#### Pode gastar

```text
Status positivo
Borda verde/ciano
Mensagem leve
Animação mais suave
```

#### Pode, mas com atenção

```text
Status intermediário
Borda amarela/laranja
Mensagem de cuidado
Animação de alerta sutil
```

#### Melhor evitar

```text
Status de risco
Borda laranja/vermelha
Indicadores de impacto mais fortes
```

#### Nem inventa

```text
Status crítico
Borda vermelha/rosa
Mensagem direta
Animação curta e forte
```

---

## 9. Background

### 9.1 Direção

O background deve ser discreto.

Ele pode ter:

```text
Gradientes escuros
Blobs coloridos suaves
Ruído/grain sutil
Linhas abstratas quase transparentes
Partículas lentas apenas na landing page
```

### 9.2 Onde usar background animado

```text
Landing page
Tela de login
Header do dashboard
Cards especiais
Seções de destaque
```

### 9.3 Onde evitar background chamativo

```text
Tabelas
Formulários
Tela de lançamento de gastos
Área de leitura intensa
Página de configurações
```

O background nunca deve disputar atenção com valores financeiros.

---

## 10. Componentes recomendados

### 10.1 Componentes motion

```text
src/components/motion/
├── AnimatedNumber.tsx
├── AnimatedMetricCard.tsx
├── AnimatedDataTable.tsx
├── AnimatedTableRow.tsx
├── AnimatedChartShell.tsx
├── AnimatedProgressBar.tsx
├── BufunfometroGauge.tsx
├── RiskIndicator.tsx
├── TrendBadge.tsx
├── SpendingImpactChart.tsx
└── SubtleBackgroundMotion.tsx
```

### 10.2 Componentes de gráficos

```text
src/components/charts/
├── SpendingByCategoryChart.tsx
├── MonthlyCashflowChart.tsx
├── CreditCardInvoicesChart.tsx
├── GoalProgressChart.tsx
├── InvestmentProjectionChart.tsx
└── ChartContainer.tsx
```

### 10.3 Componentes de tabela

```text
src/components/tables/
├── BillsTable.tsx
├── TransactionsTable.tsx
├── CreditCardPurchasesTable.tsx
├── InstallmentsTable.tsx
├── GoalsTable.tsx
└── InvestmentsTable.tsx
```

### 10.4 Componentes de indicadores

```text
src/components/indicators/
├── RealFreeMoneyIndicator.tsx
├── CreditCardRiskIndicator.tsx
├── GoalStatusIndicator.tsx
├── PendingBillsIndicator.tsx
├── NextPaymentIndicator.tsx
└── InvestmentIndicator.tsx
```

---

## 11. Organização técnica sugerida

### 11.1 Pasta de animações

```text
src/lib/animations/
├── numbers.animation.ts
├── cards.animation.ts
├── tables.animation.ts
├── charts.animation.ts
├── indicators.animation.ts
├── gauge.animation.ts
├── background.animation.ts
└── simulator.animation.ts
```

### 11.2 Separação de responsabilidade

```text
components/charts = estrutura visual dos gráficos
components/tables = estrutura das tabelas
components/indicators = cards e métricas
components/motion = wrappers e componentes animados reutilizáveis
lib/animations = funções puras de animação e timelines
```

### 11.3 Padrão com React/Next.js

Como Anime.js manipula DOM, os componentes com animação devem usar:

```tsx
"use client";
```

E seguir o padrão:

```tsx
useEffect + createScope + revert()
```

Exemplo conceitual:

```tsx
"use client";

import { useEffect, useRef } from "react";
import { animate, createScope, stagger } from "animejs";

export function AnimatedMetricCards() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rootRef.current) return;

    const scope = createScope({ root: rootRef }).add(() => {
      animate(".metric-card", {
        opacity: { from: 0, to: 1 },
        y: { from: 18, to: 0 },
        scale: { from: 0.97, to: 1 },
        delay: stagger(80),
        duration: 500,
        ease: "outExpo"
      });
    });

    return () => {
      scope.revert();
    };
  }, []);

  return (
    <div ref={rootRef}>
      <div className="metric-card">Bufunfa livre</div>
      <div className="metric-card">Fatura atual</div>
      <div className="metric-card">Meta protegida</div>
    </div>
  );
}
```

---

## 12. Exemplos de comportamentos por módulo

### 12.1 Dashboard

```text
Ao abrir:
- Cards entram em sequência.
- Bufunfa livre conta até o valor.
- Gauge preenche até o status atual.
- Alertas aparecem após os indicadores principais.
```

### 12.2 Contas

```text
Ao marcar conta como paga:
- Linha recebe destaque.
- Status muda.
- Valor pendente atualiza com AnimatedNumber.
- Card de pendências recalcula.
```

### 12.3 Cartão

```text
Ao adicionar compra:
- Nova linha aparece na tabela.
- Fatura atual anima para o novo valor.
- Barra de risco recalcula.
- Próximas faturas recebem destaque se houver parcelas.
```

### 12.4 Metas

```text
Ao adicionar aporte:
- Progresso preenche.
- Valor atual conta.
- Percentual concluído atualiza.
- Mensagem muda se a meta avançar bem.
```

### 12.5 Investimentos

```text
Ao simular:
- Valor final estimado conta até o resultado.
- Gráfico de projeção entra suavemente.
- Cards de total aportado e rendimento aparecem.
```

### 12.6 Indicadores financeiros externos

```text
Ao atualizar indicadores:
- Valor novo recebe destaque.
- Data da atualização aparece.
- Se a API falhar, o último valor salvo permanece visível.
```

---

## 13. Regras de performance

### 13.1 Evitar excesso

Não animar grandes listas inteiras com centenas de linhas.

Para tabelas grandes:

```text
Animar apenas as primeiras linhas visíveis.
Usar paginação.
Animar somente item novo/alterado.
```

### 13.2 Duração recomendada

```text
Microinterações: 150ms a 300ms
Entrada de cards: 400ms a 700ms
Gauge/progresso: 600ms a 1000ms
Simulação "Posso Gastar?": até 1200ms
```

### 13.3 Respeitar usuário

Adicionar suporte futuro para reduzir animações.

Possível preferência:

```text
Reduzir animações
```

Também considerar CSS:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms;
    animation-iteration-count: 1;
    transition-duration: 0.01ms;
    scroll-behavior: auto;
  }
}
```

---

## 14. Checklist de implementação do motion

### Indicadores

- [ ] Criar `AnimatedNumber`
- [ ] Criar `AnimatedMetricCard`
- [ ] Criar `RiskIndicator`
- [ ] Criar `TrendBadge`
- [ ] Criar animação de mudança de status
- [ ] Criar animação de atualização de valor

### Gráficos

- [ ] Criar `AnimatedChartShell`
- [ ] Animar entrada dos gráficos
- [ ] Animar alteração de filtro
- [ ] Destacar mês/categoria selecionada
- [ ] Criar mini gráfico de impacto de compra

### Tabelas

- [ ] Criar `AnimatedDataTable`
- [ ] Criar `AnimatedTableRow`
- [ ] Animar linha nova
- [ ] Animar mudança de status
- [ ] Animar filtro/ordenação
- [ ] Criar destaque para itens atrasados

### Simulador

- [ ] Animar etapas da análise
- [ ] Animar impacto em faturas futuras
- [ ] Animar status final
- [ ] Animar botão de salvar compra

### Background

- [ ] Criar `SubtleBackgroundMotion`
- [ ] Usar apenas em landing/login/header
- [ ] Evitar background chamativo em tabelas e formulários

---

## 15. Conclusão

Este apêndice ajusta a direção de motion design do Bufunfômetro para uma abordagem mais focada em dados e interação.

O Anime.js será usado principalmente para deixar:

```text
Indicadores mais vivos
Gráficos mais interativos
Tabelas menos estáticas
Simulações mais compreensíveis
Mudanças financeiras mais evidentes
```

O objetivo final é manter o app:

```text
Moderno
Dark
Colorido
Chamativo
Útil
Agradável de usar
Sem parecer uma planilha
Sem virar exageradamente decorativo
```

A prioridade será sempre:

```text
Movimento a serviço da informação financeira.
```
