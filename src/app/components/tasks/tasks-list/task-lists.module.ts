import { NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { TaskListRoutingModule } from './task-list-routing.module';
import { TaskListComponent } from './task-list.component';
import { TaskFormModule } from '../task-form/task-form.module';

@NgModule({
    declarations: [TaskListComponent],
    imports: [
        CommonModule,
        TaskListRoutingModule,
        DatePipe,
        TaskFormModule
    ],
})
export class TaskListFormModule { }