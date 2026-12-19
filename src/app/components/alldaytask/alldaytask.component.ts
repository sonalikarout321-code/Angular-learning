import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-alldaytask',
  imports: [RouterLink, FormsModule, CommonModule],
  templateUrl: './alldaytask.component.html',
  styleUrl: './alldaytask.component.css'
})
export class AlldaytaskComponent {
  studentName: string = "";
  age:number=0 ;
  collageName:string="";
  imageUrl:string="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRW87vJVuOpf3W0lnEYlam4hN3cmqApzyboYDYmA1sI5Q&s"
  increment=0
  marks=0
  checkValue() {
    if (this.studentName == ""||this.age>= 1|| this.collageName == "") {
      return true;
    } else {
      return false;
    }
  }
  withIncrementalHydration(){
    this.increment=this.increment+1
  }
}
