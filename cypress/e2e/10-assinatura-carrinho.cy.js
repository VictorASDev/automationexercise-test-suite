describe('CT11 - Assinatura na página do carrinho', () => {
  it('aceita uma inscrição válida na newsletter do carrinho', () => {
    cy.visit('https://automationexercise.com/view_cart');
    cy.scrollTo('bottom');

    cy.get('#susbscribe_email').should('be.visible').type(`carrinho${Date.now()}@example.com`);
    cy.get('#subscribe').click();

    cy.contains('div.alert-success', 'You have been successfully subscribed!')
      .should('be.visible');
  });
});
