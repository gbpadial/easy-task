import { Injectable, signal } from '@angular/core';
import { NewTaskModel, type TaskModel } from './task/task.model';

@Injectable({ providedIn: 'root' })
export class TasksService {
  private tasks = signal<TaskModel[]>([
    {
      id: 't1',
      userId: 'u1',
      title: 'Master Angular',
      summary: 'Learn all the basic and advanced features of Angular & how to apply them.',
      dueDate: '2025-12-31',
    },
    {
      id: 't2',
      userId: 'u3',
      title: 'Build first prototype',
      summary: 'Build a first prototype of the online shop website',
      dueDate: '2024-05-31',
    },
    {
      id: 't3',
      userId: 'u3',
      title: 'Prepare issue template',
      summary: 'Prepare and describe an issue template which will help with project management',
      dueDate: '2024-06-15',
    },
  ]);

  constructor() {
    const tasks = localStorage.getItem('tasks');
    if (tasks) {
      this.tasks.set(JSON.parse(tasks));
    }
  }

  getUserTasks(userId: string) {
    return this.tasks().filter((t) => t.userId === userId);
  }

  addTask(newTask: NewTaskModel, userId: string) {
    const { dueDate, title, summary } = newTask;
    const task: TaskModel = {
      id: `t${Math.random().toString(16).slice(2)}`,
      userId: userId,
      dueDate: dueDate,
      title: title,
      summary: summary,
    };
    this.tasks.set([task, ...this.tasks()]);
    this.persist();
  }

  completeTask(taskId: string) {
    this.tasks.set(this.tasks().filter((t) => t.id !== taskId));
    this.persist();
  }

  persist() {
    localStorage.setItem('tasks', JSON.stringify(this.tasks()));
  }
}
