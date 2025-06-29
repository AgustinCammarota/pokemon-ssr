import { Pipe, PipeTransform } from '@angular/core';
import { SimplePokemon } from '@pokemons/interfaces';

@Pipe({
  name: 'pokemonFilter',
})
export class PokemonFilterPipe implements PipeTransform {
  transform(pokemons: SimplePokemon[] | undefined, querySearch: string | null): SimplePokemon[] {
    if (!pokemons?.length) return [];
    if (!querySearch) return pokemons;

    return pokemons.filter((pokemon) =>
      pokemon.name.toLowerCase().includes(querySearch.toLowerCase())
    );
  }
}
