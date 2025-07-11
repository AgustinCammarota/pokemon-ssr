import { Component, computed, inject, resource } from '@angular/core';
import { PokemonsService } from '@pokemons/services/pokemons.service';
import { SimpleBerry } from '@pokemons/interfaces';
import { PokemonListComponent } from '@pokemons/components/pokemon-list/pokemon-list.component';
import { PokemonErrorComponent } from '@pokemons/components/pokemon-error/pokemon-error.component';
import { PokemonSkeletonComponent } from '@pokemons/components/pokemon-skeleton/pokemon-skeleton.component';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  imports: [PokemonListComponent, PokemonErrorComponent, PokemonSkeletonComponent, TranslatePipe],
  templateUrl: './berries-page.component.html',
})
export default class BerriesPageComponent {
  private pokemonService = inject(PokemonsService);
  private berryResource = resource({
    loader: (): Promise<SimpleBerry[]> => this.pokemonService.loadBerries(),
  });

  public berries = computed(() => this.berryResource.value());
  public hasResponse = computed(() => this.berryResource.status() === 'resolved');
}
