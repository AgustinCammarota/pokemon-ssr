import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PokemonErrorComponent } from './pokemon-error.component';
import { provideTranslateService } from '@ngx-translate/core';
import { describe, beforeEach, it, expect } from 'vitest';
import { provideZonelessChangeDetection } from '@angular/core';

describe('PokemonErrorComponent', () => {
  let component: PokemonErrorComponent;
  let fixture: ComponentFixture<PokemonErrorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PokemonErrorComponent],
      providers: [
        provideZonelessChangeDetection(),
        provideTranslateService({ defaultLanguage: 'en' }),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(PokemonErrorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
