import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { InputTextComponent } from './input-text/input-text.component';
import { InputSelectComponent } from './input-select/input-select.component';
import { FormErrorDirective } from 'src/app/directives/form-error.directive';
import { TextareaComponent } from './textarea/textarea.component';
import { DirectivesModule } from 'src/app/directives/directives.module';

const componentsList = [
    InputTextComponent, InputSelectComponent, TextareaComponent
]
@NgModule({
    declarations: [...componentsList],
    imports: [CommonModule, FormsModule, ReactiveFormsModule, DirectivesModule],
    exports: componentsList
})
export class FormControlsModule { }