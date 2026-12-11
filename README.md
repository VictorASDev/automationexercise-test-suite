# Testes funcionais com Cypress

Repositório do trabalho prático de Qualidade de Software do Bacharelado em Sistemas de Informação (IFBA — Campus Feira de Santana). A equipe 2 planeja, implementa e executa testes funcionais na aplicação web **Automation Exercise**.

> Este repositório contém testes da aplicação. Não contém nem reproduz o código-fonte do Automation Exercise.

## Identificação

- **Aplicação:** Automation Exercise
- **Endereço:** [https://automationexercise.com/](https://automationexercise.com/)

## Objetivo

Verificar comportamentos de funcionalidades disponíveis no Automation Exercise por meio de casos de teste positivos e negativos. O trabalho usa JavaScript e Cypress para automatizar pelo menos 10 casos; os demais casos planejados serão executados manualmente e documentados.

## Escopo de testes

A equipe deve explorar a aplicação e confirmar os fluxos disponíveis antes de fechar os casos de teste. O escopo pode incluir:

- cadastro de usuário;
- login e encerramento de sessão;
- pesquisa e consulta de produtos;
- gerenciamento do carrinho;
- formulários e validações de campos;
- finalização de compra, se o fluxo puder ser exercitado com segurança no ambiente de demonstração.

Serão planejados **no mínimo 15 casos de teste**, cobrindo entradas válidas e inválidas, campos ausentes, restrições e mensagens apresentadas pela aplicação. Cada caso deve registrar, quando aplicável: identificador, funcionalidade, objetivo, pré-condições, dados fictícios, passos, resultado esperado, resultado obtido e status.

| Tipo de execução | Mínimo exigido | Registro |
| --- | ---: | --- |
| Casos planejados | 15 | Plano de testes e casos documentados |
| Casos automatizados com Cypress | 10 | Specs e resultados da execução |
| Casos executados manualmente | 5 (ou os casos planejados que não forem automatizados) | Resultado e evidência no relatório |

Os quantitativos finais devem ser atualizados após a execução. Não se deve apresentar resultados ainda não verificados como concluídos.

## Requisitos

- Node.js e npm instalados;
- dependências do projeto instaladas;
- acesso à internet para abrir o Automation Exercise;
- Cypress configurado no projeto;
- uso exclusivo de dados fictícios.

Não é necessário instalar a aplicação testada nem acessar seu código-fonte.

## Como obter e preparar o repositório

Clone o repositório da equipe e entre na pasta do projeto:

```bash
git clone <URL_DO_REPOSITORIO>
cd <PASTA_DO_REPOSITORIO>
```

Instale as dependências declaradas no `package.json`:

```bash
npm install
```

Se o repositório ainda não tiver `package.json` e Cypress configurado, a equipe deverá preparar essa configuração antes de executar os comandos abaixo.

## Executar os testes

Abra o Cypress em modo interativo:

```bash
npm run test:open
```

Execute todos os testes em modo headless:

```bash
npm test
```

Os comandos também podem ser executados diretamente com `npx cypress open` e `npx cypress run`.

## Casos automatizados implementados

| Caso | Funcionalidade | Arquivo |
| --- | --- | --- |
| CT08 | Produtos e detalhes | `cypress/e2e/01-produtos-e-detalhes.cy.js` |
| CT09 | Pesquisa de produtos | `cypress/e2e/02-pesquisar-produto.cy.js` |
| CT12 | Adicionar produtos ao carrinho | `cypress/e2e/03-adicionar-produtos-carrinho.cy.js` |
| CT17 | Remover produto do carrinho | `cypress/e2e/04-remover-produto-carrinho.cy.js` |
| CT25 | Rolagem e botão de retorno ao topo | `cypress/e2e/05-rolagem-com-botao.cy.js` |
| CT01 | Cadastro de novo usuário | `cypress/e2e/06-cadastro-novo-usuario.cy.js` |
| CT02 | Login com credenciais inválidas | `cypress/e2e/07-login-invalido.cy.js` |
| CT06 | Envio do formulário de contato | `cypress/e2e/08-contato.cy.js` |
| CT10 | Assinatura na página inicial | `cypress/e2e/09-assinatura-home.cy.js` |
| CT11 | Assinatura na página do carrinho | `cypress/e2e/10-assinatura-carrinho.cy.js` |
| CT21 | Envio de review de produto (adicional) | `cypress/e2e/11-review-produto.cy.js` |

Execução da suíte-base registrada em 08/12/2026: **10 specs executados, 10 aprovados e 0 reprovados**. O CT21 de review foi executado em sessão separada e aprovado conforme as capturas Cypress. Os cinco casos manuais TM01–TM05 foram reportados como aprovados; as evidências estão em `evidencias/manual/`. A suíte tem 11 specs Cypress no total; não há registro de uma única execução conjunta dos 11.

## Casos manuais executados

| Caso | Funcionalidade | Evidência |
| --- | --- | --- |
| TM01 | Navegação via teclado | `evidencias/manual/TM01-navegacao-teclado.png` |
| TM02 | Pesquisa sem produto correspondente | `evidencias/manual/TM02-busca-sem-resultado.png` |
| TM03 | Validação de e-mail inválido | `evidencias/manual/TM03-email-invalido-1.png` |
| TM04 | Validação de campo obrigatório | `evidencias/manual/TM04-campo-obrigatorio.png` |
| TM05 | Quantidade do produto no carrinho | `evidencias/manual/TM05-quantidade-carrinho.png` |

No TM02, nenhum produto indevido apareceu, mas a página não informou visualmente que a busca não encontrou resultados. Esse comportamento está registrado como observação de usabilidade no relatório técnico.

## Relatórios e documentação

- [Relatório técnico (PDF)](docs/Relatorio_Tecnico_Equipe_2.pdf)
- [Relatório técnico editável (Markdown)](docs/Relatorio_Tecnico_Equipe_2.md)
- [Fichas técnicas revisadas (PDF)](docs/Fichas_Tecnicas_Revisadas_Equipe_2.pdf)

## Organização sugerida

Adapte a estrutura conforme a configuração adotada pelo projeto:

```text
.
├── cypress/
│   ├── e2e/                 # Specs organizadas por funcionalidade
│   ├── fixtures/            # Dados fictícios reutilizáveis, se necessário
│   └── support/             # Comandos e configurações de suporte
├── cypress.config.js        # Configuração do Cypress
├── package.json             # Dependências e scripts
├── docs/
│   ├── plano-de-testes.md   # Casos planejados e resultados
│   ├── defeitos.md          # Defeitos observados, se houver
│   └── evidencias/          # Capturas e demais evidências
└── README.md
```

Organize os specs com nomes descritivos e inclua assertions que confirmem o resultado esperado. Navegação e cliques isolados não são suficientes para demonstrar um teste funcional.

## Resultados, evidências e defeitos

Para cada caso executado, registre o resultado observado e classifique-o como **Aprovado (Passed)**, **Reprovado (Failed)** ou **Não executado**. Guarde evidências da execução, como capturas de tela ou relatórios do Cypress, incluindo evidências dos casos manuais.

Investigue uma falha antes de classificá-la como defeito: ela também pode decorrer do teste, de indisponibilidade temporária, de mudança na interface ou da configuração do ambiente. Para cada possível defeito, documente identificador, título, funcionalidade, descrição, pré-condições, passos para reprodução, resultado esperado e obtido, evidências e caso de teste relacionado. Se nenhum defeito for encontrado, registre essa conclusão e a análise correspondente.

O relatório técnico deve incluir identificação da equipe e da aplicação, caracterização e escopo, os 15 ou mais casos, implementação, resultados quantitativos e evidências, defeitos (se houver) e considerações finais sobre dificuldades, aprendizados, limitações e melhorias.

## Uso responsável do ambiente

- Utilize somente dados fictícios; não informe dados pessoais, financeiros ou confidenciais.
- Não realize operações que possam comprometer sistemas ou serviços de terceiros.
- Respeite as condições de uso do ambiente de demonstração.
- Interrompa ou adapte um cenário se ele exigir dados reais ou uma operação insegura.

## Situação do trabalho

- [x] Confirmar funcionalidades e fluxos disponíveis na aplicação.
- [x] Planejar e documentar pelo menos 15 casos positivos e negativos.
- [x] Automatizar pelo menos 10 casos com Cypress e JavaScript.
- [x] Executar manualmente e documentar cinco casos com evidências.
- [x] Registrar resultados, evidências e análise da observação de busca sem resultados.
- [x] Concluir o relatório técnico.
- [ ] Realizar a apresentação em sala e a demonstração ao vivo na data definida pela professora.

## Referência da atividade

Proposta **“Trabalho Prático — Testes Funcionais Automatizados com Cypress”**, da disciplina Qualidade de Software. Em caso de dúvida sobre os requisitos do trabalho, consulte a proposta fornecida pela professora.
