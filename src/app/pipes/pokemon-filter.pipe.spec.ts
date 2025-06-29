import { PokemonFilterPipe } from './pokemon-filter.pipe';
import { describe, it, expect } from 'vitest';

describe('PokemonFilterPipe', () => {
  it('create an instance', () => {
    const pipe = new PokemonFilterPipe();
    expect(pipe).toBeTruthy();
  });
});
