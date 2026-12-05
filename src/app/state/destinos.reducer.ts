import { createReducer, on } from '@ngrx/store';
import { DestinoViaje } from '../models/destino-viaje.model';
import {
  cargarDestinos,
  nuevoDestino,
  votarNegativo,
  votarPositivo
} from './destinos.actions';
import { TrackingState } from './tracking.reducer';

export interface DestinosState {
  items: DestinoViaje[];
}

export interface AppState {
  destinos: DestinosState;
  tracking: TrackingState;
}

export const initialState: DestinosState = {
  items: []
};

export const destinosReducer = createReducer(
  initialState,

  // Reemplaza la lista con la del API, conservando los votos ya registrados
  on(cargarDestinos, (state, { destinos }) => {
    const votosPrevios = new Map(state.items.map(d => [d.id, d.votes]));
    return {
      ...state,
      items: destinos.map(d => ({ ...d, votes: votosPrevios.get(d.id) ?? d.votes ?? 0 }))
    };
  }),

  // Agrega a la colección el elemento confirmado por el API
  on(nuevoDestino, (state, { destino }) => ({
    ...state,
    items: [...state.items, destino]
  })),

  on(votarPositivo, (state, { id }) => ({
    ...state,
    items: state.items.map(d => (d.id === id ? { ...d, votes: d.votes + 1 } : d))
  })),

  on(votarNegativo, (state, { id }) => ({
    ...state,
    items: state.items.map(d => (d.id === id ? { ...d, votes: d.votes - 1 } : d))
  }))
);
