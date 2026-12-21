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
  readonly amountControl = new FormControl<number | null>(null);
  readonly unitControl = new FormControl('gram', { nonNullable: true });

  showSuggestions = false;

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

    return this.ingredientNames.filter(this.matches.bind(this, search)).slice(0, 3);
  }

  /**
   * Checks whether an ingredient starts with the search text, ignoring case.
   * @param {string} search - Trimmed, lowercase search text.
   * @param {string} name - Original ingredient name from the catalog.
   * @returns {boolean} Whether the ingredient matches the prefix.
   */
  private matches(search: string, name: string): boolean {
    return name.toLowerCase().startsWith(search);
  }

  /**
   * Selects an ingredient without changing the amount.
   * @param {string} ingredient - The selected ingredient name.
   * @returns {void} Updates the name and hides suggestions.
   */
  selectIngredient(ingredient: string): void {
    this.ingredientControl.setValue(ingredient);

    this.showSuggestions = false;
  }

  /**
   * Dismisses each menu when the click occurs outside its own control.
   * @param {MouseEvent} event - Click received by the document.
   * @param {HTMLElement} field - Ingredient field and suggestion buttons.
   * @param {HTMLDetailsElement} unit - Unit disclosure.
   * @returns {void} Updates menu visibility without changing form values.
   */
  closeOutside(event: MouseEvent, field: HTMLElement, unit: HTMLDetailsElement): void {
    const path = event.composedPath();
    if (!path.includes(field)) {
      this.showSuggestions = false;
    }
    if (!path.includes(unit)) {
      unit.open = false;
    }
  }

  /**
   * Dismisses both menus on Escape.
   * @param {HTMLDetailsElement} unit - Unit disclosure.
   * @returns {void} Preserves the current ingredient and unit.
   */
  closeMenus(unit: HTMLDetailsElement): void {
    this.showSuggestions = false;
    unit.open = false;
  }

  /**
   * Requires both an ingredient name and a positive amount entered by the user.
   * @returns {boolean} Whether the add button can be enabled.
   */
  get canAddIngredient(): boolean {
    const amount = this.amountControl.value;
    return this.ingredientControl.value.trim().length > 0 && amount !== null && amount > 0;
  }

  /**
   * Logs the ingredient name while the list integration is pending.
   * @param {string} ingredient - Name entered in the form.
   * @returns {void} Writes the name to the console.
   */
  addIngredient(ingredient: string): void {
    // Implement the logic to add the ingredient to the recipe
    console.log(`Adding ingredient: ${ingredient}`);
    console.log(`Amount: ${this.amountControl.value}`);
    console.log(`Unit: ${this.unitControl.value}`);
  }
}
