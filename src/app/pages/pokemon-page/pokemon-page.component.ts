import { Component, computed, effect, inject } from '@angular/core';
import { Pokemon } from '@pokemons/interfaces';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PokemonsService } from '@pokemons/services/pokemons.service';
import { Meta, Title } from '@angular/platform-browser';
import { injectQuery } from '@tanstack/angular-query-experimental';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { environment } from '@environments/environment';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-pokemon-page',
  imports: [TranslatePipe, RouterLink, NgOptimizedImage],
  templateUrl: './pokemon-page.component.html',
})
export default class PokemonPageComponent {
  private translateService = inject(TranslateService);
  private activatedRoute = inject(ActivatedRoute);
  private pokemonService = inject(PokemonsService);
  private router = inject(Router);
  private title = inject(Title);
  private meta = inject(Meta);
  private readonly pokemonQuery = injectQuery(() => ({
    queryKey: ['pokemon', this.pokemonName()],
    queryFn: () => this.pokemonService.loadPokemon(this.pokemonName()),
    enabled: Boolean(this.pokemonName()),
  }));

  public pokemonName = toSignal(this.activatedRoute.params.pipe(map((params) => params['name'])));
  public readonly pokemon = computed<Pokemon | undefined>(() => this.pokemonQuery.data());
  public readonly isLoading = computed(() => this.pokemonQuery.isLoading());
  public readonly isError = computed(() => this.pokemonQuery.isError());

  constructor() {
    effect(() => {
      if (!this.pokemonName()) {
        this.router.navigate(['/pokemons']);
      }
    });

    effect(() => {
      if (this.pokemonQuery.isSuccess() && !this.pokemon()) {
        this.router.navigate(['/pokemons']);
      }

      const id = this.pokemon()?.id;
      const name = this.pokemon()?.name;
      const title = `#${id} - ${name}`;
      const description = `${this.translateService.instant('pokemon.meta.title')} - ${name}`;

      this.title.setTitle(title);
      this.meta.updateTag({ name: 'description', content: description });
      this.meta.updateTag({ name: 'og:title', content: title });
      this.meta.updateTag({ name: 'og:description', content: description });
      this.meta.updateTag({
        name: 'og:image',
        content: `${environment.pokeImgApi}/${id}.png`,
      });
    });
  }
}
