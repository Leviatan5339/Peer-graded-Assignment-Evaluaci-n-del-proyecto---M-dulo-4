import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DestinoViaje } from '../models/destino-viaje.model';
import { nombreValidatorParametrizable } from './nombre.validator';

@Component({
  selector: 'app-form-destino',
  standalone: false,
  templateUrl: './form-destino.component.html',
  styleUrl: './form-destino.component.css'
})
export class FormDestinoComponent {
  // EventEmitter decorado con @Output: avisa al padre que se agregó un destino
  @Output() onItemAdded: EventEmitter<DestinoViaje>;

  fg: FormGroup;
  minLongitud = 3;

  constructor(fb: FormBuilder) {
    this.onItemAdded = new EventEmitter<DestinoViaje>();

    // El formGroup se configura en el constructor a partir del formBuilder
    this.fg = fb.group({
      nombre: ['', Validators.compose([
        Validators.required,
        nombreValidatorParametrizable(this.minLongitud)
      ])],
      url: ['', Validators.required]
    });
  }

  guardar(): void {
    if (this.fg.invalid) {
      this.fg.markAllAsTouched();
      return;
    }
    const destino: DestinoViaje = {
      id: Date.now(),
      nombre: this.fg.value.nombre.trim(),
      url: this.fg.value.url.trim(),
      votes: 0
    };
    this.onItemAdded.emit(destino);
    this.fg.reset();
  }
}
