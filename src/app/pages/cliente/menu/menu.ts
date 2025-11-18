import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as bootstrap from 'bootstrap';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './menu.html',
  styleUrl: './menu.css'
})
export class Menu {

  productos = [
    { nombre: 'Pollo con Papas', descripcion: 'Delicioso pollo frito con papas.', precio: 15, imagen: '/assets/menu/pollo.jpg' },
    { nombre: 'Pizza Margherita', descripcion: 'Pizza clásica con mozzarella y albahaca.', precio: 20, imagen: '/assets/menu/pizza.jpg' },
    { nombre: 'Ensalada César', descripcion: 'Ensalada fresca con crutones y aderezo César.', precio: 12, imagen: '/assets/menu/ensalada_cesar.jpg' },
    { nombre: 'Hamburguesa Clásica', descripcion: 'Hamburguesa jugosa con queso y vegetales.', precio: 18, imagen: '/assets/menu/hamburguesa.jpg' },
    { nombre: 'Pasta Carbonara', descripcion: 'Pasta cremosa con panceta y parmesano.', precio: 16, imagen: '/assets/menu/carbonara.jpg' },
    { nombre: 'Tacos al Pastor', descripcion: 'Tacos con carne al pastor, piña y cilantro.', precio: 14, imagen: '/assets/menu/tacos.jpg' }
  ];

  productoSeleccionado: any = null;
  cantidad = 1;
  direccion = '';
  metodoPago = 'efectivo';
  sucursal = 'centro';

  abrirModal(producto: any) {
    this.productoSeleccionado = producto;
    this.cantidad = 1;
    this.direccion = '';
    this.metodoPago = 'efectivo';
    this.sucursal = 'centro';
  }

  confirmarPedido() {
    // Cierra el modal de agregar
    const addModalEl = document.getElementById('addModal');
    const addModal = bootstrap.Modal.getInstance(addModalEl!) || new bootstrap.Modal(addModalEl!);
    addModal.hide();

    // Abre el modal de éxito
    const successModalEl = document.getElementById('successModal');
    const successModal = new bootstrap.Modal(successModalEl!);
    successModal.show();

    // Limpiar selección
    this.productoSeleccionado = null;
    this.cantidad = 1;
    this.direccion = '';
    this.metodoPago = 'efectivo';
    this.sucursal = 'centro';
  }
}
