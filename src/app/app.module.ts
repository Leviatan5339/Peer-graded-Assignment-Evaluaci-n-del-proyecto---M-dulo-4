import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ReactiveFormsModule } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';
import { RouterModule, Routes } from '@angular/router';
import { StoreModule } from '@ngrx/store';

import { AppComponent } from './app.component';
import { ListaDestinosComponent } from './lista-destinos/lista-destinos.component';
import { DestinoViajeComponent } from './destino-viaje/destino-viaje.component';
import { FormDestinoComponent } from './form-destino/form-destino.component';
import { LoginComponent } from './login/login.component';
import { ProtegidoComponent } from './protegido/protegido.component';
import { TrackingContadoresComponent } from './tracking-contadores/tracking-contadores.component';
import { TrackearClickDirective } from './directives/trackear-click.directive';

import { APP_CONFIG, APP_CONFIG_VALUE } from './app-config';
import { UsuarioLogueadoGuard } from './guards/usuario-logueado.guard';
import { Notificador, NotificadorConsola } from './services/notificador';
import { DestinosApiClient, DestinosApiClientDecorated } from './services/destinos-api-client';
import { destinosReducer } from './state/destinos.reducer';
import { trackingReducer } from './state/tracking.reducer';

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: ListaDestinosComponent },
  { path: 'login', component: LoginComponent },
  // El mapa se carga solo cuando se visita la ruta (mapbox-gl pesa bastante)
  { path: 'mapa', loadComponent: () => import('./mapa/mapa.component').then(m => m.MapaComponent) },
  // Ruta protegida por el guard
  { path: 'protegido', component: ProtegidoComponent, canActivate: [UsuarioLogueadoGuard] }
];

@NgModule({
  declarations: [
    AppComponent,
    ListaDestinosComponent,
    DestinoViajeComponent,
    FormDestinoComponent,
    LoginComponent,
    ProtegidoComponent,
    TrackingContadoresComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    ReactiveFormsModule,
    TrackearClickDirective,
    RouterModule.forRoot(routes),
    StoreModule.forRoot({ destinos: destinosReducer, tracking: trackingReducer })
  ],
  providers: [
    provideHttpClient(),

    // Valor inyectado con un InjectionToken propio
    { provide: APP_CONFIG, useValue: APP_CONFIG_VALUE },

    // useClass: la "interfaz" Notificador se vincula a una clase concreta
    { provide: Notificador, useClass: NotificadorConsola },

    // useExisting: quien pida DestinosApiClient (X) recibe DestinosApiClientDecorated (Y),
    // que hereda de X
    DestinosApiClientDecorated,
    { provide: DestinosApiClient, useExisting: DestinosApiClientDecorated }
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
