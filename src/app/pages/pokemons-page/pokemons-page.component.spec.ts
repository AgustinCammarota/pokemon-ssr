import { ComponentFixture, TestBed } from '@angular/core/testing';

import PokemonsPageComponent from './pokemons-page.component';
import { PokemonsService } from '@pokemons/services/pokemons.service';
import { provideRouter } from '@angular/router';
import { SimplePokemon } from '@pokemons/interfaces';

const mockPokemons: SimplePokemon[] = [
  {
    id: '1',
    name: 'bulbasaur',
  },
  {
    id: '2',
    name: 'ivysaur',
  },
];

describe('PokemonsPageComponent', () => {
  let component: PokemonsPageComponent;
  let fixture: ComponentFixture<PokemonsPageComponent>;
  let mockPokemonService: jasmine.SpyObj<PokemonsService>;

  beforeEach(async () => {
    mockPokemonService = jasmine.createSpyObj('PokemonService', ['loadPage']);

    await TestBed.configureTestingModule({
      imports: [PokemonsPageComponent],
      providers: [
        provideRouter([]), { provide: PokemonsService, useValue: mockPokemonService }],
    }).compileComponents();

    fixture = TestBed.createComponent(PokemonsPageComponent);
    component = fixture.componentInstance;
    mockPokemonService.loadPage.and.returnValue(new Promise(resolve => resolve(mockPokemons)));
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
