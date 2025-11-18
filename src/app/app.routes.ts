import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  // Publico
  { path: 'home', loadComponent: () => import('./pages/home/home').then(m => m.Home) },
  { path: 'login', loadComponent: () => import('./pages/auth/login/login').then(m => m.Login) },
  { path: 'registro', loadComponent: () => import('./pages/auth/registro/registro').then(m => m.Registro) },
  { path: 'error', loadComponent: () => import('./pages/error/error').then(m => m.Error) },

  // Cliente
  { path: 'cliente/menu', loadComponent: () => import('./pages/cliente/menu/menu').then(m => m.Menu) },
  { path: 'cliente/carrito', loadComponent: () => import('./pages/cliente/carrito/carrito').then(m => m.Carrito) },
  { path: 'cliente/pedido-estado', loadComponent: () => import('./pages/cliente/pedido-estado/pedido-estado').then(m => m.PedidoEstado) },
  { path: 'cliente/perfil', loadComponent: () => import('./pages/cliente/perfil/perfil').then(m => m.Perfil) },

  // Admin
  { path: 'admin/inventario', loadComponent: () => import('./pages/admin/inventario/inventario').then(m => m.Inventario) },
  { path: 'admin/ordenes-compra', loadComponent: () => import('./pages/admin/ordenes-compra/ordenes-compra').then(m => m.OrdenesCompra) },
  { path: 'admin/pedidos', loadComponent: () => import('./pages/admin/pedidos/pedidos').then(m => m.Pedidos) },
  { path: 'admin/platos', loadComponent: () => import('./pages/admin/platos/platos').then(m => m.Platos) },
  { path: 'admin/proveedores', loadComponent: () => import('./pages/admin/proveedores/proveedores').then(m => m.Proveedores) },
  { path: 'admin/reportes', loadComponent: () => import('./pages/admin/reportes/reportes').then(m => m.Reportes) },

  // Dashboard
  { path: 'dashboard/admin', loadComponent: () => import('./pages/dashboard/admin/admin').then(m => m.Admin) },
  { path: 'dashboard/delivery', loadComponent: () => import('./pages/dashboard/delivery/delivery').then(m => m.Delivery) },
  { path: 'dashboard/jefe', loadComponent: () => import('./pages/dashboard/jefe/jefe').then(m => m.Jefe) },

  // Jefe
  { path: 'jefe/finanzas-sucursal', loadComponent: () => import('./pages/jefe/finanzas-sucursal/finanzas-sucursal').then(m => m.FinanzasSucursal) },
  { path: 'jefe/gestion-personal', loadComponent: () => import('./pages/jefe/gestion-personal/gestion-personal').then(m => m.GestionPersonal) },
  { path: 'jefe/inventario-local', loadComponent: () => import('./pages/jefe/inventario-local/inventario-local').then(m => m.InventarioLocal) },
  { path: 'jefe/metricas', loadComponent: () => import('./pages/jefe/metricas/metricas').then(m => m.Metricas) },
  { path: 'jefe/pedidos-pendientes', loadComponent: () => import('./pages/jefe/pedidos-pendientes/pedidos-pendientes').then(m => m.PedidosPendientes) },
  { path: 'jefe/reportes-global', loadComponent: () => import('./pages/jefe/reportes-global/reportes-global').then(m => m.ReportesGlobal) },

  // error
  { path: '**', redirectTo: 'error' }
];
