import { Component, computed, effect, inject } from '@angular/core';
import { PokemonListComponent } from '@pokemons/components/pokemon-list/pokemon-list.component';
import { PokemonsService } from '@pokemons/services/pokemons.service';
import { SimplePokemon } from '@pokemons/interfaces';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { Title } from '@angular/platform-browser';
import { PokemonSkeletonComponent } from '@pokemons/components/pokemon-skeleton/pokemon-skeleton.component';
import { injectQuery, keepPreviousData } from '@tanstack/angular-query-experimental';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-pokemons-page',
  imports: [PokemonListComponent, PokemonSkeletonComponent, RouterLink, TranslatePipe],
  templateUrl: './pokemons-page.component.html',
})
export default class PokemonsPageComponent {
  private translateService = inject(TranslateService);
  private pokemonService = inject(PokemonsService);
  private route = inject(ActivatedRoute);
  private title = inject(Title);

  public readonly pokemons = computed<SimplePokemon[] | undefined>(() => this.pokemonsQuery.data());
  public readonly isLoading = computed(() => this.pokemonsQuery.isLoading());
  public readonly isSuccess = computed(() => this.pokemonsQuery.isSuccess());
  public readonly currentPage = toSignal<number>(
    this.route.params.pipe(
      map((params) => params['page'] ?? '1'),
      map((page) => Number(page)),
      map((page) => Math.max(1, page))
    )
  );

  private readonly pokemonsQuery = injectQuery(() => ({
    queryKey: ['pokemons', this.currentPage()],
    queryFn: () => this.pokemonService.loadPage(this.currentPage()!),
    enabled: this.currentPage() !== null,
    placeholderData: keepPreviousData,
  }));

  constructor() {
    effect(() => {
      this.title.setTitle(
        `${this.translateService.instant('pokemons.meta.title')} ${this.currentPage()}`
      );
    });
  }
}
