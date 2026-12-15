import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-task',
  imports: [RouterLink,FormsModule],
  templateUrl: './task.component.html',
  styleUrl: './task.component.css'
})
export class TaskComponent {
  name: string = "Sonalika"
  rollno: number = 25
  age: number = 19
  collegename: string = "SVM Autonomous College"
  gender = ""
  total:number=0;
  a:number=0;
  b:number=0
  imageNumber=0  
  imageUrl="https://www.pexels.com/search/cute%20cat/"
  temp:string=this.imageUrl
  selectGender(gender: string) {
    this.gender = gender;
  }
add(a:number,b:number){
  this.total=this.a+this.b;
}
changeImage(){
  if(this.imageNumber==1){
   this.imageUrl="https://images.pexels.com/photos/39428172/pexels-photo-39428172.jpeg"
  }else if(this.imageNumber==2){
this.imageUrl="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOsiZMnRaPPbQEoH1TcX163T2v5QSb1KaeENneFWThXg&s"
  }else{
    this.imageUrl=this.temp
    
}


}
}
