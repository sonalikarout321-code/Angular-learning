import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-directive-task',
  imports: [CommonModule, FormsModule],
  templateUrl: './directive-task.component.html',
  styleUrl: './directive-task.component.css'
})
export class DirectiveTaskComponent {

  subjects: any = ["math", "MIL", "Science"];
  selectedSubject: string = "";
  sName: string = "";
  sMark: number = 0;
  showResultSection: boolean = false;


  getSubject(e: any) {
    this.selectedSubject = e.target.value;
  }

  showResult() {
    this.showResultSection = true;
    console.log(this.sName);
    
  }
}
