import { Component, viewChild } from '@angular/core';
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
  private readonly ingredientInput = viewChild.required(IngredientInput);

  /**
   * Keeps existing quantities intact and places new ingredients first.
   * @param {Ingredient} ingredient - Validated ingredient from the input form.
   * @returns {void} Shows a duplicate notice or resets the form after adding a row.
   */
  addIngredient(ingredient: Ingredient): void {
    const index = this.findIngredientIndex(ingredient.name);
    if (index !== -1) {
      this.ingredientInput().showDuplicate(this.ingredients[index].name);
      return;
    }

    this.ingredients = [ingredient, ...this.ingredients];
    this.ingredientInput().resetForm();
  }

  /**
   * Removes the selected ingredient by name while preserving the order of the other rows.
   * @param {Ingredient} ingredient - Entry selected in the ingredient list.
   * @returns {void} Leaves the list unchanged if the entry is already absent.
   */
  removeIngredient(ingredient: Ingredient): void {
    const index = this.findIngredientIndex(ingredient.name);
    if (index !== -1) {
      this.ingredients = [
        ...this.ingredients.slice(0, index),
        ...this.ingredients.slice(index + 1),
      ];
    }
  }

  /**
   * Looks up a trimmed ingredient name regardless of case, quantity or unit.
   * @param {string} name - Ingredient name from the form.
   * @returns {number} The matching index or -1 for a new ingredient.
   */
  private findIngredientIndex(name: string): number {
    const search = name.trim().toLowerCase();

    /**
     * Compares a list entry with the normalized name.
     * @param {Ingredient} item - Existing list entry.
     * @returns {boolean} Whether both names match.
     */
    function matches(item: Ingredient): boolean {
      return item.name.toLowerCase() === search;
    }

    return this.ingredients.findIndex(matches);
  }
}
