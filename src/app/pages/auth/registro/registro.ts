import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './registro.html',
  styleUrls: ['./registro.css']
})
export class Registro {

  usuario = {
    nombre: '',
    email: '',
    username: '',
    password: ''
  };

  error: string | null = null;
  success: string | null = null;

  constructor(private router: Router) {}

  registrar() {
    // Simulación de registro
    if (!this.usuario.nombre || !this.usuario.email || !this.usuario.username || !this.usuario.password) {
      this.error = 'Todos los campos son obligatorios.';
      this.success = null;
      return;
    }

    // llamada a back pero todavia
    this.success = 'Registro exitoso. ¡Bienvenido!';
    this.error = null;

    // Limpiar formulario
    this.usuario = { nombre: '', email: '', username: '', password: '' };

    // Redirigir a login después de 2s (simulado)
    setTimeout(() => this.router.navigate(['/login']), 2000);
  }
}
