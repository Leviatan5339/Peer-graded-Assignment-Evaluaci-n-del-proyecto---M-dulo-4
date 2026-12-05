// Pruebas end-to-end de la navegación y del guard de la ruta protegida.
describe('Acceso a la zona protegida', () => {
  beforeEach(() => {
    cy.intercept('GET', 'http://localhost:3000/destinos', []).as('getDestinos');
  });

  it('el guard redirige al login cuando no hay sesión', () => {
    cy.visit('/protegido');
    cy.url().should('include', '/login');
    cy.contains('h2', 'Iniciar sesión');
  });

  it('rechaza credenciales incorrectas', () => {
    cy.visit('/login');
    cy.get('#usuario').type('canek');
    cy.get('#clave').type('incorrecta');
    cy.contains('button', 'Entrar').click();

    cy.contains('Usuario o clave incorrectos.');
    cy.url().should('include', '/login');
  });

  it('permite entrar con las credenciales correctas y cerrar sesión', () => {
    cy.visit('/protegido');
    cy.get('#usuario').type('canek');
    cy.get('#clave').type('1234');
    cy.contains('button', 'Entrar').click();

    cy.url().should('include', '/protegido');
    cy.contains('h2', 'Zona protegida');
    cy.contains('Cerrar sesión (canek)').click();

    cy.url().should('include', '/home');
    cy.contains('Iniciar sesión');
  });
});
