import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-directives',
  imports: [CommonModule, FormsModule],
  templateUrl: './directives.component.html',
  styleUrl: './directives.component.css'
})
export class DirectivesComponent {
  isVisible: boolean = false;
  players: any = ["Anil", "Suraj", "Aman", "Suresh"];
  weekNumber: number = 0;
  dayNumber: number = 0;
  changeVisibility() {
    if (this.isVisible) {
      this.isVisible = false;
    } else if (!this.isVisible) {
      this.isVisible = true;
    }
  }
}
