import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { map, Observable } from 'rxjs';
import { AppState } from '../state/destinos.reducer';
import { reiniciarTracking } from '../state/tracking.actions';

interface Contador {
  tag: string;
  valor: number;
}

@Component({
  selector: 'app-tracking-contadores',
  standalone: false,
  templateUrl: './tracking-contadores.component.html',
  styleUrl: './tracking-contadores.component.css'
})
export class TrackingContadoresComponent {
  contadores$: Observable<Contador[]>;
  total$: Observable<number>;

  constructor(private store: Store<AppState>) {
    // Se actualizan solos cada vez que cambia el estado de Redux
    this.contadores$ = this.store
      .select(state => state.tracking.tags)
      .pipe(
        map(tags =>
          Object.entries(tags)
            .map(([tag, valor]) => ({ tag, valor }))
            .sort((a, b) => a.tag.localeCompare(b.tag))
        )
      );
    this.total$ = this.store.select(state => state.tracking.total);
  }

  reiniciar(): void {
    this.store.dispatch(reiniciarTracking());
  }
}
