import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CompoenentdirectiveComponent } from './compoenentdirective/compoenentdirective.component';
import { DirectiveTaskComponent } from './directive-task/directive-task.component';

@Component({
  selector: 'app-directives',
  imports: [CommonModule, FormsModule,CompoenentdirectiveComponent,DirectiveTaskComponent],
  templateUrl: './directives.component.html',
  styleUrl: './directives.component.css'
})
export class DirectivesComponent {
  isVisible: boolean = false;
  players: any = ["Anil", "Suraj", "Aman", "Suresh"];
  weekNumber: number = 0;
  dayNumber: number = 0;
  isActive: boolean = false;
  color: string = 'red';
  changeVisibility() {
    if (this.isVisible) {
      this.isVisible = false;
    } else {
      this.isVisible = true;
    }
  }

  changeColor() {
    if (this.isActive) {
      this.isActive = false;
    } else {
      this.isActive = true;
    }
  }

  changeStyle() {
    if (this.color == 'red') {
      this.color = 'blue';
    } else if (this.color == 'blue') {
      this.color = 'red';
    } else {
      this.color = 'yellow';
    }
  }
}
