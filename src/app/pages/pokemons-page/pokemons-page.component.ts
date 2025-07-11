import { Component, computed, effect, inject, viewChild } from '@angular/core';
import { map } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { Title } from '@angular/platform-browser';
import { injectQuery, keepPreviousData } from '@tanstack/angular-query-experimental';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { PokemonSkeletonComponent } from '@pokemons/components/pokemon-skeleton/pokemon-skeleton.component';
import { PokemonSortPipe } from '@pipes/pokemon-sort.pipe';
import { PokemonFilterPipe } from '@pipes/pokemon-filter.pipe';
import { PokemonFiltersComponent } from '@pokemons/components/pokemon-filters/pokemon-filters.component';
import { PokemonPaginationComponent } from '@pokemons/components/pokemon-pagination/pokemon-pagination.component';
import { PokemonListComponent } from '@pokemons/components/pokemon-list/pokemon-list.component';
import { PokemonsService } from '@pokemons/services/pokemons.service';
import { SimplePokemon } from '@pokemons/interfaces';
import { PokemonErrorComponent } from '@pokemons/components/pokemon-error/pokemon-error.component';

@Component({
  selector: 'app-pokemons-page',
  imports: [
    PokemonListComponent,
    PokemonSkeletonComponent,
    TranslatePipe,
    PokemonSortPipe,
    PokemonFilterPipe,
    PokemonFiltersComponent,
    PokemonPaginationComponent,
    PokemonErrorComponent,
  ],
  templateUrl: './pokemons-page.component.html',
})
export default class PokemonsPageComponent {
  private translateService = inject(TranslateService);
  private pokemonService = inject(PokemonsService);
  private route = inject(ActivatedRoute);
  private title = inject(Title);
  private readonly pokemonsQuery = injectQuery(() => ({
    queryKey: ['pokemons', this.currentPage()],
    queryFn: () => this.pokemonService.loadPage(this.currentPage()!),
    enabled: this.currentPage() !== null,
    placeholderData: keepPreviousData,
  }));

  public pokemonFiltersComponent = viewChild.required<PokemonFiltersComponent>('pokemonFilters');
  public readonly pokemons = computed<SimplePokemon[] | undefined>(() => this.pokemonsQuery.data());
  public readonly isSuccess = computed(() => this.pokemonsQuery.status() === 'success');
  public readonly isError = computed(() => this.pokemonsQuery.isError());
  public readonly currentPage = toSignal<number>(
    this.route.params.pipe(
      map((params) => params['page'] ?? '1'),
      map((page) => Number(page)),
      map((page) => Math.max(1, page))
    )
  );

  constructor() {
    effect(() => {
      this.title.setTitle(
        `${this.translateService.instant('pokemons.meta.title')} ${this.currentPage()}`
      );
    });
  }

  public reset(): void {
    this.pokemonFiltersComponent().sortBy.set(null);
    this.pokemonFiltersComponent().searchQuery.set('');
    this.pokemonFiltersComponent().inputSearch.reset();
  }
}
