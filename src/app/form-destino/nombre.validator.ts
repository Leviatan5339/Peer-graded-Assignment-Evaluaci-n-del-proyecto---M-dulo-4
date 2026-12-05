import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

// Validador personalizado y parametrizable: el largo mínimo se pasa como parámetro
export function nombreValidatorParametrizable(minLong: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const largo = (control.value ?? '').toString().trim().length;
    if (largo > 0 && largo < minLong) {
      return { minLongNombre: { requerido: minLong, actual: largo } };
    }
    return null;
  };
}
