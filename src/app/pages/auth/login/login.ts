import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {

  usuario = { username: '', password: '' };
  error: string | null = null;
  success: string | null = null;

  constructor(private router: Router) {}

  login() {
    // Validación básica
    if (!this.usuario.username || !this.usuario.password) {
      this.error = 'Todos los campos son obligatorios.';
      this.success = null;
      return;
    }

    // Simulación de login
    if (this.usuario.username === 'admin' && this.usuario.password === '1234') {
      this.success = 'Inicio de sesión exitoso';
      this.error = null;

      // Limpiar
      this.usuario = { username: '', password: '' };

      // Redirigir a home
      setTimeout(() => this.router.navigate(['/home']), 1000);
    } else {
      this.error = 'Usuario o contraseña incorrectos';
      this.success = null;
    }
  }
}
