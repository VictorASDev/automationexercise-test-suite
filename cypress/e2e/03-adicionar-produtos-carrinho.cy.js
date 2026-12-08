describe('CT12 - Adicionar produtos ao carrinho', () => {
  it('adiciona dois produtos e confere preço, quantidade e total', () => {
    cy.visit('https://automationexercise.com/');
    cy.get('a[href="/products"]').first().click();
    cy.location('pathname').should('eq', '/products');

    cy.get('.features_items .product-image-wrapper')
      .eq(0)
      .find('.productinfo .add-to-cart')
      .click();
    cy.get('#cartModal').should('be.visible');
    cy.get('#cartModal').contains('button', 'Continue Shopping').click();

    cy.get('.features_items .product-image-wrapper')
      .eq(1)
      .find('.productinfo .add-to-cart')
      .click();
    cy.get('#cartModal').should('be.visible');
    cy.get('#cartModal a[href="/view_cart"]').click();

    cy.location('pathname').should('eq', '/view_cart');
    cy.get('.cart_info tr[id^="product-"]')
      .should('have.length', 2)
      .each(($row) => {
        cy.wrap($row).within(() => {
          cy.get('.cart_price').should('contain.text', 'Rs.');
          cy.get('.cart_quantity').should('contain.text', '1');
          cy.get('.cart_total').should('contain.text', 'Rs.');
        });
      });
  });
});
