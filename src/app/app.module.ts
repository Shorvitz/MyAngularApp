import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FormControlsModule } from './components/form-controls/form-controls.module';
import { TaskFormModule } from './components/tasks/task-form/task-form.module';
import { NavBarComponent } from './components/nav-bar/nav-bar.component';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [
    AppComponent,
    NavBarComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    TaskFormModule,
    FormControlsModule
  ],
  providers: [],
  bootstrap: [AppComponent]

})
export class AppModule { }
