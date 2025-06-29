import { ComponentFixture, DeferBlockState, TestBed } from '@angular/core/testing';

import PokemonPageComponent from './pokemon-page.component';
import { provideRouter } from '@angular/router';
import { PokemonsService } from '@pokemons/services/pokemons.service';
import { Pokemon } from '@pokemons/interfaces';
import { provideTranslateService } from '@ngx-translate/core';
import { provideTanStackQuery, QueryClient } from '@tanstack/angular-query-experimental';
import { describe, beforeEach, it, expect, vi } from 'vitest';
import { Component, provideZonelessChangeDetection } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideClientHydration, withIncrementalHydration } from '@angular/platform-browser';

const mockPokemon = {
  id: 1,
  name: 'bulbasaur',
};

@Component({ template: '' })
class DummyComponent {}

describe('PokemonPageComponent', () => {
  let component: PokemonPageComponent;
  let fixture: ComponentFixture<PokemonPageComponent>;
  let service: PokemonsService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PokemonPageComponent],
      providers: [
        provideZonelessChangeDetection(),
        provideTanStackQuery(
          new QueryClient({
            defaultOptions: {
              queries: {
                gcTime: 1000 * 60 * 60 * 24,
              },
            },
          })
        ),
        provideHttpClient(),
        provideClientHydration(withIncrementalHydration()),
        provideRouter([{ path: 'pokemons', component: DummyComponent }]),
        provideTranslateService({ defaultLanguage: 'en' }),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(PokemonPageComponent);
    service = TestBed.inject(PokemonsService);
    component = fixture.componentInstance;
    vi.spyOn(service, 'loadPokemon').mockReturnValue(
      new Promise((resolve) => resolve(mockPokemon as Pokemon))
    );
    const deferBlockFixture = (await fixture.getDeferBlocks())[0];
    await deferBlockFixture.render(DeferBlockState.Complete);

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
