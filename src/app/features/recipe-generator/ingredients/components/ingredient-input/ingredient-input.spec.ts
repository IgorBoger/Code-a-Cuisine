import { TestBed } from '@angular/core/testing';
import { IngredientInput } from './ingredient-input';

/**
 * Checks the initial state of the ingredient form.
 * @returns {void} Verifies the empty fields, default unit and feedback on submission.
 */
it('prompts for both fields only after submitting the empty form', () => {
  const fixture = TestBed.createComponent(IngredientInput);
  fixture.detectChanges();
  const host: HTMLElement = fixture.nativeElement;
  expect(host.querySelector<HTMLInputElement>('#ingredient')?.value).toBe('');
  expect(host.querySelector<HTMLInputElement>('#amount')?.value).toBe('');
  expect(host.querySelector<HTMLInputElement>('input[name="unit"]:checked')?.value).toBe('gram');
  expect(host.querySelector('.ingredient-notice')).toBeNull();
  host.querySelector<HTMLButtonElement>('.add-ingredient')?.click();
  fixture.detectChanges();
  expect(host.querySelector('.ingredient-notice')?.textContent).toContain(
    'Please enter an ingredient and a serving size.',
  );
});

/**
 * Verifies that selecting a unit replaces the previous choice in the ingredient form.
 * @returns {void} No return value.
 */
it('offers three units and submits only the selected unit', () => {
  const fixture = TestBed.createComponent(IngredientInput);
  fixture.detectChanges();
  const host: HTMLElement = fixture.nativeElement;
  const form = host.querySelector('form') as HTMLFormElement;
  const units = form.querySelectorAll<HTMLInputElement>('.unit-menu input[name="unit"]');
  expect(units).toHaveLength(3);
  expect(units[0].value).toBe('piece');
  expect(units[1].value).toBe('ml');
  expect(units[2].value).toBe('gram');
  units[1].click();
  expect(new FormData(form).getAll('unit')).toEqual(['ml']);
});

/**
 * Checks that selecting Pasta dismisses even the other matching pasta varieties.
 * @returns {void} Verifies the rendered field and list.
 */
it('fills the ingredient field and hides suggestions on selection', () => {
  const fixture = TestBed.createComponent(IngredientInput);
  fixture.detectChanges();
  const host: HTMLElement = fixture.nativeElement;
  const input = host.querySelector('#ingredient') as HTMLInputElement;
  input.value = 'Pas';
  input.dispatchEvent(new Event('input'));
  fixture.detectChanges();
  host.querySelector<HTMLButtonElement>('.ingredient-preview-item')?.click();
  fixture.detectChanges();
  expect(input.value).toBe('Pasta');
  expect(host.querySelector('.ingredient-preview')).toBeNull();
});

/**
 * Confirms that the placeholder does not supply an amount after selection.
 * @returns {void} Checks that entering a positive amount clears feedback on resubmission.
 */
it('keeps the amount empty until the user enters a quantity', () => {
  const fixture = TestBed.createComponent(IngredientInput);
  fixture.componentInstance.selectIngredient('Pasta');
  fixture.detectChanges();
  const button: HTMLButtonElement = fixture.nativeElement.querySelector('.add-ingredient');
  const amount: HTMLInputElement = fixture.nativeElement.querySelector('#amount');
  expect(amount.value).toBe('');
  button.click();
  expect(fixture.componentInstance.validationMessage()).toBe('Please enter a serving size.');
  amount.value = '250';
  amount.dispatchEvent(new Event('input'));
  button.click();
  expect(fixture.componentInstance.validationMessage()).toBe('');
});

/**
 * Checks the document listener with a click outside the form.
 * @returns {void} Verifies the native disclosure state.
 */
it('closes the unit menu on an outside click', () => {
  const fixture = TestBed.createComponent(IngredientInput);
  fixture.detectChanges();
  const host: HTMLElement = fixture.nativeElement;
  const unit = host.querySelector('details') as HTMLDetailsElement;
  unit.open = true;
  document.body.click();
  expect(unit.open).toBe(false);
});

/**
 * Checks that adding an ingredient prepares the form for a new entry.
 * @returns {void} Verifies the initial field values and rejection of an empty entry.
 */
it('clears the name and amount and restores grams when reset', () => {
  const form = TestBed.createComponent(IngredientInput).componentInstance;
  form.selectIngredient('Milk');
  form.amountControl.setValue(200);
  form.unitControl.setValue('ml');
  form.resetForm();
  expect(form.ingredientControl.value).toBe('');
  expect(form.amountControl.value).toBeNull();
  expect(form.unitControl.value).toBe('gram');
  expect(form.canAddIngredient).toBe(false);
});
