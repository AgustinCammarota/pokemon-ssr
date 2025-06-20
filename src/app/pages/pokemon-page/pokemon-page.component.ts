import { Component, computed, effect, inject, input } from '@angular/core';
import { Pokemon } from '../../pokemons/interfaces';
import { Router } from '@angular/router';
import { PokemonsService } from '../../pokemons/services/pokemons.service';
import { Meta, Title } from '@angular/platform-browser';
import { injectQuery } from '@tanstack/angular-query-experimental';

@Component({
  selector: 'app-pokemon-page',
  imports: [],
  templateUrl: './pokemon-page.component.html',
  styleUrl: './pokemon-page.component.css',
})
export default class PokemonPageComponent {
  public pokemonName = input.required<string>();
  public readonly pokemon = computed<Pokemon | undefined>(() => this.pokemonQuery.data());
  public readonly isLoading = computed(() => this.pokemonQuery.isLoading());
  public readonly isError = computed(() => this.pokemonQuery.isError());

  private router = inject(Router);
  private pokemonService = inject(PokemonsService);
  private title = inject(Title);
  private meta = inject(Meta);
  private readonly pokemonQuery = injectQuery(() => ({
    queryKey: ['pokemon', this.pokemonName()],
    queryFn: () => this.pokemonService.loadPokemon(this.pokemonName()),
    enabled: this.pokemonName() !== null,
  }));

  paramValidationEffect = effect(() => {
    if (!this.pokemonName()) {
      this.router.navigate(['/pokemons']);
    }
  });

  pokemonValidationEffect = effect(() => {
    if (this.pokemonQuery.isSuccess() && !this.pokemon()) {
      this.router.navigate(['/pokemons']);
    }

    const id = this.pokemon()?.id;
    const name = this.pokemon()?.name;
    const title = `#${id} - ${name}`;
    const description = `Nombre del Pokemon ${name}`;

    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ name: 'og:title', content: title });
    this.meta.updateTag({ name: 'og:description', content: description });
    this.meta.updateTag({
      name: 'og:image',
      content: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
    });
  });
}
