import { ComponentFixture, DeferBlockState, TestBed } from '@angular/core/testing';

import PokemonsPageComponent from './pokemons-page.component';
import { PokemonsService } from '@pokemons/services/pokemons.service';
import { provideRouter } from '@angular/router';
import { SimplePokemon } from '@pokemons/interfaces';
import { provideTranslateService } from '@ngx-translate/core';
import { provideTanStackQuery, QueryClient } from '@tanstack/angular-query-experimental';
import { describe, beforeEach, it, expect, vi } from 'vitest';
import { provideZonelessChangeDetection } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideClientHydration, withIncrementalHydration } from '@angular/platform-browser';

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
  let service: PokemonsService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PokemonsPageComponent],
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
        provideRouter([]),
        provideHttpClient(),
        provideClientHydration(withIncrementalHydration()),
        provideTranslateService({ defaultLanguage: 'en' }),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(PokemonsPageComponent);
    service = TestBed.inject(PokemonsService);
    component = fixture.componentInstance;
    vi.spyOn(service, 'loadPage').mockReturnValue(new Promise((resolve) => resolve(mockPokemons)));
    const deferBlockFixture = (await fixture.getDeferBlocks())[0];
    await deferBlockFixture.render(DeferBlockState.Complete);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
