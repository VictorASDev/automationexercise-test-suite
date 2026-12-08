describe('CT02 - Login inválido', () => {
  it('exibe mensagem de erro ao usar credenciais inválidas', () => {
    cy.visit('https://automationexercise.com/');
    cy.get('a[href="/login"]').click();

    cy.get('[data-qa="login-email"]').type('usuario.invalido@example.com');
    cy.get('[data-qa="login-password"]').type('senha-invalida');
    cy.get('[data-qa="login-button"]').click();

    cy.contains('p', 'Your email or password is incorrect!').should('be.visible');
  });
});
