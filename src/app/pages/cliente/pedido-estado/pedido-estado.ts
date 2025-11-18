import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-pedido-estado',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './pedido-estado.html',
  styleUrls: ['./pedido-estado.css']
})
export class PedidoEstado {

  // Mientras no hay backend, estara vacío
  pedidos: any[] = [];


}
