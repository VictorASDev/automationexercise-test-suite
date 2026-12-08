describe('CT06 - Formulário de contato', () => {
  it('envia uma mensagem válida pelo formulário de contato', () => {
    cy.visit('https://automationexercise.com/');
    cy.get('a[href="/contact_us"]').click();

    cy.location('pathname').should('eq', '/contact_us');
    cy.get('[data-qa="name"]').type('Teste Qualidade');
    cy.get('[data-qa="email"]').type('teste@example.com');
    cy.get('[data-qa="subject"]').type('Teste automatizado');
    cy.get('[data-qa="message"]').type('Mensagem fictícia enviada por um teste Cypress.');
    cy.get('[data-qa="submit-button"]').click();

    cy.get('.status.alert.alert-success')
      .should('be.visible')
      .and('contain.text', 'Success! Your details have been submitted successfully.');
  });
});
