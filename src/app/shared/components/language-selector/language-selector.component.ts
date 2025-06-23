import { Component, inject, linkedSignal, signal } from '@angular/core';
import { Language } from '@pokemons/interfaces';
import { LanguageService } from '@pokemons/services/language.service';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'language-selector',
  imports: [],
  templateUrl: './language-selector.component.html',
})
export class LanguageSelectorComponent {
  private languageService = inject(LanguageService);
  private translateService = inject(TranslateService);

  public languages = signal<Language[]>([
    {
      code: 'en',
      text: this.translateService.instant('language.selector.en'),
      flag: '🇺🇸',
    },
    {
      code: 'es',
      text: this.translateService.instant('language.selector.es'),
      flag: '🇪🇸',
    },
  ]);

  public currentLanguage = linkedSignal(() => this.languageService.language());

  onChangeLanguage(event: Event): void {
    const target = event.target as HTMLSelectElement;
    const lang = target.value;
    this.currentLanguage.set(lang);
    this.languageService.changeLanguage(this.currentLanguage());
  }
}
