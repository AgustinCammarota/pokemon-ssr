import { Component } from '@angular/core';

@Component({
  imports: [],
  templateUrl: './form-page.component.html',
})
export default class FormPageComponent {
  hasUnsavedChanges(): boolean {
    return true;
  }
}
