import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-inventario',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './inventario.html'
})
export class Inventario implements OnInit {

  // Sucursal del admin (simulada)
  sucursalAdmin = 'Lima Centro';

  // Inventario completo (estático)
  inventario = [
    { insumo: 'Harina de Trigo', sucursal: 'Lima Centro', cantidadActual: 250, fechaActualizacion: '14/10/2025 15:30' },
    { insumo: 'Aceite Vegetal', sucursal: 'Cusco Principal', cantidadActual: 12, fechaActualizacion: '15/10/2025 09:10' },
    { insumo: 'Pechuga de Pollo', sucursal: 'Lima Centro', cantidadActual: 45, fechaActualizacion: '15/10/2025 10:00' },
    { insumo: 'Queso Parmesano', sucursal: 'Arequipa Norte', cantidadActual: 8, fechaActualizacion: '12/10/2025 17:00' }
  ];

  // Lista filtrada para la vista del admin
  inventarioFiltrado: any[] = [];

  // Insumo seleccionado para actualizar
  insumoSeleccionado: any = null;

  // Nuevo insumo
  nuevoInsumo: any = { insumo: '', cantidadActual: 0 };

  ngOnInit() {
    this.filtrarInventario();
  }

  // Filtra inventario según sucursal del admin
  filtrarInventario() {
    this.inventarioFiltrado = this.inventario.filter(i => i.sucursal === this.sucursalAdmin);
  }

  // Selecciona un insumo para actualizar
  seleccionarInsumo(item: any) {
    this.insumoSeleccionado = { ...item }; // copia para no modificar directamente hasta guardar
  }

  // Guardar cambios de insumo
  guardarCambios() {
    if (this.insumoSeleccionado) {
      const index = this.inventario.findIndex(i => i.insumo === this.insumoSeleccionado.insumo && i.sucursal === this.sucursalAdmin);
      if (index >= 0) {
        this.inventario[index] = { ...this.insumoSeleccionado, fechaActualizacion: new Date().toLocaleString() };
        this.filtrarInventario();
      }
      this.insumoSeleccionado = null;
    }
  }

  // Agregar nuevo insumo
  agregarInsumo() {
    if (this.nuevoInsumo.insumo && this.nuevoInsumo.cantidadActual != null) {
      this.inventario.push({
        insumo: this.nuevoInsumo.insumo,
        sucursal: this.sucursalAdmin,
        cantidadActual: Number(this.nuevoInsumo.cantidadActual),
        fechaActualizacion: new Date().toLocaleString()
      });
      this.filtrarInventario(); // actualizar vista
      this.nuevoInsumo = { insumo: '', cantidadActual: 0 };
    }
  }
}
