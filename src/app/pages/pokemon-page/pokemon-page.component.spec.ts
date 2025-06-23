import { ComponentFixture, TestBed } from '@angular/core/testing';

import PokemonPageComponent from './pokemon-page.component';
import { provideRouter } from '@angular/router';
import { PokemonsService } from '../../pokemons/services/pokemons.service';
import { Pokemon } from '../../pokemons/interfaces';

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
      providers: [provideRouter([]), { provide: PokemonsService, useValue: mockPokemonService }],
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
