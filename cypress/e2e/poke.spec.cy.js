describe('Test du fetch pokemon', ()=>{
    beforeEach(() => {
        cy.visit('http://localhost:5173/api.html')
    })

    it('la div pokeListe doit exister', ()=>{
        cy.get('#pokeListe').should('exist')
    })
    
    it('devrais retourner code 200', ()=> {
        cy.request('GET','https://pokeapi.co/api/v2/pokemon')
        .should((response)=>{
            expect(response.status).to.eq(200)
        });
    })

    it('Mesurer le temps de réponse de l\'API', ()=>{
        cy.request('GET','https://pokeapi.co/api/v2/pokemon')
        .should((response)=>{
            expect(response.status).to.eq(200)
            expect(response.duration).to.be.lessThan(2000)
        });
    })

    it('devrait vérifier le nombre total de Pokémon = 20', ()=>{
        cy.get('p')
    })

    it('devrais afficher Bulbasaur en premier', ()=>{
        cy.first('p').should('have.text', 'bulbasaur')
    })

})