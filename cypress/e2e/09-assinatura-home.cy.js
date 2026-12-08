describe('CT10 - Assinatura na página inicial', () => {
  it('aceita uma inscrição válida na newsletter', () => {
    cy.visit('https://automationexercise.com/');
    cy.scrollTo('bottom');

    cy.get('#susbscribe_email').should('be.visible').type(`newsletter${Date.now()}@example.com`);
    cy.get('#subscribe').click();

    cy.contains('div.alert-success', 'You have been successfully subscribed!')
      .should('be.visible');
  });
});
