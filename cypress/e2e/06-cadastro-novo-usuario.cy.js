describe('CT01 - Cadastro de novo usuário', () => {
  it('cria uma conta com dados válidos e confirma o cadastro', () => {
    const suffix = Date.now();

    cy.visit('https://automationexercise.com/');
    cy.get('a[href="/login"]').click();
    cy.get('[data-qa="signup-name"]').type(`Teste Qualidade ${suffix}`);
    cy.get('[data-qa="signup-email"]').type(`teste${suffix}@example.com`);
    cy.get('[data-qa="signup-button"]').click();

    cy.contains('b', 'Enter Account Information').should('be.visible');
    cy.get('#id_gender1').check();
    cy.get('#password').type('Senha123!');
    cy.get('#days').select('10');
    cy.get('#months').select('5');
    cy.get('#years').select('1995');
    cy.get('#newsletter').check();
    cy.get('#optin').check();
    cy.get('#first_name').type('Teste');
    cy.get('#last_name').type('Qualidade');
    cy.get('#address1').type('Rua Ficticia, 123');
    cy.get('#country').select('India');
    cy.get('#state').type('Bahia');
    cy.get('#city').type('Feira de Santana');
    cy.get('#zipcode').type('44000000');
    cy.get('#mobile_number').type('75999999999');
    cy.get('[data-qa="create-account"]').click();

    cy.contains('b', 'Account Created!').should('be.visible');
    cy.get('[data-qa="continue-button"]').click();
    cy.contains('a', 'Logged in as').should('be.visible');
  });
});
