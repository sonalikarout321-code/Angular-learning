import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RecipesService {
  API_URL : string = "https://dummyjson.com/recipes";


  constructor(private http : HttpClient) { }


  getRecipes(){
      return this.http.get(this.API_URL);
  }
}
