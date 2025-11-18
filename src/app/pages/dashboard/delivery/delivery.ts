import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Pedido {
  id: number;
  cliente: string;
  direccion: string;
  sucursal: string;
  estado: 'Pendiente' | 'En Camino' | 'Entregado';
}

@Component({
  selector: 'app-delivery-panel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './delivery.html'
})
export class Delivery implements OnInit {

  pedidosAsignados: Pedido[] = [];

  constructor() {}

  ngOnInit(): void {
    // Simulación de datos (en la vida real vendrían de API)
    this.pedidosAsignados = [
      { id: 101, cliente: 'Ana Torres', direccion: 'Av. Los Incas 123, Lima', sucursal: 'Lima', estado: 'Pendiente' },
      { id: 102, cliente: 'Luis Peña', direccion: 'Jr. Cusco 45, Arequipa', sucursal: 'Arequipa', estado: 'En Camino' },
      { id: 103, cliente: 'Carlos Ruiz', direccion: 'Calle Los Olivos 78, Cusco', sucursal: 'Cusco', estado: 'Pendiente' }
    ];
  }

  marcarEntregado(pedido: Pedido) {
    pedido.estado = 'Entregado';
  }

  avanzarEstado(pedido: Pedido) {
    if (pedido.estado === 'Pendiente') pedido.estado = 'En Camino';
    else if (pedido.estado === 'En Camino') pedido.estado = 'Entregado';
  }
}
