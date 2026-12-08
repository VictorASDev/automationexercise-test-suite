describe('CT17 - Remover produto do carrinho', () => {
  it('remove um produto e confirma que o carrinho ficou vazio', () => {
    cy.visit('https://automationexercise.com/');

    cy.get('.features_items .product-image-wrapper')
      .first()
      .find('.productinfo .add-to-cart')
      .click();
    cy.get('#cartModal').should('be.visible');
    cy.get('#cartModal a[href="/view_cart"]').click();

    cy.location('pathname').should('eq', '/view_cart');
    cy.get('.cart_info tr[id^="product-"]').should('have.length', 1);
    cy.get('.cart_info tr[id^="product-"]')
      .first()
      .find('a.cart_quantity_delete')
      .click();

    cy.contains('b', 'Cart is empty!').should('be.visible');
    cy.get('.cart_info tr[id^="product-"]').should('not.exist');
  });
});
