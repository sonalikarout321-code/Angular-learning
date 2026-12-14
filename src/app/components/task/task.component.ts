import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-task',
  imports: [RouterLink],
  templateUrl: './task.component.html',
  styleUrl: './task.component.css'
})
export class TaskComponent {
  name: string = "Sonalika"
  rollno: number = 25
  age: number = 19
  collegename: string = "SVM Autonomous College"
  gender = ""
  total: number = 0;
  a: number = 0;
  b: number = 0

  selectGender(gender: string) {
    this.gender = gender;
  }
  add(a: number, b: number) {
    this.total = this.a + this.b;
  }
}
