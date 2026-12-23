import { Service } from '@angular/core';
import { Ingredient } from '../models/ingredient';

@Service()
export class IngredientStorage {
  private readonly storageKey = 'code-a-cuisine-ingredients';

  /**
   * Saves the ingredient list or removes the stored entry when empty.
   * @param {Ingredient[]} ingredients - Ingredients to persist.
   * @returns {boolean} Whether the storage operation succeeded.
   */
  saveIngredients(ingredients: Ingredient[]): boolean {
    try {
      if (ingredients.length === 0) {
        localStorage.removeItem(this.storageKey);
      } else {
        localStorage.setItem(this.storageKey, JSON.stringify(ingredients));
      }
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Loads the saved ingredient list from local storage.
   * @returns {Ingredient[]} Valid ingredients or an empty list for missing, invalid or unreadable data.
   */
  loadIngredients(): Ingredient[] {
    try {
      const storedIngredients = localStorage.getItem(this.storageKey);
      if (storedIngredients === null) return [];
      const ingredients: unknown = JSON.parse(storedIngredients);
      if (!Array.isArray(ingredients)) return [];
      return ingredients.every(this.isIngredient) ? ingredients : [];
    } catch {
      return [];
    }
  }

  /**
   * Checks a stored entry against the ingredient model and serving size rules.
   * @param {unknown} item - Parsed entry from local storage.
   * @returns {boolean} Whether the entry is a valid ingredient.
   */
  private isIngredient(item: unknown): item is Ingredient {
    if (typeof item !== 'object' || item === null) return false;
    if (!('name' in item && 'amount' in item && 'unit' in item)) return false;
    return (
      typeof item.name === 'string' &&
      item.name.trim() !== '' &&
      typeof item.amount === 'number' &&
      Number.isFinite(item.amount) &&
      item.amount > 0 &&
      (item.unit === 'gram' || item.unit === 'ml' || item.unit === 'piece')
    );
  }
}
