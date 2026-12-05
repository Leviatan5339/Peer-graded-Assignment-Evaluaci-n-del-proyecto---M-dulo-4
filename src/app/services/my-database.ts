import { Injectable } from '@angular/core';
import Dexie from 'dexie';
import type { Table } from 'dexie';
import { DestinoViaje } from '../models/destino-viaje.model';

// Base de datos Dexie (IndexedDB) con una entidad: destinos
@Injectable({ providedIn: 'root' })
export class MyDatabase extends Dexie {
  declare destinos: Table<DestinoViaje, number>;

  constructor() {
    super('MyDatabase');
    this.version(1).stores({
      destinos: 'id, nombre'
    });
  }
}
