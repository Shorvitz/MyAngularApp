import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TaskFormComponent } from './task-form.component';
import { FormControlsModule } from '../../form-controls/form-controls.module';
import { TaskFormRoutingModule } from './task-form-routing.module';
import { ScrollToFirstErrorDirective } from 'src/app/directives/submit-form-error.directive';
import { DirectivesModule } from 'src/app/directives/directives.module';

@NgModule({
    declarations: [TaskFormComponent],
    imports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        FormControlsModule,
        DirectivesModule,
        TaskFormRoutingModule],
        exports:[
            TaskFormComponent
        ]
})
export class TaskFormModule { }