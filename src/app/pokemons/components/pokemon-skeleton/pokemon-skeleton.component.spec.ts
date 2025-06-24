import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PokemonSkeletonComponent } from './pokemon-skeleton.component';
import { provideTranslateService } from '@ngx-translate/core';

describe('PokemonSkeletonComponent', () => {
  let component: PokemonSkeletonComponent;
  let fixture: ComponentFixture<PokemonSkeletonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [provideTranslateService({ defaultLanguage: 'en' })],
      imports: [PokemonSkeletonComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PokemonSkeletonComponent);
    fixture.componentRef.setInput('numberSkeleton', '12112');
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
