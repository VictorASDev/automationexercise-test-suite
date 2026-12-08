describe('CT25 - Rolagem com botão', () => {
  it('rola até o fim da página e retorna ao topo pelo botão', () => {
    cy.visit('https://automationexercise.com/');
    cy.scrollTo('bottom');

    cy.contains('h2', 'Subscription').should('be.visible');
    cy.get('#scrollUp').should('be.visible').click();

    cy.contains('h2', 'Full-Fledged practice website for Automation Engineers')
      .should('be.visible');
    cy.window().its('scrollY').should('be.lessThan', 100);
  });
});
