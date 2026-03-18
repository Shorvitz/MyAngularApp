import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ADD_TASK, TASK_LIST } from './core/app-url';

const routes: Routes = [
  {
    path: ADD_TASK, loadChildren: () => import('./components/tasks/task-form/task-form.module')
      .then(m => m.TaskFormModule),
  },
  {
    path: TASK_LIST, loadChildren: () => import('./components/tasks/tasks-list/task-lists.module')
      .then(m => m.TaskListFormModule),
  },
  {
    path: '', redirectTo: ADD_TASK, pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
