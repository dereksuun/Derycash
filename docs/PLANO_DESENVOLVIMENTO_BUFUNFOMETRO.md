# Bufunfômetro — Plano Técnico e Conceitual de Desenvolvimento

> **Versão:** 1.0  
> **Data:** 2026-06-11  
> **Projeto:** Aplicação web fullstack de controle financeiro pessoal  
> **Deploy alvo:** Vercel  
> **Banco alvo:** Postgres via Vercel Marketplace, preferencialmente Neon/Supabase/integração gratuita compatível  
> **Foco:** custo zero ou o mais próximo possível de zero  

---

## Sumário

1. [Visão geral](#1-visão-geral)
2. [Conceito do produto](#2-conceito-do-produto)
3. [Problema que o app resolve](#3-problema-que-o-app-resolve)
4. [Princípios do produto](#4-princípios-do-produto)
5. [Escopo do projeto](#5-escopo-do-projeto)
6. [Stack técnica](#6-stack-técnica)
7. [Arquitetura geral](#7-arquitetura-geral)
8. [Estrutura de pastas](#8-estrutura-de-pastas)
9. [Módulos do sistema](#9-módulos-do-sistema)
10. [Regras de negócio](#10-regras-de-negócio)
11. [Modelagem de dados](#11-modelagem-de-dados)
12. [Prisma Schema inicial](#12-prisma-schema-inicial)
13. [APIs internas](#13-apis-internas)
14. [Integrações externas](#14-integrações-externas)
15. [Motion design, Anime.js e identidade visual](#15-motion-design-animejs-e-identidade-visual)
16. [UI/UX e experiência de uso](#16-uiux-e-experiência-de-uso)
17. [Autenticação e segurança](#17-autenticação-e-segurança)
18. [Deploy na Vercel](#18-deploy-na-vercel)
19. [Estratégia de custo zero](#19-estratégia-de-custo-zero)
20. [Testes](#20-testes)
21. [Roadmap de desenvolvimento](#21-roadmap-de-desenvolvimento)
22. [Critérios de MVP](#22-critérios-de-mvp)
23. [Funcionalidades futuras](#23-funcionalidades-futuras)
24. [README e apresentação para portfólio](#24-readme-e-apresentação-para-portfólio)
25. [Avisos e limites financeiros](#25-avisos-e-limites-financeiros)
26. [Checklist técnico final](#26-checklist-técnico-final)
27. [Referências técnicas](#27-referências-técnicas)

---

# 1. Visão geral

O **Bufunfômetro** é uma aplicação web fullstack para controle financeiro pessoal, com foco em mostrar ao usuário **quanto dinheiro ele realmente pode usar** depois de considerar salário, adiantamento, contas fixas, cartão de crédito, parcelas, metas financeiras, margem de segurança e investimentos.

O projeto não deve ser uma simples tabela de gastos. O objetivo é criar uma experiência mais próxima de um app financeiro moderno, visual, interativo, com personalidade própria, linguagem divertida e decisões guiadas.

O sistema deve ser útil para a vida real e também forte como projeto de portfólio.

---

# 2. Conceito do produto

## 2.1 Nome

```text
Bufunfômetro
```

## 2.2 Ideia central

```text
Medir quanto da sua bufunfa ainda está realmente livre antes dela sumir.
```

## 2.3 Frase principal

```text
O app que mede sua bufunfa antes dela sumir.
```

## 2.4 Descrição curta

```text
O Bufunfômetro organiza salário, adiantamento, contas, faturas, metas e investimentos para mostrar quanto dinheiro você realmente pode gastar sem comprometer seus objetivos.
```

## 2.5 Diferencial

O diferencial do Bufunfômetro não é apenas registrar gastos.

O diferencial é calcular a:

```text
Bufunfa livre real
```

Ou seja:

```text
Dinheiro disponível
- contas fixas
- contas variáveis previstas
- fatura do cartão
- parcelas futuras
- metas protegidas
- margem de segurança
= dinheiro realmente livre
```

## 2.6 Tom de voz

O tom deve ser:

- divertido;
- brasileiro;
- direto;
- humano;
- moderno;
- útil;
- sem parecer uma planilha;
- sem perder responsabilidade financeira.

Exemplos de mensagens:

```text
Sua bufunfa ainda respira.
O monstro da fatura já comeu 38% da sua renda.
Essa compra cabe, mas vai deixar o mês apertado.
Meta protegida. Rolê autorizado.
Segura essa emoção, campeão.
Você tem R$ 420 livres até o próximo pagamento.
Essa compra vai machucar a fatura.
Nem inventa. A bufunfa já está no modo sobrevivência.
```

---

# 3. Problema que o app resolve

O problema principal não é só “não saber onde gastou”.

O problema real é:

```text
A pessoa olha o saldo da conta e acha que pode gastar,
mas esquece que ainda tem contas, fatura, parcelas e metas pela frente.
```

O Bufunfômetro deve resolver isso mostrando:

- quanto dinheiro entrou;
- quanto ainda vai entrar;
- quanto já está comprometido;
- quanto precisa ser protegido;
- quanto sobra de verdade;
- se uma compra nova cabe ou não;
- se o cartão está ficando perigoso;
- se a meta do mês ainda está possível.

---

# 4. Princípios do produto

## 4.1 Não ser uma planilha

Se fosse para o usuário preencher tabela, ele usaria Excel.

O app deve ter:

- cards visuais;
- medidores;
- timeline do mês;
- alertas;
- simuladores;
- microinterações;
- animações;
- linguagem própria;
- fluxo rápido de uso.

## 4.2 Mostrar decisão, não só dado

O sistema não deve apenas mostrar:

```text
Você gastou R$ 300.
```

Deve mostrar:

```text
Esse gasto reduziu sua bufunfa livre para R$ 180 até o dia 20.
```

## 4.3 Priorizar clareza

Toda tela deve responder uma pergunta prática.

Exemplos:

```text
Quanto eu posso gastar?
Quais contas ainda faltam?
Minha fatura está segura?
Quanto falta para minha meta?
Se eu comprar isso, o que acontece?
```

## 4.4 Mobile-first

Controle financeiro costuma ser consultado rapidamente.

O app deve ser construído primeiro para celular e depois adaptado para desktop.

## 4.5 Custo zero

O projeto deve ser pensado para rodar sem custos mensais obrigatórios.

Preferências:

- Vercel Hobby;
- banco gratuito via Vercel Marketplace;
- APIs públicas;
- cache local no banco;
- cron diário;
- sem serviços pagos obrigatórios;
- sem IA paga no MVP.

---

# 5. Escopo do projeto

O app deve considerar todos os pontos discutidos:

## 5.1 Realidade financeira inicial

```text
Salário principal no dia 5
Adiantamento no dia 20
Divisão provavelmente 60/40
Vale-transporte direto no Bilhete Único
Vale-alimentação direto no Ticket
VT e VA não entram no cálculo da bufunfa livre
```

## 5.2 Elementos financeiros considerados

- salário;
- adiantamento;
- rendas extras;
- contas fixas;
- mensalidades;
- contas variáveis;
- cartão de crédito;
- compras parceladas;
- gastos avulsos;
- metas financeiras;
- cofrinhos;
- investimentos;
- indicadores de mercado;
- simulações de rendimento;
- margem de segurança;
- previsão até o próximo pagamento.

## 5.3 Principais features

- onboarding financeiro;
- dashboard principal;
- cálculo de bufunfa livre real;
- controle de contas fixas;
- controle de cartão de crédito;
- controle de compras parceladas;
- controle de gastos avulsos;
- cofrinhos/metas;
- simulador “Posso Gastar?”;
- simulador de investimentos;
- indicadores financeiros via APIs externas;
- dicas educativas de investimento;
- visual dark, moderno e colorido;
- animações com Anime.js;
- deploy na Vercel;
- banco Postgres via Vercel Marketplace.

---

# 6. Stack técnica

## 6.1 Frontend

```text
Next.js
TypeScript
Tailwind CSS
shadcn/ui
Radix UI
Lucide React
Recharts
Anime.js
React Hook Form
Zod
date-fns
Zustand
```

## 6.2 Backend

O backend será implementado dentro do próprio Next.js.

```text
Next.js Route Handlers
Server Actions
Server Components
Prisma ORM
Postgres
```

## 6.3 Banco de dados

```text
Postgres via Vercel Marketplace
```

Opções prováveis:

```text
Neon Postgres
Supabase Postgres
Outro provedor Postgres disponível na Vercel Marketplace com plano gratuito
```

Observação importante:

```text
O antigo Vercel Postgres não deve ser tratado como serviço novo padrão.
Para novos projetos, a estratégia deve ser conectar um Postgres pelo Vercel Marketplace.
```

## 6.4 ORM

```text
Prisma
```

Motivos:

- integração forte com TypeScript;
- migrations organizadas;
- modelagem clara;
- excelente para portfólio;
- boa DX;
- fácil manutenção.

## 6.5 Autenticação

```text
Auth.js / NextAuth
```

Estratégia inicial:

```text
Login com GitHub
Login com Google
```

Evitar, no MVP:

```text
e-mail e senha próprios
recuperação de senha
confirmação de e-mail
```

Motivo:

```text
Reduz complexidade e evita lidar com armazenamento de senha.
```

## 6.6 Formulários e validação

```text
React Hook Form
Zod
@hookform/resolvers
```

Uso:

- cadastro de renda;
- cadastro de contas;
- cadastro de cartão;
- cadastro de gastos;
- criação de metas;
- simulação de compra;
- simulação de investimento;
- onboarding.

## 6.7 Gráficos

```text
Recharts
```

Uso:

- distribuição de gastos;
- evolução de metas;
- crescimento de investimento;
- fatura por mês;
- renda x despesas;
- projeções futuras.

## 6.8 Datas

```text
date-fns
```

Uso:

- ciclo financeiro;
- próximo pagamento;
- fatura;
- vencimentos;
- parcelas;
- filtros mensais;
- projeções.

## 6.9 Animações

```text
Anime.js
```

Uso:

- landing page;
- cards animados;
- medidor principal;
- transições;
- microinterações;
- gauge do Bufunfômetro;
- simulação de compra;
- progresso de metas;
- objetos arrastáveis;
- scroll animations.

## 6.10 Testes

```text
Vitest
React Testing Library
Playwright
```

Uso:

- testes unitários das regras financeiras;
- testes de componentes;
- testes de fluxo principal.

## 6.11 Qualidade de código

```text
ESLint
Prettier
Husky
lint-staged
```

Uso opcional, mas recomendado.

---

# 7. Arquitetura geral

## 7.1 Fluxo macro

```text
Usuário
  ↓
Next.js App Router
  ↓
Server Components / Client Components
  ↓
Server Actions / Route Handlers
  ↓
Services
  ↓
Regras financeiras
  ↓
Prisma
  ↓
Postgres
```

## 7.2 Separação de responsabilidades

## UI

Responsável por:

- renderizar telas;
- capturar inputs;
- exibir estados;
- exibir animações;
- mostrar feedbacks.

## Server Actions / API Routes

Responsáveis por:

- receber requisições;
- validar sessão;
- validar dados;
- chamar services;
- retornar resposta.

## Services

Responsáveis por:

- orquestrar lógica;
- buscar dados;
- chamar regras financeiras;
- salvar no banco.

## Finance Lib

Responsável por:

- cálculo de bufunfa livre;
- cálculo de parcelas;
- cálculo de fatura;
- cálculo de metas;
- simulação de investimentos;
- classificação de risco;
- previsão de fluxo de caixa.

## Prisma

Responsável por:

- acesso ao banco;
- migrations;
- tipagem das entidades;
- queries.

---

# 8. Estrutura de pastas

```text
bufunfometro/
├── prisma/
│   ├── schema.prisma
│   └── migrations/
├── public/
│   ├── icons/
│   ├── illustrations/
│   └── brand/
├── src/
│   ├── app/
│   │   ├── (marketing)/
│   │   │   └── page.tsx
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   └── callback/
│   │   ├── (dashboard)/
│   │   │   ├── dashboard/
│   │   │   ├── contas/
│   │   │   ├── cartoes/
│   │   │   ├── gastos/
│   │   │   ├── metas/
│   │   │   ├── investimentos/
│   │   │   ├── posso-gastar/
│   │   │   └── configuracoes/
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   ├── financial-profile/
│   │   │   ├── incomes/
│   │   │   ├── recurring-expenses/
│   │   │   ├── credit-cards/
│   │   │   ├── credit-card-purchases/
│   │   │   ├── goals/
│   │   │   ├── investments/
│   │   │   ├── simulator/
│   │   │   ├── market-data/
│   │   │   └── cron/
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   ├── dashboard/
│   │   ├── forms/
│   │   ├── charts/
│   │   ├── feedback/
│   │   ├── motion/
│   │   └── marketing/
│   ├── lib/
│   │   ├── auth/
│   │   ├── db/
│   │   ├── finance/
│   │   ├── integrations/
│   │   ├── animations/
│   │   ├── validations/
│   │   ├── utils/
│   │   └── constants/
│   ├── server/
│   │   ├── actions/
│   │   ├── queries/
│   │   └── services/
│   ├── styles/
│   └── types/
├── tests/
│   ├── unit/
│   ├── components/
│   └── e2e/
├── .env.example
├── package.json
├── README.md
├── vercel.json
└── PLANO_DESENVOLVIMENTO.md
```

---

# 9. Módulos do sistema

# 9.1 Landing Page

## Objetivo

Apresentar o Bufunfômetro e mostrar que o produto não é uma planilha.

## Seções

- hero;
- problema;
- solução;
- preview do dashboard;
- features principais;
- demonstração da tela “Posso Gastar?”;
- seção de metas;
- seção de investimentos;
- CTA para entrar.

## Copy sugerida

```text
Meça sua bufunfa antes dela sumir.

O Bufunfômetro organiza contas, faturas, metas e investimentos para mostrar quanto dinheiro você realmente pode gastar.
```

## Elementos visuais

- fundo escuro;
- gradientes coloridos;
- cards animados;
- números animando;
- linha de gráfico desenhando;
- objetos financeiros abstratos;
- scroll animations.

---

# 9.2 Autenticação

## Objetivo

Permitir entrada segura no sistema.

## Login inicial

```text
GitHub
Google
```

## Rotas protegidas

```text
/dashboard
/contas
/cartoes
/gastos
/metas
/investimentos
/posso-gastar
/configuracoes
```

## Regra

Nenhum dado financeiro deve ser acessado sem sessão.

---

# 9.3 Onboarding Financeiro

## Objetivo

Configurar a realidade financeira do usuário.

## Passos

1. renda mensal;
2. salário e adiantamento;
3. benefícios que não entram na conta;
4. contas fixas principais;
5. cartão de crédito;
6. meta mensal;
7. margem de segurança;
8. primeiro cofrinho.

## Configuração inicial específica

```text
Salário principal: dia 5
Adiantamento: dia 20
Divisão: 60/40
Vale-transporte: não entra
Vale-alimentação: não entra
```

## Campos

```text
monthlyIncomeCents
mainPaymentDay
advancePaymentDay
mainPaymentPercent
advancePaymentPercent
includeMealVoucher
includeTransportVoucher
monthlySavingGoalCents
safetyMarginCents
cycleStartDay
```

---

# 9.4 Dashboard — Meu Bufunfômetro

## Objetivo

Mostrar a situação financeira real do mês.

## Cards principais

```text
Bufunfa livre real
Renda prevista
Dinheiro recebido
Contas pendentes
Fatura atual
Parcelas futuras
Meta protegida
Próximo pagamento
Risco do mês
```

## Componentes

```text
RealFreeMoneyCard
BufunfometroGauge
NextPaymentCard
MonthlyTimeline
CreditCardRiskCard
GoalProgressCard
PendingBillsCard
SpendingCategoryChart
CashFlowPreview
AlertCard
```

## Exemplo de mensagem

```text
Você tem R$ 420 livres até o dia 20.
Sua meta do mês é guardar R$ 1.000.
Você já protegeu R$ 600.
Faltam R$ 400.
O monstro da fatura já comeu 38% da sua renda.
```

---

# 9.5 Rendas

## Objetivo

Controlar entradas de dinheiro.

## Tipos

```text
Salário
Adiantamento
Freela
Pix recebido
Renda extra
Reembolso
Outros
```

## Regras

O salário e adiantamento podem ser gerados automaticamente com base no perfil financeiro.

Exemplo:

```text
Renda líquida mensal: R$ 4.000
Salário principal: 60% = R$ 2.400 no dia 5
Adiantamento: 40% = R$ 1.600 no dia 20
```

O percentual precisa ser configurável.

---

# 9.6 Contas Fixas, Contas Variáveis e Mensalidades

## Objetivo

Cadastrar compromissos financeiros recorrentes.

## Exemplos

```text
Aluguel
Condomínio
Luz
Água
Internet
Celular
Academia
Faculdade
Curso
Streaming
Plano de saúde
Seguro
Financiamento
Empréstimo
Assinaturas
```

## Tipos

```text
Fixa
Variável
Temporária
Assinatura
Financiamento
Empréstimo
```

## Campos

```text
Nome
Valor esperado
Valor real
Dia de vencimento
Categoria
Forma de pagamento
É essencial?
É variável?
Recorrência
Data de início
Data de fim
Status
Observação
```

## Status

```text
Pendente
Pago
Atrasado
Ignorado
Cancelado
```

## Contas variáveis

Para luz, água e outras contas variáveis:

```text
Valor estimado
Valor real do mês
Média dos últimos meses
Histórico
```

Exemplo:

```text
Luz
Estimado: R$ 180
Real em junho: R$ 212
Média dos últimos 3 meses: R$ 195
```

---

# 9.7 Cartão de Crédito

## Objetivo

Controlar fatura atual, próximas faturas e parcelas futuras.

## Entidades

```text
CreditCard
CreditCardPurchase
CreditCardInstallment
CreditCardInvoice
```

## Dados do cartão

```text
Nome
Instituição
Limite
Dia de fechamento
Dia de vencimento
Cor
Ativo/inativo
```

## Dados da compra

```text
Descrição
Valor total
Data da compra
Categoria
Número de parcelas
Cartão usado
Observação
```

## Regras de parcelamento

Uma compra de R$ 300 em 3x gera:

```text
Parcela 1: R$ 100
Parcela 2: R$ 100
Parcela 3: R$ 100
```

As parcelas devem ser distribuídas nas faturas corretas conforme:

```text
Data da compra
Dia de fechamento do cartão
Dia de vencimento do cartão
Número de parcelas
```

## Status de risco da fatura

```text
Seguro
Atenção
Perigoso
Caótico
```

Regra inicial sugerida:

```text
Até 25% da renda mensal: seguro
25% a 40%: atenção
40% a 60%: perigoso
Acima de 60%: caótico
```

---

# 9.8 Gastos Avulsos

## Objetivo

Registrar gastos do dia a dia que não são contas fixas.

## Exemplos

```text
Delivery
Rolê
Roupa
Presente
Cinema
Mercado extra
Farmácia
Transporte fora do VT
Compras pequenas
```

## Campos

```text
Descrição
Valor
Data
Categoria
Forma de pagamento
Essencial?
Observação
```

## Formas de pagamento

```text
Débito
Pix
Dinheiro
Cartão de crédito
Cartão de débito
Outro
```

Se for cartão de crédito, o sistema pode perguntar se deve criar uma compra no cartão.

---

# 9.9 Categorias

## Categorias iniciais

```text
Casa
Contas
Alimentação
Transporte
Saúde
Educação
Lazer
Roupas
Presentes
Assinaturas
Investimentos
Cartão
Outros
```

## Campos

```text
Nome
Ícone
Cor
Tipo
Ativa/inativa
```

## Tipos

```text
Entrada
Despesa
Meta
Investimento
Cartão
```

---

# 9.10 Cofrinhos / Metas

## Objetivo

Controlar objetivos financeiros.

## Exemplos

```text
Reserva de emergência
Entrada de apartamento
Viagem
Celular
Investimento mensal
Curso
Liberdade financeira
```

## Campos

```text
Nome
Descrição
Valor alvo
Valor atual
Valor mensal planejado
Prazo desejado
Prioridade
Tipo de objetivo
Liquidez necessária
Risco máximo aceito
Status
```

## Cálculos

O sistema deve calcular:

```text
Quanto falta
Percentual concluído
Meses até concluir no ritmo atual
Valor necessário por mês para bater o prazo
Atraso ou avanço em relação ao plano
```

## Exemplo

```text
Meta: Reserva de emergência
Alvo: R$ 10.000
Atual: R$ 1.500
Falta: R$ 8.500
Guardando R$ 1.000/mês, chega em aproximadamente 9 meses.
```

---

# 9.11 Investimentos

## Objetivo

Ajudar o usuário a estudar opções conservadoras e simular crescimento do dinheiro.

O sistema não deve se posicionar como consultor financeiro.

## Tipos iniciais

```text
Tesouro Selic
Tesouro IPCA+
CDB liquidez diária
CDB prazo fechado
RDB/caixinha
Poupança
Fundo conservador
ETF
FII
Ação
Cripto
Outro
```

## MVP deve priorizar

```text
Tesouro Selic
Tesouro IPCA+
CDB liquidez diária
Poupança
RDB/caixinha
```

## Campos

```text
Nome
Tipo
Valor investido
Data de início
Rentabilidade esperada
Liquidez
Risco
Objetivo vinculado
Observação
```

## Simulador

Inputs:

```text
Valor inicial
Aporte mensal
Prazo
Rentabilidade mensal estimada
Tipo de investimento
Objetivo vinculado
```

Outputs:

```text
Total aportado
Rendimento estimado
Valor final estimado
Tempo até objetivo
```

## Aviso

```text
Esta simulação é apenas educativa e usa taxas estimadas. Rentabilidade passada ou estimada não garante resultado futuro.
```

---

# 9.12 Dicas Educativas de Investimento

## Objetivo

Sugerir opções para estudo com base no objetivo.

O sistema não deve dizer:

```text
Invista em X.
```

Deve dizer:

```text
Para esse objetivo, estas opções costumam fazer sentido para estudar.
```

## Entradas da regra

```text
Tipo da meta
Prazo
Liquidez necessária
Risco máximo aceito
Reserva de emergência completa?
Valor disponível para aporte
```

## Exemplo: reserva de emergência

```text
Objetivo: reserva
Prazo: curto
Liquidez: alta
Risco: baixo
```

Saída:

```text
Para reserva de emergência, priorize estudar opções com alta liquidez e baixo risco, como Tesouro Selic, CDB com liquidez diária e RDB/caixinha com liquidez diária.
```

## Exemplo: entrada de apartamento

```text
Objetivo: entrada de apartamento
Prazo: médio/longo
Liquidez: média
Risco: baixo/moderado
```

Saída:

```text
Para uma entrada de imóvel, faz sentido estudar opções conservadoras com prazo compatível, como Tesouro Selic, Tesouro IPCA+ em alguns cenários e CDBs de prazo definido.
```

---

# 9.13 Tela “Posso Gastar?”

## Objetivo

Simular o impacto de uma compra antes de fazê-la.

## Inputs

```text
Valor da compra
Categoria
Forma de pagamento
Cartão, se aplicável
Número de parcelas
Data da compra
É essencial?
```

## Processamento

O sistema deve:

```text
Identificar o mês atual
Verificar saldo livre real
Verificar contas pendentes
Verificar meta do mês
Verificar fatura atual
Simular parcelas futuras
Calcular impacto no mês atual
Calcular impacto nos próximos meses
Gerar resposta com status
```

## Status possíveis

```text
Pode gastar
Pode, mas com atenção
Melhor evitar
Nem inventa
```

## Exemplo de resposta

```text
Essa compra adiciona R$ 116,66 nas próximas 3 faturas.

Impacto:
Julho: +R$ 116,66
Agosto: +R$ 116,66
Setembro: +R$ 116,66

Resultado:
Pode comprar, mas sua bufunfa livre cai para R$ 180 até o próximo pagamento.
```

## Algoritmo conceitual

```text
1. Receber dados da compra
2. Converter valor para centavos
3. Se for parcelada:
   3.1 Dividir em parcelas
   3.2 Distribuir parcelas nas faturas corretas
4. Buscar renda prevista do mês
5. Buscar contas fixas pendentes
6. Buscar gastos já registrados
7. Buscar fatura atual e futura
8. Buscar meta mínima do mês
9. Calcular bufunfa livre antes da compra
10. Calcular bufunfa livre depois da compra
11. Classificar risco
12. Retornar explicação amigável
```

---

# 10. Regras de negócio

# 10.1 Valores monetários

Não usar `float` para dinheiro.

Recomendação:

```text
Salvar todos os valores em centavos como inteiro.
```

Exemplos:

```text
R$ 10,50 => 1050
R$ 100,00 => 10000
```

Motivo:

```text
Evita erro de arredondamento.
Facilita soma.
Facilita comparação.
Facilita regras de negócio.
```

---

# 10.2 Bufunfa Livre Real

## Fórmula base

```text
Bufunfa livre real =
Dinheiro disponível
- contas pendentes
- fatura atual
- gastos previstos até o próximo pagamento
- meta protegida
- margem de segurança
```

## Fórmula mensal

```text
Livre real do mês =
renda recebida + renda prevista
- contas fixas do mês
- contas variáveis previstas
- fatura do cartão
- gastos avulsos
- parcelas
- meta mensal
- margem de segurança
```

---

# 10.3 Próximo pagamento

O sistema deve considerar a data atual.

Exemplo:

```text
Hoje é dia 8.
Próximo pagamento: dia 20.
Fase atual: entre salário e adiantamento.
```

Exemplo:

```text
Hoje é dia 23.
Próximo pagamento: dia 5 do próximo mês.
Fase atual: depois do adiantamento.
```

---

# 10.4 Fases do mês

Para a configuração inicial:

```text
Fase 1: dia 5 até dia 19
Fase 2: dia 20 até dia 4 do próximo mês
```

## Fase 1

```text
Salário principal recebido.
Adiantamento ainda não recebido.
Controle mais forte até o dia 20.
```

## Fase 2

```text
Adiantamento recebido.
Foco em completar meta.
Evitar comprometer próximo ciclo.
```

---

# 10.5 Meta protegida

A meta mensal deve ser tratada como dinheiro indisponível.

Exemplo:

```text
Renda: R$ 4.000
Contas + fatura: R$ 2.200
Meta protegida: R$ 1.000
Livre: R$ 800
```

---

# 10.6 Margem de segurança

O usuário pode configurar uma margem para imprevistos.

Exemplo:

```text
Margem de segurança: R$ 200
```

Esse valor também deve ser retirado da bufunfa livre.

---

# 10.7 Classificação de risco mensal

## Seguro

```text
Livre real positivo.
Meta protegida.
Fatura controlada.
```

## Atenção

```text
Livre real baixo.
Fatura crescendo.
Alguma conta pendente importante.
```

## Perigoso

```text
Livre real muito baixo.
Meta ameaçada.
Fatura alta.
```

## Caótico

```text
Livre real negativo.
Contas ou fatura acima da renda.
```

---

# 10.8 Parcelas

Ao criar uma compra parcelada, o sistema deve gerar parcelas individuais.

Cuidados:

- valor total em centavos;
- divisão pode deixar resto;
- o resto deve ser distribuído nas parcelas finais ou iniciais;
- nunca perder centavos.

Exemplo:

```text
R$ 100,00 em 3x
10000 / 3 = 3333,33
Parcelas:
R$ 33,33
R$ 33,33
R$ 33,34
```

---

# 11. Modelagem de dados

## 11.1 Entidades principais

```text
User
Account
Session
FinancialProfile
IncomeSource
IncomeEntry
Category
RecurringExpense
MonthlyExpense
Transaction
CreditCard
CreditCardPurchase
CreditCardInstallment
CreditCardInvoice
Goal
GoalContribution
InvestmentAccount
InvestmentProduct
InvestmentSimulation
MarketIndicator
MonthlySnapshot
```

---

## 11.2 FinancialProfile

Armazena a configuração financeira do usuário.

Campos:

```text
id
userId
monthlyIncomeCents
mainPaymentDay
advancePaymentDay
mainPaymentPercent
advancePaymentPercent
includeMealVoucher
includeTransportVoucher
monthlySavingGoalCents
safetyMarginCents
cycleStartDay
createdAt
updatedAt
```

---

## 11.3 IncomeSource

Fonte de renda recorrente.

Campos:

```text
id
userId
name
type
amountCents
expectedDay
isRecurring
isActive
createdAt
updatedAt
```

Tipos:

```text
SALARY
ADVANCE
FREELANCE
EXTRA
REFUND
OTHER
```

---

## 11.4 IncomeEntry

Entrada efetiva de dinheiro.

Campos:

```text
id
userId
incomeSourceId
description
amountCents
expectedDate
receivedDate
status
createdAt
updatedAt
```

Status:

```text
EXPECTED
RECEIVED
CANCELLED
```

---

## 11.5 RecurringExpense

Conta recorrente.

Campos:

```text
id
userId
name
amountCents
estimatedAmountCents
dueDay
categoryId
paymentMethod
isEssential
isVariable
isActive
startsAt
endsAt
createdAt
updatedAt
```

---

## 11.6 MonthlyExpense

Instância mensal de uma conta recorrente.

Campos:

```text
id
userId
recurringExpenseId
month
year
expectedAmountCents
actualAmountCents
dueDate
paidAt
status
createdAt
updatedAt
```

Status:

```text
PENDING
PAID
OVERDUE
IGNORED
CANCELLED
```

---

## 11.7 Transaction

Gasto ou movimentação avulsa.

Campos:

```text
id
userId
description
amountCents
date
categoryId
type
paymentMethod
isEssential
notes
createdAt
updatedAt
```

Tipos:

```text
EXPENSE
INCOME
TRANSFER
INVESTMENT
GOAL_CONTRIBUTION
```

---

## 11.8 CreditCard

Cartão de crédito.

Campos:

```text
id
userId
name
issuer
limitCents
closingDay
dueDay
color
isActive
createdAt
updatedAt
```

---

## 11.9 CreditCardPurchase

Compra no cartão.

Campos:

```text
id
userId
creditCardId
description
totalAmountCents
purchaseDate
categoryId
installments
notes
createdAt
updatedAt
```

---

## 11.10 CreditCardInstallment

Parcela individual.

Campos:

```text
id
userId
purchaseId
creditCardId
installmentNumber
amountCents
invoiceMonth
invoiceYear
dueDate
status
createdAt
updatedAt
```

Status:

```text
OPEN
PAID
CANCELLED
```

---

## 11.11 Goal

Meta/cofrinho.

Campos:

```text
id
userId
name
description
targetAmountCents
currentAmountCents
monthlyContributionCents
deadline
priority
type
requiredLiquidity
maxRisk
status
createdAt
updatedAt
```

Prioridade:

```text
LOW
MEDIUM
HIGH
CRITICAL
```

Tipos:

```text
EMERGENCY_RESERVE
APARTMENT_DOWN_PAYMENT
TRAVEL
PURCHASE
INVESTMENT
EDUCATION
OTHER
```

Liquidez:

```text
LOW
MEDIUM
HIGH
```

Risco:

```text
LOW
MEDIUM
HIGH
```

---

## 11.12 GoalContribution

Aporte em meta.

Campos:

```text
id
userId
goalId
amountCents
date
source
notes
createdAt
updatedAt
```

---

## 11.13 InvestmentProduct

Produto ou classe de investimento.

Campos:

```text
id
name
type
riskLevel
liquidity
description
source
isActive
createdAt
updatedAt
```

---

## 11.14 InvestmentSimulation

Simulação de investimento.

Campos:

```text
id
userId
goalId
initialAmountCents
monthlyContributionCents
monthlyReturnRate
months
totalContributedCents
estimatedReturnCents
estimatedFinalAmountCents
createdAt
updatedAt
```

---

## 11.15 MarketIndicator

Indicadores externos.

Campos:

```text
id
name
code
source
value
referenceDate
fetchedAt
createdAt
updatedAt
```

Exemplos:

```text
SELIC
IPCA
TESOURO_SELIC_RATE
TESOURO_IPCA_RATE
```

---

## 11.16 MonthlySnapshot

Resumo congelado do mês.

Campos:

```text
id
userId
month
year
incomeCents
fixedExpensesCents
variableExpensesCents
creditCardCents
goalContributionsCents
investedCents
realFreeMoneyCents
status
createdAt
updatedAt
```

---

# 12. Prisma Schema inicial

```prisma
model FinancialProfile {
  id                       String   @id @default(cuid())
  userId                   String   @unique
  monthlyIncomeCents        Int      @default(0)
  mainPaymentDay            Int      @default(5)
  advancePaymentDay         Int      @default(20)
  mainPaymentPercent        Int      @default(60)
  advancePaymentPercent     Int      @default(40)
  includeMealVoucher        Boolean  @default(false)
  includeTransportVoucher   Boolean  @default(false)
  monthlySavingGoalCents    Int      @default(0)
  safetyMarginCents         Int      @default(0)
  cycleStartDay             Int      @default(5)
  createdAt                 DateTime @default(now())
  updatedAt                 DateTime @updatedAt
}

model Category {
  id        String   @id @default(cuid())
  userId    String?
  name      String
  icon      String?
  color     String?
  type      String
  isActive  Boolean  @default(true)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model IncomeSource {
  id          String   @id @default(cuid())
  userId      String
  name        String
  type        String
  amountCents Int
  expectedDay Int?
  isRecurring Boolean  @default(true)
  isActive    Boolean  @default(true)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model IncomeEntry {
  id             String    @id @default(cuid())
  userId         String
  incomeSourceId String?
  description    String
  amountCents    Int
  expectedDate   DateTime?
  receivedDate   DateTime?
  status         String    @default("EXPECTED")
  createdAt      DateTime  @default(now())
  updatedAt      DateTime  @updatedAt
}

model RecurringExpense {
  id                   String    @id @default(cuid())
  userId               String
  name                 String
  amountCents           Int
  estimatedAmountCents  Int?
  dueDay               Int
  categoryId           String?
  paymentMethod        String
  isEssential          Boolean   @default(true)
  isVariable           Boolean   @default(false)
  isActive             Boolean   @default(true)
  startsAt             DateTime?
  endsAt               DateTime?
  createdAt            DateTime  @default(now())
  updatedAt            DateTime  @updatedAt
}

model MonthlyExpense {
  id                  String    @id @default(cuid())
  userId              String
  recurringExpenseId  String?
  month               Int
  year                Int
  expectedAmountCents Int
  actualAmountCents   Int?
  dueDate             DateTime
  paidAt              DateTime?
  status              String    @default("PENDING")
  createdAt           DateTime  @default(now())
  updatedAt           DateTime  @updatedAt
}

model Transaction {
  id            String   @id @default(cuid())
  userId        String
  description   String
  amountCents   Int
  date          DateTime
  categoryId    String?
  type          String
  paymentMethod String
  isEssential   Boolean  @default(false)
  notes         String?
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
}

model CreditCard {
  id          String   @id @default(cuid())
  userId      String
  name        String
  issuer      String?
  limitCents  Int      @default(0)
  closingDay  Int
  dueDay      Int
  color       String?
  isActive    Boolean  @default(true)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model CreditCardPurchase {
  id                String   @id @default(cuid())
  userId            String
  creditCardId      String
  description       String
  totalAmountCents  Int
  purchaseDate      DateTime
  categoryId        String?
  installments      Int      @default(1)
  notes             String?
  createdAt         DateTime @default(now())
  updatedAt         DateTime @updatedAt
}

model CreditCardInstallment {
  id                String   @id @default(cuid())
  userId            String
  purchaseId        String
  creditCardId      String
  installmentNumber Int
  amountCents       Int
  invoiceMonth      Int
  invoiceYear       Int
  dueDate           DateTime
  status            String   @default("OPEN")
  createdAt         DateTime @default(now())
  updatedAt         DateTime @updatedAt
}

model Goal {
  id                        String    @id @default(cuid())
  userId                    String
  name                      String
  description               String?
  targetAmountCents          Int
  currentAmountCents         Int       @default(0)
  monthlyContributionCents   Int       @default(0)
  deadline                  DateTime?
  priority                  String    @default("MEDIUM")
  type                      String
  requiredLiquidity          String    @default("MEDIUM")
  maxRisk                   String    @default("LOW")
  status                    String    @default("ACTIVE")
  createdAt                 DateTime  @default(now())
  updatedAt                 DateTime  @updatedAt
}

model GoalContribution {
  id          String   @id @default(cuid())
  userId      String
  goalId      String
  amountCents Int
  date        DateTime
  source      String?
  notes       String?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model InvestmentProduct {
  id          String   @id @default(cuid())
  name        String
  type        String
  riskLevel   String
  liquidity   String
  description String?
  source      String?
  isActive    Boolean  @default(true)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model InvestmentSimulation {
  id                         String   @id @default(cuid())
  userId                     String
  goalId                     String?
  initialAmountCents          Int
  monthlyContributionCents    Int
  monthlyReturnRate           Decimal
  months                     Int
  totalContributedCents       Int
  estimatedReturnCents        Int
  estimatedFinalAmountCents   Int
  createdAt                  DateTime @default(now())
  updatedAt                  DateTime @updatedAt
}

model MarketIndicator {
  id            String   @id @default(cuid())
  name          String
  code          String
  source        String
  value         Decimal
  referenceDate DateTime
  fetchedAt     DateTime
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt

  @@unique([code, referenceDate])
}

model MonthlySnapshot {
  id                     String   @id @default(cuid())
  userId                 String
  month                  Int
  year                   Int
  incomeCents            Int
  fixedExpensesCents      Int
  variableExpensesCents   Int
  creditCardCents         Int
  goalContributionsCents  Int
  investedCents           Int
  realFreeMoneyCents      Int
  status                 String
  createdAt              DateTime @default(now())
  updatedAt              DateTime @updatedAt

  @@unique([userId, month, year])
}
```

---

# 13. APIs internas

## 13.1 Perfil financeiro

```http
GET /api/financial-profile
POST /api/financial-profile
PATCH /api/financial-profile
```

## 13.2 Rendas

```http
GET /api/incomes
POST /api/incomes
PATCH /api/incomes/:id
DELETE /api/incomes/:id
```

## 13.3 Contas recorrentes

```http
GET /api/recurring-expenses
POST /api/recurring-expenses
PATCH /api/recurring-expenses/:id
DELETE /api/recurring-expenses/:id
```

## 13.4 Cartões

```http
GET /api/credit-cards
POST /api/credit-cards
PATCH /api/credit-cards/:id
DELETE /api/credit-cards/:id
```

## 13.5 Compras no cartão

```http
GET /api/credit-card-purchases
POST /api/credit-card-purchases
PATCH /api/credit-card-purchases/:id
DELETE /api/credit-card-purchases/:id
```

## 13.6 Metas

```http
GET /api/goals
POST /api/goals
PATCH /api/goals/:id
DELETE /api/goals/:id
```

## 13.7 Simulador “Posso Gastar?”

```http
POST /api/simulator/can-i-buy
```

Body:

```json
{
  "amountCents": 35000,
  "paymentMethod": "CREDIT_CARD",
  "creditCardId": "card_id",
  "installments": 3,
  "categoryId": "category_id",
  "purchaseDate": "2026-06-11",
  "isEssential": false
}
```

Response:

```json
{
  "status": "ATTENTION",
  "message": "Pode comprar, mas com atenção.",
  "freeMoneyBeforeCents": 42000,
  "freeMoneyAfterCents": 18000,
  "impact": [
    {
      "month": 7,
      "year": 2026,
      "amountCents": 11666
    },
    {
      "month": 8,
      "year": 2026,
      "amountCents": 11666
    },
    {
      "month": 9,
      "year": 2026,
      "amountCents": 11668
    }
  ]
}
```

## 13.8 Indicadores

```http
GET /api/market-data
POST /api/cron/update-market-data
```

---

# 14. Integrações externas

## 14.1 Banco Central do Brasil

Uso:

```text
Buscar Selic
Buscar IPCA
Buscar indicadores macroeconômicos
```

## 14.2 Tesouro Direto / Tesouro Transparente

Uso:

```text
Buscar títulos disponíveis
Buscar histórico de preços
Buscar histórico de taxas
```

## 14.3 BrasilAPI

Uso possível:

```text
Consultar dados públicos
Consultar fundos/CVM se útil
```

## 14.4 brapi

Uso futuro:

```text
Cotações
FIIs
ETFs
Ações
Câmbio
Cripto
```

## 14.5 Estratégia de cache

Não consultar APIs externas em toda abertura de página.

Fluxo recomendado:

```text
Cron diário
  ↓
Busca dados externos
  ↓
Normaliza resposta
  ↓
Salva no banco
  ↓
Dashboard usa dados cacheados
```

## 14.6 Fallback

Se a API externa falhar:

```text
Manter último valor salvo
Mostrar data da última atualização
Não quebrar o dashboard
```

Exemplo:

```text
Indicadores atualizados pela última vez em 10/06/2026.
```

---

# 15. Motion design, Anime.js e identidade visual

## 15.1 Biblioteca oficial de animação

```text
Anime.js
```

Instalação:

```bash
npm install animejs
```

Importação:

```ts
import { animate } from "animejs";
```

## 15.2 Objetivos do motion design

- criar uma experiência moderna;
- evitar aparência de planilha;
- deixar o app mais vivo;
- reforçar feedbacks financeiros;
- transformar dados em movimento visual;
- criar uma identidade memorável;
- tornar as decisões mais claras.

## 15.3 Recursos do Anime.js a explorar

```text
animate()
createTimeline()
stagger()
SVG utilities
onScroll()
createDraggable()
waapi.animate()
createScope()
```

## 15.4 Onde usar animações

## Landing Page

- texto entrando em sequência;
- cards flutuando;
- números animando;
- gráfico desenhando;
- objetos abstratos;
- scroll reveal.

## Dashboard

- cards aparecendo em stagger;
- valor da bufunfa contando;
- gauge animando;
- progresso de metas preenchendo;
- alertas aparecendo com microinteração.

## Bufunfômetro Gauge

O gauge será um dos elementos principais do app.

Estados:

```text
Saudável
Atenção
Perigoso
Caótico
```

Visual:

```text
medidor circular ou semicircular
número central grande
ponteiro ou arco animado
brilho colorido
status textual
```

## Tela “Posso Gastar?”

Fluxo animado:

```text
compra entra
passa por contas
passa pela fatura
passa pela meta
passa pela margem
mostra resultado final
```

## Cofrinhos

- progresso animado;
- moedas abstratas;
- confete sutil quando bater meta;
- cards arrastáveis para mudar prioridade.

## Cartão / Monstro da Fatura

- barra de risco;
- borda pulsando;
- gráfico crescendo;
- alerta animado.

## 15.5 Componentes motion

```text
src/components/motion/
├── AnimatedNumber.tsx
├── BufunfometroGauge.tsx
├── FloatingCoins.tsx
├── MotionCard.tsx
├── StaggeredList.tsx
├── AnimatedProgress.tsx
├── SpendingImpactPath.tsx
├── DraggableGoalCard.tsx
└── ScrollReveal.tsx
```

## 15.6 Helpers de animação

```text
src/lib/animations/
├── dashboard.timeline.ts
├── landing.timeline.ts
├── gauge.animation.ts
├── cards.animation.ts
├── scroll.animation.ts
└── money.animation.ts
```

## 15.7 Cuidados com Next.js

Anime.js manipula DOM, então os componentes animados devem ser client-side.

Exemplo:

```tsx
"use client";

import { useEffect, useRef } from "react";
import { animate, stagger } from "animejs";

export function MotionCards() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rootRef.current) return;

    const animation = animate(rootRef.current.querySelectorAll(".motion-card"), {
      opacity: { from: 0, to: 1 },
      y: { from: 24, to: 0 },
      scale: { from: 0.96, to: 1 },
      delay: stagger(90),
      duration: 650,
      ease: "outExpo"
    });

    return () => {
      animation.revert();
    };
  }, []);

  return (
    <div ref={rootRef}>
      <div className="motion-card">Bufunfa livre</div>
      <div className="motion-card">Monstro da fatura</div>
      <div className="motion-card">Cofrinhos</div>
    </div>
  );
}
```

---

# 16. UI/UX e experiência de uso

## 16.1 Direção visual

```text
Dark
Moderna
Colorida
Fintech
Divertida
Glassmorphism leve
Gradientes
Bordas brilhantes
Cards grandes
Tipografia limpa
```

## 16.2 Paleta conceitual

```text
Background: #070A12
Surface: #101624
Surface 2: #151D2E
Primary: verde neon / money green
Secondary: ciano elétrico
Accent: roxo/violeta
Warning: amarelo/laranja
Danger: rosa/vermelho neon
Text: branco suave
Muted: cinza azulado
```

## 16.3 Linguagem dos módulos

```text
Dashboard: Meu Bufunfômetro
Saldo livre: Bufunfa livre
Contas fixas: Boletos inevitáveis
Cartão: Monstro da fatura
Metas: Cofrinhos
Investimentos: Bufunfa plantada
Simulador: Posso gastar?
Alertas: Puxão de orelha
Resumo mensal: Raio-X da bufunfa
```

## 16.4 Estados vazios

Exemplo para metas:

```text
Nenhum cofrinho criado ainda.
Bora dar um destino decente pra sua bufunfa?
```

Exemplo para contas:

```text
Nenhum boleto inevitável cadastrado.
Ou você está livre, ou esqueceu de alguma coisa.
```

Exemplo para cartão:

```text
Nenhum cartão cadastrado.
O monstro da fatura ainda está dormindo.
```

## 16.5 Estados de loading

- skeleton cards;
- loading com microcopy;
- transições suaves;
- evitar tela branca.

Exemplo:

```text
Calculando a saúde da sua bufunfa...
```

---

# 17. Autenticação e segurança

## 17.1 Proteção de rotas

Todas as páginas internas devem exigir sessão.

## 17.2 Isolamento por usuário

Toda query deve filtrar por `userId`.

Errado:

```ts
where: {
  id: expenseId
}
```

Certo:

```ts
where: {
  id: expenseId,
  userId: session.user.id
}
```

## 17.3 Variáveis de ambiente

Nunca commitar `.env`.

Criar `.env.example`.

```env
DATABASE_URL=""
AUTH_SECRET=""
AUTH_GITHUB_ID=""
AUTH_GITHUB_SECRET=""
AUTH_GOOGLE_ID=""
AUTH_GOOGLE_SECRET=""
CRON_SECRET=""
```

## 17.4 Proteção de cron

A rota de cron deve validar segredo.

Header recomendado:

```text
Authorization: Bearer CRON_SECRET
```

## 17.5 Dados sensíveis

O app lidará com dados financeiros pessoais.

Cuidados:

- não expor logs com valores financeiros sensíveis;
- não retornar dados de outro usuário;
- não guardar tokens em localStorage;
- validar todas as entradas;
- usar HTTPS em produção;
- não commitar envs;
- mascarar valores em ambientes públicos de demo.

---

# 18. Deploy na Vercel

## 18.1 Estratégia

```text
GitHub
  ↓
Vercel
  ↓
Deploy automático
  ↓
Postgres via Marketplace
  ↓
Variáveis de ambiente automáticas/manual
```

## 18.2 Branches

```text
main        => produção
develop     => desenvolvimento
feature/*   => novas features
fix/*       => correções
```

## 18.3 Ambientes

```text
Development
Preview
Production
```

## 18.4 Vercel Marketplace Storage

Usar um banco Postgres conectado pela Vercel Marketplace.

Opções:

```text
Neon
Supabase
Outro Postgres gratuito compatível
```

A Vercel Marketplace pode injetar variáveis de ambiente automaticamente, dependendo da integração.

## 18.5 Cron Jobs

Criar rota:

```text
src/app/api/cron/update-market-data/route.ts
```

Configurar:

```json
{
  "crons": [
    {
      "path": "/api/cron/update-market-data",
      "schedule": "0 9 * * *"
    }
  ]
}
```

No plano gratuito/Hobby, trabalhar com no máximo uma execução diária para não depender de recursos pagos.

---

# 19. Estratégia de custo zero

## 19.1 Evitar custos obrigatórios

- não usar IA paga no MVP;
- não usar serviços pagos de notificação;
- não usar banco pago;
- não consultar APIs externas excessivamente;
- não usar armazenamento pesado;
- evitar upload de arquivos no MVP.

## 19.2 Banco

Usar plano gratuito do provedor Postgres disponível na Vercel Marketplace.

## 19.3 APIs externas

Priorizar:

- APIs públicas;
- dados oficiais;
- cache no banco;
- atualização diária.

## 19.4 Deploy

Usar Vercel Hobby.

## 19.5 IA

Deixar para versão futura, quando houver orçamento.

---

# 20. Testes

## 20.1 Testes unitários

Ferramenta:

```text
Vitest
```

Testar:

```text
cálculo de bufunfa livre
divisão de parcelas
cálculo de fatura
próximo pagamento
fase do mês
classificação de risco
progresso de metas
simulação de investimentos
```

## 20.2 Testes de componentes

Ferramenta:

```text
React Testing Library
```

Testar:

```text
cards do dashboard
formulários
estado vazio
mensagens de erro
botões principais
```

## 20.3 Testes E2E

Ferramenta:

```text
Playwright
```

Fluxos:

```text
login
onboarding
cadastrar conta
cadastrar cartão
cadastrar compra
simular compra
criar meta
ver dashboard
```

---

# 21. Roadmap de desenvolvimento

# Fase 0 — Setup Inicial

## Objetivo

Criar a base técnica.

## Tarefas

```text
Criar repositório no GitHub
Criar projeto Next.js
Configurar TypeScript
Configurar Tailwind
Instalar shadcn/ui
Configurar ESLint
Configurar Prettier
Configurar Prisma
Conectar banco Postgres
Criar .env.example
Criar layout base
Criar README inicial
Criar primeiro deploy na Vercel
```

## Comandos iniciais

```bash
npx create-next-app@latest bufunfometro --ts --tailwind --eslint --app --src-dir
cd bufunfometro

npm install prisma @prisma/client
npm install zod react-hook-form @hookform/resolvers
npm install date-fns lucide-react recharts
npm install next-auth @auth/prisma-adapter
npm install zustand
npm install animejs
npm install -D prettier vitest @testing-library/react @testing-library/jest-dom playwright

npx prisma init
```

## Critério de conclusão

```text
Projeto roda localmente
Banco conectado
Deploy inicial na Vercel funcionando
```

---

# Fase 1 — Autenticação e Onboarding

## Objetivo

Permitir login e configuração financeira inicial.

## Tarefas

```text
Configurar Auth.js/NextAuth
Criar tela de login
Criar proteção de rotas
Criar FinancialProfile
Criar formulário de onboarding
Salvar salário dia 5
Salvar adiantamento dia 20
Salvar divisão 60/40
Salvar VA/VT fora do cálculo
Salvar meta mensal
Salvar margem de segurança
```

## Critério de conclusão

```text
Usuário consegue logar
Usuário configura perfil financeiro
Dashboard identifica onboarding concluído
```

---

# Fase 2 — Contas Fixas

## Objetivo

Cadastrar e controlar boletos inevitáveis.

## Tarefas

```text
Criar model RecurringExpense
Criar model MonthlyExpense
Criar CRUD de contas
Criar tela de listagem
Criar formulário de cadastro
Criar ação de marcar como paga
Criar status pendente/pago/atrasado
Criar geração mensal automática de contas
```

## Critério de conclusão

```text
Usuário cadastra aluguel, condomínio, luz, internet etc.
Dashboard mostra contas pendentes do mês
```

---

# Fase 3 — Cartão de Crédito

## Objetivo

Controlar fatura e parcelas.

## Tarefas

```text
Criar model CreditCard
Criar model CreditCardPurchase
Criar model CreditCardInstallment
Criar CRUD de cartões
Criar cadastro de compra
Criar lógica de parcelamento
Criar lógica de fechamento de fatura
Criar visualização de fatura atual
Criar visualização de próximas faturas
```

## Critério de conclusão

```text
Usuário cadastra cartão
Usuário cadastra compra parcelada
Sistema distribui parcelas nos meses corretos
Dashboard mostra fatura atual e futura
```

---

# Fase 4 — Dashboard Meu Bufunfômetro

## Objetivo

Criar a tela principal.

## Tarefas

```text
Criar cálculo de renda mensal
Criar cálculo de contas pendentes
Criar cálculo de fatura
Criar cálculo de meta protegida
Criar cálculo de margem de segurança
Criar cálculo de bufunfa livre real
Criar gauge animado
Criar cards principais
Criar timeline do mês
Criar alertas
Criar gráfico de gastos por categoria
```

## Critério de conclusão

```text
Dashboard mostra quanto dinheiro realmente está livre
Dashboard considera salário, adiantamento, contas, cartão e meta
```

---

# Fase 5 — Gastos Avulsos

## Objetivo

Registrar despesas do dia a dia.

## Tarefas

```text
Criar model Transaction
Criar categorias
Criar cadastro rápido de gasto
Criar histórico
Criar filtros
Atualizar dashboard com gastos avulsos
```

## Critério de conclusão

```text
Usuário registra gastos rápidos
Dashboard recalcula bufunfa livre
```

---

# Fase 6 — Cofrinhos / Metas

## Objetivo

Controlar objetivos financeiros.

## Tarefas

```text
Criar model Goal
Criar model GoalContribution
Criar CRUD de metas
Criar progresso visual
Criar cálculo de tempo até meta
Criar aportes
Criar vínculo com investimento
Adicionar animação de progresso
```

## Critério de conclusão

```text
Usuário cria meta
Usuário adiciona aporte
Sistema mostra progresso e previsão
```

---

# Fase 7 — Posso Gastar?

## Objetivo

Criar a feature diferencial.

## Tarefas

```text
Criar tela de simulação
Criar API /api/simulator/can-i-buy
Criar regra de impacto no mês
Criar regra de impacto em faturas futuras
Criar classificação de risco
Criar mensagens amigáveis
Criar animação da análise
Permitir salvar compra após simulação
```

## Critério de conclusão

```text
Usuário simula compra
Sistema responde se cabe ou não
Sistema mostra impacto nas próximas faturas
```

---

# Fase 8 — Investimentos e Indicadores

## Objetivo

Adicionar simulação e dados externos.

## Tarefas

```text
Criar model InvestmentProduct
Criar model InvestmentSimulation
Criar model MarketIndicator
Criar tela de indicadores
Criar simulador de rendimento
Criar integração com Banco Central
Criar integração com Tesouro
Criar cron de atualização
Criar dicas educativas por objetivo
```

## Critério de conclusão

```text
Usuário vê indicadores
Usuário simula investimento
Sistema sugere opções para estudar com base na meta
```

---

# Fase 9 — Motion e Polimento Visual

## Objetivo

Transformar o projeto em produto memorável.

## Tarefas

```text
Criar landing page animada
Criar gauge animado
Criar AnimatedNumber
Criar MotionCard
Criar ScrollReveal
Criar animações da tela Posso Gastar
Criar estados vazios bonitos
Criar skeletons
Criar modo escuro refinado
Criar paleta final
Criar responsividade completa
```

## Critério de conclusão

```text
Projeto tem identidade visual forte
Projeto não parece uma planilha
Projeto fica apresentável no portfólio
```

---

# Fase 10 — Documentação e Portfólio

## Objetivo

Preparar apresentação pública.

## Tarefas

```text
README completo
Screenshots
GIFs das animações
Descrição técnica
Descrição do problema
Descrição da solução
Link do deploy
Roadmap
Aviso educativo
Seed de demonstração
```

## Critério de conclusão

```text
Projeto pronto para compartilhar em currículo, LinkedIn e portfólio
```

---

# 22. Critérios de MVP

O MVP estará pronto quando o usuário conseguir:

```text
Logar
Configurar salário dia 5
Configurar adiantamento dia 20
Excluir VA/VT do cálculo
Cadastrar contas fixas
Cadastrar contas variáveis
Cadastrar cartão
Cadastrar compra parcelada
Cadastrar gastos avulsos
Criar meta
Ver bufunfa livre real
Simular se pode gastar
Ver impacto de fatura
Simular rendimento básico
Ver indicadores básicos
Acessar o sistema pela Vercel
```

---

# 23. Funcionalidades futuras

## 23.1 Importação de fatura

```text
Importar CSV
Ler PDF manualmente
Classificar compras automaticamente
Detectar parcelas
```

## 23.2 PWA

```text
Instalar como app
Ícone na tela inicial
Offline parcial
Cache local
```

## 23.3 Notificações

```text
Conta vencendo
Fatura fechando
Meta atrasada
Pagamento chegando
```

## 23.4 IA

Adicionar futuramente, somente se houver custo viável.

Usos possíveis:

```text
Resumo mensal
Classificação automática de gastos
Sugestões de economia
Análise de fatura
Plano do próximo mês
```

## 23.5 Exportação

```text
Exportar CSV
Exportar PDF mensal
Backup dos dados
```

## 23.6 Compartilhamento de visão demo

Para portfólio:

```text
Criar usuário demo
Gerar dados fictícios
Não expor dados reais
Permitir visualização pública apenas com dados mockados
```

---

# 24. README e apresentação para portfólio

O README deve conter:

```text
Nome do projeto
Descrição
Problema
Solução
Stack
Arquitetura
Features
Screenshots
GIFs
Como rodar localmente
Como configurar banco
Como configurar envs
Como rodar migrations
Como fazer deploy
Roadmap
Aviso financeiro
```

## Descrição para portfólio

```text
Bufunfômetro é uma aplicação web fullstack de controle financeiro pessoal construída com Next.js, TypeScript, Prisma e Postgres. O sistema organiza renda, adiantamento, contas fixas, cartão de crédito, metas e simulações de investimento para calcular a "bufunfa livre real": o valor que o usuário realmente pode gastar sem comprometer seus objetivos.
```

---

# 25. Avisos e limites financeiros

O app deve exibir este aviso na área de investimentos:

```text
O Bufunfômetro não fornece recomendação financeira profissional. As informações exibidas são educativas e servem para organização pessoal e simulações. Antes de investir, estude os produtos e considere seu perfil, seus objetivos e os riscos envolvidos.
```

O app deve evitar frases como:

```text
Invista nesse produto.
Esse investimento é garantido.
Você vai ganhar X.
```

Preferir:

```text
Essa opção pode fazer sentido para estudar.
Essa simulação usa taxas estimadas.
Compare liquidez, risco, prazo e custos.
```

---

# 26. Checklist técnico final

## Setup

- [ ] Criar repo GitHub
- [ ] Criar app Next.js
- [ ] Instalar dependências
- [ ] Configurar Tailwind
- [ ] Configurar shadcn/ui
- [ ] Configurar Prisma
- [ ] Configurar banco Postgres
- [ ] Configurar Auth.js
- [ ] Criar `.env.example`

## Produto

- [ ] Landing page
- [ ] Login
- [ ] Onboarding
- [ ] Dashboard
- [ ] Contas fixas
- [ ] Cartões
- [ ] Gastos
- [ ] Metas
- [ ] Investimentos
- [ ] Posso Gastar
- [ ] Configurações

## Regras financeiras

- [ ] Cálculo de bufunfa livre
- [ ] Cálculo de parcelas
- [ ] Cálculo de fatura
- [ ] Cálculo de próximo pagamento
- [ ] Cálculo de metas
- [ ] Simulação de investimentos
- [ ] Classificação de risco

## Visual

- [ ] Tema dark
- [ ] Paleta colorida
- [ ] Gauge animado
- [ ] Cards animados
- [ ] Estados vazios
- [ ] Responsividade
- [ ] Microinterações
- [ ] Animações com Anime.js

## Deploy

- [ ] Projeto na Vercel
- [ ] Banco conectado
- [ ] Variáveis configuradas
- [ ] Migrations rodando
- [ ] Cron configurado
- [ ] Produção funcionando

## Documentação

- [ ] README
- [ ] Prints
- [ ] GIFs
- [ ] Roadmap
- [ ] Avisos financeiros
- [ ] Link do deploy

---

# 27. Referências técnicas

## Vercel

- Postgres on Vercel: https://vercel.com/docs/postgres
- Marketplace Storage: https://vercel.com/docs/marketplace-storage
- Vercel Storage overview: https://vercel.com/docs/storage
- Vercel Hobby Plan: https://vercel.com/docs/plans/hobby
- Cron Jobs: https://vercel.com/docs/cron-jobs
- Cron Jobs usage/pricing: https://vercel.com/docs/cron-jobs/usage-and-pricing

## Anime.js

- Site oficial: https://animejs.com
- Documentação: https://animejs.com/documentation
- Instalação: https://animejs.com/documentation/getting-started/installation
- React: https://animejs.com/documentation/getting-started/using-with-react
- Timeline: https://animejs.com/documentation/timeline
- Draggable: https://animejs.com/documentation/draggable
- SVG: https://animejs.com/documentation/svg
- onScroll: https://animejs.com/documentation/events/onscroll

## Possíveis fontes de dados financeiros

- Banco Central do Brasil SGS: https://www3.bcb.gov.br/sgspub
- Tesouro Direto: https://www.tesourodireto.com.br
- Tesouro Transparente: https://www.tesourotransparente.gov.br
- BrasilAPI: https://brasilapi.com.br
- brapi: https://brapi.dev

---

# 28. Resumo final

O Bufunfômetro será uma aplicação fullstack com:

```text
Next.js
TypeScript
Tailwind
shadcn/ui
Anime.js
Prisma
Postgres via Vercel Marketplace
Auth.js/NextAuth
APIs externas de indicadores
Cron Jobs
Deploy na Vercel
```

O foco principal do projeto é:

```text
Não mostrar quanto dinheiro existe na conta.
Mostrar quanto dinheiro realmente pode ser usado.
```

A principal métrica do produto será:

```text
Bufunfa livre real
```

A feature mais marcante será:

```text
Posso Gastar?
```

A identidade do projeto será:

```text
Dark, moderna, colorida, animada e divertida.
```

O objetivo final é criar um app financeiro pessoal que seja útil na prática, forte como portfólio e agradável o suficiente para ser usado de verdade.
