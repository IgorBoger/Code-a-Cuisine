import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-ingredient-input',
  styleUrl: './ingredient-input.scss',
  templateUrl: './ingredient-input.html',
})
export class IngredientInput {
  readonly ingredientControl = new FormControl('', { nonNullable: true });

  readonly ingredientNames: string[] = [
    'Pasta',
    'Pastrami',
    'Passion fruit',
    'Pasta shells',
    'Pasta sauce',
    'Baby spinach',
    'Baby carrots',
    'Cherry tomatoes',
    'Cherry peppers',
    'Egg',
    'Eggplant',
    'Egg noodles',
  ];

  /**
   * Filters the ingredient catalog by the trimmed, case-insensitive search prefix.
   * @returns {string[]} Up to three names in catalog order, or an empty array for blank input.
   */
  get filteredIngredients(): string[] {
    const search = this.ingredientControl.value.trim().toLowerCase();
    if (!search) {
      return [];
    }

    /**
     * Checks one catalog entry against the normalized search text.
     * @param {string} name - Original ingredient name from the catalog.
     * @returns {boolean} Whether the name starts with the search text, ignoring case.
     */
    const matches = (name: string): boolean => name.toLowerCase().startsWith(search);
    return this.ingredientNames.filter(matches).slice(0, 3);
  }
}
