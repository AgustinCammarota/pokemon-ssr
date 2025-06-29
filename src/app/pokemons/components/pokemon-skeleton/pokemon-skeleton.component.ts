import { Component, input } from '@angular/core';

@Component({
  selector: 'pokemon-skeleton',
  imports: [],
  templateUrl: './pokemon-skeleton.component.html',
})
export class PokemonSkeletonComponent {
  numberSkeleton = input.required<string>();
}
