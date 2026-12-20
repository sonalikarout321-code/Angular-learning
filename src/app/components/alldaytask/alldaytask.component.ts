import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import  { RouterLink } from '@angular/router';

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
  displayName:string="";
  displayAge:number=0;
  displayCollage:string="";
  displaymarks:number=0;
  totalMarks:number=75;
  checkValue() {
    if (this.studentName == ""||this.age<= 0|| this.collageName == "" || this.marks ==0 )      
    {
      return true;
    } else {
      return false;
    }
    
  }
  submitData(){
    this.displayName=this.studentName;
    this.displayAge=this.age;
    this.displayCollage=this.collageName;
    this.displaymarks=this.marks;
  }
withIncrementalHydration(){
  this.totalMarks++;
 }
 decrement(){
  if(this.totalMarks >0){this.totalMarks--;
 }}
 reset(){
  this.totalMarks=75;
 }
displaydata(){
  this.totalMarks=this.marks
}
}
