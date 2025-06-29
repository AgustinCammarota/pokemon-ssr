import { Component, input } from '@angular/core';
import { SimplePokemon } from '../../interfaces';
import { RouterLink } from '@angular/router';
import { NgOptimizedImage } from '@angular/common';
import { PokemonImagePipe } from '@pipes/pokemon-image.pipe';

@Component({
  selector: 'pokemon-card',
  imports: [RouterLink, NgOptimizedImage, PokemonImagePipe],
  templateUrl: './pokemon-card.component.html',
})
export class PokemonCardComponent {
  public pokemon = input.required<SimplePokemon>();
}
