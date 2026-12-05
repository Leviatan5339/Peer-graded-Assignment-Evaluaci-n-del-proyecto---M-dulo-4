import { registrarClick, reiniciarTracking } from './tracking.actions';
import { initialTrackingState, trackingReducer, TrackingState } from './tracking.reducer';

function congelar<T>(obj: T): T {
  Object.values(obj as object).forEach(v => {
    if (typeof v === 'object' && v !== null) {
      congelar(v);
    }
  });
  return Object.freeze(obj);
}

describe('trackingReducer', () => {
  it('devuelve el estado inicial con una acción desconocida', () => {
    const resultado = trackingReducer(undefined, { type: 'desconocida' });
    expect(resultado).toEqual(initialTrackingState);
    expect(resultado.total).toBe(0);
  });

  it('registrarClick crea el contador de un tag nuevo en 1', () => {
    const resultado = trackingReducer(congelar({ tags: {}, total: 0 }), registrarClick({ tag: 'votar' }));

    expect(resultado.tags['votar']).toBe(1);
    expect(resultado.total).toBe(1);
  });

  it('registrarClick incrementa solo el contador del tag indicado', () => {
    const estado: TrackingState = congelar({ tags: { votar: 2, mapa: 1 }, total: 3 });
    const resultado = trackingReducer(estado, registrarClick({ tag: 'votar' }));

    expect(resultado.tags['votar']).toBe(3);
    expect(resultado.tags['mapa']).toBe(1);
    expect(resultado.total).toBe(4);
  });

  it('no muta el estado original', () => {
    const estado: TrackingState = congelar({ tags: { votar: 1 }, total: 1 });
    const resultado = trackingReducer(estado, registrarClick({ tag: 'votar' }));

    expect(estado.tags['votar']).toBe(1);
    expect(estado.total).toBe(1);
    expect(resultado).not.toBe(estado);
    expect(resultado.tags).not.toBe(estado.tags);
  });

  it('reiniciarTracking deja todos los contadores en cero', () => {
    const estado: TrackingState = congelar({ tags: { votar: 5, mapa: 2 }, total: 7 });
    const resultado = trackingReducer(estado, reiniciarTracking());

    expect(resultado.tags).toEqual({});
    expect(resultado.total).toBe(0);
  });
});
