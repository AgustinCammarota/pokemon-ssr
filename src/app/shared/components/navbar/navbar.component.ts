import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {LanguageSelectorComponent} from "../language-selector/language-selector.component";

@Component({
  selector: 'navbar',
  imports: [RouterLink, RouterLinkActive, LanguageSelectorComponent],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {}
