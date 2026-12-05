import { HttpClient } from '@angular/common/http';
import { Inject, Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { APP_CONFIG, AppConfig } from '../app-config';
import { DestinoViaje } from '../models/destino-viaje.model';
import { cargarDestinos, nuevoDestino } from '../state/destinos.actions';
import { AppState } from '../state/destinos.reducer';
import { MyDatabase } from './my-database';
import { Notificador } from './notificador';

// Servicio que se comunica de forma asíncrona con el API usando Http
@Injectable()
export class DestinosApiClient {
  constructor(
    protected store: Store<AppState>,
    protected http: HttpClient,
    @Inject(APP_CONFIG) protected config: AppConfig,
    protected db: MyDatabase,
    protected notificador: Notificador
  ) {}

  // GET: trae los destinos del API y los refleja en Redux y en Dexie
  cargar(): void {
    this.http.get<DestinoViaje[]>(`${this.config.apiEndpoint}/destinos`).subscribe({
      next: async destinos => {
        this.store.dispatch(cargarDestinos({ destinos }));
        try {
          await this.db.destinos.bulkPut(destinos);
        } catch (e) {
          console.error('No se pudo guardar en Dexie', e);
        }
      },
      error: async () => {
        // Sin API: se usan los destinos guardados localmente en Dexie
        this.notificador.notificar('API no disponible, se cargan los destinos guardados en Dexie');
        const guardados = await this.db.destinos.toArray();
        this.store.dispatch(cargarDestinos({ destinos: guardados }));
      }
    });
  }

  // POST: agrega un destino en el API
  add(nombre: string, url: string): void {
    this.http
      .post<DestinoViaje>(`${this.config.apiEndpoint}/destinos`, { nombre, url })
      .subscribe({
        next: async destino => {
          // 1) El API respondió bien: se notifica a Redux con una Action
          this.store.dispatch(nuevoDestino({ destino }));

          // 2) Y de forma asíncrona se agrega también en Dexie
          try {
            await this.db.destinos.put(destino);
          } catch (e) {
            console.error('No se pudo guardar en Dexie', e);
          }
          this.notificador.notificar(`Destino "${destino.nombre}" agregado en el API y en Dexie`);
        },
        error: () => this.notificador.notificar('No se pudo agregar el destino en el API')
      });
  }
}

// Clase Y que hereda de X (DestinosApiClient): compatible para useExisting
@Injectable()
export class DestinosApiClientDecorated extends DestinosApiClient {
  constructor(
    store: Store<AppState>,
    http: HttpClient,
    @Inject(APP_CONFIG) config: AppConfig,
    db: MyDatabase,
    notificador: Notificador
  ) {
    super(store, http, config, db, notificador);
  }

  override add(nombre: string, url: string): void {
    console.log('[DestinosApiClientDecorated] agregando destino: ' + nombre);
    super.add(nombre, url);
  }
}
