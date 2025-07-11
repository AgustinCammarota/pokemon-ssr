import { Routes } from '@angular/router';
import { formGuard } from './guards/form.guard';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: 'pokemons/page/:page',
    loadComponent: () => import('./pages/pokemons-page/pokemons-page.component'),
  },
  {
    path: 'pokemon/:name',
    loadComponent: () => import('./pages/pokemon-page/pokemon-page.component'),
  },
  {
    path: 'berries',
    title: 'Berries',
    loadComponent: () => import('./pages/berries-page/berries-page.component'),
    canActivate: [authGuard],
  },
  {
    path: 'form',
    title: 'Form',
    loadComponent: () => import('./pages/form-page/form-page.component'),
    canDeactivate: [formGuard],
  },
  {
    path: '',
    redirectTo: 'pokemons/page/1',
    pathMatch: 'full',
  },
  {
    path: '**',
    redirectTo: 'pokemons/page/1',
  },
];
