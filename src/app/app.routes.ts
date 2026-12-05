import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: 'home',
    loadComponent: () =>
      import('./home/home.page').then(m => m.HomePage)
  },

  {
    path: 'book/:id',
    loadComponent: () =>
      import('./pages/book/book.page').then(m => m.BookPage)
  },

  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  }

];