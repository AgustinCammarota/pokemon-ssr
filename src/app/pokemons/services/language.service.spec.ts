import { TestBed } from '@angular/core/testing';

import { LanguageService } from './language.service';
import { provideTranslateService } from '@ngx-translate/core';

describe('LanguageService', () => {
  let service: LanguageService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideTranslateService({ defaultLanguage: 'en' })],
    });
    service = TestBed.inject(LanguageService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
