import { Component } from '@angular/core';
import { ChieldComponent } from '../chield/chield.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-parent',
  imports: [ChieldComponent,FormsModule],
  templateUrl: './parent.component.html',
  styleUrl: './parent.component.css'
})
export class ParentComponent {
studentName: string = ""
  myMsg: string = "";


receiveMessage(msg: string){
  this.myMsg = msg;
}
}
