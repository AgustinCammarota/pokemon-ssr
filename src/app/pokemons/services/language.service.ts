import { inject, Injectable, signal } from '@angular/core';
import { SsrCookieService } from 'ngx-cookie-service-ssr';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root',
})
export class LanguageService {
  private cookie = inject(SsrCookieService);
  private translateService = inject(TranslateService);

  public readonly language = signal(this.cookie.get('lang') ?? 'en').asReadonly();

  public changeLanguage(lang: string): void {
    this.cookie.set('lang', lang);
    this.translateService.use(lang);
  }
}
