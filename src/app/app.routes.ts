import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'products/all', pathMatch: 'full' },
  {
    path: 'products/:category',
    loadComponent: () => import('./pages/products-grid/products-grid').then((m) => m.ProductsGrid),
  },
  {
    path: 'favorites',
    loadComponent: () => import('./pages/favourites/favourites').then((m) => m.Favourites),
  },
  {
    path: 'product/:productId',
    loadComponent: () =>
      import('./pages/product-details/product-details').then((m) => m.ProductDetails),
  },
  { path: '**', redirectTo: 'products/all' },
];
