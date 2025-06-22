import {Component, signal} from '@angular/core';
import {Language} from "../../../pokemons/interfaces";

@Component({
  selector: 'language-selector',
  imports: [],
  templateUrl: './language-selector.component.html',
  styleUrl: './language-selector.component.css'
})
export class LanguageSelectorComponent {

  public languages = signal<Language[]>([
    {
      code: '',
      text: 'Languages',
      isDisabled: true
    },
    {
      code: 'en',
      text: 'English',
      flag: '🇺🇸'
    },
    {
      code: 'es',
      text: 'Español',
      flag: '🇪🇸'
    }
  ]);
}
