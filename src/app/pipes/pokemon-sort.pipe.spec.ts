import { PokemonSortPipe } from './pokemon-sort.pipe';
import { describe, it, expect } from 'vitest';

describe('PokemonSortPipe', () => {
  it('create an instance', () => {
    const pipe = new PokemonSortPipe();
    expect(pipe).toBeTruthy();
  });
});
