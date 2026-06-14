# Derycash — Apêndice 5

## UX, Copy, Tutoriais e Clareza de Uso

**Data:** 14/06/2026  
**Status:** Direção de produto e UX consolidada  
**Escopo:** Nomenclatura, microcopy, botões explicativos, tutoriais por página, clareza de cálculos, estados vazios e melhoria de compreensão das telas.

---

## 1. Objetivo do apêndice

Este apêndice registra uma etapa importante de refinamento do Derycash: melhorar a clareza da interface sem remover funcionalidades.

A questão central não é reduzir o produto, mas fazer com que qualquer pessoa consiga abrir o app e entender rapidamente:

```txt
O que estou vendo?
Para que serve esta informação?
De onde veio este número?
O que eu faço agora?
```

A ideia é manter a personalidade do Derycash, com linguagem divertida e brasileira, mas evitar que termos internos fiquem confusos para o usuário comum.

O app deve continuar com identidade própria, mas precisa explicar melhor seus conceitos.

---

## 2. Problema identificado

Durante a análise das telas atuais, ficou claro que o projeto já possui uma boa base funcional e visual, mas alguns pontos ainda causam atrito:

```txt
- Algumas nomenclaturas não são autoexplicativas.
- Alguns textos parecem engessados ou técnicos demais.
- Certos cálculos aparecem como resultado final, mas não explicam sua origem.
- Algumas páginas têm funcionalidades úteis, mas não deixam claro como usar.
- Alguns módulos parecem simples ou crus demais por falta de contexto visual e textual.
- Telas como investimentos, perfil financeiro e configurações precisam de orientação mais clara.
```

O objetivo deste apêndice é tratar esses problemas com UX writing, tutoriais, explicações contextuais e organização progressiva da informação.

---

## 3. Decisão de produto

O Derycash deve seguir a regra:

```txt
Funcionalidade poderosa, explicação simples.
```

Isso significa que o app pode ter cálculos, indicadores, IA, investimentos, faturas, metas e simulações, mas a interface deve apresentar tudo em camadas:

```txt
1. Primeiro: resumo simples.
2. Depois: explicação curta.
3. Se o usuário quiser: detalhamento do cálculo.
4. Em telas complexas: tutorial guiado.
```

A experiência ideal é:

```txt
O usuário entende o básico sem ajuda.
O usuário aprofunda se quiser.
O app explica sem parecer manual técnico.
```

---

## 4. Regra de nomenclatura

Os nomes do Derycash podem continuar criativos, mas precisam ser acompanhados de termos claros.

### 4.1 Regra principal

```txt
Nome divertido + tradução prática.
```

Exemplo:

```txt
Grana livre agora
O dinheiro que realmente sobra depois de contas, fatura, metas e reserva de imprevistos.
```

Exemplo:

```txt
Monstro da fatura
Tudo que já caiu ou ainda vai cair no cartão neste mês.
```

Exemplo:

```txt
Valor reservado
Meta do mês + reserva de imprevistos.
```

---

## 5. Glossário recomendado

### 5.1 Grana livre agora

**Uso recomendado:** manter.

Descrição curta:

```txt
O dinheiro que realmente sobra depois de considerar contas, fatura, metas e reserva de imprevistos.
```

Texto alternativo:

```txt
É o valor que você pode usar sem comprometer o que já está previsto para o mês.
```

---

### 5.2 Bufunfa livre real

**Uso recomendado:** manter como conceito de marca, mas usar com explicação.

Descrição curta:

```txt
Sua grana livre de verdade, depois que o Derycash desconta compromissos e valores protegidos.
```

Uso ideal:

```txt
Bufunfa livre real
Também chamada de grana livre agora.
```

---

### 5.3 Meta protegida

**Decisão:** evitar como termo principal.

Esse termo foi considerado confuso, porque o usuário pode não entender imediatamente o que está sendo protegido.

Substituição recomendada:

```txt
Valor reservado
```

Descrição curta:

```txt
Meta do mês + reserva de imprevistos.
```

Exemplo de card:

```txt
Valor reservado
R$ 511,00
R$ 300,00 para meta + R$ 211,00 para imprevistos.
```

---

### 5.4 Margem de segurança

**Decisão:** evitar como termo principal.

Substituição recomendada:

```txt
Reserva de imprevistos
```

Descrição curta:

```txt
Um valor que o app tira da sua grana livre para evitar susto no mês.
```

Texto de ajuda:

```txt
Mesmo que sobre dinheiro, esse valor fica separado para emergências pequenas, atrasos ou gastos fora do previsto.
```

---

### 5.5 Início do ciclo

**Decisão:** tratar como configuração avançada.

Problema:

```txt
O termo é técnico e não é necessário para a maioria dos usuários.
```

Recomendação:

```txt
Esconder em “Configurações avançadas”.
```

Descrição curta:

```txt
Define em qual dia seu mês financeiro começa.
```

Texto de ajuda:

```txt
Na maioria dos casos, usamos o dia do seu salário como início do ciclo financeiro.
```

---

### 5.6 Próximo pagamento

**Substituição possível:**

```txt
Próxima entrada
```

Descrição curta:

```txt
O próximo dinheiro previsto para entrar na sua conta.
```

---

### 5.7 Leitura do mês

**Substituição recomendada:**

```txt
Resumo do mês
```

Motivo:

```txt
“Resumo do mês” é mais direto, mais comum e mais fácil de entender.
```

---

## 6. Botão “Entender cálculo”

Os principais cards financeiros devem ter um botão pequeno para explicar de onde o número veio.

### 6.1 Nome do botão

Opções:

```txt
Entender cálculo
Como calculamos?
De onde veio esse valor?
```

Recomendação principal:

```txt
Entender cálculo
```

### 6.2 Onde usar

```txt
- Grana livre agora
- Valor reservado
- Fatura atual
- Risco do mês
- Contas pendentes
- Próxima entrada
- Posso Gastar
- Simulador de investimentos
```

### 6.3 Comportamento

Ao clicar, abrir:

```txt
- card expansível;
- drawer lateral;
- modal pequeno;
- accordion interno.
```

A escolha depende da tela, mas a regra é:

```txt
A explicação não deve poluir a tela principal.
```

---

## 7. Exemplo de card explicativo — Grana livre agora

```txt
Grana livre agora

Renda prevista do mês: R$ 4.000,00
+ Renda extra: R$ 500,00
- Contas pendentes: R$ 0,00
- Fatura atual: R$ 224,15
- Gastos avulsos: R$ 180,00
- Valor reservado: R$ 511,00

Resultado: R$ 3.584,85 livres de verdade.
```

Texto de apoio:

```txt
Esse valor mostra quanto ainda pode ser usado sem comprometer contas, cartão, metas e imprevistos.
```

---

## 8. Exemplo de card explicativo — Valor reservado

```txt
Valor reservado

Meta do mês: R$ 300,00
Reserva de imprevistos: R$ 211,00

Total reservado: R$ 511,00
```

Texto de apoio:

```txt
Esse valor é tratado como indisponível para evitar que sua meta ou sua segurança do mês virem gasto sem querer.
```

---

## 9. Tutorial por página

Cada página principal deve ter um botão:

```txt
Como usar esta página?
```

Esse botão deve abrir uma explicação curta, prática e contextual.

### 9.1 Localização recomendada

No topo da página, ao lado do título ou da ação principal.

Exemplo:

```txt
Rendas                         [Como usar esta página?] [+ Nova entrada]
Registre freelas, reembolsos, Pix recebidos e entradas extras.
```

---

## 10. Conteúdo sugerido por tutorial

### 10.1 Dashboard

```txt
Use o dashboard para ver sua situação financeira geral.

Aqui o Derycash junta renda, contas, cartão, gastos, metas e reserva de imprevistos para mostrar sua grana livre de verdade.

Comece olhando a Grana livre agora. Depois veja o Resumo do mês e os próximos movimentos.
```

---

### 10.2 Rendas

```txt
Use esta página para registrar entradas extras, como freelas, reembolsos, Pix recebidos ou qualquer dinheiro que entrou fora da renda principal.

Essas entradas podem aumentar sua grana livre no dashboard.
```

---

### 10.3 Contas

```txt
Use esta página para cadastrar contas fixas, mensalidades e compromissos que voltam todo mês.

O Derycash considera essas contas no cálculo da sua grana livre para evitar que você gaste dinheiro que já está comprometido.
```

---

### 10.4 Cartões

```txt
Use esta página para controlar cartões, compras, parcelas e faturas.

O Derycash usa essas informações para calcular o impacto da fatura atual e das próximas faturas.
```

---

### 10.5 Gastos

```txt
Use esta página para registrar despesas do dia a dia, como delivery, transporte, mercado, presentes, roupas ou rolês.

Cada gasto registrado atualiza sua grana livre no dashboard.
```

---

### 10.6 Metas

```txt
Use esta página para criar objetivos financeiros, como reserva de emergência, viagem, celular, curso ou entrada de apartamento.

O valor planejado para suas metas entra como valor reservado no cálculo do mês.
```

---

### 10.7 Posso Gastar?

```txt
Use esta página antes de fazer uma compra.

Você informa o valor, forma de pagamento e parcelas. O Derycash simula o impacto na sua grana livre, na fatura e nos próximos meses.

Depois da simulação, você decide se quer salvar a compra de verdade.
```

---

### 10.8 Investimentos

```txt
Use esta página para acompanhar carteira, analisar ativos, simular rendimento e importar informações de investimentos.

Comece pela visão simples. Use a visão detalhada quando quiser entender rentabilidade, risco, distribuição e projeções.

As informações são educativas e não representam recomendação de compra ou venda.
```

---

### 10.9 Perfil financeiro

```txt
Use esta página para configurar sua realidade financeira.

Informe quanto entra por mês, quando você recebe, quanto quer guardar e quanto deseja reservar para imprevistos.

Esses dados são a base dos cálculos do Derycash.
```

---

### 10.10 Configurações

```txt
Use esta página para ajustar sua conta, preferências, perfil financeiro, tema, animações e modo de visualização.
```

---

## 11. Modo simples e modo detalhado

Algumas páginas, principalmente investimentos, devem ter níveis de leitura.

### 11.1 Visão simples

Mostra apenas o essencial:

```txt
- resumo;
- principais cards;
- status;
- próximos passos;
- ações recomendadas dentro do app.
```

### 11.2 Visão detalhada

Mostra informações avançadas:

```txt
- tabelas completas;
- filtros;
- indicadores;
- explicações técnicas;
- histórico;
- comparação;
- gráficos detalhados.
```

### 11.3 Regra

```txt
O usuário comum começa na visão simples.
O usuário curioso ou avançado pode abrir detalhes.
```

---

## 12. Padrão de microcopy

A linguagem deve ser:

```txt
- clara;
- brasileira;
- humana;
- levemente divertida;
- sem parecer brincadeira irresponsável;
- sem excesso de jargão financeiro.
```

### 12.1 Evitar

```txt
Cálculo efetuado com sucesso.
Nenhum registro encontrado.
Saldo operacional indisponível.
Margem financeira comprometida.
```

### 12.2 Preferir

```txt
Pronto, sua grana foi recalculada.
Nada cadastrado por aqui ainda.
A grana livre ainda não apareceu porque faltam dados.
Essa compra pesa um pouco, mas ainda cabe.
```

---

## 13. Estados vazios

Estados vazios devem ser tratados como parte importante da experiência.

### 13.1 Rendas

```txt
A grana extra ainda não apareceu.

Quando entrar freela, reembolso ou Pix recebido, ele vai aparecer aqui para você acompanhar.
```

### 13.2 Contas

```txt
Nenhum boleto inevitável cadastrado.

Ou você está livre, ou esqueceu de alguma coisa.
```

### 13.3 Cartões

```txt
Nenhum cartão cadastrado.

O monstro da fatura ainda está dormindo.
```

### 13.4 Gastos

```txt
Nenhum gasto registrado neste período.

Quando a grana sair, registre aqui para o dashboard continuar honesto.
```

### 13.5 Metas

```txt
Nenhum cofrinho criado ainda.

Bora dar um destino decente para sua grana?
```

### 13.6 Investimentos

```txt
Sua bufunfa ainda não foi plantada por aqui.

Cadastre um investimento, simule um rendimento ou importe sua carteira para começar.
```

---

## 14. Estados de sucesso

Cada ação importante deve ter feedback claro.

### Exemplos

```txt
Entrada registrada.
Seu dashboard já foi recalculado.
```

```txt
Compra salva.
A fatura e a grana livre foram atualizadas.
```

```txt
Meta atualizada.
Seu valor reservado foi recalculado.
```

```txt
Perfil financeiro salvo.
Agora seus cálculos combinam melhor com sua realidade.
```

---

## 15. Estados de erro

Erros devem explicar o problema e sugerir próximo passo.

### Evitar

```txt
Erro ao salvar.
Erro inesperado.
Falha na requisição.
```

### Preferir

```txt
Não conseguimos salvar agora.
Confira sua conexão e tente novamente.
```

```txt
Esse valor parece inválido.
Use um número maior que zero.
```

```txt
O servidor não respondeu.
Tente novamente em alguns instantes.
```

---

## 16. Tabelas mais compreensíveis

As tabelas devem deixar de parecer HTML básico e ganhar estrutura de produto.

### 16.1 Padrão visual

Cada tabela deve estar dentro de um card com:

```txt
- título;
- descrição curta;
- ação principal;
- filtros;
- busca;
- badges de status;
- estado vazio;
- paginação, quando necessário;
- botão de ajuda, quando fizer sentido.
```

### 16.2 Exemplo

```txt
Boletos inevitáveis
Contas que ainda precisam ser pagas neste mês.

[Buscar conta] [Status] [Categoria] [+ Nova conta]

Internet        R$ 120,00     Vence dia 15     Pendente
Luz             R$ 180,00     Vence dia 12     Atenção
Academia        R$ 99,00      Vence dia 20     Pago
```

---

## 17. Investimentos: necessidade de orientação extra

A página de investimentos precisa ser uma das mais explicativas do app.

Motivo:

```txt
Investimentos têm termos técnicos, risco financeiro e maior chance de confusão.
```

### 17.1 Padrões obrigatórios

```txt
- botão “Tutorial da página” visível;
- aviso educativo;
- termos explicados por tooltip;
- visão simples como padrão;
- visão detalhada opcional;
- separação clara entre carteira, análise, simulação e importação;
- evitar frases que pareçam recomendação direta.
```

### 17.2 Aviso educativo

```txt
As informações exibidas são educativas e não representam recomendação de compra ou venda. Antes de investir, estude os produtos, riscos, prazos e custos envolvidos.
```

---

## 18. Perfil financeiro: transformar formulário em fluxo guiado

A tela de perfil financeiro não deve parecer um formulário técnico.

### 18.1 Estrutura recomendada

```txt
1. Quanto entra por mês?
2. Quando você recebe?
3. Quanto quer reservar?
4. Benefícios entram no cálculo?
5. Configurações avançadas
```

### 18.2 Termos recomendados

```txt
Renda mensal líquida
Meta mensal para guardar
Reserva de imprevistos
Dia do salário
Dia do adiantamento
Percentual do salário
Percentual do adiantamento
```

### 18.3 Termos a evitar como principais

```txt
Margem de segurança
Início do ciclo
Meta protegida
```

Esses termos podem aparecer apenas em explicações ou áreas avançadas, se necessário.

---

## 19. Componentes sugeridos

```txt
src/components/help/
├── HelpButton.tsx
├── HelpDrawer.tsx
├── PageTutorial.tsx
├── CalculationBreakdownCard.tsx
├── GlossaryTooltip.tsx
└── InlineHelpText.tsx
```

```txt
src/content/help/
├── dashboard.help.ts
├── rendas.help.ts
├── contas.help.ts
├── cartoes.help.ts
├── gastos.help.ts
├── metas.help.ts
├── posso-gastar.help.ts
├── investimentos.help.ts
├── perfil-financeiro.help.ts
└── configuracoes.help.ts
```

```txt
src/content/glossary/
└── financial-terms.ts
```

---

## 20. Exemplo de estrutura para glossário

```ts
export const financialGlossary = {
  realFreeMoney: {
    label: "Grana livre agora",
    description:
      "O dinheiro que realmente sobra depois de considerar contas, fatura, metas e reserva de imprevistos."
  },
  reservedAmount: {
    label: "Valor reservado",
    description:
      "Meta do mês mais reserva de imprevistos. Esse valor é tratado como indisponível para evitar gastos sem querer."
  },
  emergencyBuffer: {
    label: "Reserva de imprevistos",
    description:
      "Um valor separado para emergências pequenas, atrasos ou gastos fora do previsto."
  },
  financialCycleStart: {
    label: "Início do ciclo financeiro",
    description:
      "Define em qual dia seu mês financeiro começa. Na maioria dos casos, pode ser o dia do salário."
  }
};
```

---

## 21. Checklist de implementação

### Nomenclatura

- [ ] Trocar “Meta protegida” por “Valor reservado”.
- [ ] Trocar “Margem de segurança” por “Reserva de imprevistos”.
- [ ] Tratar “Início do ciclo” como configuração avançada.
- [ ] Trocar “Leitura do mês” por “Resumo do mês”.
- [ ] Avaliar troca de “Próximo pagamento” por “Próxima entrada”.

### Explicações

- [ ] Criar botão “Entender cálculo”.
- [ ] Criar `CalculationBreakdownCard`.
- [ ] Explicar cálculo da grana livre.
- [ ] Explicar valor reservado.
- [ ] Explicar risco do mês.
- [ ] Explicar fatura projetada.

### Tutoriais

- [ ] Criar `HelpButton`.
- [ ] Criar `HelpDrawer` ou `PageTutorial`.
- [ ] Criar tutorial do dashboard.
- [ ] Criar tutorial de rendas.
- [ ] Criar tutorial de contas.
- [ ] Criar tutorial de cartões.
- [ ] Criar tutorial de gastos.
- [ ] Criar tutorial de metas.
- [ ] Criar tutorial de Posso Gastar.
- [ ] Criar tutorial de investimentos.
- [ ] Criar tutorial de perfil financeiro.
- [ ] Criar tutorial de configurações.

### Microcopy

- [ ] Revisar textos do dashboard.
- [ ] Humanizar “Resumo do mês”.
- [ ] Criar mensagens de sucesso por ação.
- [ ] Criar mensagens de erro mais claras.
- [ ] Criar estados vazios amigáveis.
- [ ] Adicionar textos de ajuda em campos confusos.

### Tabelas

- [ ] Criar padrão visual de tabela.
- [ ] Adicionar título e descrição em cada tabela.
- [ ] Adicionar filtros e busca onde fizer sentido.
- [ ] Adicionar badges de status.
- [ ] Melhorar estados vazios.

### Perfil financeiro

- [ ] Transformar em fluxo guiado.
- [ ] Agrupar campos por objetivo.
- [ ] Explicar reserva de imprevistos.
- [ ] Explicar benefícios no cálculo.
- [ ] Mover início do ciclo para configurações avançadas.

### Investimentos

- [ ] Criar tutorial visível.
- [ ] Criar visão simples/detalhada.
- [ ] Adicionar aviso educativo.
- [ ] Explicar termos técnicos com tooltips.
- [ ] Separar carteira, análise, simulação e importação.

---

## 22. Critérios de aceite

Este apêndice estará bem implementado quando:

```txt
- Um usuário novo entender o dashboard sem explicação externa.
- Termos como valor reservado e reserva de imprevistos forem claros.
- Os principais cálculos puderem ser abertos e conferidos.
- Cada página tiver um botão de tutorial ou ajuda contextual.
- Estados vazios parecerem parte do produto, não ausência de conteúdo.
- Investimentos parecer complexo apenas quando o usuário quiser aprofundar.
- Perfil financeiro parecer um fluxo guiado, não um formulário técnico.
- A interface explicar o suficiente sem ficar poluída.
```

---

## 23. Relação com outros documentos

Este apêndice complementa:

```txt
Plano inicial:
- reforça o princípio de não parecer planilha;
- fortalece o tom de voz divertido, humano e útil;
- melhora a clareza da Bufunfa Livre Real.

Apêndice 2:
- ajuda a IA em background a aparecer como insights claros, não textos robóticos.

Apêndice 3:
- prepara a importação de investimentos para ter prévia e revisão compreensíveis.

Apêndice 4:
- melhora mensagens de login, erros, sessão e fluxos administrativos.

Apêndice 6:
- fornece a base textual e de clareza que será reforçada visualmente pelo design system e motion.

Apêndice 7:
- transforma estas decisões em backlog prático de implementação.
```

---

## 24. Conclusão

O Derycash não precisa ser simplificado no sentido de perder funcionalidades.

Ele precisa ser simplificado na forma como apresenta suas funcionalidades.

A regra final deste apêndice é:

```txt
O app pode ser inteligente por dentro,
mas precisa parecer simples por fora.
```

A interface deve ajudar o usuário a entender sua vida financeira sem precisar decifrar termos técnicos, cálculos escondidos ou telas com informações soltas.

Com melhores nomes, microcopy mais humana, tutoriais por página, cards explicativos e estados bem pensados, o Derycash ganha uma experiência mais clara, mais amigável e mais próxima de um produto real.
