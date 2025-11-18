import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgChartsModule } from 'ng2-charts';
import { ChartOptions, ChartType } from 'chart.js';

@Component({
  selector: 'app-metricas',
  standalone: true,
  imports: [CommonModule, NgChartsModule],
  template: `
  <div class="container mt-4">
    <h2 class="text-center mb-4">Métricas - Panel de Control</h2>

    <div class="row">

      <!-- Ventas por Mes (por Sucursal) -->
      <div class="col-md-6 mb-4">
        <div class="card shadow-sm p-3 h-100">
          <h5 class="card-title text-center">Ventas Mensuales por Sucursal</h5>
          <canvas baseChart
                  [data]="ventasMesData"
                  [options]="ventasMesOptions"
                  [type]="ventasMesType">
          </canvas>
        </div>
      </div>

      <!-- Clientes por Sucursal -->
      <div class="col-md-6 mb-4">
        <div class="card shadow-sm p-3 h-100">
          <h5 class="card-title text-center">Clientes Atendidos por Sucursal</h5>
          <canvas baseChart
                  [data]="clientesSucursalData"
                  [options]="clientesSucursalOptions"
                  [type]="clientesSucursalType">
          </canvas>
        </div>
      </div>

    </div>
  </div>
  `
})
export class Metricas implements OnInit {

  // Etiquetas de meses
  mesesLabels = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'];

  // Ventas por mes (apilado por sucursal)
  ventasMesData = {
    labels: this.mesesLabels,
    datasets: [
      {
        label: 'Lima',
        data: [500, 700, 900, 600, 800, 750],
        backgroundColor: 'rgba(220,53,69,0.7)'
      },
      {
        label: 'Arequipa',
        data: [300, 400, 500, 450, 480, 500],
        backgroundColor: 'rgba(40,167,69,0.7)'
      },
      {
        label: 'Cusco',
        data: [200, 300, 400, 350, 420, 400],
        backgroundColor: 'rgba(0,123,255,0.7)'
      }
    ]
  };

  ventasMesOptions: ChartOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Ventas Mensuales por Sucursal (S/)' }
    },
    scales: {
      x: { stacked: true },
      y: { stacked: true, beginAtZero: true }
    }
  };
  ventasMesType: ChartType = 'bar';

  // Clientes por sucursal (igual que antes)
  clientesSucursalLabels = ['Lima', 'Arequipa', 'Cusco'];
  clientesSucursalData = {
    labels: this.clientesSucursalLabels,
    datasets: [{
      label: 'Clientes',
      data: [120, 80, 50],
      backgroundColor: [
        'rgba(220,53,69,0.7)',
        'rgba(40,167,69,0.7)',
        'rgba(0,123,255,0.7)'
      ]
    }]
  };
  clientesSucursalOptions: ChartOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'right' },
      title: { display: true, text: 'Clientes Atendidos por Sucursal' }
    }
  };
  clientesSucursalType: ChartType = 'doughnut';

  ngOnInit(): void {}
}
