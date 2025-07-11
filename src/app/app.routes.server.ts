import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'pokemons/page/:page',
    renderMode: RenderMode.Server,
  },
  {
    path: 'pokemon/:name',
    renderMode: RenderMode.Server,
  },
  {
    path: 'berries',
    renderMode: RenderMode.Server,
  },
  {
    path: 'form',
    renderMode: RenderMode.Prerender,
  },
  {
    path: '',
    renderMode: RenderMode.Server,
  },
  {
    path: '**',
    renderMode: RenderMode.Server,
  },
];
