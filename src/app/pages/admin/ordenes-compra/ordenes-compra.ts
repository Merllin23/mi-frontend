import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ordenes-compra',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ordenes-compra.html'
})
export class OrdenesCompra implements OnInit {

  // Lista de órdenes inicializada para evitar errores al cargar
  ordenes: any[] = [];

  // Orden seleccionada para editar o eliminar
  ordenSeleccionada: any = null;

  // Nueva orden para el modal
  nuevaOrden: any = { proveedor: '', insumo: '', cantidad: '', estado: 'Pendiente', fecha: '' };

  ngOnInit() {
    // Datos estáticos simulados
    this.ordenes = [
      { idOrden: 'OC-0051', proveedor: 'Lácteos del Valle', insumo: 'Leche Fresca', cantidad: '100 Litros', fecha: '15/10/2025', estado: 'Pendiente' },
      { idOrden: 'OC-0050', proveedor: 'Carnes S.A.C.', insumo: 'Pechuga de Pollo', cantidad: '80 Kg', fecha: '10/10/2025', estado: 'Recibida' },
      { idOrden: 'OC-0052', proveedor: 'Distribuidora Andina', insumo: 'Papas Blancas', cantidad: '300 Kg', fecha: '16/10/2025', estado: 'En Tránsito' },
      { idOrden: 'OC-0049', proveedor: 'Granos Perú', insumo: 'Arroz Superior', cantidad: '20 Sacos', fecha: '05/10/2025', estado: 'Completada' }
    ];
  }

  // Selecciona orden para editar o eliminar
  seleccionarOrden(orden: any) {
    this.ordenSeleccionada = { ...orden }; // copia para no modificar directamente
  }

  // Guarda los cambios de la orden editada
  guardarCambios() {
    if (!this.ordenSeleccionada) return;
    const index = this.ordenes.findIndex(o => o.idOrden === this.ordenSeleccionada.idOrden);
    if (index >= 0) {
      this.ordenes[index] = { ...this.ordenSeleccionada };
    }
    this.ordenSeleccionada = null;
  }

  // Elimina la orden seleccionada
  eliminarOrden() {
    if (!this.ordenSeleccionada) return;
    this.ordenes = this.ordenes.filter(o => o.idOrden !== this.ordenSeleccionada.idOrden);
    this.ordenSeleccionada = null;
  }

  // Agrega nueva orden
  agregarOrden() {
    if (this.nuevaOrden.proveedor && this.nuevaOrden.insumo && this.nuevaOrden.cantidad) {
      const nueva = { 
        ...this.nuevaOrden,
        idOrden: 'OC-' + (Math.floor(Math.random() * 9000) + 1000),
        fecha: new Date().toLocaleDateString()
      };
      this.ordenes.push(nueva);
      // Limpiar modal
      this.nuevaOrden = { proveedor: '', insumo: '', cantidad: '', estado: 'Pendiente', fecha: '' };
    }
  }
}
