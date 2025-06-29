import { Pipe, PipeTransform } from '@angular/core';
import { environment } from '@environments/environment';

@Pipe({
  name: 'pokemonImage',
})
export class PokemonImagePipe implements PipeTransform {
  transform(pokemonId: string): string {
    return `${environment.pokeImgApi}/${pokemonId}.png`;
  }
}
