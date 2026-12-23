import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,RouterLink,FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  name : string  = "Anil";
  age : number = 12;
  isDisabled: boolean = false;
  message : string = "XYZ";
  imageUrl: string = 'https://images.stockcake.com/public/f/8/f/f8f11923-d86b-4033-bf13-43840d9c07c5_large/sunset-mountain-majesty-stockcake.jpg';
  number: number = 0;
  selectedName: string = "";
  showMessage(){
    this.message = "Welcome to my new application";
  }

  changeImage(){
    let tempVar = this.imageUrl;
    if(this.number == 1 ){
      this.imageUrl = "https://images.stockcake.com/public/6/d/1/6d18c6cb-03d5-4b3f-ad5b-3edf5e86a7cf_large/mountain-sunset-majesty-stockcake.jpg"
    }
    else if(this.number == 2){
      this.imageUrl = "https://images.stockcake.com/public/f/1/3/f13c2238-b4b8-4f8c-a054-283f03c62b79_large/sunset-mountain-vista-stockcake.jpg"
    }
    else{
      this.imageUrl = tempVar;
    }
  }

  selectName(event : any ){
    this.selectedName = event.target.value;
    console.log(this.selectName)
  }
}
