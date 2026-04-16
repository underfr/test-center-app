describe('Test de la calculatrice', () => {
    beforeEach(() => {
        cy.visit('http://localhost:5173/calc.html')
    })

    it('devrais afficher le H1 de la page', () => {
        cy.get('h1').should('contain', 'AddingNumbersJS')
    })

    it('devrais afficher le placeholder des inputs', () => {
        cy.get('#firstNumber').should('have.attr', 'placeholder', 'Nombre 1')
        cy.get('#secondNumber').should('have.attr', 'placeholder', 'Nombre 2')
    })

    it('devrais afficher un texte par défaut pour le résultat', () => {
        cy.get('#result').should('have.text', '--')
    })

    it('devrais afficher les UI daisyui', () => {
        cy.get('.card').should('be.visible')
        cy.get('.card-body').should('be.visible')
        cy.get('.card-title').should('be.visible')
    })

    it('devrais afficher le bouton calculer', () => {
        cy.get('.btn').should('be.visible')
    })

    it('devrais retourner une erreur si le bouton calculer est cliqué sans entrer de nombres', () => {
        cy.get('#calculBtn').click()
        cy.get('#result').should('contain', 'Erreur')
    })

    it('devrais additionner 2 + 2 = 4', () => {
        cy.get('#firstNumber').type('2')
        cy.get('#secondNumber').type('2')
        cy.get('#calculBtn').click()
        cy.get('#result').should('have.text', '4')
    })

    it('devrais additionner des nombres negatifs', () => {
        cy.get('#firstNumber').type('-2')
        cy.get('#secondNumber').type('-2')
        cy.get('#calculBtn').click()
        cy.get('#result').should('have.text', '-4')
    })

    it('devrais additionner des grands nombres', () => {
        cy.get('#firstNumber').type('15000000000')
        cy.get('#secondNumber').type('15000000000')
        cy.get('#calculBtn').click()
        cy.get('#result').should('have.text', '30000000000')
    })

it('ne dois pas contenir de lettres', () => {
    cy.get('#firstNumber').type('2')
    cy.get('#secondNumber').type('a')
    cy.get('#calculBtn').click()
    cy.get('#result').should('have.text','Erreur')
})

it('devrais additionner des nombres decimaux', () => {
    cy.get('#firstNumber').type('2.5')
    cy.get('#secondNumber').type('2.5')
    cy.get('#calculBtn').click()
    cy.get('#result').should('have.text', '5')
})

it('devrais additionner des nombres decimaux negatifs', () => {
    cy.get('#firstNumber').type('-2.5')
    cy.get('#secondNumber').type('-2.5')
    cy.get('#calculBtn').click()
    cy.get('#result').should('have.text', '-5')
})

})