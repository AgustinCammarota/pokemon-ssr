import { RenderMode, ServerRoute } from '@angular/ssr';
import { inject } from '@angular/core';
import { PokemonsService } from './pokemons/services/pokemons.service';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'about',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'pricing',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'contact',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'pokemons/page/:page',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      const TOTAL_POKEMON = 5;
      return Array.from({ length: TOTAL_POKEMON }).map((_, i) => ({
        page: String(i + 1),
      }));
    },
  },
  {
    path: 'pokemon/:name',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      const dataService = inject(PokemonsService);
      const pokemonNames = await dataService.loadPokemons();
      return pokemonNames.map((name) => ({ name }));
    },
  },
  {
    path: '**',
    renderMode: RenderMode.Server,
  },
];
