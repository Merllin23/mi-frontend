import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './carrito.html',
  styleUrls: ['./carrito.css']
})
export class Carrito {

  // Simulación de carrito
  carrito: { nombre: string; precio: number; cantidad: number }[] = [

  ];

  constructor(private router: Router) {}

  total(): number {
    return this.carrito.reduce((sum, item) => sum + item.precio * item.cantidad, 0);
  }

  eliminarItem(index: number) {
    this.carrito.splice(index, 1);
  }

  checkout() {
    alert('Proceder al pago (simulado)');

  }
}
