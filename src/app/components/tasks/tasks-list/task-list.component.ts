import { Component, OnInit } from '@angular/core';
import { Option } from 'src/app/models/option.model';
import { Task } from 'src/app/models/task.model';
import { TaskService } from 'src/app/services/task.service';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.scss']
})
export class TaskListComponent implements OnInit {

  tasks: (Task | any)[] = [];
  columns: Option[] = [
    { key: 'id', value: 'מספר' },
    { key: 'title', value: 'כותרת' },
    { key: 'description', value: 'תיאור' },
    { key: 'priority', value: 'עדיפות' },
    { key: 'dueDate', value: 'תאריך יעד' },
    { key: 'status', value: 'סטטוס' }
  ];
  dataItem!: Task;;
  openDialog = false;

  constructor(private taskService: TaskService) {
  }

  ngOnInit() {
    this.getData();
  }

  getData() {
    this.taskService.getTasks().subscribe((data: any) => {
      if (data) {
        this.tasks = data;
      }
    });
  }

  editItem(item: Task) {
    this.dataItem = item;
    this.openDialog = true;
  }

  closeDialog(refreshData: boolean) {
    this.openDialog = false;
    if (refreshData) { this.getData(); }
  }

  deleteItem(item: Task) {
    this.taskService.deleteTask(item.id).subscribe(res => {
      alert('המשימה נמחקה בהצלחה');
      this.getData();
    });
  }
}
