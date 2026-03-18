import { NgModule } from '@angular/core';
import { FormErrorDirective } from './form-error.directive';
import { ScrollToFirstErrorDirective } from './submit-form-error.directive';

@NgModule({
  declarations: [FormErrorDirective, ScrollToFirstErrorDirective],
  exports: [FormErrorDirective, ScrollToFirstErrorDirective]
})
export class DirectivesModule {}