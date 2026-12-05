// Pruebas end-to-end de la lista de destinos.
// El API se simula con cy.intercept para que las pruebas no dependan del servidor.
const API = 'http://localhost:3000/destinos';

const destinos = [
  { id: 1, nombre: 'Mérida', url: 'https://example.com/merida', votes: 0 },
  { id: 2, nombre: 'Tulum', url: 'https://example.com/tulum', votes: 0 }
];

describe('Lista de destinos', () => {
  beforeEach(() => {
    cy.intercept('GET', API, destinos).as('getDestinos');
    cy.visit('/');
    cy.wait('@getDestinos');
  });

  it('muestra el título y los destinos que devuelve el API', () => {
    cy.contains('h1', 'Destinos de viaje');
    cy.get('app-destino-viaje').should('have.length', 2);
    cy.contains('app-destino-viaje', 'Mérida');
    cy.contains('app-destino-viaje', 'Tulum');
  });

  it('agrega un destino nuevo con el formulario', () => {
    cy.intercept('POST', API, {
      statusCode: 201,
      body: { id: 3, nombre: 'Izamal', url: 'https://example.com/izamal', votes: 0 }
    }).as('postDestino');

    cy.get('#nombre').type('Izamal');
    cy.get('#url').type('https://example.com/izamal');
    cy.contains('button', 'Guardar destino').click();

    cy.wait('@postDestino');
    cy.get('app-destino-viaje').should('have.length', 3);
    cy.contains('app-destino-viaje', 'Izamal');
  });

  it('muestra errores de validación cuando el formulario está vacío', () => {
    cy.contains('button', 'Guardar destino').click();
    cy.contains('El nombre es obligatorio.');
    cy.contains('El enlace es obligatorio.');

    cy.get('#nombre').type('ab');
    cy.contains('El nombre debe tener al menos 3 caracteres.');
  });

  it('cada destino lleva su propio contador de votos', () => {
    cy.get('app-destino-viaje').first().within(() => {
      cy.get('[aria-label="Voto a favor"]').click().click();
      cy.get('.contador').should('contain.text', '2');
    });
    cy.get('app-destino-viaje').last().within(() => {
      cy.get('.contador').should('contain.text', '0');
      cy.get('[aria-label="Voto en contra"]').click();
      cy.get('.contador').should('contain.text', '-1');
    });
  });

  it('actualiza los contadores de tracking al hacer click', () => {
    cy.contains('Todavía no hay clicks registrados.');

    cy.get('[aria-label="Voto a favor"]').first().click().click();

    cy.get('[data-cy="contador-votar"]').should('contain.text', '2');
    cy.get('[data-cy="contador-positivo"]').should('contain.text', '2');
    cy.get('[data-cy="contador-total"]').should('contain.text', '4');
  });
});
