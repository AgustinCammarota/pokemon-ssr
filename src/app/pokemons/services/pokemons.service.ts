import { inject, Injectable } from '@angular/core';
import { HttpClient, httpResource, HttpResourceRef } from '@angular/common/http';
import { lastValueFrom, map } from 'rxjs';
import {
  Pokemon,
  PokemonApiResponse,
  SimplePokemon,
  BerryApiResponse,
  SimpleBerry,
} from '../interfaces';
import { environment } from '@environments/environment';

@Injectable({
  providedIn: 'root',
})
export class PokemonsService {
  private http: HttpClient = inject(HttpClient);

  public loadPage(page: number): Promise<SimplePokemon[]> {
    if (page !== 0) {
      --page;
    }

    page = Math.max(0, page);

    return lastValueFrom(
      this.http
        .get<PokemonApiResponse>(`${environment.pokeApi}/pokemon?offset=${page * 20}&limit=20`)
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

  public loadBerries(): Promise<SimpleBerry[]> {
    return lastValueFrom(
      this.http.get<BerryApiResponse>(`${environment.pokeApi}/berry/?limit=5`).pipe(
        map((data: BerryApiResponse) => {
          const simpleBerry: SimpleBerry[] = data.results.map((result) => ({
            id: result.url.split('/').at(-2) ?? '',
            name: result.name,
          }));
          return simpleBerry;
        })
      )
    );
  }

  public loadPokemonRs(name: string): HttpResourceRef<Pokemon | undefined> {
    return httpResource<Pokemon | undefined>(
      () => ({
        url: `${environment.pokeApi}/pokemon/${name}`,
        method: 'GET',
        transferCache: true,
        reportProgress: true,
      }),
      { defaultValue: undefined }
    );
  }
}
