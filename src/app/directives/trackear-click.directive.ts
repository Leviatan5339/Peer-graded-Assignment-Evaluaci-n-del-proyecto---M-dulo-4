import { Directive, ElementRef, OnDestroy, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { fromEvent, Subscription } from 'rxjs';
import { registrarClick } from '../state/tracking.actions';
import { AppState } from '../state/destinos.reducer';

// Directiva que registra los clicks del usuario.
// Lee los "tracking tags" del atributo data-trackear-tags del elemento, por ejemplo:
//   <button appTrackearClick data-trackear-tags="votar positivo">
@Directive({
  selector: '[appTrackearClick]'
})
export class TrackearClickDirective implements OnInit, OnDestroy {
  private element: HTMLElement;
  private suscripcion?: Subscription;

  // El ElementRef llega por inyección de dependencias
  constructor(elRef: ElementRef<HTMLElement>, private store: Store<AppState>) {
    this.element = elRef.nativeElement;
  }

  ngOnInit(): void {
    // Se suscribe al evento click del DOM
    this.suscripcion = fromEvent(this.element, 'click').subscribe(() => {
      const tags = this.element.getAttribute('data-trackear-tags');
      if (!tags) {
        return;
      }
      tags
        .split(' ')
        .filter(tag => tag.length > 0)
        .forEach(tag => {
          console.log(`[tracking] click en "${tag}"`);
          // Cada tag actualiza su contador en Redux
          this.store.dispatch(registrarClick({ tag }));
        });
    });
  }

  ngOnDestroy(): void {
    this.suscripcion?.unsubscribe();
  }
}
