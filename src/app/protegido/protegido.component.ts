import { Component } from '@angular/core';
import { liveQuery } from 'dexie';
import { from, Observable } from 'rxjs';
import { DestinoViaje } from '../models/destino-viaje.model';
import { AuthService } from '../services/auth.service';
import { MyDatabase } from '../services/my-database';

@Component({
  selector: 'app-protegido',
  standalone: false,
  templateUrl: './protegido.component.html',
  styleUrl: './protegido.component.css'
})
export class ProtegidoComponent {
  // Lee la tabla de Dexie (inyectada) y se actualiza sola cuando cambia
  guardados$: Observable<DestinoViaje[]>;

  constructor(private db: MyDatabase, public auth: AuthService) {
    this.guardados$ = from(liveQuery(() => this.db.destinos.toArray()));
  }
}
