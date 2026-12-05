import { createAction, props } from '@ngrx/store';

// Se dispara cada vez que la directiva detecta un click con un tracking tag
export const registrarClick = createAction(
  '[Tracking] Registrar click',
  props<{ tag: string }>()
);

export const reiniciarTracking = createAction('[Tracking] Reiniciar contadores');
