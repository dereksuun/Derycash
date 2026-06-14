# Derycash — Apêndice 3

## Importação de Extratos de Investimentos e Plataformas Prioritárias

**Data:** 11/06/2026  
**Status:** Planejamento funcional e técnico  
**Escopo:** Itaú, XP, Inter, Nubank/NuInvest e B3 Área do Investidor

---

## 1. Objetivo do apêndice

Este apêndice registra a decisão de incluir no Derycash uma funcionalidade de **importação inteligente de extratos e documentos de investimentos**, permitindo que o usuário atualize sua carteira sem precisar lançar manualmente todas as compras, vendas, aportes, resgates e proventos.

A ideia é que o Derycash funcione como um **hub de organização, análise e inteligência financeira**, enquanto a execução dos investimentos continua acontecendo em bancos, corretoras e plataformas externas.

No MVP, o usuário poderá cadastrar suas plataformas preferidas, como:

- Itaú / Itaú Corretora / Íon Itaú;
- XP Investimentos;
- Banco Inter;
- Nubank / NuInvest;
- B3 Área do Investidor.

Em uma fase posterior, o sistema poderá evoluir para integrações automáticas via Open Finance, Open Investment, APIs B3 ou parceiros autorizados.

---

## 2. Decisão de produto

A função de importação deve ser tratada como uma ponte entre o lançamento manual e a integração automática.

### No curto prazo

O usuário cadastra a instituição/plataforma em que investe e pode importar documentos baixados manualmente.

Exemplos:

- extrato de posição;
- extrato de movimentação;
- nota de corretagem;
- informe de rendimentos;
- relatório de carteira;
- arquivo CSV;
- planilha XLSX;
- PDF exportado pela instituição.

### No médio prazo

O Derycash passa a ter parsers específicos para instituições prioritárias, começando por B3 e XP, depois Inter, Nubank e Itaú.

### No longo prazo

O sistema poderá integrar dados automaticamente, desde que exista autorização do usuário e caminho técnico/regulatório adequado.

---

## 3. Regra central da funcionalidade

A importação **não deve gravar dados automaticamente sem revisão do usuário**.

Fluxo obrigatório:

```txt
1. Usuário importa o arquivo
2. Backend lê e interpreta o documento
3. Sistema apresenta uma prévia estruturada
4. Usuário revisa os dados encontrados
5. Usuário confirma a importação
6. Backend grava as movimentações/carteira
7. Sistema recalcula indicadores e atualiza dashboards
```

Isso evita erro silencioso e dá controle ao usuário.

---

## 4. Instituições e fontes prioritárias

### 4.1 B3 Área do Investidor

A B3 deve ser considerada uma das fontes mais importantes para o Derycash, porque centraliza informações de investimentos feitos por diferentes bancos e corretoras.

Segundo a própria B3, a Área do Investidor permite consultar extratos de posições e movimentações de aplicações financeiras, incluindo portfolio, rendimentos, extratos, histórico de negociações e movimentações. A B3 também informa que existem APIs para integração com fintechs e instituições mediante autorização do investidor e contratação/licença do produto.

#### Documentos/dados relevantes

- posição consolidada;
- movimentações;
- proventos;
- dividendos;
- juros sobre capital próprio;
- rendimentos de FIIs;
- histórico de negociações;
- relatório para Imposto de Renda;
- evolução patrimonial;
- extratos de renda variável, renda fixa e Tesouro Direto.

#### Uso no Derycash

A B3 pode ser usada como fonte consolidada para:

- montar carteira inicial do usuário;
- atualizar posição de ativos;
- conferir dados vindos de corretoras;
- identificar proventos recebidos;
- comparar histórico informado pelo usuário com dados oficiais.

#### Prioridade

**Muito alta.**  
A B3 pode ser a melhor primeira fonte de importação por concentrar dados de múltiplas instituições.

---

### 4.2 XP Investimentos

A XP é uma das melhores candidatas para importação inicial porque oferece documentos em formatos mais amigáveis para leitura automatizada.

A central da XP informa que o extrato da conta investimento pode ser baixado em **PDF ou CSV**. Também há indicação de que o histórico da carteira pode ser baixado em **Excel e PDF**. As notas de negociação de renda variável também ficam disponíveis na área de produtos/renda variável da plataforma.

#### Documentos/dados relevantes

- extrato da conta investimento;
- histórico da carteira;
- nota de negociação/renda variável;
- posição atual;
- movimentações;
- resgates;
- aportes;
- proventos;
- relatórios de Imposto de Renda.

#### Uso no Derycash

A XP deve ser uma das primeiras instituições suportadas no importador, principalmente por causa dos formatos CSV/XLSX/PDF.

Fluxos possíveis:

```txt
XP CSV/PDF de extrato
        ↓
Parser XP
        ↓
Movimentações normalizadas
        ↓
Prévia de importação
        ↓
Confirmação do usuário
        ↓
Atualização da carteira
```

#### Prioridade

**Muito alta.**  
Começar pela XP é tecnicamente interessante porque CSV e Excel reduzem a chance de erro em comparação com PDF livre.

---

### 4.3 Banco Inter

O Banco Inter permite investimentos pelo Super App, com categorias como renda fixa, renda variável, Tesouro e poupança. A documentação de ajuda do Inter indica que informações de investimento podem ser consultadas pela carteira e que comprovantes de operações ajudam a validar data, hora e conta de crédito.

Para renda variável, o Inter informa que a nota de corretagem fica disponível no dia útil seguinte e pode ser enviada por e-mail ou baixada em PDF. A própria ajuda do Inter também menciona que notas de corretagem e a Área do Investidor da B3 são fontes relevantes para informações de renda variável.

#### Documentos/dados relevantes

- nota de corretagem em PDF;
- comprovantes de operação;
- informe de rendimentos;
- informações da carteira por categoria;
- movimentações de renda fixa;
- movimentações de renda variável;
- Tesouro Direto;
- poupança;
- investimentos internacionais, caso o usuário use.

#### Uso no Derycash

O Inter pode ser suportado após B3/XP, com foco inicial em:

- leitura de notas de corretagem em PDF;
- leitura de informes de rendimento;
- leitura de comprovantes;
- comparação com dados consolidados da B3.

#### Prioridade

**Alta, mas não primeira.**  
É relevante para o usuário, mas os documentos podem exigir mais tratamento se vierem majoritariamente em PDF.

---

### 4.4 Nubank / NuInvest

O Nubank/NuInvest também deve ser considerado, principalmente porque o usuário pode usá-lo como banco/plataforma de investimento.

O Nubank informa que a nota de corretagem pode ser encontrada no app, dentro de perfil/configurações/documentos/notas de negociação. Também informa que o período máximo de seleção é de 12 em 12 meses e que a emissão é gratuita. Em materiais sobre Imposto de Renda e investimentos, o Nubank também indica o uso do informe de rendimentos e do extrato de investimentos no app.

#### Documentos/dados relevantes

- notas de negociação;
- informe de rendimentos;
- extrato de investimentos;
- posição em ações, ETFs, BDRs e fundos;
- dados para Imposto de Renda;
- movimentações de investimentos no app.

#### Uso no Derycash

O Nubank pode ser integrado por importação manual inicialmente:

```txt
Usuário baixa nota/informe/extrato no app
        ↓
Faz upload no Derycash
        ↓
Parser Nubank/NuInvest tenta identificar operações
        ↓
Usuário revisa
        ↓
Dados entram na carteira
```

#### Prioridade

**Média/alta.**  
Importante para compatibilidade com bancos digitais, mas deve vir depois dos fluxos mais previsíveis de B3/XP.

---

### 4.5 Itaú / Itaú Corretora / Íon Itaú

O Itaú deve ser tratado como uma instituição prioritária por causa do uso planejado pelo usuário e por ter ecossistema próprio de investimentos, corretora e documentos fiscais.

O Itaú informa que extratos podem ser consultados e baixados pelo site/app, dependendo do contexto da conta. Para Imposto de Renda, o banco permite consultar e baixar informe de rendimentos pela internet e app. A Itaú Corretora também descreve a nota de corretagem como o extrato diário das operações no mercado de ações.

#### Documentos/dados relevantes

- informe de rendimentos;
- extrato bancário;
- extrato/posição de investimentos;
- nota de corretagem;
- documentos da Itaú Corretora;
- relatórios do Íon/Itaú Investimentos;
- correspondências digitais;
- posição/movimentação de ações custodiadas.

#### Uso no Derycash

O Itaú deve ser suportado inicialmente com:

- cadastro de plataforma preferida;
- importação de informe de rendimentos;
- importação de nota de corretagem;
- importação de extrato/posição quando disponível;
- leitura de PDF com revisão manual.

#### Prioridade

**Alta.**  
Deve entrar no roadmap próximo de Inter/Nubank, mas a prioridade técnica dependerá da disponibilidade e padronização dos arquivos exportados.

---

## 5. Tipos de documento suportados

### 5.1 CSV

Formato mais recomendado para o MVP.

Vantagens:

- fácil de ler;
- baixo risco de erro;
- bom para extratos e movimentações;
- permite validação direta de colunas.

### 5.2 XLSX

Também recomendado para o MVP.

Vantagens:

- preserva colunas;
- suporta múltiplas abas;
- comum em relatórios de carteira;
- melhor do que PDF para leitura estruturada.

### 5.3 PDF estruturado

Deve entrar depois dos formatos tabulares.

Vantagens:

- muito usado por bancos/corretoras;
- comum em notas de corretagem e informes;
- bom para documentos oficiais.

Desvantagens:

- layout varia por instituição;
- leitura de tabela pode falhar;
- exige parser específico por modelo de documento.

### 5.4 PDF escaneado / imagem

Deve ficar para fase posterior.

Exigiria OCR, revisão mais forte do usuário e maior tolerância a erros.

---

## 6. Dados que o Derycash deve tentar extrair

### 6.1 Operações de compra e venda

Campos desejados:

```txt
ticker
nome do ativo
tipo de ativo
instituição
corretora
data da operação
data de liquidação
tipo da operação: compra/venda
quantidade
preço unitário
valor bruto
taxas
emolumentos
IRRF, quando aplicável
valor líquido
número da nota/documento
```

### 6.2 Posição de carteira

Campos desejados:

```txt
ticker
nome do ativo
tipo de ativo
quantidade atual
preço médio
valor aplicado
valor atual
instituição
classe do investimento
rentabilidade acumulada, se disponível
```

### 6.3 Proventos e rendimentos

Campos desejados:

```txt
ticker
nome do ativo
tipo de provento: dividendo/JCP/rendimento/amortização
valor bruto
valor líquido
data de pagamento
data com
data ex, se disponível
instituição pagadora
fonte pagadora
```

### 6.4 Renda fixa, fundos e Tesouro

Campos desejados:

```txt
nome do produto
tipo: CDB/LCI/LCA/Tesouro/Fundo/etc.
instituição emissora
indexador
percentual do indexador, quando aplicável
taxa contratada
vencimento
valor aplicado
valor atual
liquidez
rentabilidade
IR/IOF, quando disponível
```

---

## 7. Arquitetura técnica sugerida

A importação deve ser isolada em um módulo próprio.

```txt
src/
 ├── investments/
 │    ├── importers/
 │    │    ├── base-investment-importer.ts
 │    │    ├── b3-importer.ts
 │    │    ├── xp-importer.ts
 │    │    ├── inter-importer.ts
 │    │    ├── nubank-importer.ts
 │    │    └── itau-importer.ts
 │    │
 │    ├── parsers/
 │    │    ├── csv-parser.ts
 │    │    ├── xlsx-parser.ts
 │    │    ├── pdf-parser.ts
 │    │    └── document-detector.ts
 │    │
 │    ├── normalizers/
 │    │    ├── investment-operation-normalizer.ts
 │    │    ├── position-normalizer.ts
 │    │    └── income-normalizer.ts
 │    │
 │    ├── validators/
 │    │    ├── import-validation.service.ts
 │    │    └── duplicate-detection.service.ts
 │    │
 │    └── services/
 │         ├── investment-import.service.ts
 │         └── import-preview.service.ts
 │
 └── ai/
      └── services/
           └── document-classification.service.ts
```

---

## 8. Papel da IA na importação

A IA pode ajudar, mas não deve ser responsável por criar números.

### Pode fazer

- identificar o tipo de documento;
- sugerir mapeamento de colunas;
- classificar descrições ambíguas;
- identificar se uma linha parece compra, venda, dividendo, JCP ou rendimento;
- resumir inconsistências para o usuário;
- ajudar a gerar uma prévia compreensível.

### Não deve fazer

- inventar valores ausentes;
- calcular preço médio sem validação determinística;
- assumir ticker sem confirmação;
- gravar dados automaticamente sem revisão;
- substituir regras financeiras do backend.

Regra do projeto:

```txt
IA interpreta e organiza.
Backend calcula, valida e persiste.
Usuário confirma.
```

---

## 9. Validações obrigatórias

Antes de gravar dados, o backend deve validar:

- se datas fazem sentido;
- se quantidade é positiva;
- se preço unitário e valor total batem;
- se ticker existe ou precisa de confirmação;
- se há duplicidade de operação;
- se a instituição cadastrada corresponde ao documento;
- se o tipo de ativo foi identificado corretamente;
- se taxas e emolumentos não foram somados duas vezes;
- se o documento já foi importado anteriormente.

Exemplo de regra:

```txt
Se o mesmo usuário importar uma nota com mesmo número, mesma data, mesma corretora e mesmos ativos,
o sistema deve bloquear ou avisar possível duplicidade.
```

---

## 10. Experiência de usuário

Tela sugerida:

```txt
Investimentos > Importar extrato
```

Fluxo visual:

```txt
1. Escolha a instituição
   [B3] [XP] [Inter] [Nubank] [Itaú] [Outro]

2. Escolha o tipo de arquivo
   [CSV] [XLSX] [PDF]

3. Faça upload

4. Tela de prévia
   - operações encontradas
   - ativos encontrados
   - proventos encontrados
   - possíveis erros
   - possíveis duplicidades

5. Confirmar importação
```

A prévia deve mostrar cards como:

```txt
Encontramos neste arquivo:

12 operações de compra/venda
4 proventos
7 ativos identificados
2 itens precisam de revisão
```

---

## 11. Fallback manual

Sempre deve existir fallback manual.

Caso o arquivo não seja reconhecido, o Derycash deve oferecer:

- importar usando modelo CSV padrão;
- preencher manualmente;
- salvar arquivo como “não processado”;
- permitir que o usuário corrija colunas manualmente;
- exibir mensagem clara do problema.

Exemplo:

```txt
Não conseguimos identificar automaticamente todas as colunas desse arquivo.
Você pode mapear manualmente:

Coluna A → Data
Coluna B → Ativo
Coluna C → Tipo de operação
Coluna D → Quantidade
Coluna E → Preço
```

---

## 12. Modelo CSV padrão do Derycash

O Derycash deve oferecer um template próprio para importação universal.

Campos mínimos:

```csv
data,instituicao,tipo_movimentacao,tipo_ativo,ticker,nome_ativo,quantidade,preco_unitario,valor_total,taxas,observacao
2026-06-11,XP,compra,acao,PETR4,Petrobras PN,10,38.50,385.00,1.20,Compra manual/importada
```

Isso ajuda mesmo quando uma instituição não tiver parser específico.

---

## 13. Segurança e privacidade

Arquivos financeiros devem ser tratados como dados sensíveis.

Regras:

- nunca processar no frontend;
- upload sempre para backend autenticado;
- não salvar arquivo original por padrão, salvo se o usuário autorizar;
- se salvar, usar armazenamento privado;
- remover ou mascarar dados pessoais em logs;
- não guardar senha de banco/corretora;
- não fazer scraping com credenciais do usuário;
- não expor documentos em URLs públicas;
- sempre associar dados ao `userId` autenticado.

---

## 14. Roadmap sugerido

### Fase 1 — MVP

- cadastro de instituições preferidas;
- carteira manual;
- importação por CSV padrão do Derycash;
- importação XLSX genérica;
- prévia e confirmação antes de salvar.

### Fase 2 — Importadores prioritários

- B3 Área do Investidor;
- XP CSV/PDF/Excel;
- nota de corretagem XP;
- validação de duplicidade;
- recalcular preço médio e posição.

### Fase 3 — Bancos digitais e bancos tradicionais

- Inter PDF;
- Nubank/NuInvest PDF;
- Itaú/Itaú Corretora PDF;
- informes de rendimento;
- proventos e renda fixa.

### Fase 4 — IA aprimorada

- detecção automática de instituição;
- mapeamento inteligente de colunas;
- explicação de divergências;
- resumo pós-importação;
- sugestão de correções.

### Fase 5 — Integrações automáticas

- Open Finance/Open Investment;
- APIs B3, se houver contratação/licença;
- parceiros autorizados;
- sincronização automática mediante consentimento do usuário.

---

## 15. Conclusão

A importação de extratos é uma feature estratégica para o Derycash porque reduz o atrito de cadastro manual e aproxima o produto de uma experiência real de consolidador financeiro.

A ordem mais realista é:

```txt
1. Cadastro manual + instituições preferidas
2. Template CSV/XLSX padrão do Derycash
3. Importação B3 e XP
4. Importação Inter, Nubank e Itaú
5. Integração automática via APIs autorizadas
```

Essa abordagem mantém o MVP viável, mas deixa o Derycash preparado para evoluir para uma plataforma mais inteligente, automatizada e útil para o acompanhamento de investimentos.

---

## 16. Fontes consultadas

- B3 — Área do Investidor: https://www.b3.com.br/pt_br/produtos-e-servicos/central-depositaria/canal-com-investidores/area-do-investidor/
- B3 — Integrações da Área do Investidor APIs: https://www.b3.com.br/pt_br/produtos-e-servicos/central-depositaria/canal-com-investidores/integracoes-da-area-do-investidor-apis/
- XP — Extrato da conta investimento: https://atendimento.xpi.com.br/artigo/2480-como-consulto-o-extrato-de-minha-conta-investimento
- XP — Histórico de carteira para download: https://atendimento.xpi.com.br/artigo/2085-historico-carteira-para-download
- XP — Notas de Negociação RV: https://atendimento.xpi.com.br/artigo/1649-onde-encontro-minhas-notas-de-negociacao-rv
- Inter — Nota de corretagem Home Broker: https://ajuda.inter.co/investimentos/como-acesso-a-nota-de-corretagem-das-operacoes-no-home-broker
- Inter — Informações sobre investimentos: https://ajuda.inter.co/investimentos/como-consultar-informacoes-sobre-meus-investimentos
- Inter — Informe de Rendimentos Conta Digital PF: https://ajuda.inter.co/informe-de-rendimentos/como-emitir-o-informe-de-rendimentos-da-conta-digital-pf
- Nubank — Nota de corretagem: https://blog.nubank.com.br/nota-de-corretagem/
- Nubank — Investimentos e Imposto de Renda: https://blog.nubank.com.br/imposto-de-renda-investimentos/
- Itaú — Extrato Itaú: https://www.itau.com.br/atendimento-itau/para-voce/conta-corrente/como-consultar-o-meu-extrato-itau-e-o-que-significam-as-siglas-do-extrato
- Itaú — Informe de rendimentos: https://www.itau.com.br/imposto-renda
- Itaú Corretora — Nota de corretagem: https://www.itaucorretora.com.br/explore/carteira/nota-corretagem.aspx
