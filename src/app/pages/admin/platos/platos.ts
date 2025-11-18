import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-platos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './platos.html'
})
export class Platos {
  sucursalAdmin = 'Lima Centro';

  platos = [
    { nombre: 'Lomo Saltado Clásico', descripcion: 'Trozos de lomo fino salteados con cebolla, tomate y papas fritas.', precio: 45.00, disponible: true, categoria: 'Platos Fuertes', sucursal: 'Lima Centro' },
    { nombre: 'Causa Limeña', descripcion: 'Puré de papa amarilla relleno de pollo deshilachado y mayonesa.', precio: 30.50, disponible: false, categoria: 'Entradas', sucursal: 'Lima Centro' },
    { nombre: 'Inca Kola (1 Litro)', descripcion: 'Bebida gaseosa nacional.', precio: 10.00, disponible: true, categoria: 'Bebidas', sucursal: 'Lima Centro' },
    { nombre: 'Suspiro a la Limeña', descripcion: 'Dulce tradicional con manjarblanco y merengue.', precio: 15.90, disponible: true, categoria: 'Postres', sucursal: 'Lima Centro' },
    { nombre: 'Ají de Gallina', descripcion: 'Pollo deshilachado con salsa de ají amarillo y papa.', precio: 35.00, disponible: true, categoria: 'Platos Fuertes', sucursal: 'Cusco Principal' }
  ];

  platoSeleccionado: any = {};
  nuevoPlato: any = { nombre: '', descripcion: '', precio: 0, disponible: true, categoria: '', sucursal: this.sucursalAdmin };

  platoAEliminar: any = null;

  platosFiltrados() {
    return this.platos.filter(p => p.sucursal === this.sucursalAdmin);
  }

  seleccionarPlato(plato: any) {
    this.platoSeleccionado = { ...plato };
  }

  guardarCambios() {
    if (!this.platoSeleccionado) return;
    const index = this.platos.findIndex(p => p.nombre === this.platoSeleccionado.nombre && p.sucursal === this.sucursalAdmin);
    if (index >= 0) {
      this.platos[index] = this.platoSeleccionado;
      this.platoSeleccionado = {};
    }
  }

  agregarPlato() {
    if (this.nuevoPlato.nombre && this.nuevoPlato.categoria && this.nuevoPlato.descripcion) {
      this.platos.push({ ...this.nuevoPlato });
      this.nuevoPlato = { nombre: '', descripcion: '', precio: 0, disponible: true, categoria: '', sucursal: this.sucursalAdmin };
    }
  }

  confirmarEliminar(plato: any) {
    this.platoAEliminar = plato;
  }

  eliminarPlato() {
    if (!this.platoAEliminar) return;
    this.platos = this.platos.filter(p => p !== this.platoAEliminar);
    this.platoAEliminar = null;
  }
}
