import { animate, keyframes, state, style, transition, trigger } from '@angular/animations';
import { Component, Input } from '@angular/core';
import { Store } from '@ngrx/store';
import { DestinoViaje } from '../models/destino-viaje.model';
import { AppState } from '../state/destinos.reducer';
import { votarNegativo, votarPositivo } from '../state/destinos.actions';

@Component({
  selector: 'app-destino-viaje',
  standalone: false,
  templateUrl: './destino-viaje.component.html',
  styleUrl: './destino-viaje.component.css',
  animations: [
    // La tarjeta "late" cada vez que cambia el número de votos
    trigger('pulso', [
      transition('* => *', [
        animate(
          '350ms ease-in-out',
          keyframes([
            style({ transform: 'scale(1)', offset: 0 }),
            style({ transform: 'scale(1.05)', offset: 0.5 }),
            style({ transform: 'scale(1)', offset: 1 })
          ])
        )
      ])
    ]),
    // El contador cambia de color con transición según sea positivo o negativo
    trigger('colorVoto', [
      state('positivo', style({ color: '#8fbf9f' })),
      state('negativo', style({ color: '#d9645c' })),
      transition('positivo <=> negativo', animate('300ms'))
    ])
  ]
})
export class DestinoViajeComponent {
  @Input() destino!: DestinoViaje;

  constructor(private store: Store<AppState>) {}

  votarPositivo(): void {
    this.store.dispatch(votarPositivo({ id: this.destino.id }));
  }

  votarNegativo(): void {
    this.store.dispatch(votarNegativo({ id: this.destino.id }));
  }
}
