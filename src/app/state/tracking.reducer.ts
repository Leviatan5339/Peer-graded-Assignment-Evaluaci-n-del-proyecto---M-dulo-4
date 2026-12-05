import { createReducer, on } from '@ngrx/store';
import { registrarClick, reiniciarTracking } from './tracking.actions';

export interface TrackingState {
  tags: Record<string, number>;
  total: number;
}

export const initialTrackingState: TrackingState = {
  tags: {},
  total: 0
};

// Función pura: nunca modifica el estado recibido, devuelve uno nuevo
export const trackingReducer = createReducer(
  initialTrackingState,

  on(registrarClick, (state, { tag }) => ({
    tags: { ...state.tags, [tag]: (state.tags[tag] ?? 0) + 1 },
    total: state.total + 1
  })),

  on(reiniciarTracking, () => initialTrackingState)
);
