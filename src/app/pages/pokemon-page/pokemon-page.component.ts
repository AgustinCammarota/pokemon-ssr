import { Component, computed, effect, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PokemonsService } from '@pokemons/services/pokemons.service';
import { Meta, Title } from '@angular/platform-browser';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { TranslateService } from '@ngx-translate/core';
import { Location } from '@angular/common';
import { PokemonImagePipe } from '@pipes/pokemon-image.pipe';
import { HttpResourceRef } from '@angular/common/http';
import { Pokemon } from '@pokemons/interfaces';
import { PokemonErrorComponent } from '@pokemons/components/pokemon-error/pokemon-error.component';
import { PokemonSkeletonComponent } from '@pokemons/components/pokemon-skeleton/pokemon-skeleton.component';
import { PokemonDetailComponent } from '@pokemons/components/pokemon-detail/pokemon-detail.component';

@Component({
  selector: 'app-pokemon-page',
  imports: [PokemonErrorComponent, PokemonSkeletonComponent, PokemonDetailComponent],
  templateUrl: './pokemon-page.component.html',
})
export default class PokemonPageComponent {
  private translateService = inject(TranslateService);
  private activatedRoute = inject(ActivatedRoute);
  private pokemonService = inject(PokemonsService);
  private location = inject(Location);
  private router = inject(Router);
  private title = inject(Title);
  private meta = inject(Meta);
  // private pokemonResource = resource({
  //   params: () => (this.pokemonName()),
  //   loader: ({params}): Promise<Pokemon> => this.pokemonService.loadPokemon(params),
  // });
  public pokemonName = toSignal(this.activatedRoute.params.pipe(map((params) => params['name'])));
  public pokemonResource: HttpResourceRef<Pokemon | undefined> = this.pokemonService.loadPokemonRs(
    this.pokemonName()
  );
  public pokemon = computed(() => this.pokemonResource.value());

  constructor() {
    effect(() => {
      if (!this.pokemonName()) {
        this.router.navigate(['/pokemons']);
      }
    });

    effect(() => {
      if (!this.pokemonResource.hasValue() && this.pokemonResource.status() === 'resolved') {
        this.router.navigate(['/pokemons']);
      }

      const id = this.pokemon()?.id;
      const name = this.pokemon()?.name;
      const title = `#${id} - ${name}`;
      const description = `${this.translateService.instant('pokemon.meta.title')} - ${name}`;
      const pipe = new PokemonImagePipe();

      this.title.setTitle(title);
      this.meta.updateTag({ name: 'description', content: description });
      this.meta.updateTag({ name: 'og:title', content: title });
      this.meta.updateTag({ name: 'og:description', content: description });
      this.meta.updateTag({
        name: 'og:image',
        content: pipe.transform(id?.toString() ?? ''),
      });
    });
  }

  public goBack(): void {
    this.location.back();
  }
}
