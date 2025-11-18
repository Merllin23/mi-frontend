import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Pedido {
  idPedido: number;
  sucursal: string;
  cliente: string;
  fechaHoraPedido: Date;
  estado: 'Pendiente' | 'En Proceso' | 'Listo para Entrega';
}

@Component({
  selector: 'app-pedidos-pendientes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
  <div class="container mt-4">
    <h2 class="text-center mb-4">Pedidos Pendientes</h2>
    <p class="text-center text-muted mb-4">
      Monitorea los pedidos en proceso y su estado actual.
    </p>

    <div class="d-flex justify-content-start mb-3">
      <button class="btn btn-warning me-2" (click)="filtrarEstado('Pendiente')">Pendientes</button>
      <button class="btn btn-info me-2" (click)="filtrarEstado('En Proceso')">En Proceso</button>
      <button class="btn btn-success me-2" (click)="filtrarEstado('Listo para Entrega')">Listos para Entrega</button>
      <button class="btn btn-secondary" (click)="filtrarEstado('')">Todos</button>
    </div>

    <div class="table-responsive">
      <table class="table table-striped table-hover">
        <thead class="table-danger">
          <tr>
            <th>N° Pedido</th>
            <th>Sucursal</th>
            <th>Cliente</th>
            <th>Hora del Pedido</th>
            <th>Estado Actual</th>
            <th>Detalle</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let pedido of pedidosFiltrados"
              [ngClass]="{
                'table-warning': pedido.estado === 'Pendiente',
                'table-info': pedido.estado === 'En Proceso',
                'table-success': pedido.estado === 'Listo para Entrega'
              }">
            <td>{{ pedido.idPedido }}</td>
            <td>{{ pedido.sucursal }}</td>
            <td>{{ pedido.cliente }}</td>
            <td>{{ pedido.fechaHoraPedido | date:'HH:mm' }}</td>
            <td>{{ pedido.estado }}</td>
            <td>
              <button class="btn btn-sm btn-outline-danger" [disabled]="true">Ver Platos</button>
            </td>
            <td>
              <button *ngIf="pedido.estado !== 'Listo para Entrega'" 
                      class="btn btn-sm btn-primary">Avanzar Estado</button>
              <button *ngIf="pedido.estado === 'Listo para Entrega'" 
                      class="btn btn-sm btn-success">Cerrar Pedido</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div *ngIf="pedidosFiltrados.length === 0" class="alert alert-info text-center mt-5">
      ¡Excelente! No hay pedidos pendientes en este momento.
    </div>
  </div>
  `
})
export class PedidosPendientes implements OnInit {

  pedidos: Pedido[] = [
    { idPedido: 1001, sucursal: 'Arequipa', cliente: 'Ana Torres', fechaHoraPedido: new Date('2025-11-18T12:30:00'), estado: 'En Proceso' },
    { idPedido: 1005, sucursal: 'Lima', cliente: 'Carla Rojas', fechaHoraPedido: new Date('2025-11-18T13:15:00'), estado: 'En Proceso' },
    { idPedido: 1004, sucursal: 'Arequipa', cliente: 'Julio Mesa', fechaHoraPedido: new Date('2025-11-18T12:55:00'), estado: 'Listo para Entrega' },
    { idPedido: 1006, sucursal: 'Cusco', cliente: 'Pedro Díaz', fechaHoraPedido: new Date('2025-11-18T13:35:00'), estado: 'Pendiente' }
  ];

  pedidosFiltrados: Pedido[] = [];

  ngOnInit(): void {
    this.pedidosFiltrados = [...this.pedidos];
  }

  filtrarEstado(estado: string) {
    this.pedidosFiltrados = estado 
      ? this.pedidos.filter(p => p.estado === estado)
      : [...this.pedidos];
  }
}
