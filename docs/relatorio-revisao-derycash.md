# Relatório de revisão — Derycash

Data da revisão: 14/06/2026

## Escopo analisado

Foi analisado o ZIP `Derycash.zip`, considerando os dois repositórios:

- `Backend/`
- `Frontend/`

A análise foi feita sem executar o projeto. Foram inspecionados estrutura, código fonte, configs, READMEs, relatórios internos, schema Prisma, rotas, services, telas e integração front/back.

> Observação importante: o ZIP recebido continha arquivos/pastas que não deveriam ser compartilhados em revisões externas: `.env`, `.env.local`, `.git`, `node_modules`, `dist`, `.next` e `tsconfig.tsbuildinfo`.

---

## Visão geral

O projeto está bem mais avançado do que um esqueleto inicial. Já existe uma base funcional com:

- autenticação própria por e-mail/senha;
- integração preparada para Google/GitHub via Auth.js/NextAuth;
- backend Express com rotas separadas por domínio;
- Prisma/Postgres com modelo financeiro relativamente completo;
- dashboard com resumo real;
- contas recorrentes;
- cartão/fatura/parcelas;
- gastos avulsos;
- rendas extras;
- metas/cofrinhos;
- simulador “Posso Gastar?”;
- investimentos com simulação, análise educativa e importação inicial;
- indicadores Selic/IPCA/CDI via cache;
- camada de IA no backend com fallback seguro;
- microinterações com Anime.js no frontend.

A sensação geral é: **o núcleo técnico está forte, mas a experiência ainda precisa ser simplificada e guiada para usuário comum**.

---

## Pontos positivos

### 1. Boa separação de responsabilidades

O backend concentra regras de negócio e persistência. O frontend consome a API e cuida da experiência. Para o estágio atual do projeto, essa divisão está coerente.

### 2. Modelo Prisma bem encaminhado

O schema cobre bem os principais domínios:

- `User` / `AuthAccount`
- `FinancialProfile`
- `Income`
- `RecurringExpense` / `MonthlyExpense`
- `CreditCard` / `CreditCardPurchase` / `CreditCardInstallment`
- `Transaction`
- `Goal` / `GoalContribution`
- `MarketIndicator`
- investimentos e importações
- cache de análise inteligente

### 3. O conceito central está claro no código

A métrica de “grana livre real” aparece como centro do app. O dashboard, o gauge e o simulador giram em torno disso, o que é bom para identidade do produto.

### 4. Segurança financeira da IA foi pensada

A IA não calcula métricas finais, tem fallback educativo e existe uma barreira simples contra recomendações diretas de compra/venda. Isso combina com o plano inicial.

### 5. Anime.js está sendo usado no lugar certo

As animações aparecem em cards, listas, números, barras e gauge. Isso está alinhado ao apêndice de animações: interação, indicadores, gráficos e tabelas, sem transformar o app em “site de efeito”.

---

## Problemas críticos / prioridade alta

### 1. Remover arquivos sensíveis e pesados do compartilhamento

O ZIP veio com:

- `.env`
- `.env.local`
- `.git`
- `node_modules`
- `dist`
- `.next`
- `tsconfig.tsbuildinfo`

Isso é perigoso e pesado. Os `.env` tinham valores preenchidos, incluindo segredo/token/chave. Mesmo sem expor os valores aqui, o recomendado é:

1. girar/trocar as chaves compartilhadas;
2. manter apenas `.env.example` versionado;
3. ajustar `.gitignore` se algo sensível estiver passando;
4. gerar ZIPs sempre excluindo artefatos locais.

Sugestão de `.gitignore`/exclusão:

```gitignore
node_modules
.next
dist
build
coverage
.cache
.env
.env.*
!.env.example
*.tsbuildinfo
```

### 2. Header fallback `x-user-id` precisa sair ou ficar bloqueado em produção

O backend ainda aceita autenticação por headers antigos em `requireUserContext`:

- `x-user-id`
- `x-user-email`
- `x-user-name`

Isso era útil para desenvolvimento, mas em produção permite impersonação se alguém chamar a API direto com outro `x-user-id`.

Recomendação:

- permitir esse fallback só com `NODE_ENV !== "production"`; ou
- criar `ALLOW_DEV_USER_HEADERS=false`; ou
- remover de vez agora que `Authorization: Bearer <token>` já existe.

Esse é o ponto técnico de segurança mais importante que apareceu.

### 3. Login social pode cair no fallback se o backend não gerar `appToken`

O fluxo do NextAuth chama o backend em `/api/auth/google` e `/api/auth/github`. Se essa chamada falhar, existe risco de a sessão continuar sem `appToken` e o frontend cair no fallback por `x-user-id` usando e-mail/nome.

Depois que remover o fallback, isso fica mais seguro. Mesmo assim, o ideal é o login social falhar de forma explícita se o backend não devolver token do app.

### 4. Falta frontend para gestão de usuários

O backend já tem:

- `GET /api/users`
- `POST /api/users`
- `PUT /api/users/:userId`
- `DELETE /api/users/:userId`

Mas o frontend ainda não tem tela de gestão. Isso está no plano inicial e segue pendente.

Sugestão de rota:

```txt
/configuracoes/usuarios
```

Funcionalidades mínimas:

- listar usuários;
- criar usuário;
- editar nome/e-mail/perfil;
- resetar senha;
- desativar/reativar;
- mostrar `mustChangePassword`.

### 5. UX de erros ainda está bruta em Server Actions

Muitas actions fazem:

```ts
throw new Error("Nao foi possivel...")
```

Isso tende a virar erro genérico ou tela quebrada, em vez de feedback bonito para o usuário.

Prioridade: criar um padrão com `useActionState` para formulários principais, retornando:

- sucesso;
- erro legível;
- campos inválidos;
- sugestão do que fazer.

---

## Pendências do plano inicial

### Já existe / bem encaminhado

- Backend separado com Express/TypeScript.
- Prisma/Postgres.
- Auth.js/NextAuth no frontend.
- JWT próprio do backend.
- Dashboard protegido.
- Onboarding financeiro.
- Cards, gauge, gráfico, timeline.
- Anime.js em indicadores/listas/cards.
- Simulador “Posso Gastar?”.
- IA auxiliar no backend.
- Investimentos educativos.
- Indicadores financeiros com cache.
- Importação inicial com prévia.

### Parcial

- OAuth Google/GitHub: código existe, mas credenciais reais ainda não estão configuradas.
- Primeiro acesso/troca de senha: backend e tela existem, mas falta testar bem o fluxo completo.
- Mensagens de erro de login: backend tem códigos bons; frontend ainda mostra erro genérico.
- Sessão/JWT: existe, mas precisa endurecer fallback dev e revisar produção.
- Auditoria de login: ainda não aparece implementada.
- Gestão de usuários: backend existe, frontend não.
- Animações: base existe; ainda dá para aplicar melhor em tabelas/listas e estados de mudança.

### Ainda não apareceu claramente

- Tela completa de administração de usuários.
- Auditoria de login.
- Testes E2E do fluxo login → primeiro acesso → onboarding → dashboard.
- Onboarding guiado para usuário leigo.
- Modo simples/avançado para módulos mais densos.
- Importação real de XLSX/PDF dos bancos/corretoras.

---

## UX: onde simplificar

### 1. Dashboard está no caminho certo, mas precisa ensinar a métrica principal

Hoje aparecem termos bons, como:

- grana livre real;
- meta protegida;
- fatura atual;
- contas pendentes;
- linha do mês.

Mas o usuário comum pode perguntar: “como esse número foi calculado?”.

Sugestão: adicionar um card “Como chegamos nesse valor?” com fórmula simples:

```txt
Renda esperada
- contas pendentes
- fatura atual
- gastos do mês
- meta/margem protegida
= grana livre real
```

Isso resolve boa parte da sensação de “faz sentido, mas não sei de onde veio”.

### 2. Investimentos está poderoso, mas complexo demais

A tela `/investimentos` concentra muita coisa:

- carteira importada;
- importações recentes;
- registro manual;
- análise de ativo;
- scores internos;
- simulação de rendimento.

Para usuário comum, isso vira excesso cognitivo.

Sugestão de divisão:

```txt
/investimentos
  Visão simples: carteira + simular rendimento + importar extrato

/investimentos/importar
  Fluxo guiado de importação

/investimentos/analisar
  Área avançada: ticker, indicadores, IA, fundamentos

/investimentos/manual
  Registro manual como opção avançada/correção
```

Na tela principal, esconder “Registrar movimento” atrás de algo como:

```txt
Opções avançadas / corrigir manualmente
```

### 3. Cartões está funcional, mas precisa virar fluxo

A tela `/cartoes` tem:

- cartões cadastrados;
- faturas;
- compras parceladas;
- cadastro de cartão;
- cadastro de compra.

É bastante coisa em uma página só.

Sugestão de fluxo simples:

1. Cadastrar cartão.
2. Registrar compra.
3. Ver fatura.
4. Marcar pagamento.

Visualmente, poderia virar blocos com progressão:

```txt
1. Meus cartões
2. Registrar compra
3. Fatura do mês
4. Parcelas futuras
```

Também vale trocar “Cadastrar parcela” por “Cadastrar compra no cartão”, porque usuário comum pensa em compra, não em parcela.

### 4. Onboarding precisa ser mais explicativo

O onboarding é essencial. Se o usuário errar aqui, o dashboard inteiro fica confuso.

Campos como:

- percentual do salário;
- percentual do adiantamento;
- margem de segurança;
- ciclo financeiro;
- vale refeição/transporte;

precisam de microtextos explicativos.

Exemplo:

```txt
Margem de segurança
Um valor que o Derycash sempre tenta preservar. Ele sai da sua grana livre para evitar susto.
```

### 5. Linguagem divertida está boa, mas precisa de camada neutra

A identidade “bufunfa”, “monstro da fatura”, “nem inventa” dá personalidade. Mas algumas telas precisam de uma explicação mais direta junto.

Exemplo bom:

```txt
Monstro da fatura
Cartões de crédito
Cadastre seus cartões para o Derycash calcular fechamento, vencimento e parcelas futuras.
```

Ou seja: pode manter o humor, mas sempre com frase objetiva logo abaixo.

---

## Ajustes técnicos recomendados

### Backend

1. Remover `animejs` das dependências do backend. Ele só está sendo usado no frontend.
2. Blindar/remover fallback por `x-user-id`.
3. Adicionar tratamento de erro para JWT malformado, evitando `JSON.parse` cair como erro 500.
4. Criar middleware de erro padronizado com código + mensagem + status.
5. Criar tabela de auditoria de login, se isso continuar no plano.
6. Revisar `getNextPayment`: quando passa do adiantamento, ele retorna salário do mesmo mês, mas conceitualmente deveria indicar próximo salário do ciclo seguinte.
7. Avaliar cálculo de “grana livre real”: hoje usa renda esperada do mês, não necessariamente renda já recebida. Isso pode estar certo para planejamento, mas precisa ser explicado na UI.
8. Adicionar testes para fluxo auth completo e permissões admin.
9. Adicionar testes para fatura, parcela e pagamento mensal.
10. Padronizar mensagens com acentos em PT-BR, caso a stack esteja toda UTF-8.

### Frontend

1. Remover e-mail hardcoded no formulário de login.
2. Criar tela `/configuracoes/usuarios`.
3. Criar estados de erro/sucesso nos formulários.
4. Criar componentes reutilizáveis de formulário financeiro: dinheiro, data, categoria, seletor de cartão.
5. Criar componente de “explicação da métrica”.
6. Mostrar estado ativo na navegação.
7. Separar investimentos em simples/avançado.
8. Simplificar copy de botões: “Cadastrar compra” em vez de “Cadastrar parcela”.
9. Usar `Link` do Next em vez de `<a>` interno quando fizer sentido.
10. Remover `tsconfig.tsbuildinfo` do compartilhamento/versionamento.

---

## Roadmap sugerido

### Fase 1 — Segurança e higiene

- Girar segredos expostos no ZIP.
- Remover `.env`, `.env.local`, `.git`, `node_modules`, `.next`, `dist`, `tsbuildinfo` dos próximos ZIPs.
- Bloquear fallback `x-user-id` em produção.
- Remover e-mail hardcoded do login.

### Fase 2 — Fluxo de acesso

- Configurar OAuth real Google/GitHub.
- Testar credenciais + social login.
- Testar primeiro acesso com senha padrão.
- Melhorar mensagens de login:
  - usuário desativado;
  - senha padrão precisa trocar;
  - credenciais inválidas;
  - backend indisponível.

### Fase 3 — Gestão de usuários

- Criar `/configuracoes/usuarios`.
- Listar/criar/editar/desativar/resetar senha.
- Exibir papel do usuário e status de primeiro acesso.

### Fase 4 — UX para usuário comum

- Adicionar explicações curtas nos campos mais confusos.
- Adicionar “como esse número foi calculado?” no dashboard.
- Separar modo simples/avançado em investimentos.
- Reorganizar cartões em fluxo guiado.
- Melhorar estados vazios com CTA direto.

### Fase 5 — Testes reais

- Testar jornada completa:
  1. criar usuário;
  2. login;
  3. trocar senha;
  4. onboarding;
  5. cadastrar renda/conta/cartão/gasto/meta;
  6. simular compra;
  7. conferir dashboard.
- Criar testes E2E depois que o fluxo estabilizar.

---

## Conclusão

O Derycash não está “só começando”; ele já tem uma base de MVP bem real. O maior risco agora não é falta de funcionalidade, é **complexidade aparecer cedo demais para o usuário**.

A direção recomendada é:

1. proteger e limpar o que já existe;
2. fechar bem autenticação/usuários;
3. transformar as telas densas em fluxos guiados;
4. explicar melhor as métricas;
5. deixar o modo avançado disponível, mas não jogado na cara logo de primeira.

Em resumo: **o projeto está tecnicamente encorpado, mas precisa de uma camada de produto/UX para ficar autoexplicativo.**
