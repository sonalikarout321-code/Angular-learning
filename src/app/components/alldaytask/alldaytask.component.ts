import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-alldaytask',
  imports: [RouterLink],
  templateUrl: './alldaytask.component.html',
  styleUrl: './alldaytask.component.css'
})
export class AlldaytaskComponent {
name:string="Rahul"
marks:number=85
subject:string="Computer Science"

}
