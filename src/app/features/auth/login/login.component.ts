import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loginForm: FormGroup;
  error: string = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private toastr: ToastrService
  ) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      const { username, password } = this.loginForm.value;
      this.authService.login(username, password).subscribe({
        next: (user) => {
          if (user) {
            this.toastr.success('Bienvenido ' + user.username, 'Inicio de Sesión Exitoso');
            this.toastr.success('Bienvenido ' + user.username, 'Inicio de Sesión Exitoso');
            this.router.navigate(['/profile']);
          } else {
            this.error = 'Credenciales inválidas';
            this.toastr.error('Credenciales inválidas', 'Error');
          }
        },
        error: (err) => {
          this.error = 'Error al iniciar sesión';
          this.toastr.error('Ocurrió un error al intentar ingresar', 'Error');
          console.error(err);
        }
      });
    } else {
      this.toastr.warning('Por favor completa todos los campos', 'Advertencia');
    }
  }
}
