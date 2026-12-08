describe('CT08 - Produtos e detalhes', () => {
  it('exibe a lista de produtos e os dados do primeiro produto', () => {
    cy.visit('https://automationexercise.com/');

    cy.get('a[href="/products"]').first().click();

    cy.location('pathname').should('eq', '/products');
    cy.get('h2.title').should('contain.text', 'All Products');
    cy.get('.features_items .product-image-wrapper')
      .should('have.length.greaterThan', 0);

    cy.get('.features_items .product-image-wrapper')
      .first()
      .contains('a', 'View Product')
      .click();

    cy.location('pathname').should('match', /^\/product_details\/\d+$/);

    cy.get('.product-information').should('be.visible').within(() => {
      cy.get('h2').should('be.visible').and('not.be.empty');
      cy.contains('p', /^Category:/).should('be.visible');
      cy.contains('span', /^Rs\.\s*\d+/).should('be.visible');
      cy.contains('p', /^Availability:/).should('be.visible');
      cy.contains('p', /^Condition:/).should('be.visible');
      cy.contains('p', /^Brand:/).should('be.visible');
    });
  });
});
