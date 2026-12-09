import { Component } from '@angular/core';
import{RouterLink} from'@angular/router';
@Component({
  selector: 'app-task',
  imports: [RouterLink],
  templateUrl: './task.component.html',
  styleUrl: './task.component.css'
})
export class TaskComponent {
  name:string="Sonalika"
  rollno:number=25
  age:number=19
  collegename:string="SVM Autonomous College"
  
}
