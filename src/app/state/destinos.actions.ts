import { createAction, props } from '@ngrx/store';
import { DestinoViaje } from '../models/destino-viaje.model';

export const cargarDestinos = createAction(
  '[Destinos] Cargar destinos',
  props<{ destinos: DestinoViaje[] }>()
);

// Se dispara cuando el API confirma el agregado de un elemento
export const nuevoDestino = createAction(
  '[Destinos] Nuevo destino',
  props<{ destino: DestinoViaje }>()
);

export const votarPositivo = createAction(
  '[Destinos] Voto a favor',
  props<{ id: number }>()
);

export const votarNegativo = createAction(
  '[Destinos] Voto en contra',
  props<{ id: number }>()
);
