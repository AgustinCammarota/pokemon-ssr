import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PokemonCardComponent } from './pokemon-card.component';
import { provideRouter } from '@angular/router';
import { SimplePokemon } from '../../interfaces';
import { provideTranslateService } from '@ngx-translate/core';
import { provideTanStackQuery, QueryClient } from '@tanstack/angular-query-experimental';
import { describe, beforeEach, it, expect } from 'vitest';
import { DebugElement, provideZonelessChangeDetection } from '@angular/core';
import { By } from '@angular/platform-browser';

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
      providers: [
        provideZonelessChangeDetection(),
        provideRouter([]),
        provideTranslateService({ defaultLanguage: 'en' }),
        provideTanStackQuery(
          new QueryClient({
            defaultOptions: {
              queries: {
                gcTime: 1000 * 60 * 60 * 24,
              },
            },
          })
        ),
      ],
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

  it('should render the correct img values', () => {
    const img = compiled.querySelector('img') as HTMLImageElement;

    expect(img.src).toEqual(
      `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${component.pokemon().id}.png`
    );
    expect(img.alt).toEqual(component.pokemon().name);
  });

  it('should render the correct h2 values', () => {
    const title: DebugElement = fixture.debugElement.query(By.css('h2'));

    expect(title.nativeElement.textContent.trim()).toEqual(component.pokemon().name);
  });
});
