import { DestinoViaje } from '../models/destino-viaje.model';
import {
  cargarDestinos,
  nuevoDestino,
  votarNegativo,
  votarPositivo
} from './destinos.actions';
import { destinosReducer, DestinosState, initialState } from './destinos.reducer';

// Congela el objeto para que cualquier mutación lance un error
function congelar<T>(obj: T): T {
  Object.values(obj as object).forEach(v => {
    if (typeof v === 'object' && v !== null) {
      congelar(v);
    }
  });
  return Object.freeze(obj);
}

describe('destinosReducer', () => {
  const mérida: DestinoViaje = { id: 1, nombre: 'Mérida', url: 'https://a.test', votes: 0 };
  const tulum: DestinoViaje = { id: 2, nombre: 'Tulum', url: 'https://b.test', votes: 3 };

  let estado: DestinosState;

  beforeEach(() => {
    estado = congelar({ items: [mérida, tulum] });
  });

  it('devuelve el estado inicial con una acción desconocida', () => {
    const resultado = destinosReducer(undefined, { type: 'desconocida' });
    expect(resultado).toEqual(initialState);
    expect(resultado.items.length).toBe(0);
  });

  it('cargarDestinos reemplaza la lista y conserva los votos ya registrados', () => {
    const resultado = destinosReducer(
      estado,
      cargarDestinos({
        destinos: [
          { id: 2, nombre: 'Tulum', url: 'https://b.test', votes: 0 },
          { id: 3, nombre: 'Izamal', url: 'https://c.test', votes: 0 }
        ]
      })
    );
    expect(resultado.items.map(d => d.id)).toEqual([2, 3]);
    expect(resultado.items[0].votes).toBe(3);
    expect(resultado.items[1].votes).toBe(0);
  });

  it('nuevoDestino agrega el elemento al final sin mutar el estado original', () => {
    const izamal: DestinoViaje = { id: 3, nombre: 'Izamal', url: 'https://c.test', votes: 0 };
    const resultado = destinosReducer(estado, nuevoDestino({ destino: izamal }));

    expect(resultado.items.length).toBe(3);
    expect(resultado.items[2]).toEqual(izamal);
    expect(estado.items.length).toBe(2);
    expect(resultado).not.toBe(estado);
  });

  it('votarPositivo suma 1 solo al elemento indicado', () => {
    const resultado = destinosReducer(estado, votarPositivo({ id: 1 }));

    expect(resultado.items[0].votes).toBe(1);
    expect(resultado.items[1].votes).toBe(3);
    expect(estado.items[0].votes).toBe(0);
  });

  it('votarNegativo resta 1 solo al elemento indicado y permite valores negativos', () => {
    const resultado = destinosReducer(estado, votarNegativo({ id: 1 }));

    expect(resultado.items[0].votes).toBe(-1);
    expect(resultado.items[1].votes).toBe(3);
  });

  it('cada elemento mantiene su propio contador de votos', () => {
    let resultado = destinosReducer(estado, votarPositivo({ id: 1 }));
    resultado = destinosReducer(resultado, votarPositivo({ id: 1 }));
    resultado = destinosReducer(resultado, votarNegativo({ id: 2 }));

    expect(resultado.items[0].votes).toBe(2);
    expect(resultado.items[1].votes).toBe(2);
  });

  it('votar por un id que no existe no cambia ningún contador', () => {
    const resultado = destinosReducer(estado, votarPositivo({ id: 99 }));
    expect(resultado.items.map(d => d.votes)).toEqual([0, 3]);
  });
});
