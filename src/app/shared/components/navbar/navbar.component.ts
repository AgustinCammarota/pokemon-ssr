import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LanguageSelectorComponent } from '@shared/components/language-selector/language-selector.component';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'navbar',
  imports: [RouterLink, RouterLinkActive, LanguageSelectorComponent, TranslatePipe],
  templateUrl: './navbar.component.html',
})
export class NavbarComponent {}
