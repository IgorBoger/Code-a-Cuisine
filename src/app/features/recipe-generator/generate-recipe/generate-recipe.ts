import { Component } from '@angular/core';
import type { Ingredient } from '../../../core/models/ingredient';
import { IngredientInput } from '../ingredient-input/ingredient-input';
import { IngredientList } from '../ingredient-list/ingredient-list';

@Component({
  imports: [IngredientInput, IngredientList],
  selector: 'app-generate-recipe',
  styleUrl: './generate-recipe.scss',
  templateUrl: './generate-recipe.html',
})
export class GenerateRecipe {
  ingredients: Ingredient[] = [];

  /**
   * Places the most recently added ingredient first.
   * @param {Ingredient} ingredient - Validated ingredient from the input form.
   * @returns {void} Updates the generator's ingredient list.
   */
  addIngredient(ingredient: Ingredient): void {
    this.ingredients = [ingredient, ...this.ingredients];
  }
}
