import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface InventarioItem {
  id: number;
  insumo: string;
  unidad: string;
  cantidadActual: number;
  stockMinimo: number;
  fechaActualizacion: Date;
  sucursal: string;
}

@Component({
  selector: 'app-inventario-local',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './inventario-local.html'
})
export class InventarioLocal implements OnInit {

  // Sucursales fijas
  sucursales = ['Lima', 'Arequipa', 'Cusco'];

  // Filtro de sucursal
  filtroSucursal: string = '';

  // Inventario completo (simulación)
  inventario: InventarioItem[] = [
    { id: 1, insumo: 'Harina de Trigo', unidad: 'Kg', cantidadActual: 50, stockMinimo: 20, fechaActualizacion: new Date('2025-11-15T12:00'), sucursal: 'Lima' },
    { id: 2, insumo: 'Pechuga de Pollo', unidad: 'Kg', cantidadActual: 45, stockMinimo: 15, fechaActualizacion: new Date('2025-10-14T10:30'), sucursal: 'Lima' },
    { id: 3, insumo: 'Lechuga Fresca', unidad: 'Unidades', cantidadActual: 8, stockMinimo: 10, fechaActualizacion: new Date('2025-10-15T08:00'), sucursal: 'Arequipa' },
    { id: 4, insumo: 'Aceite Vegetal', unidad: 'Litros', cantidadActual: 30, stockMinimo: 5, fechaActualizacion: new Date('2025-10-13T17:45'), sucursal: 'Cusco' },
    { id: 5, insumo: 'Tomate', unidad: 'Kg', cantidadActual: 18, stockMinimo: 10, fechaActualizacion: new Date('2025-10-15T09:15'), sucursal: 'Cusco' }
  ];

  // Inventario filtrado para la tabla
  inventarioFiltrado: InventarioItem[] = [];

  ngOnInit(): void {
    this.filtrarInventario();
  }

  // Filtrar inventario por sucursal
  filtrarInventario(): void {
    this.inventarioFiltrado = this.filtroSucursal
      ? this.inventario.filter(item => item.sucursal === this.filtroSucursal)
      : [...this.inventario];
  }

  // Simulaciones de acciones
  nuevoInsumo(): void {
    alert('Función de agregar nuevo insumo (pendiente de integración con backend)');
  }

  verHistorial(): void {
    alert('Función para ver historial de inventario (pendiente de integración con backend)');
  }

  actualizarStock(id: number): void {
    alert(`Función para actualizar stock del insumo con ID ${id} (pendiente de integración con backend)`);
  }

}
