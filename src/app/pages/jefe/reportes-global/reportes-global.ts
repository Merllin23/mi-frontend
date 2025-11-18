import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChartOptions, ChartType } from 'chart.js';
import { NgChartsModule } from 'ng2-charts';

@Component({
  selector: 'app-reportes-global',
  standalone: true,
  imports: [CommonModule, FormsModule, NgChartsModule],
  template: `

<div class="container mt-4">

  <h2 class="text-center mb-4">Reportes Globales - Panel de Control</h2>

  <!-- Cards resumen -->
  <div class="row mb-4">
    <div class="col-md-3 mb-3" *ngFor="let r of resumen">
      <div class="card shadow-sm p-3 text-center h-100">
        <h6 class="card-title">{{ r.titulo }}</h6>
        <p class="card-text display-6">{{ r.valor }}</p>
      </div>
    </div>
  </div>

  <!-- Filtro sucursal -->
  <div class="row mb-3">
    <div class="col-md-4">
      <label for="sucursalSelect" class="form-label">Filtrar por Sucursal:</label>
      <select id="sucursalSelect" class="form-select" [(ngModel)]="filtroSucursal" (change)="filtrarVentas()">
        <option value="">Todas</option>
        <option *ngFor="let s of sucursales" [value]="s">{{ s }}</option>
      </select>
    </div>
  </div>

  <!-- Gráfico ventas -->
  <div class="row mb-4">
    <div class="col-12">
      <div class="card shadow-sm p-3">
        <h5 class="card-title">Ventas por Sucursal (últimos 7 días)</h5>
        <canvas baseChart
                [data]="ventasData"
                [options]="ventasOptions"
                [type]="ventasType">
        </canvas>
      </div>
    </div>
  </div>

  <!-- Tabla resumen diario -->
  <div class="row">
    <div class="col-12">
      <div class="card shadow-sm p-3">
        <h5 class="card-title">Resumen Diario de Ventas</h5>
        <div class="table-responsive">
          <table class="table table-hover table-striped">
            <thead class="table-danger">
              <tr>
                <th>Fecha</th>
                <th *ngFor="let s of sucursales">{{ s }}</th>
                <th>Total Diario</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let f of ventasLabels">
                <td>{{ f }}</td>
                <td *ngFor="let s of sucursales">
                  S/ {{ totalesPorSucursal[f][s] }}
                </td>
                <td>S/ {{ totalesPorDia[f] }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>

</div>

  `
})
export class ReportesGlobal implements OnInit {

  resumen = [
    { titulo: 'Ventas Totales', valor: 'S/ 11,500' },
    { titulo: 'Clientes Registrados', valor: 150 },
    { titulo: 'Productos Disponibles', valor: 320 },
    { titulo: 'Sucursales', valor: 3 }
  ];

  sucursales = ['Lima', 'Arequipa', 'Cusco'];
  filtroSucursal = '';

  ventas = [
    { fecha: '2025-11-14', sucursal: 'Lima', total: 350 },
    { fecha: '2025-11-14', sucursal: 'Arequipa', total: 420 },
    { fecha: '2025-11-14', sucursal: 'Cusco', total: 280 },
    { fecha: '2025-11-13', sucursal: 'Lima', total: 600 },
    { fecha: '2025-11-13', sucursal: 'Arequipa', total: 200 },
    { fecha: '2025-11-12', sucursal: 'Cusco', total: 300 },
    { fecha: '2025-11-12', sucursal: 'Lima', total: 150 },
    { fecha: '2025-11-11', sucursal: 'Arequipa', total: 500 }
  ];

  ventasFiltradas: any[] = [];

  ventasLabels: string[] = [];
  ventasData: any = {};
  ventasOptions: ChartOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Ventas por Sucursal (últimos 7 días)' }
    }
  };
  ventasType: ChartType = 'bar';

  // Totales precalculados para la tabla
  totalesPorDia: {[fecha: string]: number} = {};
  totalesPorSucursal: {[fecha: string]: {[sucursal: string]: number}} = {};

  ngOnInit(): void {
    this.filtrarVentas();
  }

  filtrarVentas() {
    this.ventasFiltradas = this.filtroSucursal
      ? this.ventas.filter(v => v.sucursal === this.filtroSucursal)
      : [...this.ventas];

    this.generarGraficoYTotales();
  }

  generarGraficoYTotales() {
    // Fechas únicas
    const fechas = Array.from(new Set(this.ventasFiltradas.map(v => v.fecha))).sort();
    this.ventasLabels = fechas;

    // Inicializar objetos de totales
    this.totalesPorDia = {};
    this.totalesPorSucursal = {};
    this.sucursales.forEach(s => {
      fechas.forEach(f => {
        if (!this.totalesPorSucursal[f]) this.totalesPorSucursal[f] = {};
        this.totalesPorSucursal[f][s] = this.ventasFiltradas
          .filter(v => v.fecha === f && v.sucursal === s)
          .reduce((acc, v) => acc + v.total, 0);
      });
    });

    fechas.forEach(f => {
      this.totalesPorDia[f] = this.sucursales
        .map(s => this.totalesPorSucursal[f][s])
        .reduce((acc, v) => acc + v, 0);
    });

    // Gráfico
    const datasets = this.sucursales.map((s, i) => ({
      label: s,
      data: fechas.map(f => this.totalesPorSucursal[f][s]),
      backgroundColor: ['rgba(220,53,69,0.7)','rgba(40,167,69,0.7)','rgba(0,123,255,0.7)'][i]
    }));

    this.ventasData = { labels: fechas, datasets };
  }

}
