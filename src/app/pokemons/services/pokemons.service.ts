import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, lastValueFrom, map, throwError } from 'rxjs';
import { Pokemon, PokemonApiResponse, SimplePokemon } from '../interfaces';

@Injectable({
  providedIn: 'root',
})
export class PokemonsService {
  private http = inject(HttpClient);

  public loadPage(page: number): Promise<SimplePokemon[]> {
    if (page !== 0) {
      --page;
    }

    page = Math.max(0, page);

    return lastValueFrom(
      this.http
        .get<PokemonApiResponse>(`https://pokeapi.co/api/v2/pokemon?offset=${page * 20}&limit=20`)
        .pipe(
          map((data: PokemonApiResponse) => {
            const simplePokemons: SimplePokemon[] = data.results.map((result) => ({
              id: result.url.split('/').at(-2) ?? '',
              name: result.name,
            }));
            return simplePokemons;
          })
        )
    );
  }

  public loadPokemons(): Promise<string[]> {
    return lastValueFrom(
      this.http
        .get<PokemonApiResponse>('https://pokeapi.co/api/v2/pokemon/?limit=5')
        .pipe(map((data) => data.results.map((result) => result.name)))
    );
  }

  public loadPokemon(name: string): Promise<Pokemon> {
    return lastValueFrom(
      this.http.get<Pokemon>(`https://pokeapi.co/api/v2/pokemon/${name}`).pipe(
        catchError(() => {
          return throwError(() => new Error('Error'));
        })
      )
    );
  }
}
