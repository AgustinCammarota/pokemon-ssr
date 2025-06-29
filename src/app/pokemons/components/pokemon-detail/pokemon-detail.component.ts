import { Component, input, output } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';
import { Pokemon } from '@pokemons/interfaces';

@Component({
  selector: 'pokemon-detail',
  imports: [NgOptimizedImage, TranslatePipe],
  templateUrl: './pokemon-detail.component.html',
})
export class PokemonDetailComponent {
  public pokemon = input.required<Pokemon>();
  protected clickHeader = output<boolean>();
}
