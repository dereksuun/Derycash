# Derycash — Apêndice 4: Autenticação, Administração e Segurança

## Objetivo

Este apêndice organiza os macro pontos pendentes relacionados ao módulo de autenticação, gestão de usuários, permissões, segurança de sessão e preparação para produção do Derycash.

A proposta é tratar este bloco como uma etapa própria do projeto: **Módulo Auth/Admin/Segurança**.

Antes de avançar com dashboards, investimentos, IA, importação de extratos e demais módulos principais, é recomendado fechar esse fluxo para garantir que cada nova funcionalidade já nasça respeitando usuário, sessão, permissão e isolamento de dados.

---

## Visão geral

O Derycash já possui parte da base de autenticação e gestão criada, mas ainda faltam ajustes importantes para transformar o fluxo em algo confiável para uso real.

Os principais pontos pendentes são:

1. Configurar OAuth real.
2. Criar tela de gestão de usuários.
3. Testar o fluxo visual de primeiro acesso.
4. Melhorar mensagens de erro de login.
5. Revisar persistência e segurança de sessão.
6. Definir permissões por perfil no frontend.
7. Remover fallback temporário `x-user-id`.
8. Preparar ambiente de produção.
9. Ampliar testes do fluxo de autenticação.
10. Polir a interface de login/admin.
11. Adicionar auditoria básica de ações administrativas.

---

## 1. Configurar OAuth real

### Situação atual

O fluxo de login social está previsto, mas ainda precisa ser configurado de verdade com credenciais reais.

### Pendências

- Criar app no Google Cloud.
- Preencher `AUTH_GOOGLE_ID`.
- Preencher `AUTH_GOOGLE_SECRET`.
- Criar OAuth App no GitHub.
- Preencher `AUTH_GITHUB_ID`.
- Preencher `AUTH_GITHUB_SECRET`.
- Conferir callback URLs do NextAuth.

### Pontos de atenção

As callback URLs precisam bater exatamente com o ambiente usado.

Exemplo em desenvolvimento:

```txt
http://localhost:3000/api/auth/callback/google
http://localhost:3000/api/auth/callback/github
```

Exemplo em produção:

```txt
https://derycash.com/api/auth/callback/google
https://derycash.com/api/auth/callback/github
```

Os valores finais devem ser ajustados conforme o domínio real do frontend.

---

## 2. Tela de gestão de usuários

### Situação atual

O backend já possui `/api/users`.

### O que falta

Criar o frontend administrativo para gestão de usuários.

### Funcionalidades esperadas

A tela deve permitir:

- listar usuários;
- criar usuário;
- editar dados básicos;
- alterar perfil;
- ativar/desativar usuário;
- resetar senha;
- visualizar status do usuário;
- identificar se o usuário precisa trocar senha no primeiro acesso.

### Sugestão de rota

Opção mais simples para MVP:

```txt
/admin/users
```

Com modais para:

- criar usuário;
- editar usuário;
- resetar senha;
- confirmar desativação.

Opção mais estruturada:

```txt
/admin/users
/admin/users/new
/admin/users/[id]/edit
```

### Dados úteis na tabela

A tabela de usuários pode conter:

- nome;
- e-mail;
- perfil;
- status;
- primeiro acesso pendente;
- data de criação;
- último login;
- ações.

Exemplo de ações:

```txt
Editar
Desativar
Ativar
Resetar senha
```

---

## 3. Fluxo visual de primeiro acesso

### Situação atual

O backend e a rota `/trocar-senha` existem.

### O que falta

Testar o fluxo completo no navegador usando um usuário comum criado pela gestão.

### Fluxo esperado

```txt
1. Admin cria usuário com senha padrão.
2. Usuário faz login.
3. Sistema identifica que a senha padrão precisa ser trocada.
4. Usuário é redirecionado para /trocar-senha.
5. Usuário define nova senha.
6. Sistema libera acesso ao dashboard.
```

### Pontos de teste

- Usuário comum consegue trocar senha.
- Usuário não consegue pular a tela de troca.
- Token/sessão permanece válido após a troca.
- Após trocar senha, o usuário não volta mais para `/trocar-senha`.
- Mensagens de erro aparecem corretamente.

---

## 4. Melhorar erros de login

### Situação atual

O login já funciona, mas as mensagens ainda podem ser mais específicas.

### Mensagens desejadas

O sistema deve diferenciar:

- usuário desativado;
- senha padrão precisa ser trocada;
- credenciais inválidas;
- backend fora do ar;
- sessão expirada;
- erro inesperado.

### Exemplo de mensagens

```txt
Usuário desativado:
"Sua conta está desativada. Entre em contato com um administrador."

Senha padrão:
"Você precisa alterar sua senha antes de continuar."

Credenciais inválidas:
"E-mail ou senha inválidos."

Backend fora do ar:
"Não foi possível conectar ao servidor. Tente novamente em alguns instantes."

Sessão expirada:
"Sua sessão expirou. Faça login novamente."
```

### Objetivo

Evitar erro genérico demais, mas sem expor informações sensíveis em excesso.

---

## 5. Persistência e segurança de sessão

### Pontos a revisar

- `AUTH_SECRET`;
- `AUTH_JWT_SECRET`;
- tempo de expiração do token;
- comportamento do refresh/session;
- logout;
- cookies em produção;
- HTTPS;
- CORS;
- domínio do frontend/backend.

### Decisões necessárias

Definir:

```txt
Tempo de sessão curta:
exemplo: 1 hora

Tempo de sessão normal:
exemplo: 8 horas, 12 horas ou 24 horas

Refresh token:
avaliar se será necessário agora ou em fase futura
```

### Logout mais rígido

Pode ser avaliado adicionar logout no backend com blacklist de token.

Para MVP, talvez não seja obrigatório. Mas em produção real, pode ser útil para:

- invalidar sessão após logout;
- bloquear token de usuário desativado;
- encerrar sessões comprometidas;
- aumentar controle administrativo.

---

## 6. Permissões por perfil

### Perfis existentes

O sistema já trabalha com:

```txt
SUPERADMIN
ADMIN
USER
```

### Definição sugerida

#### SUPERADMIN

Pode:

- acessar tudo;
- gerenciar admins;
- gerenciar usuários comuns;
- alterar configurações globais;
- visualizar áreas administrativas;
- executar ações críticas.

#### ADMIN

Pode:

- acessar painel administrativo limitado;
- gerenciar usuários comuns;
- criar usuários comuns;
- editar usuários comuns;
- desativar usuários comuns;
- resetar senha de usuários comuns.

Não deve:

- editar `SUPERADMIN`;
- criar `SUPERADMIN`;
- alterar permissões globais críticas.

#### USER

Pode:

- acessar dashboard próprio;
- acessar finanças próprias;
- acessar investimentos próprios;
- alterar configurações pessoais;
- visualizar apenas os próprios dados.

Não deve:

- acessar `/admin`;
- acessar `/api/users`;
- visualizar dados de outros usuários;
- alterar perfis;
- desativar contas.

### Onde aplicar permissões

As permissões precisam ser aplicadas em:

```txt
1. Rotas do frontend
2. Itens do menu
3. Botões de ação
4. Chamadas para API
5. Redirecionamentos
6. Validação no backend
```

### Observação importante

Esconder botão no frontend não é segurança suficiente.

O backend precisa validar permissão em todas as rotas sensíveis. O frontend melhora experiência; o backend impede o desastre.

---

## 7. Substituir fallback antigo `x-user-id`

### Situação atual

O backend ainda aceita `x-user-id` como fallback temporário.

### Risco

Esse modo ajuda no desenvolvimento, mas não deve permanecer em produção, porque permite simular identidade de usuário de forma insegura.

### Ordem correta para remover

```txt
1. Garantir que todas as rotas usam token/sessão.
2. Testar permissões por perfil.
3. Testar isolamento de dados por userId.
4. Remover fallback x-user-id.
5. Rodar testes de regressão.
```

### Critério de conclusão

O fallback só deve ser removido quando:

- login estiver funcionando;
- token estiver chegando corretamente no backend;
- rotas protegidas estiverem validadas;
- roles estiverem funcionando;
- testes básicos estiverem passando.

---

## 8. Ambiente de produção

### Pendências

Antes do deploy real, configurar:

- variáveis de ambiente completas;
- URLs corretas de frontend/backend;
- callback OAuth de produção;
- banco final;
- migrations;
- scripts de build;
- scripts de start;
- CORS;
- cookies/sessão em produção;
- HTTPS obrigatório.

### Variáveis importantes

Exemplos:

```env
AUTH_SECRET=
AUTH_JWT_SECRET=

AUTH_GOOGLE_ID=
AUTH_GOOGLE_SECRET=

AUTH_GITHUB_ID=
AUTH_GITHUB_SECRET=

NEXTAUTH_URL=
NEXT_PUBLIC_API_URL=
BACKEND_URL=

DATABASE_URL=
```

Os nomes exatos devem seguir o padrão final adotado no projeto.

### Pontos críticos

- Cookies precisam funcionar corretamente em produção.
- Frontend e backend podem estar em domínios diferentes.
- OAuth precisa ter callback de produção configurado.
- Banco de produção precisa receber migrations.
- Secrets de produção não devem ser reutilizados do ambiente local.

---

## 9. Testes do fluxo auth

### Situação atual

Existem testes unitários em partes.

### O que falta cobrir

#### Autenticação

- login válido;
- login inválido;
- usuário desativado;
- senha padrão exige troca;
- token expirado;
- logout;
- backend indisponível.

#### Gestão de usuários

- `SUPERADMIN` cria `ADMIN`;
- `SUPERADMIN` cria `USER`;
- `ADMIN` cria `USER`;
- `ADMIN` não cria `SUPERADMIN`;
- `USER` não acessa `/api/users`;
- desativar usuário bloqueia login;
- resetar senha força troca no próximo acesso.

#### Frontend

- redirecionamento sem sessão;
- redirecionamento após login;
- redirecionamento para `/trocar-senha`;
- menu muda por perfil;
- botões aparecem/desaparecem conforme role;
- loading aparece corretamente;
- erro aparece corretamente.

### Objetivo

Garantir que o fluxo de autenticação não quebre quando outras áreas do Derycash forem adicionadas.

---

## 10. Polimento da UI

### Página de login

Melhorias possíveis:

- estados de loading melhores;
- mensagens de erro específicas;
- recuperação de senha;
- botões OAuth visualmente claros;
- feedback quando backend estiver fora;
- layout responsivo;
- transições suaves;
- botão de mostrar/ocultar senha.

### Troca de senha

Melhorias possíveis:

- validação visual de senha;
- confirmação de senha;
- feedback de sucesso;
- bloqueio de senha fraca;
- loading no botão;
- redirecionamento claro após sucesso.

### Área administrativa

Melhorias possíveis:

- tabela de usuários;
- filtros por perfil;
- filtros por status;
- badges visuais;
- modal de confirmação;
- botão de resetar senha;
- ações rápidas;
- paginação;
- busca por nome/e-mail.

### Logout

O logout deve ser visível e fácil de acessar.

Sugestões:

- botão no menu lateral;
- botão no dropdown do perfil;
- confirmação opcional;
- redirecionamento para login após sair.

---

## 11. Auditoria básica

### Motivo

Registrar ações administrativas ajuda em segurança, rastreabilidade e suporte.

Não precisa ser algo exagerado no MVP, mas uma base simples já ajuda bastante.

### Eventos úteis

Registrar:

- criação de usuário;
- alteração de perfil;
- desativação de usuário;
- ativação de usuário;
- reset de senha;
- último login;
- erro de login por usuário desativado;
- troca obrigatória de senha concluída.

### Exemplo de estrutura

```txt
AuditLog
- id
- actorUserId
- targetUserId
- action
- metadata
- createdAt
```

### Exemplos de ações

```txt
USER_CREATED
USER_UPDATED
USER_DISABLED
USER_ENABLED
USER_PASSWORD_RESET
USER_ROLE_CHANGED
USER_FIRST_ACCESS_PASSWORD_CHANGED
LOGIN_SUCCESS
LOGIN_FAILED
```

---

## Priorização recomendada

## Prioridade 1 — Login confiável

Fechar primeiro tudo que impede o app de funcionar corretamente para usuários reais.

Itens:

```txt
1. Configurar OAuth real.
2. Conferir callbacks do NextAuth.
3. Revisar AUTH_SECRET / AUTH_JWT_SECRET.
4. Decidir expiração do token.
5. Melhorar mensagens de erro de login.
6. Testar fluxo de primeiro acesso no navegador.
```

---

## Prioridade 2 — Gestão de usuários

Depois do login confiável, criar a tela admin.

Itens:

```txt
1. Criar /admin/users.
2. Listar usuários.
3. Criar usuário.
4. Editar usuário.
5. Desativar/ativar usuário.
6. Resetar senha.
7. Exibir status e perfil.
```

---

## Prioridade 3 — Permissões por perfil

Definir exatamente o que cada perfil pode ver e fazer.

Itens:

```txt
1. Definir permissões de SUPERADMIN.
2. Definir permissões de ADMIN.
3. Definir permissões de USER.
4. Proteger rotas no frontend.
5. Proteger rotas no backend.
6. Ajustar menu por perfil.
```

---

## Prioridade 4 — Remover fallback temporário

Só remover `x-user-id` quando a autenticação estiver totalmente integrada.

Itens:

```txt
1. Validar token em todas as rotas.
2. Validar isolamento por userId.
3. Testar roles.
4. Remover x-user-id.
5. Rodar testes de regressão.
```

---

## Prioridade 5 — Produção

Preparar o projeto para deploy real.

Itens:

```txt
1. Configurar envs finais.
2. Configurar URLs.
3. Configurar OAuth de produção.
4. Rodar migrations.
5. Validar build/start.
6. Validar CORS.
7. Validar cookies/sessão.
8. Garantir HTTPS.
```

---

## Prioridade 6 — Testes

Ampliar cobertura antes de avançar para módulos maiores.

Itens:

```txt
1. Login.
2. Primeiro acesso.
3. Troca obrigatória de senha.
4. Gestão de usuários.
5. Bloqueio por role.
6. Usuário desativado.
7. Token expirado.
8. Redirecionamentos do frontend.
```

---

## Prioridade 7 — Polimento visual

Depois que o fluxo estiver seguro e funcional, melhorar experiência.

Itens:

```txt
1. Loading states.
2. Mensagens amigáveis.
3. Recuperação de senha.
4. Logout mais visível.
5. Tela admin de usuários.
6. Modais de confirmação.
7. Badges e filtros.
```

---

## Ordem prática de execução

## Fase 1 — Auth real

```txt
1. Configurar Google OAuth.
2. Configurar GitHub OAuth.
3. Validar callbacks NextAuth.
4. Revisar secrets e expiração.
5. Testar login completo.
```

## Fase 2 — Primeiro acesso

```txt
6. Criar usuário comum pela API.
7. Testar /trocar-senha.
8. Melhorar erros específicos.
```

## Fase 3 — Admin users

```txt
9. Criar tela /admin/users.
10. Implementar criar/editar/desativar/resetar.
11. Aplicar regras SUPERADMIN/ADMIN/USER.
```

## Fase 4 — Segurança

```txt
12. Remover x-user-id.
13. Validar isolamento por userId.
14. Ajustar logout/session.
15. Adicionar auditoria básica.
```

## Fase 5 — Produção

```txt
16. Configurar envs finais.
17. Rodar migrations.
18. Validar build/start.
19. Rodar testes auth e roles.
20. Polir interface.
```

---

## Checklist final

### Auth/OAuth

- [ ] Criar app no Google Cloud.
- [ ] Configurar `AUTH_GOOGLE_ID`.
- [ ] Configurar `AUTH_GOOGLE_SECRET`.
- [ ] Criar OAuth App no GitHub.
- [ ] Configurar `AUTH_GITHUB_ID`.
- [ ] Configurar `AUTH_GITHUB_SECRET`.
- [ ] Conferir callbacks do NextAuth.
- [ ] Validar login com Google.
- [ ] Validar login com GitHub.

### Sessão e segurança

- [ ] Revisar `AUTH_SECRET`.
- [ ] Revisar `AUTH_JWT_SECRET`.
- [ ] Definir expiração do token.
- [ ] Avaliar refresh token.
- [ ] Avaliar logout/blacklist no backend.
- [ ] Validar cookies em produção.
- [ ] Validar CORS.
- [ ] Garantir HTTPS.

### Primeiro acesso

- [ ] Criar usuário comum.
- [ ] Testar login com senha padrão.
- [ ] Redirecionar para `/trocar-senha`.
- [ ] Bloquear acesso enquanto senha não for trocada.
- [ ] Salvar nova senha.
- [ ] Liberar dashboard após troca.

### Gestão de usuários

- [ ] Criar tela `/admin/users`.
- [ ] Listar usuários.
- [ ] Criar usuário.
- [ ] Editar usuário.
- [ ] Desativar usuário.
- [ ] Ativar usuário.
- [ ] Resetar senha.
- [ ] Exibir perfil.
- [ ] Exibir status.
- [ ] Exibir primeiro acesso pendente.

### Permissões

- [ ] Definir permissões de `SUPERADMIN`.
- [ ] Definir permissões de `ADMIN`.
- [ ] Definir permissões de `USER`.
- [ ] Aplicar proteção de rotas no frontend.
- [ ] Aplicar proteção de rotas no backend.
- [ ] Ajustar menu por role.
- [ ] Ajustar botões por role.

### Remoção do fallback

- [ ] Mapear rotas que ainda usam `x-user-id`.
- [ ] Substituir por sessão/token.
- [ ] Testar isolamento por usuário.
- [ ] Remover fallback.
- [ ] Rodar regressão.

### Produção

- [ ] Definir envs finais.
- [ ] Configurar URLs frontend/backend.
- [ ] Configurar banco final.
- [ ] Rodar migrations.
- [ ] Validar scripts de build.
- [ ] Validar scripts de start.
- [ ] Configurar OAuth de produção.
- [ ] Testar deploy.

### Testes

- [ ] Testar login válido.
- [ ] Testar login inválido.
- [ ] Testar usuário desativado.
- [ ] Testar senha padrão.
- [ ] Testar troca obrigatória.
- [ ] Testar gestão de usuários.
- [ ] Testar bloqueio por role.
- [ ] Testar token expirado.
- [ ] Testar redirecionamentos.

### UI

- [ ] Melhorar loading da página de login.
- [ ] Melhorar erros de login.
- [ ] Criar recuperação de senha.
- [ ] Melhorar tela de troca de senha.
- [ ] Criar botão de logout visível.
- [ ] Criar tela admin de usuários.
- [ ] Adicionar modais de confirmação.
- [ ] Adicionar badges de perfil/status.

### Auditoria

- [ ] Criar estrutura de audit log.
- [ ] Registrar criação de usuário.
- [ ] Registrar alteração de usuário.
- [ ] Registrar desativação/ativação.
- [ ] Registrar reset de senha.
- [ ] Registrar troca obrigatória concluída.
- [ ] Registrar último login.

---

## Decisão final

Este módulo deve ser tratado como uma etapa separada do projeto:

```txt
Módulo Auth/Admin/Segurança
```

A recomendação é fechar esse módulo antes de avançar com áreas mais sensíveis do Derycash, como:

- dashboard financeiro;
- página de investimentos;
- IA no background;
- importação de extratos;
- integração com APIs financeiras;
- dados pessoais e patrimoniais do usuário.

Assim, cada nova tela e funcionalidade já será construída com autenticação, autorização, sessão e isolamento de dados corretamente definidos.
