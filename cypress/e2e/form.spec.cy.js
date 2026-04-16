describe('Test du formulaire avec Fixtures', () => {

    beforeEach(() => {
        cy.visit('http://localhost:5173/form.html');
        cy.fixture('user').as('userData');
    });

    it('doit remplir le formulaire avec un utilisateur valide depuis la fixture', function () {
        const user = this.userData.validUser;

        cy.get('#fullName').type(user.fullName);
        cy.get('#email').type(user.email);
        cy.get('#subscription').select(user.subscription);
        cy.get('#birthDate').type(user.birthDate);

        if (user.newsletter) {
            cy.get('#newsletter').check();
        }

        cy.get('button[type="submit"]').click();
        cy.get('#successMsg')
            .should('be.visible')
            .and('contain', 'enregistré avec succès');
    });

    it('doit remplir le formulaire avec le profil minimal', function () {
        const user = this.userData.minimalUser;

        cy.get('#fullName').type(user.fullName);
        cy.get('#email').type(user.email);
        cy.get('#subscription').select(user.subscription);
        cy.get('button[type="submit"]').click();
        cy.get('#successMsg').should('be.visible');
    });
});