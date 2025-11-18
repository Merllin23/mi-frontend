import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Empleado {
  id: number;
  nombre: string;
  apellido: string;
  rol: string;
  sucursal: string;
  fechaIngreso: string; // Formato 'YYYY-MM-DD'
}

@Component({
  selector: 'app-gestion-personal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
  <div class="container mt-4">
    <h2 class="text-center mb-2">Gestión de Personal</h2>
    <p class="text-center text-muted mb-4">Administra el personal asignado a tu sucursal.</p>

    <!-- Filtro y Nuevo Empleado -->
    <div class="row mb-3">
      <div class="col-md-4">
        <label for="sucursalSelect" class="form-label">Filtrar por Sucursal:</label>
        <select id="sucursalSelect" class="form-select" [(ngModel)]="filtroSucursal" (change)="filtrarPersonal()">
          <option value="">Todas</option>
          <option *ngFor="let s of sucursales" [value]="s">{{ s }}</option>
        </select>
      </div>
      <div class="col-md-8 text-end mt-4">
        <button class="btn btn-danger" (click)="nuevoEmpleado()">
          <i class="fas fa-user-plus"></i> Nuevo Empleado
        </button>
      </div>
    </div>

    <!-- Tabla de Personal -->
    <div class="table-responsive">
      <table class="table table-hover table-striped align-middle">
        <thead class="table-danger">
          <tr>
            <th>Nombre Completo</th>
            <th>Rol</th>
            <th>Sucursal Asignada</th>
            <th>Fecha de Ingreso</th>
            <th class="text-center">Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let emp of personalFiltrado">
            <td>{{ emp.nombre }} {{ emp.apellido }}</td>
            <td>{{ emp.rol }}</td>
            <td>{{ emp.sucursal }}</td>
            <td>{{ emp.fechaIngreso | date:'dd/MM/yyyy' }}</td>
            <td class="text-center">
              <button class="btn btn-sm btn-success me-1" (click)="editarEmpleado(emp.id)">
                <i class="fas fa-edit"></i> Editar
              </button>
              <button class="btn btn-sm btn-secondary" (click)="eliminarEmpleado(emp.id)">
                <i class="fas fa-trash-alt"></i> Eliminar
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Mensaje si no hay personal -->
    <div *ngIf="personalFiltrado.length === 0" class="alert alert-info text-center mt-4">
      No hay personal registrado para esta sucursal.
    </div>
  </div>
  `
})
export class GestionPersonal implements OnInit {

  sucursales: string[] = ['Lima', 'Arequipa', 'Cusco'];
  filtroSucursal: string = '';

  personal: Empleado[] = [
    { id: 1, nombre: 'Juan', apellido: 'Pérez Torres', rol: 'Gerente de Sucursal', sucursal: 'Lima', fechaIngreso: '2020-03-05' },
    { id: 2, nombre: 'María', apellido: 'Gamarra Robles', rol: 'Cocinero Chef', sucursal: 'Lima', fechaIngreso: '2022-11-12' },
    { id: 3, nombre: 'Carlos', apellido: 'Soto Quispe', rol: 'Mozo/Mesero', sucursal: 'Lima', fechaIngreso: '2023-07-28' },
    { id: 4, nombre: 'Ana', apellido: 'Torres Ruiz', rol: 'Cocinero', sucursal: 'Arequipa', fechaIngreso: '2021-05-10' }
  ];

  personalFiltrado: Empleado[] = [];

  ngOnInit(): void {
    this.filtrarPersonal();
  }

  filtrarPersonal() {
    this.personalFiltrado = this.filtroSucursal
      ? this.personal.filter(emp => emp.sucursal === this.filtroSucursal)
      : [...this.personal];
  }

  nuevoEmpleado() {
    // Aquí rediriges a la creación de empleado
    console.log('Redirigir a nuevo empleado');
  }

  editarEmpleado(id: number) {
    // Redirigir a edición con id
    console.log('Editar empleado', id);
  }

  eliminarEmpleado(id: number) {
    // Acción de eliminar
    console.log('Eliminar empleado', id);
  }

}
