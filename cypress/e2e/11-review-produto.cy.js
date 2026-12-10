describe('CT21 - Envio de review de produto', () => {
  it('envia uma avaliação e exibe a confirmação de sucesso', () => {
    cy.visit('https://automationexercise.com/');
    cy.get('a[href="/products"]').first().click();

    cy.location('pathname').should('eq', '/products');
    cy.get('.features_items .product-image-wrapper')
      .first()
      .contains('a', 'View Product')
      .click();

    cy.location('pathname').should('match', /^\/product_details\/\d+$/);
    cy.contains('a', 'Write Your Review').should('be.visible');

    cy.get('#name').should('be.visible').type('Equipe 2 - Teste');
    cy.get('#email').should('be.visible').type('equipe2.review@example.com');
    cy.get('#review')
      .should('be.visible')
      .type('Avaliação fictícia enviada como parte dos testes funcionais.');
    cy.get('#button-review').click();

    cy.contains('Thank you for your review.').should('be.visible');
  });
});

