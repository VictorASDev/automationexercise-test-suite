# Relatório técnico
## Testes funcionais no Automation Exercise

**Equipe 2 · Qualidade de Software · BSI/IFBA — Campus Feira de Santana**  
**Data:** 10/12/2026  
**Aplicação:** [Automation Exercise](https://automationexercise.com/)

**Integrantes:** Victor Augusto · Pedro Sena · Kayky Bittencourt

<pagebreak>

## 1. Resumo executivo

A Equipe 2 planejou e executou testes funcionais na aplicação de demonstração Automation Exercise. Este relatório apresenta 15 casos: dez automatizados com Cypress e cinco manuais. Os resultados registrados para esses casos são aprovados. O CT21, de envio de review, foi incluído como teste automatizado adicional e passou em uma execução separada, comprovada pelas capturas do Runner.

A execução Cypress registrada no README em **08/12/2026** teve **10 specs aprovados, 0 reprovados**. O CT21 passou em uma sessão adicional; os cinco testes manuais foram reportados como aprovados e têm capturas anexadas.

| Indicador | Resultado registrado |
|---|---:|
| Casos detalhados neste relatório | 15 |
| Automatizados com Cypress | 10 |
| Executados manualmente | 5 |
| Aprovados | 15 |
| Reprovados | 0 |
| Não executados | 0 |

Os totais acima refletem as fichas deste relatório. O repositório possui 11 specs Cypress; os dez specs da suíte-base foram executados em 08/12/2026 e o CT21 foi executado em sessão separada. Uma ficha de um spec original foi retirada do pacote de fichas por solicitação da equipe; o spec permanece no repositório e no registro da suíte-base.

<pagebreak>

## 2. Identificação e caracterização da aplicação

- **Aplicação:** Automation Exercise
- **Endereço eletrônico:** https://automationexercise.com/
- **Curso/turma:** Bacharelado em Sistemas de Informação (BSI), IFBA — Campus Feira de Santana. A identificação específica da turma não consta nos arquivos consultados.
- **Equipe:** 2

| Integrante | Contribuição registrada |
|---|---|
| Victor Augusto | Execução dos testes numerados 01–05; documentação do CT21 e dos cinco testes manuais. |
| Pedro Sena | Execução dos testes numerados 06–10. |
| Kayky Bittencourt | Documentação dos dez testes originais. |

O Automation Exercise é um site público de demonstração voltado à prática de automação e testes web. O escopo selecionado cobriu catálogo e detalhes de produtos, pesquisa, gerenciamento do carrinho, cadastro, autenticação, formulário de contato, newsletter, review de produto, navegação via teclado e validações de entrada.

O trabalho analisou o comportamento observável da aplicação. Não foi necessário instalar a aplicação testada nem acessar ou alterar seu código-fonte.

<pagebreak>

## 3. Abordagem e ambiente

A abordagem foi funcional e de caixa-preta: a equipe executou ações pela interface e comparou os resultados observados com os resultados esperados. Foram selecionados cenários positivos e negativos, incluindo dados inválidos, campos ausentes e pesquisa sem correspondência. Para cadastro, contato, newsletter e review foram utilizados dados fictícios.

**Ambiente registrado:** Windows, Microsoft Edge 158, Cypress 16.5.1, Node.js 22.11.0 e npm 10.9.0. A execução depende de acesso à internet e do serviço público de demonstração.

<pagebreak>

## 4. Casos de teste e resultados

As fichas completas, com funcionalidade, objetivo, pré-condições, dados, passos, resultados esperados e obtidos, status e evidências, estão em [Fichas Técnicas Revisadas — Equipe 2](Fichas_Tecnicas_Revisadas_Equipe_2.pdf).

| ID | Cenário | Tipo | Executor | Status | Resultado obtido |
|---|---|---|---|---|---|
| CT08 | Produtos e detalhes | Automatizado | Victor Augusto | Aprovado | Listagem e dados do primeiro produto exibidos. |
| CT09 | Pesquisa de produto existente | Automatizado | Victor Augusto | Aprovado | Produtos relacionados a “Blue Top” exibidos. |
| CT12 | Adicionar produtos ao carrinho | Automatizado | Victor Augusto | Aprovado | Dois itens, quantidades e preços conferidos. |
| CT17 | Remover produto do carrinho | Automatizado | Victor Augusto | Aprovado | Item removido; carrinho vazio confirmado. |
| CT01 | Cadastro de novo usuário | Automatizado | Pedro Sena | Aprovado | Conta fictícia criada com sucesso. |
| CT02 | Login com credenciais inválidas | Automatizado | Pedro Sena | Aprovado | Acesso negado e mensagem de erro exibida. |
| CT06 | Formulário de contato | Automatizado | Pedro Sena | Aprovado | Confirmação de envio exibida. |
| CT10 | Newsletter da página inicial | Automatizado | Pedro Sena | Aprovado | Inscrição confirmada. |
| CT11 | Newsletter do carrinho | Automatizado | Pedro Sena | Aprovado | Inscrição confirmada na página do carrinho. |
| CT21 | Envio de review de produto (adicional) | Automatizado | Executor não identificado nas capturas; documentação: Victor | Aprovado | Runner aprovou e a página mostrou “Thank you for your review.” |
| TM01 | Navegação via teclado | Manual | Victor Augusto (relato) | Aprovado | Setas, Tab, Shift+Tab e Enter funcionaram. |
| TM02 | Pesquisa sem produto correspondente | Manual | Victor Augusto (relato) | Aprovado* | Nenhum produto indevido apareceu; não houve mensagem de ausência. |
| TM03 | E-mail inválido no cadastro | Manual | Victor Augusto (relato) | Aprovado | Validação bloqueou endereços inválidos. |
| TM04 | Campo obrigatório no cadastro | Manual | Victor Augusto (relato) | Aprovado | Campo State vazio impediu o envio. |
| TM05 | Quantidade no carrinho | Manual | Victor Augusto (relato) | Aprovado | Quantidade 5 e total de Rs. 2000 exibidos. |

\* O TM02 passou no critério de não exibir produtos sem correspondência. A ausência de mensagem foi registrada como observação de usabilidade, não como falha funcional confirmada.

<pagebreak>

## 5. Implementação e reprodução dos testes

Os testes automatizados foram escritos em JavaScript com Cypress. Os specs ficam em `cypress/e2e/` e têm nomes que identificam a funcionalidade. O arquivo `cypress.config.js` configura a execução E2E, `cypress/support/e2e.js` é o arquivo de suporte e `package.json` define os comandos do projeto.

Os testes navegam pelas páginas, localizam controles, preenchem formulários e verificam resultados com assertions. As verificações conferem conteúdo, estado, rota ou mensagem após as ações. Exemplo reduzido do CT09, pesquisa por produto existente:

```js
cy.get('#search_product')
  .should('be.visible')
  .type('Blue Top');
cy.get('#submit_search').click();
cy.contains('h2.title', 'Searched Products')
  .should('be.visible');
cy.get('.features_items .productinfo p')
  .should('have.length.greaterThan', 0)
  .each(($produto) => {
    cy.wrap($produto).should('contain.text', 'Blue Top');
  });
```

Exemplo do CT21, confirmação do envio do review:

```js
cy.get('#button-review').click();
cy.contains('Thank you for your review.')
  .should('be.visible');
```

### Como reproduzir

1. Instalar Node.js e npm.
2. Clonar o repositório da Equipe 2 e entrar na pasta do projeto.
3. Executar `npm install`.
4. Rodar os specs em modo headless com `npm test`, ou abrir a interface do Cypress com `npm run test:open`.
5. Manter acesso à internet durante a execução.

O projeto não inclui nem precisa do código-fonte do Automation Exercise.

<pagebreak>

## 6. Exemplos adicionais de código Cypress

Os trechos abaixo mostram como os casos verificam informações e comportamentos depois da interação. São exemplos reduzidos; os arquivos completos permanecem em `cypress/e2e/`.

### CT08 — dados do produto

```js
cy.get('.product-information').should('be.visible').within(() => {
  cy.get('h2').should('be.visible').and('not.be.empty');
  cy.contains('p', /^Category:/).should('be.visible');
  cy.contains('span', /^Rs\.\s*\d+/).should('be.visible');
  cy.contains('p', /^Availability:/).should('be.visible');
});
```

### CT12 — itens e valores no carrinho

```js
cy.get('.cart_info tr[id^="product-"]')
  .should('have.length', 2)
  .each(($row) => {
    cy.wrap($row).within(() => {
      cy.get('.cart_quantity').should('contain.text', '1');
      cy.get('.cart_total').should('contain.text', 'Rs.');
    });
  });
```

### CT02 — bloqueio de login inválido

```js
cy.get('[data-qa="login-email"]').type('usuario.invalido@example.com');
cy.get('[data-qa="login-password"]').type('senha-invalida');
cy.get('[data-qa="login-button"]').click();
cy.contains('p', 'Your email or password is incorrect!')
  .should('be.visible');
```

<pagebreak>

## 7. Resultados da execução e evidências

- **Suíte-base Cypress:** o README registra 10 specs executados em 08/12/2026, com 10 aprovados e nenhum reprovado.
- **CT21, review de produto:** aprovado em sessão separada. As capturas mostram os dados fictícios, a asserção verde no Cypress e a mensagem de confirmação da aplicação.
- **Casos manuais:** cinco aprovados, conforme relato da equipe e evidências incorporadas às fichas.
- **Evidências no repositório:** `evidencias/` contém capturas dos casos Cypress e `evidencias/manual/` contém as sete capturas dos casos manuais. As fichas completas estão em `docs/Fichas_Tecnicas_Revisadas_Equipe_2.pdf`.

As execuções da suíte-base e do CT21 foram registradas em sessões diferentes. Não há registro de uma única execução conjunta dos 11 specs.

### Amostras de evidências

![CT09 — pesquisa por produto existente](../evidencias/CT09-Pesquisa%20de%20produtos.png)

![CT21 — asserção e mensagem de sucesso do review](../evidencias/CT21-review-confirmacao.png)

<pagebreak>

## 8. Testes manuais e observações

Os casos manuais complementaram a automação com interações de teclado e validações nativas do navegador.

| Caso | Procedimento resumido | Resultado observado |
|---|---|---|
| TM01 — Navegação por teclado | Percorrer elementos com setas, Tab e Shift+Tab; ativar com Enter. | Navegação funcionou conforme relato; captura mostra foco na interface. |
| TM02 — Busca sem correspondência | Pesquisar “camisa bsi ifba” e observar a área de resultados. | Listagem vazia, sem produto incorreto e sem aviso explícito. |
| TM03 — E-mail inválido | Tentar endereço sem “@” e outro sem domínio completo no cadastro. | Validação nativa impediu o envio. |
| TM04 — Campo obrigatório | Deixar State vazio e tentar criar a conta. | Envio bloqueado; navegador indicou “Preencha este campo”. |
| TM05 — Quantidade do carrinho | Conferir Men Tshirt com quantidade 5. | Total exibido de Rs. 2000, coerente com Rs. 400 por item. |

<pagebreak>

### Evidências manuais

<gallery>
![TM01 — foco visível durante navegação via teclado](../evidencias/manual/TM01-navegacao-teclado.png)
![TM02 — pesquisa sem produto correspondente](../evidencias/manual/TM02-busca-sem-resultado.png)
![TM03 — validação de formato do e-mail](../evidencias/manual/TM03-email-invalido-2.png)
![TM04 — validação de campo obrigatório](../evidencias/manual/TM04-campo-obrigatorio.png)
![TM05 — quantidade e total no carrinho](../evidencias/manual/TM05-quantidade-carrinho.png)
</gallery>

<pagebreak>

## 9. Análise de falhas e defeitos

Os registros consultados não indicam falhas funcionais confirmadas nos casos aprovados. No TM02, a busca por “camisa bsi ifba” deixou a listagem vazia, mas não apresentou uma mensagem de “nenhum produto encontrado”. Nenhum item fora da busca foi exibido, portanto o critério funcional aplicado passou. A falta de feedback reduz a clareza para a pessoa usuária.

Como a proposta exige investigar as falhas antes de classificá-las como defeitos e não define uma mensagem obrigatória para o estado sem resultados, este comportamento é registrado como **observação de usabilidade a acompanhar**, não como defeito confirmado. Recomenda-se avaliar uma mensagem explícita de ausência de resultados. Não há outros defeitos confirmados nas evidências disponíveis.

## 10. Considerações finais

O trabalho praticou a elaboração de casos positivos e negativos, automação de interações web e verificação de resultados esperados por meio de assertions. Os testes manuais ampliaram a análise para navegação por teclado e validações nativas do navegador. A separação entre executor e responsável pela documentação registra as contribuições da equipe com clareza.

**Limitações:** os testes dependem de um site público sujeito a alterações; a execução da suíte-base e a do CT21 ocorreram em sessões distintas; os resultados manuais foram registrados a partir das evidências e do relato da equipe.

**Melhorias recomendadas:** executar os 11 specs Cypress em uma única rodada próxima à apresentação; arquivar o resultado integral com data e ambiente; avaliar feedback visual para busca sem resultados; continuar vinculando cada evidência ao ID da ficha.

A apresentação em sala e a demonstração ao vivo dos testes ainda devem ocorrer na data definida pela professora. Este relatório e as capturas apoiam a demonstração, mas não a substituem.

## Referências

- Proposta da atividade: *Trabalho Prático — Testes Funcionais Automatizados com Cypress*.
- Aplicação: https://automationexercise.com/.
- Repositório da Equipe 2: README, specs Cypress, configuração, suporte, package.json e evidências.
- Documento complementar: `docs/Fichas_Tecnicas_Revisadas_Equipe_2.pdf`.







