import { Pipe, PipeTransform } from '@angular/core';
import { SimplePokemon } from '@pokemons/interfaces';

@Pipe({
  name: 'pokemonSort',
})
export class PokemonSortPipe implements PipeTransform {
  transform(
    pokemons: SimplePokemon[] | undefined,
    sortBy: keyof SimplePokemon | null
  ): SimplePokemon[] {
    if (!pokemons?.length) return [];

    if (sortBy === 'name') {
      return pokemons.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'id') {
      return pokemons.sort((a, b) => a.id.localeCompare(b.id));
    } else {
      return pokemons;
    }
  }
}
