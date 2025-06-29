import { Component, signal } from '@angular/core';
import { SimplePokemon } from '@pokemons/interfaces';
import { TranslatePipe } from '@ngx-translate/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'pokemon-filters',
  imports: [TranslatePipe, ReactiveFormsModule],
  templateUrl: './pokemon-filters.component.html',
})
export class PokemonFiltersComponent {
  public sortBy = signal<keyof SimplePokemon | null>(null);
  public searchQuery = signal<string | null>('');
  public inputSearch = new FormControl('');
}
