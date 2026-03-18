import { Injectable } from '@angular/core';
import { Task } from '../models/task.model';
import { ApIService } from './api.service';

@Injectable({
    providedIn: 'root'
})
export class TaskService {

    constructor(private apiService: ApIService) { }

    getTasks() {
        return this.apiService.get('task');
    }

    addTask(task: Task) {
        return this.apiService.post('task', task);
    }

    updateTask(task: Task) {
        return this.apiService.put('task', task.id, task);
    }

    deleteTask(id: number) {
        return this.apiService.delete(`task`, id);
    }
}