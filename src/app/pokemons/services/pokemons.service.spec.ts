import { TestBed } from '@angular/core/testing';

import { PokemonsService } from './pokemons.service';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { Pokemon, PokemonApiResponseInterface, SimplePokemon } from '../interfaces';
import { catchError, defer } from 'rxjs';
import { provideTranslateService } from '@ngx-translate/core';
import { describe, beforeEach, it, expect, afterEach } from 'vitest';
import { provideZonelessChangeDetection } from '@angular/core';

const mockResponse: PokemonApiResponseInterface = {
  count: 1302,
  next: 'https://pokeapi.co/api/v2/pokemon/?offset=20&limit=20',
  previous: '1',
  results: [
    {
      name: 'bulbasaur',
      url: 'https://pokeapi.co/api/v2/pokemon/1/',
    },
    {
      name: 'ivysaur',
      url: 'https://pokeapi.co/api/v2/pokemon/2/',
    },
  ],
};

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

const mockPokemon = {
  id: '1',
  name: 'bulbasaur',
};

describe('PokemonsService', () => {
  let service: PokemonsService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideZonelessChangeDetection(),
        provideTranslateService({ defaultLanguage: 'en' }),
      ],
    });
    service = TestBed.inject(PokemonsService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should load a page of SimplePokemons', () => {
    const observable$ = defer(() => service.loadPage(1));

    observable$.subscribe((pokemons) => {
      expect(pokemons).toEqual(mockPokemons);
    });

    const request = httpMock.expectOne('https://pokeapi.co/api/v2/pokemon?offset=0&limit=20');

    expect(request.request.method).toBe('GET');

    request.flush(mockResponse);
  });

  it('should load a page 5 of SimplePokemons', () => {
    const observable$ = defer(() => service.loadPage(5));

    observable$.subscribe((pokemons) => {
      expect(pokemons).toEqual(mockPokemons);
    });

    const request = httpMock.expectOne('https://pokeapi.co/api/v2/pokemon?offset=80&limit=20');

    expect(request.request.method).toBe('GET');

    request.flush(mockResponse);
  });

  it('should load a pokemon by id', () => {
    const observable$ = defer(() => service.loadPokemon('1'));

    observable$.subscribe((pokemon) => {
      expect(pokemon).toEqual(mockPokemon as unknown as Pokemon);
    });

    const request = httpMock.expectOne('https://pokeapi.co/api/v2/pokemon/1');

    expect(request.request.method).toBe('GET');

    request.flush(mockPokemon);
  });

  it('should load a pokemons', () => {
    const pokemonsNames = mockPokemons.map((pokemons) => pokemons.name);

    const observable$ = defer(() => service.loadPokemons());

    observable$.subscribe((pokemons) => {
      expect(pokemons).toEqual(pokemonsNames);
    });

    const request = httpMock.expectOne('https://pokeapi.co/api/v2/pokemon/?limit=5');

    expect(request.request.method).toBe('GET');

    request.flush(mockResponse);
  });

  it('should load a pokemons - case not found', () => {
    const observable$ = defer(() => service.loadPokemons());

    observable$
      .pipe(
        catchError((error) => {
          expect(error.message).not.toBe('Error');
          return [];
        })
      )
      .subscribe();

    const request = httpMock.expectOne('https://pokeapi.co/api/v2/pokemon/?limit=5');

    expect(request.request.method).toBe('GET');

    request.flush('Pokemon not found', {
      status: 404,
      statusText: 'Not Found',
    });
  });
});
