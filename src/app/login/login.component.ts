import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  fg: FormGroup;
  error = false;

  constructor(
    fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.fg = fb.group({
      usuario: ['', Validators.required],
      clave: ['', Validators.required]
    });
  }

  entrar(): void {
    if (this.fg.invalid) {
      this.fg.markAllAsTouched();
      return;
    }
    const { usuario, clave } = this.fg.value;
    if (this.auth.login(usuario, clave)) {
      const destino = this.route.snapshot.queryParamMap.get('returnUrl') || '/protegido';
      this.router.navigateByUrl(destino);
    } else {
      this.error = true;
    }
  }
}
