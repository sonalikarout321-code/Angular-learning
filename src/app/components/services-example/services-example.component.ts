import { Component } from '@angular/core';
import { RecipesService } from '../../services/recipes.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-services-example',
  imports: [CommonModule],
  templateUrl: './services-example.component.html',
  styleUrl: './services-example.component.css'
})
export class ServicesExampleComponent {
  recipes: any = [];
  constructor(private rService: RecipesService) { }

  showRecipes() {
    this.rService.getRecipes().subscribe((res: any) => {

      this.recipes = res?.recipes;
      console.log(this.recipes);
    })
  }
}
