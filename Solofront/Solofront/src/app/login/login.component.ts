// src/app/login/login.component.ts
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../Services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true, // ← ESTO ES IMPORTANTE
  imports: [CommonModule, ReactiveFormsModule, RouterModule], // ← Agrega los módulos aquí
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loginForm: FormGroup;
  loading = false;
  errorMessage = '';
  showPassword = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(4)]]
    });
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.loading = true;
      this.errorMessage = '';

      console.log('enviando credenciales', this.loginForm.value);

      this.authService.login(this.loginForm.value).subscribe({
        next: (response: any) => {
          console.log('respuesta del servidor', response);
          this.loading = false;
          if (response.success) {
            console.log('Acceso exitoso');
            this.router.navigate(['/productos']);
          } else {
            console.log('Acceso denegado');
            this.errorMessage = response.message || 'Error en el login';
          }
        },
        error: (error) => {
          this.loading = false;
          this.errorMessage = 'Error de conexión. Intenta nuevamente.';
          console.error('Login error:', error);
        }
      });
    } else {
      Object.keys(this.loginForm.controls).forEach(key => {
        this.loginForm.get(key)?.markAsTouched();
      });
    }
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  get email() { return this.loginForm.get('email'); }
  get password() { return this.loginForm.get('password'); }
}