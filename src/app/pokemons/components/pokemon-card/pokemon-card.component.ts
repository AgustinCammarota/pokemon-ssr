import { Component, input } from '@angular/core';
import { SimplePokemon } from '../../interfaces';
import { RouterLink } from '@angular/router';
import { NgOptimizedImage } from '@angular/common';
import { PokemonImagePipe } from '@pipes/pokemon-image.pipe';

@Component({
  host: {
    '[class]': '"scale-100 hover:scale-110 transition-transform"',
    '[id]': 'pokemon().name',
  },
  selector: 'pokemon-card',
  imports: [RouterLink, NgOptimizedImage, PokemonImagePipe],
  templateUrl: './pokemon-card.component.html',
})
export class PokemonCardComponent {
  public pokemon = input.required<SimplePokemon>();
}
