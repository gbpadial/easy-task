import { Component, inject, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { type NewTaskModel } from '../task/task.model';
import { TasksService } from '../tasks.service';

@Component({
  selector: 'app-new-task',
  imports: [FormsModule],
  templateUrl: './new-task.html',
  styleUrl: './new-task.css',
})
export class NewTask {
  userId = input.required<string>();
  close = output<void>();
  add = output<NewTaskModel>();

  enteredTask = signal<NewTaskModel>({
    title: '',
    summary: '',
    dueDate: '',
  });

  private tasksService = inject(TasksService);

  onCancel() {
    this.close.emit();
  }

  onSubmit() {
    this.tasksService.addTask(this.enteredTask(), this.userId());
    this.close.emit();
  }
}
