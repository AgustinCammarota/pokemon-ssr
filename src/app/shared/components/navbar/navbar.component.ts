import { Component, inject, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LanguageSelectorComponent } from '@shared/components/language-selector/language-selector.component';
import { Options } from '@pokemons/interfaces/options.interface';

@Component({
  selector: 'navbar',
  imports: [RouterLink, RouterLinkActive, LanguageSelectorComponent],
  templateUrl: './navbar.component.html',
})
export class NavbarComponent {
  private translateService = inject(TranslateService);

  public readonly options = signal<Options[]>([
    {
      link: '/pokemons/page/1',
      text: this.translateService.instant('navbar.link.one'),
    },
    {
      link: '/pokemons/favorites',
      text: this.translateService.instant('navbar.link.two'),
    },
    {
      link: '/berries',
      text: this.translateService.instant('navbar.link.three'),
    },
    {
      link: '/form',
      text: this.translateService.instant('navbar.link.four'),
    },
  ]).asReadonly();
}
