import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-reportes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reportes.html'
})
export class Reportes implements AfterViewInit {

  sucursalAdmin = 'Lima Centro';

  reportes = [
    { idReporte: 'RPT-035', sucursal: 'Lima Centro', fecha: '14/10/2025', totalVentas: 8540.50, platosMasVendidos: 'Lomo Saltado, Ají de Gallina' },
    { idReporte: 'RPT-034', sucursal: 'Lima Centro', fecha: '13/10/2025', totalVentas: 7990.25, platosMasVendidos: 'Ceviche Clásico, Causa Limeña' },
    { idReporte: 'RPT-036', sucursal: 'Arequipa Sur', fecha: '14/10/2025', totalVentas: 5120.00, platosMasVendidos: 'Rocoto Relleno, Chupe de Camarones' },
    { idReporte: 'RPT-037', sucursal: 'Cusco Principal', fecha: '14/10/2025', totalVentas: 3950.80, platosMasVendidos: 'Pollo a la Brasa, Lasaña' }
  ];

  get reportesFiltrados() {
    return this.reportes.filter(r => r.sucursal === this.sucursalAdmin);
  }

  ngAfterViewInit() {
    this.crearGraficoVentas();
    this.crearGraficoPlatos();
  }

  crearGraficoVentas() {
    const ctx: any = document.getElementById('ventasChart');
    if (!ctx) return;

    // Datos de ventas por fecha
    const fechas = this.reportesFiltrados.map(r => r.fecha);
    const ventas = this.reportesFiltrados.map(r => r.totalVentas);

    new Chart(ctx, {
      type: 'line',
      data: {
        labels: fechas,
        datasets: [{
          label: 'Ventas Diarias (PEN)',
          data: ventas,
          backgroundColor: 'rgba(220,53,69,0.2)',
          borderColor: '#dc3545',
          borderWidth: 2,
          fill: true,
          tension: 0.3
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: true }, title: { display: true, text: 'Ventas por Fecha' } },
        scales: { y: { beginAtZero: true } }
      }
    });
  }

  crearGraficoPlatos() {
    const ctx: any = document.getElementById('platosChart');
    if (!ctx) return;

    // Contar platos más vendidos
    const contadorPlatos: { [key: string]: number } = {};
    this.reportesFiltrados.forEach(r => {
      r.platosMasVendidos.split(',').forEach(p => {
        const plato = p.trim();
        contadorPlatos[plato] = (contadorPlatos[plato] || 0) + 1;
      });
    });

    new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: Object.keys(contadorPlatos),
        datasets: [{
          label: 'Platos más vendidos',
          data: Object.values(contadorPlatos),
          backgroundColor: [
            '#dc3545','#ffc107','#198754','#0d6efd','#6f42c1','#fd7e14'
          ]
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { position: 'right' }, title: { display: true, text: 'Platos Más Vendidos' } }
      }
    });
  }

  exportarExcel() {
    alert('Funcionalidad de exportar Excel simulada.');
  }

  filtrarFechas() {
    alert('Funcionalidad de filtrar fechas simulada.');
  }

}
