# Derycash — Apêndice 7

## Backlog de Implementação Visual, UX e Refatoração de Telas

**Data:** 14/06/2026  
**Status:** Backlog prático inicial  
**Escopo:** transformar as decisões visuais e de UX em tarefas executáveis  
**Relação com documentos anteriores:** Derivado do plano inicial, dos apêndices 5 e 6, da revisão dos prints atuais e das referências visuais aprovadas.

---

## 1. Objetivo deste apêndice

Este documento transforma as decisões de UX, copy, direção visual, design system e motion em um backlog prático para guiar a próxima etapa do desenvolvimento do Derycash.

A ideia é evitar voltar ao código sem direção clara. Antes de implementar novas funcionalidades, o projeto precisa ganhar uma base visual consistente, navegação global e componentes reutilizáveis.

---

## 2. Contexto atual

O projeto já possui muitas funcionalidades em andamento, mas a revisão das telas mostrou que a experiência ainda precisa de uma etapa de produto.

Principais pontos identificados:

```txt
1. A navegação entre páginas não está prática.
2. Algumas páginas estão simples demais visualmente.
3. Algumas telas parecem formulários técnicos.
4. A página de investimentos está cansativa e rústica.
5. O dashboard tem informação demais com peso visual parecido.
6. Alguns termos confundem o usuário.
7. O app precisa de mais vida, movimento e estados bem desenhados.
8. O login deve ser simples, sem preview grande do dashboard.
```

---

## 3. Estratégia de execução

A ordem recomendada é:

```txt
1. Estrutura global
2. Design system base
3. Componentes reutilizáveis
4. Dashboard
5. Onboarding/perfil financeiro
6. Investimentos
7. Posso gastar?
8. Rendas
9. Configurações
10. Login
11. Polimento, estados e testes
```

A regra é não sair refatorando página por página isoladamente. Primeiro criar uma base comum, depois aplicar nas telas.

---

## 4. Modo planejamento durante pausa de desenvolvimento

Como o desenvolvimento do Derycash não será prioridade nesta semana por economia de tokens do Codex e foco no trabalho, este é um bom momento para:

```txt
- revisar documentação;
- decidir prioridades;
- organizar backlog;
- separar tarefas pequenas;
- criar nomes de componentes;
- definir padrões visuais;
- listar dúvidas de UX;
- revisar prints;
- mapear telas que serão refatoradas;
- preparar prompts ou instruções futuras para implementação;
- evitar gastar energia implementando sem direção.
```

Essa pausa é positiva porque reduz retrabalho.

---

# Prioridade 0 — Organização e segurança antes de continuar

## P0.1 — Salvar documentação no projeto

### Tarefa

Criar ou atualizar a pasta de documentação:

```txt
docs/
├── PLANO_DESENVOLVIMENTO_BUFUNFOMETRO.md
├── APENDICE_MOTION_DESIGN_DERYCASH.md
├── DERYCASH_APENDICE_2_IA_UX_INVESTIMENTOS.md
├── DERYCASH_APENDICE_3_IMPORTACAO_EXTRATOS_INVESTIMENTOS.md
├── DERYCASH_APENDICE_4_AUTH_ADMIN_SEGURANCA.md
├── APENDICE_5_UX_COPY_TUTORIAIS_E_CLAREZA.md
├── APENDICE_6_DIRECAO_VISUAL_DESIGN_SYSTEM_E_MOTION.md
└── APENDICE_7_BACKLOG_DE_IMPLEMENTACAO_VISUAL_E_UX.md
```

### Critério de aceite

```txt
Todos os documentos estão versionados no repositório.
O README aponta para a pasta docs.
Os nomes dos arquivos estão padronizados.
```

---

## P0.2 — Limpar arquivos sensíveis antes de compartilhar ou commitar

### Tarefa

Garantir que não serão commitados:

```txt
.env
.env.local
node_modules
.next
dist
build
coverage
.cache
tsconfig.tsbuildinfo
```

### Critério de aceite

```txt
.gitignore cobre arquivos sensíveis e pesados.
.env.example existe e não contém secrets reais.
Chaves expostas em ZIPs compartilhados são trocadas, se necessário.
```

---

# Prioridade 1 — Estrutura global de navegação

## P1.1 — Criar AppShell

### Objetivo

Criar um layout global para páginas internas.

### Arquivos sugeridos

```txt
src/components/layout/AppShell.tsx
src/components/layout/Sidebar.tsx
src/components/layout/Topbar.tsx
src/components/layout/UserMenu.tsx
src/components/layout/PageContent.tsx
```

### Requisitos

```txt
Sidebar fixa à esquerda.
Topbar com título, ação principal, ajuda e usuário.
Área de conteúdo com largura e espaçamento consistentes.
Responsivo.
```

### Critério de aceite

```txt
Todas as páginas internas usam o mesmo layout.
Não existem botões soltos de navegação entre páginas.
O item ativo da sidebar é destacado.
```

---

## P1.2 — Criar Sidebar global

### Itens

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

### Extras

```txt
Card pequeno de dica rápida.
Área do usuário.
Link para logout ou menu do perfil.
```

### Critério de aceite

```txt
Usuário consegue navegar pelo app inteiro pela sidebar.
A sidebar deixa claro qual página está ativa.
```

---

## P1.3 — Criar PageHeader padrão

### Objetivo

Padronizar título, subtítulo, ajuda e ação principal.

### Exemplo de API

```tsx
<PageHeader
  title="Rendas"
  description="Registre freelas, reembolsos, Pix recebidos e qualquer entrada extra que muda a grana livre do mês."
  helpLabel="Como usar esta página?"
  actionLabel="Nova entrada"
/>
```

### Critério de aceite

```txt
Todas as páginas internas têm título, subtítulo e ação clara.
```

---

# Prioridade 2 — Design system base

## P2.1 — Criar tokens visuais

### Arquivos sugeridos

```txt
src/lib/ui/tokens.ts
src/styles/theme.css
```

### Tokens

```txt
cores
gradientes
shadows/glows
radius
espaçamentos
status
```

### Critério de aceite

```txt
Cards, botões, badges e inputs usam padrões reutilizáveis.
```

---

## P2.2 — Criar componentes de card

### Componentes

```txt
MetricCard
SectionCard
FeatureCard
ActionCard
FormCard
```

### Critério de aceite

```txt
Dashboard, Rendas, Posso Gastar e Investimentos usam os mesmos cards base.
```

---

## P2.3 — Criar componentes de estado

### Componentes

```txt
EmptyState
LoadingState
ErrorState
SuccessToast
StatusBadge
```

### Critério de aceite

```txt
Telas vazias deixam de parecer “sem implementação”.
Erros e sucessos aparecem com visual consistente.
```

---

## P2.4 — Criar sistema de ajuda contextual

### Componentes

```txt
HelpButton
HelpDrawer
InfoTooltip
CalculationBreakdownCard
PageTutorial
GlossaryTooltip
```

### Critério de aceite

```txt
Dashboard possui “Entender cálculo”.
Investimentos possui “Tutorial da página”.
Onboarding possui tooltips nos termos financeiros.
```

---

# Prioridade 3 — Motion system

## P3.1 — Criar AnimatedNumber

### Uso

```txt
Grana livre
Renda prevista
Fatura atual
Valor reservado
Resultado de simulação
Investimentos
```

### Critério de aceite

```txt
Valores importantes animam ao carregar ou mudar.
Animação respeita preferência de reduzir movimento.
```

---

## P3.2 — Criar MotionCard e MotionList

### Uso

```txt
Entrada de cards no dashboard
Listas de próximos movimentos
Histórico de rendas
Linhas de tabela
```

### Critério de aceite

```txt
Cards entram em sequência.
Listas novas têm transição suave.
```

---

## P3.3 — Criar AnimatedGauge

### Uso

```txt
Dashboard / Bufunfômetro
Risco do mês
Grana livre
```

### Critério de aceite

```txt
Gauge preenche com animação curta.
Status visual muda de forma clara.
```

---

## P3.4 — Criar helpers de animação

### Arquivos sugeridos

```txt
src/lib/animations/
├── cards.animation.ts
├── numbers.animation.ts
├── tables.animation.ts
├── dashboard.animation.ts
├── simulator.animation.ts
└── charts.animation.ts
```

### Critério de aceite

```txt
Anime.js não fica espalhado sem padrão pelas páginas.
```

---

# Prioridade 4 — Dashboard

## P4.1 — Refatorar hero principal

### Nova estrutura

```txt
Card principal:
- Grana livre agora
- Gauge ou visual circular
- Status humano
- Botão “Entender cálculo”
```

### Critério de aceite

```txt
Usuário entende rapidamente quanto pode gastar.
O card principal tem mais peso visual que os secundários.
```

---

## P4.2 — Criar “Entender cálculo”

### Breakdown sugerido

```txt
Renda do mês
+ Renda extra
- Contas pendentes
- Fatura atual
- Gastos avulsos
- Valor reservado
= Grana livre agora
```

### Critério de aceite

```txt
Usuário consegue entender de onde veio o valor principal.
```

---

## P4.3 — Renomear termos no dashboard

### Trocas

```txt
Meta protegida → Valor reservado
Margem de segurança → Reserva de imprevistos
Leitura do mês → Resumo do mês
Próximo pagamento → Próxima entrada
```

### Critério de aceite

```txt
Nenhum termo confuso aparece sem explicação.
```

---

## P4.4 — Humanizar “Resumo do mês”

### Exemplo de tom

```txt
Sua grana está respirando bem. Depois de contas, fatura e valores reservados, ainda sobra uma margem confortável para o mês.
```

### Critério de aceite

```txt
Texto parece humano e útil, não mensagem robótica.
```

---

## P4.5 — Reorganizar cards secundários

### Cards

```txt
Renda prevista
Contas pendentes
Fatura atual
Valor reservado
Próxima entrada
Renda extra
Gastos avulsos
Risco do mês
```

### Critério de aceite

```txt
Métricas aparecem organizadas e com pesos visuais corretos.
```

---

## P4.6 — Melhorar gráficos e próximos movimentos

### Tarefas

```txt
Criar ChartCard.
Customizar tooltip.
Melhorar legenda.
Avaliar inverter gráfico e próximos movimentos.
Criar timeline de próximos movimentos.
```

### Critério de aceite

```txt
Gráfico e próximos movimentos parecem parte do mesmo design system.
```

---

# Prioridade 5 — Onboarding / Perfil financeiro

## P5.1 — Transformar formulário em fluxo guiado

### Etapas

```txt
1. Quanto entra por mês
2. Quando você recebe
3. Quanto quer reservar
4. Benefícios e configurações avançadas
```

### Critério de aceite

```txt
Tela não parece formulário técnico.
Usuário entende por que está preenchendo cada informação.
```

---

## P5.2 — Trocar nomenclaturas

### Trocas

```txt
Margem de segurança → Reserva de imprevistos
Início do ciclo → Configurações avançadas
```

### Critério de aceite

```txt
Usuário não precisa perguntar o que é margem de segurança ou início do ciclo.
```

---

## P5.3 — Adicionar textos de apoio

### Exemplos

```txt
Reserva de imprevistos:
“Um valor que o app tira da sua grana livre para evitar susto no mês.”

Dia do salário:
“Usamos essa data para prever sua próxima entrada.”

Percentual do salário:
“Define quanto da renda mensal entra nessa data.”
```

### Critério de aceite

```txt
Campos importantes têm helper text ou tooltip.
```

---

# Prioridade 6 — Investimentos

## P6.1 — Separar Investimentos em tabs

### Tabs

```txt
Carteira
Analisar ativo
Simular rendimento
Importar extrato
```

### Critério de aceite

```txt
Tela não parece uma junção de ferramentas soltas.
Usuário sabe onde clicar para cada tarefa.
```

---

## P6.2 — Refatorar simulador de investimentos

### Nova direção

```txt
Menos campos visíveis.
Campos agrupados.
Resultado ao lado.
Gráfico de projeção.
Aviso educativo.
```

### Critério de aceite

```txt
Simulador parece convidativo, não cansativo.
```

---

## P6.3 — Criar resultado visual de simulação

### Métricas

```txt
Total aportado
Rendimento estimado
Valor final estimado
Prazo
```

### Critério de aceite

```txt
Resultado fica fácil de entender visualmente.
```

---

## P6.4 — Criar tutorial da página

### Conteúdo mínimo

```txt
Como cadastrar carteira
Como analisar ativo
Como simular rendimento
O que é risco
O que é rentabilidade
Aviso de que não é recomendação financeira
```

### Critério de aceite

```txt
Usuário iniciante entende a página sem precisar pesquisar fora.
```

---

# Prioridade 7 — Posso gastar?

## P7.1 — Reorganizar em duas colunas

### Coluna esquerda

```txt
Formulário da compra
```

### Coluna direita

```txt
Resultado
Impacto
Como decidimos?
Salvar compra
```

### Critério de aceite

```txt
Fluxo fica claro: preencher → simular → entender → salvar.
```

---

## P7.2 — Criar stepper

### Etapas

```txt
1. Preencha
2. Simule
3. Entenda o impacto
```

### Critério de aceite

```txt
Usuário entende que a tela é um fluxo guiado.
```

---

## P7.3 — Criar card “Como decidimos?”

### Breakdown

```txt
Grana livre atual
- impacto imediato
- impacto na fatura
= sobra projetada
```

### Critério de aceite

```txt
Resultado não parece arbitrário.
```

---

## P7.4 — Melhorar status final

### Exemplos

```txt
Cabe sem drama. A bufunfa ainda respira.
Pode, mas vai apertar um pouco.
Melhor evitar agora.
Nem inventa. A grana está no modo sobrevivência.
```

### Critério de aceite

```txt
Status é humano, útil e coerente com o risco.
```

---

# Prioridade 8 — Rendas

## P8.1 — Criar estrutura com resumo + tabs

### Estrutura

```txt
Resumo superior:
- Entradas no mês
- Extra no mês
- Histórico total

Tabs:
- Histórico
- Nova entrada
```

### Critério de aceite

```txt
Página deixa de parecer simples demais.
```

---

## P8.2 — Melhorar estado vazio

### Texto sugerido

```txt
A grana extra ainda não apareceu.
Quando entrar freela, reembolso ou Pix recebido, ele vai aparecer aqui pra você acompanhar.
```

### Critério de aceite

```txt
Estado vazio explica o que fazer e para que serve a tela.
```

---

## P8.3 — Melhorar formulário de renda

### Campos

```txt
Descrição
Valor
Data
Tipo de entrada
Observação opcional
```

### Critério de aceite

```txt
Formulário é leve e rápido de preencher.
```

---

# Prioridade 9 — Configurações

## P9.1 — Reorganizar em seções

### Seções

```txt
Conta
Perfil financeiro
Preferências
Sistema
Acesso rápido
```

### Critério de aceite

```txt
Tela parece área de configurações de produto, não painel técnico.
```

---

## P9.2 — Adicionar preferências visuais

### Opções

```txt
Tema
Animações
Modo simples/detalhado
```

### Critério de aceite

```txt
Usuário consegue ajustar experiência visual.
```

---

# Prioridade 10 — Login

## P10.1 — Refatorar login com visual simples

### Direção

```txt
Card central limpo
Logo Derycash
Título “Entrar na sua conta”
Subtítulo curto
E-mail
Senha
Entrar
Google
GitHub
Primeiro acesso?
Esqueci minha senha
```

### Evitar

```txt
Preview grande do dashboard
Excesso de texto
Muitos blocos competindo com o formulário
```

### Critério de aceite

```txt
Login fica bonito, rápido e objetivo.
```

---

## P10.2 — Melhorar estados de erro

### Mensagens

```txt
E-mail ou senha inválidos.
Sua conta está desativada.
Você precisa alterar sua senha antes de continuar.
Não foi possível conectar ao servidor.
Sua sessão expirou. Faça login novamente.
```

### Critério de aceite

```txt
Usuário entende o problema sem ver erro genérico.
```

---

# Prioridade 11 — Tabelas e listas

## P11.1 — Criar padrão visual de tabela

### Componentes

```txt
DataTableShell
DataTableHeader
DataTableToolbar
DataTableRow
DataTableEmptyState
DataTableStatusBadge
```

### Critério de aceite

```txt
Tabelas deixam de parecer HTML básico.
```

---

## P11.2 — Melhorar interações de tabela

### Interações

```txt
Hover de linha
Linha recém-adicionada
Mudança de status
Filtros
Ordenação
Ações compactas
```

### Critério de aceite

```txt
Tabela parece funcional, moderna e agradável.
```

---

# Prioridade 12 — QA visual e testes

## P12.1 — Checklist visual por página

### Verificar

```txt
Título claro
Subtítulo claro
Ação principal visível
Ajuda contextual presente
Estado vazio
Loading
Erro
Responsividade
Sidebar ativa
Nomenclatura clara
```

### Critério de aceite

```txt
Toda página passa pelo mesmo checklist antes de ser considerada pronta.
```

---

## P12.2 — Testes de fluxo

### Fluxos mínimos

```txt
Login
Onboarding
Dashboard
Registrar renda
Simular compra
Salvar compra
Simular investimento
Abrir tutorial
Entender cálculo
```

### Critério de aceite

```txt
Fluxos principais funcionam sem depender de comportamento manual incerto.
```

---

# 13. Ordem prática resumida

```txt
1. AppShell + Sidebar + Topbar
2. PageHeader + componentes base
3. Tokens visuais e estilos globais
4. Motion components
5. Dashboard novo
6. Onboarding novo
7. Investimentos novo
8. Posso Gastar novo
9. Rendas novo
10. Configurações nova
11. Login simples
12. Tabelas/listas
13. QA visual e testes
```

---

# 14. Critérios gerais de pronto

Uma tela só deve ser considerada pronta quando:

```txt
- tem layout dentro do AppShell;
- tem título e subtítulo claros;
- tem ação principal evidente;
- possui ajuda contextual;
- usa componentes reutilizáveis;
- tem estado vazio;
- tem loading;
- tem erro;
- possui microcopy humana;
- respeita nomenclatura revisada;
- funciona bem em desktop;
- tem caminho planejado para responsividade mobile;
- não parece HTML básico;
- tem pelo menos uma microinteração útil.
```

---

# 15. Decisão final

O próximo avanço do Derycash deve priorizar a fundação visual e de experiência antes de expandir funcionalidades.

A sequência recomendada é:

```txt
Primeiro: estrutura global e design system.
Depois: dashboard e onboarding.
Depois: investimentos e simuladores.
Depois: páginas secundárias e polimento.
```

Essa ordem evita retrabalho, reduz inconsistência visual e transforma o projeto em um produto mais forte, mais claro e mais agradável de usar.
