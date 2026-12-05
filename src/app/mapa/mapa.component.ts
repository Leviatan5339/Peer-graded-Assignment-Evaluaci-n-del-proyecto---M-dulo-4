import { NgFor, NgIf } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { MapComponent, MarkerComponent, PopupComponent } from 'ngx-mapbox-gl';
import { APP_CONFIG, AppConfig } from '../app-config';
import { TrackearClickDirective } from '../directives/trackear-click.directive';

interface PuntoInteres {
  nombre: string;
  descripcion: string;
  lngLat: [number, number];
}

@Component({
  selector: 'app-mapa',
  imports: [NgIf, NgFor, MapComponent, MarkerComponent, PopupComponent, TrackearClickDirective],
  templateUrl: './mapa.component.html',
  styleUrl: './mapa.component.css'
})
export class MapaComponent {
  token: string;
  tokenValido: boolean;

  estilo = 'mapbox://styles/mapbox/streets-v12';
  centro: [number, number] = [-89.2, 20.7];
  zoom: [number] = [7.5];

  puntos: PuntoInteres[] = [
    { nombre: 'Mérida', descripcion: 'Capital de Yucatán, la "Ciudad Blanca".', lngLat: [-89.5926, 20.9674] },
    { nombre: 'Izamal', descripcion: 'El pueblo amarillo, con su convento franciscano.', lngLat: [-89.0178, 20.9333] },
    { nombre: 'Chichén Itzá', descripcion: 'Zona arqueológica maya y maravilla del mundo.', lngLat: [-88.5686, 20.6843] },
    { nombre: 'Valladolid', descripcion: 'Ciudad colonial cerca de cenotes.', lngLat: [-88.2022, 20.6896] }
  ];

  // Punto con popup abierto (se muestra al hacer click en un marcador)
  seleccionado: PuntoInteres | null = null;

  constructor(@Inject(APP_CONFIG) config: AppConfig) {
    this.token = config.mapboxToken;
    this.tokenValido = this.token.startsWith('pk.');
  }

  seleccionar(punto: PuntoInteres): void {
    this.seleccionado = punto;
  }
}
