import { Component, viewChild, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Ingredient } from '../../../core/models/ingredient';
import { IngredientStorage } from '../../../core/services/ingredient-storage';
import { IngredientInput } from './components/ingredient-input/ingredient-input';
import { IngredientList } from './components/ingredient-list/ingredient-list';

@Component({
  imports: [IngredientInput, IngredientList, RouterLink],
  selector: 'app-ingredients-page',
  styleUrls: ['./ingredients-page.scss', './mobile-ingredients-page.scss'],
  templateUrl: './ingredients-page.html',
})
export class IngredientsPage {
  private readonly ingredientStorage = inject(IngredientStorage);

  ingredients: Ingredient[] = this.ingredientStorage.loadIngredients();
  private readonly ingredientInput = viewChild.required(IngredientInput);

  /**
   * Prepends a new ingredient, resets the form and saves the updated draft.
   * @param {Ingredient} ingredient - Validated ingredient from the input form.
   * @returns {void} Shows a notice for duplicates without changing the form or stored draft.
   */
  addIngredient(ingredient: Ingredient): void {
    const index = this.findIngredientIndex(ingredient.name);
    if (index !== -1) {
      this.ingredientInput().showDuplicate(this.ingredients[index].name);
      return;
    }
    this.ingredients = [ingredient, ...this.ingredients];
    this.ingredientInput().resetForm();
    this.ingredientStorage.saveIngredients(this.ingredients);
  }

  /**
   * Removes the selected ingredient by name and saves the remaining list in its original order.
   * @param {Ingredient} ingredient - Entry selected in the ingredient list.
   * @returns {void} Skips storage if the name is absent and clears the draft after the last removal.
   */
  removeIngredient(ingredient: Ingredient): void {
    const index = this.findIngredientIndex(ingredient.name);
    if (index !== -1) {
      this.ingredients = [
        ...this.ingredients.slice(0, index),
        ...this.ingredients.slice(index + 1),
      ];
      this.ingredientStorage.saveIngredients(this.ingredients);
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

  /**
   * Updates the amount and unit of an existing ingredient.
   * @param {Ingredient} ingredient - Ingredient containing the confirmed changes.
   * @returns {void} Preserves the ingredient name and order and saves the updated list.
   */
  editIngredient(ingredient: Ingredient): void {
    const index = this.findIngredientIndex(ingredient.name);
    if (index === -1) return;

    const updatedIngredients = [...this.ingredients];
    updatedIngredients[index] = {
      ...updatedIngredients[index],
      amount: ingredient.amount,
      unit: ingredient.unit,
    };

    this.ingredients = updatedIngredients;
    this.ingredientStorage.saveIngredients(this.ingredients);
  }
}
