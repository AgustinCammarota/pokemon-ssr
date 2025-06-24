import { ComponentFixture, TestBed } from '@angular/core/testing';

import PokemonPageComponent from './pokemon-page.component';
import { provideRouter } from '@angular/router';
import { PokemonsService } from '@pokemons/services/pokemons.service';
import { Pokemon } from '@pokemons/interfaces';
import { provideTranslateService } from '@ngx-translate/core';
import { provideTanStackQuery, QueryClient } from '@tanstack/angular-query-experimental';

const mockPokemon = {
  id: 1,
  name: 'bulbasaur',
};

describe('PokemonPageComponent', () => {
  let component: PokemonPageComponent;
  let fixture: ComponentFixture<PokemonPageComponent>;
  let mockPokemonService: jasmine.SpyObj<PokemonsService>;

  beforeEach(async () => {
    mockPokemonService = jasmine.createSpyObj('PokemonService', ['loadPokemon']);
    await TestBed.configureTestingModule({
      imports: [PokemonPageComponent],
      providers: [
        provideTanStackQuery(
          new QueryClient({
            defaultOptions: {
              queries: {
                gcTime: 1000 * 60 * 60 * 24,
              },
            },
          })
        ),
        provideRouter([]),
        provideTranslateService({ defaultLanguage: 'en' }),
        { provide: PokemonsService, useValue: mockPokemonService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(PokemonPageComponent);
    component = fixture.componentInstance;
    mockPokemonService.loadPokemon.and.returnValue(
      new Promise((resolve) => resolve(mockPokemon as Pokemon))
    );
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
