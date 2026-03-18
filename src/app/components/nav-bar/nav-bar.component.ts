import { Component } from '@angular/core';
import { ADD_TASK, TASK_LIST } from 'src/app/core/app-url';
import { Option } from 'src/app/models/option.model';

@Component({
  selector: 'app-nav-bar',
  templateUrl: './nav-bar.component.html'
})
export class NavBarComponent {
  isOpen = false;
  items: Option[] = [
    { key: TASK_LIST, value: 'המשימות שלי' },
    { key: ADD_TASK, value: 'משימה חדשה' }
  ]
}
