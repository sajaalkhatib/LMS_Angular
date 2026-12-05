import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-task1',
  styleUrl: './task1.css',
  templateUrl: './task1.html',
})
export class Task1 {
  name: string = '';
  email: string = '';
  salary: number = 0;
  bonus: number = 0;

  calculateBonus() {
    this.bonus = this.salary * 0.1;
  }
}
