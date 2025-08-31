import { Component, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { type TaskModel } from './task.model';
import { Card } from '../../shared/card/card';
import { TasksService } from '../tasks.service';

@Component({
  selector: 'app-task',
  imports: [Card, DatePipe],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class Task {
  task = input.required<TaskModel>();

  constructor(private tasksService: TasksService) {}

  onCompleteTask() {
    this.tasksService.completeTask(this.task().id);
  }
}
