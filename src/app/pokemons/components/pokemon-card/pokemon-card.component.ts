import { Component, computed, input } from '@angular/core';
import { SimplePokemon } from '../../interfaces';
import { RouterLink } from '@angular/router';
import { environment } from '@environments/environment';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'pokemon-card',
  imports: [RouterLink, NgOptimizedImage],
  templateUrl: './pokemon-card.component.html',
})
export class PokemonCardComponent {
  public pokemon = input.required<SimplePokemon>();
  public readonly pokemonImg = computed<string>(() => {
    return `${environment.pokeImgApi}/${this.pokemon().id}.png`;
  });
}
