import { Component, computed, input, signal } from '@angular/core';
import { Task } from './task/task';
import { type NewTaskModel, type TaskModel } from './task/task.model';
import { NewTask } from './new-task/new-task';
import { TasksService } from './tasks.service';

@Component({
  selector: 'app-tasks',
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
  imports: [Task, NewTask],
})
export class Tasks {
  userId = input.required<string>();
  name = input.required<string>();
  isAddingTask = signal(false);

  constructor(private tasksService: TasksService) {}

  selectedUserTasks = computed(() => this.tasksService.getUserTasks(this.userId()));

  onStartNewTask() {
    this.isAddingTask.set(true);
  }

  onCloseAddTask() {
    this.isAddingTask.set(false);
  }
}
