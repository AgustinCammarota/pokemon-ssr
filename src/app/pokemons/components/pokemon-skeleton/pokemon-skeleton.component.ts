import { Component, input, InputSignal } from '@angular/core';

@Component({
  selector: 'pokemon-skeleton',
  imports: [],
  templateUrl: './pokemon-skeleton.component.html',
  styleUrl: './pokemon-skeleton.component.css',
})
export class PokemonSkeletonComponent {
  numberSkeleton: InputSignal<string> = input.required();
}
