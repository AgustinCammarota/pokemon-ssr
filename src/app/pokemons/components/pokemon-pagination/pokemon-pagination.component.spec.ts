import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PokemonPaginationComponent } from './pokemon-pagination.component';
import { provideTranslateService } from '@ngx-translate/core';
import { provideRouter } from '@angular/router';
import { describe, beforeEach, it, expect } from 'vitest';
import { provideZonelessChangeDetection } from '@angular/core';

describe('PokemonPaginationComponent', () => {
  let component: PokemonPaginationComponent;
  let fixture: ComponentFixture<PokemonPaginationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PokemonPaginationComponent],
      providers: [
        provideZonelessChangeDetection(),
        provideTranslateService({ defaultLanguage: 'en' }),
        provideRouter([]),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(PokemonPaginationComponent);
    fixture.componentRef.setInput('currentPage', 1);

    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
