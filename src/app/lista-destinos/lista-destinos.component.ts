import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { DestinoViaje } from '../models/destino-viaje.model';
import { DestinosApiClient } from '../services/destinos-api-client';
import { AppState } from '../state/destinos.reducer';

@Component({
  selector: 'app-lista-destinos',
  standalone: false,
  templateUrl: './lista-destinos.component.html',
  styleUrl: './lista-destinos.component.css'
})
export class ListaDestinosComponent implements OnInit {
  destinos$: Observable<DestinoViaje[]>;

  constructor(private store: Store<AppState>, private api: DestinosApiClient) {
    this.destinos$ = this.store.select(state => state.destinos.items);
  }

  ngOnInit(): void {
    this.api.cargar();
  }

  // Recibe el evento del hijo y pide al API que agregue el destino.
  // El estado de Redux se actualiza cuando el API responde.
  agregado(destino: DestinoViaje): void {
    this.api.add(destino.nombre, destino.url);
  }

  trackPorId(indice: number, destino: DestinoViaje): number {
    return destino.id;
  }
}
