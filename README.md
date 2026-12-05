# Destinos de viaje – Proyecto Módulo 4 (Angular)

Continuación del proyecto del Módulo 3. Agrega mapa con ngx-mapbox-gl, animaciones, una directiva de tracking de clicks, pruebas con Jasmine y Cypress, y CircleCI.

## Requisitos de la consigna
1. Paquetes de mapas: `ngx-mapbox-gl` y `mapbox-gl` (verificar con `npm ls ngx-mapbox-gl`).
2. Marcadores en `mapa/mapa.component.html`; al hacer click se abre un popup (`mgl-popup`).
3. Animaciones en `destino-viaje.component.ts`: `pulso` (cuando cambian los votos) y `colorVoto` (cuando el contador pasa de positivo a negativo).
4. Directiva personalizada `TrackearClickDirective` en `directives/trackear-click.directive.ts`.
5. La directiva recibe `ElementRef` por inyección de dependencias y se suscribe al evento `click` del DOM.
6. La directiva se usa en las plantillas (`appTrackearClick`) y lee el atributo `data-trackear-tags`.
7. Cada click hace `dispatch(registrarClick({ tag }))`; `TrackingContadoresComponent` muestra los contadores de forma reactiva.
8. Pruebas Jasmine de todos los reducers: `state/destinos.reducer.spec.ts` y `state/tracking.reducer.spec.ts`.
9. Cypress instalado, con 8 pruebas propias en `cypress/e2e/`.
10. Integración con CircleCI en `.circleci/config.yml`.

## Cómo correrlo
Se necesitan dos terminales.

```bash
npm install
node api/server.js      # terminal 1: API en http://localhost:3000
npm start               # terminal 2: Angular en http://localhost:4200
```

### Mapa
Mapbox exige un token de acceso gratuito. Crea una cuenta en mapbox.com, copia tu token público (empieza con `pk.`) y pégalo en `mapboxToken` dentro de `src/app/app-config.ts`. Sin token, la página del mapa muestra un aviso.

Nota: `mapbox-gl` 3 trae sus propios tipos de TypeScript, por eso no se usa el paquete `@types/mapbox-gl`.

### Pruebas
```bash
npx ng test                       # pruebas unitarias con Jasmine y Karma
npx cypress open                  # pruebas end-to-end (con "npm start" corriendo)
npx cypress run
```
