import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-proveedores',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './proveedores.html'
})
export class Proveedores implements OnInit {

  // Lista de proveedores (estático)
  proveedores: any[] = [];

  // Proveedor seleccionado para editar o eliminar
  proveedorSeleccionado: any = null;

  // Nuevo proveedor
  nuevoProveedor: any = { nombre: '', ruc: '', telefono: '', email: '' };

  ngOnInit() {
    // Datos estáticos simulados
    this.proveedores = [
      { nombre: 'Carnes Premium S.A.C.', ruc: '20101234567', telefono: '987 654 321', email: 'ventas@carnespremium.com' },
      { nombre: 'Lácteos del Valle E.I.R.L.', ruc: '10701234567', telefono: '990 123 456', email: 'contacto@lacteosvalle.pe' },
      { nombre: 'Distribuidora Sol', ruc: '20401234567', telefono: '(01) 456 7890', email: 'info@disol.com' },
      { nombre: 'Ferretería Rápida', ruc: '10801234567', telefono: '975 310 864', email: 'ventas@rapida.com' }
    ];
  }

  // Selecciona un proveedor para editar/eliminar
  seleccionarProveedor(prov: any) {
    this.proveedorSeleccionado = { ...prov }; // copia para no modificar directamente
  }

  // Guardar cambios del proveedor editado
  guardarCambios() {
    if (!this.proveedorSeleccionado) return;
    const index = this.proveedores.findIndex(p => p.ruc === this.proveedorSeleccionado.ruc);
    if (index >= 0) {
      this.proveedores[index] = { ...this.proveedorSeleccionado };
    }
    this.proveedorSeleccionado = null;
  }

  // Eliminar proveedor
  eliminarProveedor() {
    if (!this.proveedorSeleccionado) return;
    this.proveedores = this.proveedores.filter(p => p.ruc !== this.proveedorSeleccionado.ruc);
    this.proveedorSeleccionado = null;
  }

  // Agregar nuevo proveedor
  agregarProveedor() {
    if (this.nuevoProveedor.nombre && this.nuevoProveedor.ruc) {
      this.proveedores.push({ ...this.nuevoProveedor });
      this.nuevoProveedor = { nombre: '', ruc: '', telefono: '', email: '' };
    }
  }
}
