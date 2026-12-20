import { Component } from '@angular/core';
import { IngredientInput } from '../ingredient-input/ingredient-input';
import { IngredientList } from '../ingredient-list/ingredient-list';

@Component({
  imports: [IngredientInput, IngredientList],
  selector: 'app-generate-recipe',
  styleUrl: './generate-recipe.scss',
  templateUrl: './generate-recipe.html',
})
export class GenerateRecipe {}
