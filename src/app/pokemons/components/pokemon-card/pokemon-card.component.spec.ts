import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PokemonCardComponent } from './pokemon-card.component';
import { provideRouter } from '@angular/router';
import { SimplePokemon } from '../../interfaces';

const mockPokemon: SimplePokemon = {
  id: '001',
  name: 'Pikachu',
};

describe('PokemonCardComponent', () => {
  let component: PokemonCardComponent;
  let compiled: HTMLElement;
  let fixture: ComponentFixture<PokemonCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PokemonCardComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(PokemonCardComponent);
    fixture.componentRef.setInput('pokemon', mockPokemon);

    component = fixture.componentInstance;
    compiled = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have the pokemon value', () => {
    expect(component.pokemon()).toEqual(mockPokemon);
  });

  it('should generate the pokemon img value', () => {
    expect(component.pokemonImg()).toEqual(
      `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${component.pokemon().id}.png`
    );
  });

  it('should render the correct img values', () => {
    const img = compiled.querySelector('img') as HTMLImageElement;

    expect(img.src).toEqual(
      `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${component.pokemon().id}.png`
    );
    expect(img.alt).toEqual(component.pokemon().name);
  });

  it('should render the correct h2 values', () => {
    const title = compiled.querySelector('h2') as HTMLHeadingElement;

    expect(title?.innerText).toEqual(component.pokemon().name);
  });

  it('should have the proper ng-reflect-router-link', () => {
    const container = compiled.querySelector('div') as HTMLDivElement;
    const attribute = container?.attributes.getNamedItem('ng-reflect-router-link')?.value;

    expect(attribute).toBe(`/pokemon,${component.pokemon().name}`);
  });
});
