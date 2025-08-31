import { Component, computed, input, output } from '@angular/core';
import { type UserModel } from './user.model';
import { Card } from '../shared/card/card';

@Component({
  selector: 'app-user',
  templateUrl: './user.html',
  imports: [Card],
  styleUrl: './user.css',
})
export class User {
  user = input.required<UserModel>();
  selected = input.required<boolean>();
  select = output<string>();

  imagePath = computed(() => `assets/users/${this.user().avatar}`);

  onSelectUser() {
    this.select.emit(this.user().id);
  }
}
