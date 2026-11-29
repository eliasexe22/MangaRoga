import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./login/login.page').then(m => m.LoginPage) // Arranca en el login
  },
  {
    path: 'tabs',
    loadComponent: () => import('./tabs/tabs.page').then(m => m.TabsPage),
    children: [
      { path: 'principal', loadComponent: () => import('./principal/principal.page').then(m => m.PrincipalPage) },
      { path: 'buscador', loadComponent: () => import('./buscador/buscador.page').then(m => m.BuscadorPage) },
      { path: 'lanzamientos', loadComponent: () => import('./lanzamientos/lanzamientos.page').then(m => m.LanzamientosPage) },
      { path: 'carrito', loadComponent: () => import('./carrito/carrito.page').then(m => m.CarritoPage) },
      { path: 'perfil', loadComponent: () => import('./perfil/perfil.page').then(m => m.PerfilPage) },
      { path: 'detalle-manga/:id', loadComponent: () => import('./detalle-manga/detalle-manga.page').then(m => m.DetalleMangaPage) },
      { path: '', redirectTo: 'principal', pathMatch: 'full' }
    ]
  },
  {
    path: '**',
    redirectTo: '' // Cualquier otra ruta va al login
  }
];