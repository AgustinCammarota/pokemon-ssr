import { PokemonImagePipe } from './pokemon-image.pipe';
import { describe, it, expect } from 'vitest';

describe('PokemonImagePipe', () => {
  it('create an instance', () => {
    const pipe = new PokemonImagePipe();
    expect(pipe).toBeTruthy();
  });
});
