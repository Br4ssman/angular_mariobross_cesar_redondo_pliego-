describe('Prueba de MarioDex', () => {
  it('Debe abrir el modal, crear un personaje y verificar que aparece', () => {

    cy.visit('/');

    cy.get('button').contains('Añadir elemento').click();

    cy.get('input[formControlName="name"]').type('Yoshi');
    cy.get('input[formControlName="type"]').type('Dinosaurio');
    cy.get('input[formControlName="image"]').type('https://static.wikia.nocookie.net/mario/images/5/5f/SMPJ_Yoshi.png');

    cy.get('button[type="submit"]').click();

    cy.get('app-item-card').should('be.visible');
    cy.get('app-item-card').contains('Yoshi').should('exist');

    // 6. Probar a eliminarlo
    cy.get('app-item-card').contains('Eliminar').click();
    cy.get('app-item-card').should('not.exist');
  });
});