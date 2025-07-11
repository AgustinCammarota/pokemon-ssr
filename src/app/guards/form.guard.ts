import { CanDeactivateFn } from '@angular/router';
import type FormPageComponent from '@pages/form-page/form-page.component';

export const formGuard: CanDeactivateFn<FormPageComponent> = (
  component: FormPageComponent
): boolean => {
  return component.hasUnsavedChanges()
    ? confirm('You have unsaved changes. Are you sure you want to leave?')
    : true;
};
