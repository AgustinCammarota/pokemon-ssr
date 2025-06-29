import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'pokemon-error',
  imports: [TranslatePipe],
  templateUrl: './pokemon-error.component.html',
})
export class PokemonErrorComponent {}
