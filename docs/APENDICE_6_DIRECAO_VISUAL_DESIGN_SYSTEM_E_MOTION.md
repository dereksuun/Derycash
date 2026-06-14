# Derycash — Apêndice 6

## Direção Visual, Design System, Motion e Experiência Viva

**Data:** 14/06/2026  
**Status:** Decisão visual e técnica consolidada  
**Escopo:** UI global, design system, motion design, componentes reutilizáveis, páginas principais e padrão de experiência  
**Relação com documentos anteriores:** Complementa o plano inicial e os apêndices de IA, importação, auth/admin/segurança e UX/copy/tutoriais.

---

## 1. Objetivo deste apêndice

Este apêndice registra a nova direção visual do Derycash após a revisão das telas atuais e a geração de referências visuais para as principais páginas.

A decisão central é transformar o Derycash de uma interface funcional, mas ainda simples, em um produto com aparência de fintech moderna, com mais hierarquia visual, consistência, clareza, movimento e sensação de produto vivo.

A intenção não é apenas “deixar bonito”. A proposta é criar uma base visual e interativa que ajude o usuário a entender melhor o dinheiro, navegar com mais segurança e sentir que o app é agradável de usar no dia a dia.

---

## 2. Diagnóstico das telas atuais

As telas atuais já possuem uma base funcional importante. O app não está em estado bruto de protótipo, mas ainda apresenta alguns problemas de produto:

```txt
1. Algumas telas parecem simples demais.
2. Algumas funcionalidades estão visíveis, mas pouco explicadas.
3. A navegação entre páginas ainda não está prática.
4. A hierarquia visual dos cards pode melhorar.
5. Algumas páginas parecem formulários técnicos, não fluxos guiados.
6. A nomenclatura ainda tem termos que fazem sentido internamente, mas não são óbvios para usuário comum.
7. O visual dark está no caminho certo, mas precisa de mais identidade, profundidade, acabamento e consistência.
```

O objetivo da nova etapa visual é resolver esses pontos sem jogar fora a estrutura já existente.

---

## 3. Decisão central

O Derycash deve adotar uma experiência visual baseada em:

```txt
Dark moderno
Fintech pessoal
Cards com profundidade
Sidebar global
Texto mais humano
Explicações contextuais
Componentes reutilizáveis
Microinterações úteis
Gráficos mais polidos
Formulários mais guiados
Estados de tela vivos
```

A interface deve parecer um produto real, não apenas um conjunto de páginas funcionais.

---

## 4. Referência visual aprovada

As propostas visuais geradas para as páginas principais foram consideradas alinhadas com a intenção do projeto.

As referências aprovadas indicam a seguinte direção:

```txt
- Sidebar fixa lateral para navegação global.
- Topbar com usuário, ações rápidas e contexto.
- Cards com fundo dark, borda sutil e glow controlado.
- Destaques em verde neon, ciano, roxo, azul e laranja.
- Layouts em blocos bem separados.
- Cards principais maiores e mais marcantes.
- Métricas secundárias organizadas em grid.
- Gráficos em cards próprios e com tooltip/legenda customizados.
- Tabelas com aparência de componente de produto, não HTML básico.
- Formulários divididos em etapas ou seções.
- Botões de ajuda contextual em cada página.
- Linguagem mais direta e humana.
```

---

## 5. Direção visual

### 5.1 Personalidade visual

O Derycash deve manter a personalidade já definida no plano inicial:

```txt
Dark
Moderno
Colorido
Tecnológico
Financeiro
Divertido
Claro
Brasileiro
Útil
Sem cara de planilha
```

A nova camada visual deve adicionar:

```txt
Profundidade
Acabamento premium
Consistência entre páginas
Sensação de produto vivo
Leitura rápida
Movimento com função
```

---

### 5.2 Paleta conceitual

A paleta sugerida continua próxima do plano inicial, mas com maior organização por função.

```txt
Background principal:
#070A12
#090D18
#0B1020

Superfícies:
#101624
#121A2A
#151D2E
#182236

Texto:
#F8FAFC
#E5E7EB
#94A3B8
#64748B

Primário:
verde neon / money green
#22C55E
#2DD4BF

Secundário:
ciano elétrico
#06B6D4
#38BDF8

Acento:
roxo / violeta
#8B5CF6
#A855F7

Warning:
amarelo / laranja
#F59E0B
#FB923C

Danger:
rosa / vermelho neon
#F43F5E
#EF4444
```

### 5.3 Gradientes

Gradientes devem ser usados para criar profundidade, não para poluir.

Exemplos conceituais:

```txt
Gradiente principal:
verde → ciano

Gradiente secundário:
roxo → azul

Gradiente de alerta:
laranja → rosa

Gradiente de card premium:
surface dark → surface 2 com glow sutil
```

---

## 6. Layout global do app

### 6.1 AppShell

Todas as páginas internas devem usar uma estrutura global consistente.

Estrutura sugerida:

```txt
AppShell
├── Sidebar
├── Topbar
├── PageContent
└── UserMenu
```

### 6.2 Sidebar

A sidebar deve ser fixa e persistente nas páginas internas.

Itens sugeridos:

```txt
Dashboard
Rendas
Contas
Cartões
Gastos
Metas
Posso gastar?
Investimentos
Indicadores
Configurações
```

A sidebar deve conter:

```txt
Logo/nome Derycash
Menu principal
Item ativo com destaque visual
Card pequeno de dica rápida
Área do usuário
Logout ou menu de perfil
```

### 6.3 Topbar

A topbar deve conter:

```txt
Título da página
Subtítulo curto
Botão de ajuda/tutorial
Ação principal da página
Notificações
Dropdown do usuário
```

Exemplo:

```txt
Rendas
Registre freelas, reembolsos, Pix recebidos e qualquer entrada extra que muda a grana livre do mês.

[Como usar esta página?] [+ Nova entrada]
```

---

## 7. Design system

### 7.1 Regra central

Não criar layout diferente para cada página.

O projeto deve evoluir com componentes reutilizáveis, para que cada página pareça parte do mesmo produto.

---

### 7.2 Componentes base recomendados

```txt
src/components/layout/
├── AppShell.tsx
├── Sidebar.tsx
├── Topbar.tsx
├── PageContent.tsx
└── UserMenu.tsx
```

```txt
src/components/app/
├── PageHeader.tsx
├── MetricCard.tsx
├── SectionCard.tsx
├── FeatureCard.tsx
├── ActionCard.tsx
├── FormCard.tsx
├── StatusBadge.tsx
├── HelpButton.tsx
├── HelpDrawer.tsx
├── InfoTooltip.tsx
├── EmptyState.tsx
├── LoadingState.tsx
├── ErrorState.tsx
└── CalculationBreakdownCard.tsx
```

```txt
src/components/motion/
├── AnimatedNumber.tsx
├── MotionCard.tsx
├── MotionPage.tsx
├── MotionList.tsx
├── MotionTableRow.tsx
├── AnimatedProgress.tsx
├── AnimatedGauge.tsx
└── AnimatedReveal.tsx
```

```txt
src/components/charts/
├── ChartCard.tsx
├── ChartHeader.tsx
├── ChartLegend.tsx
├── ChartTooltip.tsx
├── CategoryBarChart.tsx
├── CashflowChart.tsx
└── InvestmentProjectionChart.tsx
```

---

## 8. Responsabilidade de cada tecnologia visual

### 8.1 Tailwind CSS

Responsável por:

```txt
Layout
Espaçamento
Cores
Gradientes
Bordas
Shadows/glows
Hover simples
Transições rápidas
Responsividade
Estados visuais básicos
```

### 8.2 shadcn/ui e Radix UI

Responsáveis por:

```txt
Dialog
Drawer
Tooltip
Popover
Tabs
Accordion
Select
Dropdown
Switch
Command menu
Modal de confirmação
```

Uso principal no Derycash:

```txt
Botão “Como usar esta página?”
Botão “Entender cálculo”
Configurações avançadas
Tabs de Investimentos
Tabs de Rendas
Dropdown do usuário
Tooltips de termos financeiros
```

### 8.3 Recharts

Responsável por:

```txt
Gráficos de categoria
Fluxo mensal
Projeção de investimento
Distribuição de carteira
Comparativos
Evolução de metas
```

O Recharts deve ser usado com wrappers próprios, para evitar gráficos com aparência genérica.

### 8.4 Anime.js

Responsável por animações mais marcantes:

```txt
Entrada de cards
Contagem de números
Gauge do Bufunfômetro
Linha nova em tabela
Mudança de status
Feedback após salvar
Simulação “Posso gastar?”
Destaque de cálculo
Transição de listas
```

### 8.5 CSS transitions

Responsáveis por microinterações simples:

```txt
Hover de botão
Hover de card
Foco em input
Troca de cor de badge
Mudança de borda
Sombras leves
```

---

## 9. Estratégia de motion

### 9.1 Regra central

Movimento deve estar a serviço da informação.

Não usar animação apenas para “ficar bonito”. Toda animação deve reforçar um acontecimento, uma mudança ou um feedback.

Exemplos de bons usos:

```txt
Valor recalculado
Conta marcada como paga
Compra simulada
Linha nova adicionada
Filtro aplicado
Status de risco alterado
Meta avançou
Resultado de investimento apareceu
```

---

### 9.2 Tipos de animação

#### Entrada de página

```txt
Cards entram em sequência.
Conteúdo aparece com fade + slide leve.
Ação principal aparece por último.
```

#### Atualização de número

```txt
Valor anterior → valor novo
AnimatedNumber com duração curta
Destaque visual no card
```

#### Tabela

```txt
Linha nova aparece no topo.
Linha marcada como paga recebe glow temporário.
Filtro troca linhas com transição suave.
```

#### Simulador

```txt
Etapas aparecem em sequência.
Resultado final entra com destaque.
Cards de impacto aparecem em cascata.
```

#### Gráficos

```txt
Container do gráfico entra suavemente.
Total conta até o valor final.
Tooltip customizado aparece com transição.
Filtro de período atualiza o gráfico sem salto brusco.
```

---

### 9.3 Durações recomendadas

```txt
Hover/transição simples: 120ms a 220ms
Feedback de botão: 150ms a 250ms
Entrada de card: 350ms a 650ms
AnimatedNumber: 500ms a 900ms
Gauge/progresso: 700ms a 1100ms
Fluxo do simulador: até 1200ms
```

---

### 9.4 Redução de movimento

O app deve respeitar usuários que preferem menos movimento.

Implementar:

```txt
Preferência no app:
Animações ativadas/desativadas

CSS:
prefers-reduced-motion

Lógica:
se animações desativadas, mostrar transições mínimas
```

---

## 10. Estados vivos

Cada página deve ter estados visuais bem definidos.

Estados mínimos:

```txt
Carregando
Vazio
Com dados
Salvando
Salvo com sucesso
Erro
Alerta
Filtro aplicado
Item recém-adicionado
```

### 10.1 Estado vazio

Estados vazios devem parecer parte do produto, não ausência de implementação.

Exemplo para Rendas:

```txt
A grana extra ainda não apareceu.
Quando entrar freela, reembolso ou Pix recebido, ele vai aparecer aqui pra você acompanhar.
```

Exemplo para Contas:

```txt
Nenhum boleto inevitável cadastrado.
Ou você está livre, ou esqueceu de alguma coisa.
```

Exemplo para Investimentos:

```txt
Sua bufunfa ainda não foi plantada.
Cadastre um investimento ou simule um rendimento para começar.
```

### 10.2 Estado de sucesso

Exemplo:

```txt
Entrada registrada.
Seu dashboard já foi recalculado.
```

### 10.3 Estado de erro

Exemplo:

```txt
Não conseguimos salvar agora.
Tente novamente em alguns instantes.
```

---

## 11. Nomenclatura revisada

Termos confusos devem ser trocados ou explicados.

```txt
Meta protegida → Valor reservado
Margem de segurança → Reserva de imprevistos
Início do ciclo → Configuração avançada do ciclo
Leitura do mês → Resumo do mês
Próximo pagamento → Próxima entrada
Grana livre real → Grana livre agora / Bufunfa livre real com subtítulo
```

### 11.1 Termos que podem continuar

```txt
Derycash
Bufunfômetro
Posso gastar?
Monstro da fatura
Cofrinhos
Boletos inevitáveis
```

Esses nomes dão personalidade ao app, mas devem vir acompanhados de subtítulos explicativos.

Exemplo:

```txt
Monstro da fatura
Tudo que já caiu ou ainda vai cair no cartão neste mês.
```

---

## 12. Direção por página

### 12.1 Landing Page

Objetivo:

```txt
Apresentar o Derycash com impacto e clareza.
```

Direção visual:

```txt
Hero forte
Fundo dark com glows sutis
Preview visual do produto
Benefícios em cards
CTAs claros
Texto menos técnico
```

Elementos:

```txt
Logo
Navegação simples
Headline forte
CTA primário
CTA secundário
Preview do app
Cards de benefício
```

---

### 12.2 Login

Objetivo:

```txt
Permitir entrada rápida e segura.
```

Decisão importante:

A tela de login deve ser mais simples do que a landing page. Ela não precisa ter preview grande do dashboard.

Direção:

```txt
Card central ou levemente deslocado
Logo Derycash
Título direto
Campos de e-mail e senha
Botões Google/GitHub
Link de primeiro acesso
Link de esqueci senha
Mensagens de erro elegantes
Fundo dark com glow sutil
```

Evitar:

```txt
Mockup grande do dashboard
Excesso de texto
Muitos blocos institucionais
Distrações visuais
```

---

### 12.3 Dashboard

Objetivo:

```txt
Responder: como está minha vida financeira agora?
```

Direção:

```txt
Card hero com grana livre
Gauge ou visual principal
Botão “Entender cálculo”
Resumo do mês com linguagem humana
Métricas secundárias em grid
Gráfico de gastos por categoria
Próximos movimentos em timeline
```

Troca importante:

```txt
“Meta protegida” deve virar “Valor reservado”.
Subtítulo: “meta do mês + reserva de imprevistos”.
```

---

### 12.4 Rendas

Objetivo:

```txt
Registrar entradas extras sem parecer formulário seco.
```

Direção:

```txt
Resumo superior com três cards
Tabs: Histórico / Nova entrada
Estado vazio com ilustração
Formulário lateral claro
CTA principal “Salvar renda”
```

---

### 12.5 Posso gastar?

Objetivo:

```txt
Ser a experiência mais marcante do app.
```

Direção:

```txt
Fluxo guiado em 3 passos
Coluna esquerda com formulário
Coluna direita com resultado
Status grande e humano
Breakdown “Como decidimos?”
Botão para salvar compra
Mini cards de impacto
```

---

### 12.6 Investimentos

Objetivo:

```txt
Tornar investimentos menos cansativos e mais compreensíveis.
```

Direção:

```txt
Resumo superior de carteira
Tabs internas: Carteira / Analisar ativo / Simular rendimento / Importar extrato
Simulador com menos campos visíveis
Resultado visual com gráfico
Análise de ativo em card próprio
Tutorial da página
Aviso educativo
```

---

### 12.7 Onboarding / Perfil financeiro

Objetivo:

```txt
Configurar a realidade financeira sem parecer formulário técnico.
```

Direção:

```txt
Fluxo guiado por etapas
Campos agrupados
Termos claros
Reserva de imprevistos no lugar de margem de segurança
Início do ciclo escondido em configurações avançadas
Botão “Salvar perfil financeiro”
```

Etapas sugeridas:

```txt
1. Quanto entra por mês
2. Quando você recebe
3. Quanto quer reservar
4. Benefícios e configurações avançadas
```

---

### 12.8 Configurações

Objetivo:

```txt
Organizar preferências sem parecer painel técnico.
```

Direção:

```txt
Seções em cards:
Conta
Perfil financeiro
Preferências
Sistema
Acesso rápido
```

---

## 13. Componentes de ajuda

O Derycash deve ter ajuda contextual sem depender de manual externo.

Componentes:

```txt
HelpButton
HelpDrawer
InfoTooltip
CalculationBreakdownCard
PageTutorial
GlossaryTooltip
```

Exemplos de uso:

```txt
Dashboard:
“Entender cálculo”

Investimentos:
“Tutorial da página”

Perfil:
Tooltip em “Reserva de imprevistos”

Configurações:
Accordion “Configurações avançadas”
```

---

## 14. Componentes visuais prioritários

Ordem de criação recomendada:

```txt
1. AppShell
2. Sidebar
3. Topbar
4. PageHeader
5. SectionCard
6. MetricCard
7. StatusBadge
8. HelpButton
9. EmptyState
10. AnimatedNumber
11. MotionCard
12. ChartCard
13. CalculationBreakdownCard
14. AnimatedGauge
15. PageTutorial
```

---

## 15. Organização sugerida de estilos

Criar uma camada clara para tokens e estilos globais.

```txt
src/styles/
├── globals.css
├── theme.css
└── animations.css
```

```txt
src/lib/ui/
├── tokens.ts
├── status.ts
├── formatters.ts
└── copy.ts
```

Exemplo de tokens:

```ts
export const statusColors = {
  healthy: "text-emerald-300 border-emerald-500/30 bg-emerald-500/10",
  attention: "text-amber-300 border-amber-500/30 bg-amber-500/10",
  danger: "text-rose-300 border-rose-500/30 bg-rose-500/10",
  neutral: "text-slate-300 border-slate-500/30 bg-slate-500/10"
};
```

---

## 16. Ordem prática de implementação

### Fase 1 — Estrutura global

```txt
Criar AppShell
Criar Sidebar
Criar Topbar
Aplicar layout nas páginas internas
Remover navegação solta entre páginas
```

### Fase 2 — Design system base

```txt
Criar MetricCard
Criar SectionCard
Criar PageHeader
Criar StatusBadge
Criar HelpButton
Criar EmptyState
Padronizar botões e inputs
```

### Fase 3 — Dashboard novo

```txt
Refatorar hero de grana livre
Renomear Meta Protegida para Valor Reservado
Criar Entender cálculo
Humanizar Resumo do mês
Reorganizar métricas
Melhorar gráfico e próximos movimentos
```

### Fase 4 — Onboarding/Perfil

```txt
Transformar formulário em fluxo guiado
Trocar Margem de Segurança por Reserva de Imprevistos
Mover Início do Ciclo para Configurações Avançadas
Adicionar textos de apoio
```

### Fase 5 — Investimentos

```txt
Separar em tabs
Melhorar simulador
Criar resultados visuais
Criar tutorial da página
Adicionar aviso educativo
```

### Fase 6 — Posso gastar?

```txt
Reorganizar em duas colunas
Criar fluxo em 3 passos
Criar Como decidimos?
Melhorar resultado visual
```

### Fase 7 — Rendas, Configurações e Login

```txt
Refinar Rendas
Refinar Configurações
Criar login simples e premium
```

---

## 17. Checklist final deste apêndice

### Layout global

- [ ] Criar `AppShell`.
- [ ] Criar `Sidebar`.
- [ ] Criar `Topbar`.
- [ ] Aplicar layout nas páginas internas.
- [ ] Remover navegação solta por botões.

### Design system

- [ ] Definir tokens de cor.
- [ ] Definir estilos de card.
- [ ] Definir estilos de botão.
- [ ] Definir estilos de input.
- [ ] Definir estilos de badge.
- [ ] Criar `MetricCard`.
- [ ] Criar `SectionCard`.
- [ ] Criar `PageHeader`.
- [ ] Criar `EmptyState`.

### Motion

- [ ] Criar `AnimatedNumber`.
- [ ] Criar `MotionCard`.
- [ ] Criar `MotionList`.
- [ ] Criar `AnimatedGauge`.
- [ ] Criar helpers de Anime.js.
- [ ] Respeitar `prefers-reduced-motion`.
- [ ] Criar preferência de animações.

### UX/copy

- [ ] Trocar “Meta protegida” por “Valor reservado”.
- [ ] Trocar “Margem de segurança” por “Reserva de imprevistos”.
- [ ] Esconder “Início do ciclo” em configurações avançadas.
- [ ] Criar textos de ajuda por página.
- [ ] Criar botão “Entender cálculo”.
- [ ] Criar botão “Como usar esta página?”.

### Páginas

- [ ] Refatorar Dashboard.
- [ ] Refatorar Rendas.
- [ ] Refatorar Posso Gastar.
- [ ] Refatorar Investimentos.
- [ ] Refatorar Onboarding/Perfil.
- [ ] Refatorar Configurações.
- [ ] Refatorar Login com visual simples.

---

## 18. Decisão final

O Derycash deve evoluir visualmente com base em um design system próprio e uma experiência viva, mas controlada.

A meta não é apenas adicionar Anime.js. A meta é combinar:

```txt
Design system
Sidebar global
Componentes reutilizáveis
Tailwind bem padronizado
shadcn/Radix para interação
Recharts estilizado
Anime.js para movimento útil
Microcopy clara
Estados vivos
Ajuda contextual
```

Com essa base, o app pode deixar de parecer uma coleção de telas funcionais e passar a parecer um produto financeiro moderno, coerente e prazeroso de usar.
