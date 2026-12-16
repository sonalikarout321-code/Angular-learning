import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-chield',
  imports: [],
  templateUrl: './chield.component.html',
  styleUrl: './chield.component.css'
})
export class ChieldComponent {
  @Input() name: string = "";
  @Output() messageEvent = new EventEmitter();


  sendMessage(){
    this.messageEvent.emit('Hello I am chield component')
  }
}
