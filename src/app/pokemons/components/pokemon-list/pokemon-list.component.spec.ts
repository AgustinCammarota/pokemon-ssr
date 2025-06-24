import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PokemonListComponent } from './pokemon-list.component';
import { SimplePokemon } from '../../interfaces';
import { provideRouter } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';

const mockPokemons: SimplePokemon[] = [
  {
    id: '001',
    name: 'Pikachu',
  },
  {
    id: '002',
    name: 'Raychu',
  },
];

describe('PokemonListComponent', () => {
  let component: PokemonListComponent;
  let fixture: ComponentFixture<PokemonListComponent>;
  let compiled: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PokemonListComponent],
      providers: [provideRouter([]), provideTranslateService({ defaultLanguage: 'en' })],
    }).compileComponents();

    fixture = TestBed.createComponent(PokemonListComponent);
    fixture.componentRef.setInput('pokemons', mockPokemons);

    compiled = fixture.nativeElement;
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the pokemon list', () => {
    const pokemonCard = compiled.querySelectorAll('pokemon-card');
    expect(pokemonCard.length).toBe(2);
  });

  it('should render empty message when pokemons is empty', () => {
    fixture.componentRef.setInput('pokemons', []);
    fixture.detectChanges();

    const container = compiled.querySelector('#empty') as HTMLDivElement;
    expect(container.innerText).toContain('No hay pokemons');
  });
});
