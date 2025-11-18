import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-pedidos',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './pedidos.html'
})
export class Pedidos {

  pedidos = [
    {
      idPedido: 1,
      cliente: 'Cliente Ejemplo',
      sucursal: 'Sucursal Norte',
      tipo: 'Delivery',
      estado: 'Pendiente',
      fechaHora: '01/01/2025 12:00',
      total: '50.00'
    }
  ];

}
