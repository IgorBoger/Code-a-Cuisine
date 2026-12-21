import { TestBed } from '@angular/core/testing';
import { IngredientInput } from './ingredient-input';

/** Checks the empty ingredient form before a quantity or ingredient is entered. */
it('starts with empty fields, grams selected and the add button disabled', () => {
  const fixture = TestBed.createComponent(IngredientInput);
  fixture.detectChanges();
  const host: HTMLElement = fixture.nativeElement;
  expect(host.querySelector<HTMLInputElement>('#ingredient')?.value).toBe('');
  expect(host.querySelector<HTMLInputElement>('#amount')?.value).toBe('');
  expect(host.querySelector<HTMLInputElement>('input[name="unit"]:checked')?.value).toBe('gram');
  expect(host.querySelector<HTMLButtonElement>('.add-ingredient')?.disabled).toBe(true);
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
