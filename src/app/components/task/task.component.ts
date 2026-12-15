import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-task',
  imports: [RouterLink, FormsModule],
  templateUrl: './task.component.html',
  styleUrl: './task.component.css'
})
export class TaskComponent {
  name: string = "Sonalika"
  rollno: number = 25
  age: number = 19
  collegename: string = "SVM Autonomous College"
  gender = ""
  total: number = 0;
  a: number = 0;
  b: number = 0
  imageUrl = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkyydodFSTX9F4GGivsj-RqoJDKaVv3X3Zq50CaMSxWA&s"
  temp: string = this.imageUrl
  imageNumber=0
  selectGender(gender: string) {
    this.gender = gender;
  }
  add(a: number, b: number) {
    this.total = this.a + this.b;
  }
  // without clicking button change image after inserting the number
  changeImage() {
    if(this.imageNumber==1){
      this.imageUrl="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZbIveCR90LpGyCc8_j-i5jloGCDNLzSuWCOCj085xeQ&s"
    }else if(this.imageNumber==2){
      this.imageUrl="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2qnbjuTffxJCxprtkGuKV6QRylBInMLKb8MGOR-aPSAogaUpPoLHHg4od&s=10"
    }else{
      this.imageUrl=this.temp
    }

  }

}
