import { Component, input, output } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'pokemon-pagination',
  imports: [TranslatePipe, RouterLink],
  templateUrl: './pokemon-pagination.component.html',
})
export class PokemonPaginationComponent {
  public currentPage = input.required<number | undefined>();
  public clickPrevBtn = output<boolean>();
  public clickNextBtn = output<boolean>();

  public onClickBtn(type: 'prev' | 'next'): void {
    if (type === 'prev') {
      this.clickPrevBtn.emit(true);
    } else {
      this.clickNextBtn.emit(true);
    }
  }
}
