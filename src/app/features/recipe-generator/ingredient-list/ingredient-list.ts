import { Component, input, output } from '@angular/core';
import type { Ingredient } from '../../../core/models/ingredient';

@Component({
  imports: [],
  selector: 'app-ingredient-list',
  styleUrl: './ingredient-list.scss',
  templateUrl: './ingredient-list.html',
})
export class IngredientList {
  readonly ingredients = input<Ingredient[]>([]);
  readonly ingredientRemoved = output<Ingredient>();

  /**
   * Converts a measurement unit into its display abbreviation.
   * @param {Ingredient['unit']} unit - Selected measurement unit.
   * @returns {string} Abbreviated unit or an empty string for pieces.
   */
  getUnitAbbreviation(unit: Ingredient['unit']): string {
    switch (unit) {
      case 'gram':
        return 'g';
      case 'ml':
        return 'ml';
      case 'piece':
        return '';
    }
  }
}
