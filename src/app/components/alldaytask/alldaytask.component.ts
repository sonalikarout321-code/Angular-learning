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
  studentName: string = "Sonalika";
  age:number=19;
  collageName:string="Svm";
  imageUrl:string="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRW87vJVuOpf3W0lnEYlam4hN3cmqApzyboYDYmA1sI5Q&s"
  increment=0;
  marks=0;
  totalMarks :number=75;
  displaystudentName:string="Sonalika";
  displayage:number=20;
  displaycollageName:string="SVM";
  displaymarks:number=56;
  color:string='red';

  
  checkValue() {
    if (this.studentName == ""||this.age<= 0|| this.collageName == "" || this.marks ==0 )      
    {
      return true;
    } else {
      return false;
    }
    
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
displayResult(){
  this.displaystudentName=this.studentName
  this.displayage=this.age
  this.displaycollageName=this.collageName
  this.displaymarks=this.marks
  
}
tasks=[
  {name:'Study Angular',status:'Pending'},
  {name:'Complete BCA Notes',status:'Done'},
  {name:'Read English Book',status:'Pending'},
  {name:'Exercise Daily',status:'Done'},
  {name:'Drink Enough Water',status:'Pending'},
];
filteredTasks=this.tasks;

showButton(){
  this.filteredTasks=this.tasks.filter(
    task=>task.status==='Done'
  );

}
hideButton(){
  this.filteredTasks=this.tasks.filter(
    task=>task.status=='Pendind'
  );
}
}
