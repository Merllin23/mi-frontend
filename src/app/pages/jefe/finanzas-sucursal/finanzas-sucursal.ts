import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgChartsModule } from 'ng2-charts';
import { ChartOptions, ChartType } from 'chart.js';

@Component({
  selector: 'app-finanzas-globales',
  standalone: true,
  imports: [CommonModule, NgChartsModule],
  templateUrl: './finanzas-sucursal.html'
})
export class FinanzasSucursal implements OnInit {

  // Datos de resumen
  resumen = [
    { titulo: 'Ventas Totales', valor: 'S/ 85,300', icon: 'fas fa-chart-line', color: 'success' },
    { titulo: 'Gastos Totales', valor: 'S/ 42,150', icon: 'fas fa-money-bill-wave', color: 'warning' },
    { titulo: 'Rentabilidad', valor: '50%', icon: 'fas fa-percent', color: 'info' },
  ];

  // Gráfico Ventas por Mes
  ventasMesLabels = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'];
  ventasMesData = {
    labels: this.ventasMesLabels,
    datasets: [{
      label: 'Ventas S/ por Mes',
      data: [12000, 15000, 18000, 14000, 17000, 18300],
      backgroundColor: 'rgba(40,167,69,0.7)'
    }]
  };
  ventasMesOptions: ChartOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Ventas Mensuales Globales' }
    }
  };
  ventasMesType: ChartType = 'bar';

  // Gráfico Gastos por Mes
  gastosMesLabels = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'];
  gastosMesData = {
    labels: this.gastosMesLabels,
    datasets: [{
      label: 'Gastos S/ por Mes',
      data: [7000, 8200, 9000, 7500, 8800, 9150],
      backgroundColor: 'rgba(255,193,7,0.7)'
    }]
  };
  gastosMesOptions: ChartOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Gastos Mensuales Globales' }
    }
  };
  gastosMesType: ChartType = 'bar';

  constructor() {}

  ngOnInit(): void {}
}
