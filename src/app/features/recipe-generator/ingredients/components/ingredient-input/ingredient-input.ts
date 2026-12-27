import { Component, output, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import type { Ingredient } from '../../../../../core/models/ingredient';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-ingredient-input',
  styleUrls: ['./ingredient-input.scss', './mobile-ingredient-input.scss'],
  templateUrl: './ingredient-input.html',
})
export class IngredientInput {
  readonly ingredientControl = new FormControl('', { nonNullable: true });
  readonly amountControl = new FormControl<number | null>(null);
  readonly unitControl = new FormControl<Ingredient['unit']>('gram', { nonNullable: true });

  readonly ingredientAdded = output<Ingredient>();

  readonly duplicateName = signal('');
  readonly validationMessage = signal('');

  private noticeTimer?: ReturnType<typeof setTimeout>;
  private validationTimer?: ReturnType<typeof setTimeout>;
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
   * @returns {boolean} Whether the current ingredient can be submitted.
   */
  get canAddIngredient(): boolean {
    const amount = this.amountControl.value;
    return this.ingredientControl.value.trim().length > 0 && amount !== null && amount > 0;
  }

  /**
   * Checks the current form values and updates the validation feedback.
   * @returns {void} Emits an ingredient only for a nonblank name and a positive amount.
   */
  addIngredient(): void {
    const amount = this.amountControl.value;
    this.showValidationMessage();
    if (!this.canAddIngredient || amount === null) return;
    const ingredient: Ingredient = {
      name: this.ingredientControl.value.trim(),
      amount,
      unit: this.unitControl.value,
    };
    this.ingredientAdded.emit(ingredient);
  }

  /**
   * Displays the matching list entry for three seconds after the latest attempt.
   * @param {string} name - Original spelling of the existing ingredient.
   * @returns {void} Preserves all form values.
   */
  showDuplicate(name: string): void {
    clearTimeout(this.noticeTimer);
    this.duplicateName.set(name);
    this.noticeTimer = setTimeout(this.duplicateName.set, 3000, '');
  }

  /**
   * Restores the initial field values after adding an ingredient.
   * @returns {void} Clears the name and amount and selects grams.
   */
  resetForm(): void {
    this.duplicateName.set('');
    this.showSuggestions = false;
    this.ingredientControl.setValue('');
    this.amountControl.setValue(null);
    this.unitControl.setValue('gram');
  }

  /**
   * Checks the ingredient name and serving size for missing or invalid values.
   * @returns {string} A prompt for the missing or invalid fields, or an empty string.
   */
  private getValidationMessage(): string {
    const name = this.ingredientControl.value.trim();
    const amount = this.amountControl.value;
    if (!name && amount === null) return 'Please enter an ingredient and a serving size.';
    if (!name) return 'Please enter an ingredient.';
    if (amount === null) return 'Please enter a serving size.';
    return amount <= 0 ? 'Please enter a quantity greater than zero.' : '';
  }

  /**
   * Cancels the previous timer and shows feedback for the latest submission.
   * @returns {void} Clears feedback immediately for valid input or after three seconds otherwise.
   */
  private showValidationMessage(): void {
    const message = this.getValidationMessage();
    clearTimeout(this.validationTimer);
    this.validationMessage.set(message);
    if (message) this.validationTimer = setTimeout(this.validationMessage.set, 3000, '');
  }
}
