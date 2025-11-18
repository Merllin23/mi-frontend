import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './perfil.html',
  styleUrls: ['./perfil.css']
})
export class Perfil {

  usuario = {
    nombre: 'Juan Pérez',
    email: 'juan@mail.com',
    telefono: '987654321',
    direccion: 'Av. Principal 123',
    password: ''
  };

  actualizarPerfil() {
    // Simulación de actualización
    alert('Perfil actualizado correctamente (simulado)');
    this.usuario.password = ''; // limpiar contraseña por seguridad
  }

}
