import { InjectionToken } from '@angular/core';

export interface AppConfig {
  apiEndpoint: string;
  mapboxToken: string;
}

export const APP_CONFIG_VALUE: AppConfig = {
  apiEndpoint: 'http://localhost:3000',
  // Pega aquí tu token público de Mapbox (empieza con "pk.")
  mapboxToken: 'PEGA_AQUI_TU_TOKEN_PUBLICO_DE_MAPBOX'
};

// InjectionToken propio para inyectar la configuración
export const APP_CONFIG = new InjectionToken<AppConfig>('app.config');
