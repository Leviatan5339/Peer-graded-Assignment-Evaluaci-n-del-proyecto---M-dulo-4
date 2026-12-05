import { Injectable } from '@angular/core';

// "Interfaz" (clase abstracta) que se vincula a una clase concreta con useClass
export abstract class Notificador {
  abstract notificar(mensaje: string): void;
}

@Injectable()
export class NotificadorConsola extends Notificador {
  notificar(mensaje: string): void {
    console.log('[Notificador] ' + mensaje);
  }
}
