import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TaskService } from '../../../services/task.service';
import { Task } from 'src/app/models/task.model';

@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.component.html'
})
export class TaskFormComponent implements OnInit {

  @Input() task!: Task;
  @Output() closeDialog: EventEmitter<any> = new EventEmitter();

  title: string = 'הוספת משימה';
  btnLabel = 'הוסף משימה';
  form!: FormGroup;
  priorities = ['נמוכה', 'בינונית', 'גבוהה'];
  statuses = ['ממתינה', 'בתהליך', 'הושלמה'];

  constructor(
    private fb: FormBuilder,
    private taskService: TaskService) { }

  ngOnInit(): void {
    this.initForm();
    if (this.task) {
      this.title = 'עריכת משימה';
      this.btnLabel = 'שמור שינויים';
      this.form.patchValue(this.task);
    }
  }

  initForm() {
    this.form = this.fb.group({
      title: ['', Validators.required],
      description: [''],
      priority: [''],
      dueDate: ['', [Validators.required]],
      status: ['']
    });
  }

  saveTask() {
    if (this.form.valid) {
      if (!this.task) {
        this.taskService.addTask(this.form.value).subscribe((res: any) => {
          this.resetForm();
          alert('המשימה נוספה בהצלחה');
        });
      } else {
        this.taskService.updateTask({ id: this.task.id, ...this.form.getRawValue() }).subscribe(res=>{
          this.closeDialog.emit(true);
          alert('המשימה עודכנה בהצלחה');
        });
      }
    }
  }

  resetForm() {
    this.form.reset();
    this.form.markAsPristine();
    this.form.markAsUntouched();
    Object.values(this.form.controls).forEach(control => {
      control.setErrors(null);
      control.updateValueAndValidity({ emitEvent: false });
    });
  }

  cancelEdit() {
    this.closeDialog.emit(false);
  }
}