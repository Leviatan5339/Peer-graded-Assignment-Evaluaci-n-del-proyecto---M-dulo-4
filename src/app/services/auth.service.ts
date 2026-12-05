import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly clave = 'usuario';

  // Credenciales de demostración
  private readonly usuarioValido = 'canek';
  private readonly claveValida = '1234';

  login(usuario: string, clave: string): boolean {
    if (usuario === this.usuarioValido && clave === this.claveValida) {
      localStorage.setItem(this.clave, usuario);
      return true;
    }
    return false;
  }

  logout(): void {
    localStorage.removeItem(this.clave);
  }

  isLoggedIn(): boolean {
    return localStorage.getItem(this.clave) !== null;
  }

  get usuario(): string | null {
    return localStorage.getItem(this.clave);
  }
}
