describe('CT09 - Pesquisa de produtos', () => {
  it('exibe produtos relacionados ao termo pesquisado', () => {
    const termo = 'Blue Top';

    cy.visit('https://automationexercise.com/');
    cy.get('a[href="/products"]').first().click();

    cy.location('pathname').should('eq', '/products');
    cy.get('#search_product').should('be.visible').type(termo);
    cy.get('#submit_search').click();

    cy.contains('h2.title', 'Searched Products').should('be.visible');
    cy.get('.features_items .productinfo p')
      .should('have.length.greaterThan', 0)
      .each(($produto) => {
        cy.wrap($produto).should('contain.text', termo);
      });
  });
});
