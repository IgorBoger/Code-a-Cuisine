import { afterNextRender, Component, inject, Injector, input, output, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import type { Ingredient } from '../../../../../core/models/ingredient';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-ingredient-list',
  host: {
    '(document:click)': 'closeOutsideRow($event)',
    '(document:keydown.escape)': 'cancelEditing(true)',
  },
  styleUrls: ['./ingredient-list.scss', './mobile-ingredient-list.scss'],
  templateUrl: './ingredient-list.html',
})
export class IngredientList {
  private readonly injector = inject(Injector);
  private activeRow: HTMLElement | null = null;

  readonly ingredients = input<Ingredient[]>([]);
  readonly ingredientRemoved = output<Ingredient>();

  readonly ingredientEdited = output<Ingredient>();

  readonly editingIngredient = signal<Ingredient | null>(null);
  readonly amountControl = new FormControl<number | null>(null);
  readonly selectedUnit = signal<Ingredient['unit']>('gram');
  readonly units: Ingredient['unit'][] = ['piece', 'ml', 'gram'];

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

  /**
   * Opens the editor and initializes it with the current ingredient values.
   * @param {Ingredient} ingredient - Ingredient selected for editing.
   * @param {HTMLElement} row - Row containing the selected ingredient.
   * @returns {void} Focuses the amount after Angular renders the editor.
   */
  startEditing(ingredient: Ingredient, row: HTMLElement): void {
    this.activeRow = row;
    this.editingIngredient.set(ingredient);
    this.amountControl.setValue(ingredient.amount);
    this.selectedUnit.set(ingredient.unit);
    this.focusAfterRender(row, 'input');
  }

  /**
   * Discards the draft when the click occurred outside the active row.
   * @param {MouseEvent} event - Click from the document.
   * @returns {void} Keeps focus on the clicked target.
   */
  closeOutsideRow(event: MouseEvent): void {
    if (this.activeRow && !event.composedPath().includes(this.activeRow)) {
      this.cancelEditing();
    }
  }

  /**
   * Waits for Angular to replace the edit button or amount field.
   * @param {HTMLElement} row - Row containing the new focus target.
   * @param {string} selector - Control to focus.
   * @returns {void} Schedules focus for the next render.
   */
  private focusAfterRender(row: HTMLElement, selector: 'input' | '.edit'): void {
    /**
     * Focuses the control if the row still exists.
     * @returns {void} Moves keyboard focus.
     */
    function focusControl(): void {
      row.querySelector<HTMLElement>(selector)?.focus();
    }

    afterNextRender(focusControl, { injector: this.injector });
  }

  /**
   * Clears the temporary values after saving or cancelling.
   * @param {boolean} restoreFocus - Return focus to the edit button on save or Escape.
   * @returns {void} Closes the editor and clears the temporary amount.
   */
  cancelEditing(restoreFocus = false): void {
    if (!this.activeRow) return;
    if (restoreFocus) this.focusAfterRender(this.activeRow, '.edit');
    this.activeRow = null;
    this.editingIngredient.set(null);
    this.amountControl.reset();
    this.selectedUnit.set('gram');
  }

  /**
   * Checks whether the edited amount is a positive finite number.
   * @returns {boolean} Whether the current amount can be saved.
   */
  get canSaveIngredient(): boolean {
    const amount = this.amountControl.value;
    return amount !== null && Number.isFinite(amount) && amount > 0;
  }

  /**
   * Sends the edited ingredient to the recipe generator.
   * @returns {void} Emits valid changes and closes the editor.
   */
  saveIngredient(): void {
    const ingredient = this.editingIngredient();
    const amount = this.amountControl.value;
    if (!ingredient || !this.canSaveIngredient || amount === null) return;
    const updatedIngredient: Ingredient = {
      ...ingredient,
      amount,
      unit: this.selectedUnit(),
    };
    this.ingredientEdited.emit(updatedIngredient);
    this.cancelEditing(true);
  }
}
