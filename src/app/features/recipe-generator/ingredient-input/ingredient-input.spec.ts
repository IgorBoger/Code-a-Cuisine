import { TestBed } from '@angular/core/testing';
import { IngredientInput } from './ingredient-input';

/** Checks the empty ingredient form before a quantity or ingredient is entered. */
it('starts with empty fields, grams selected and the add button disabled', () => {
  const fixture = TestBed.createComponent(IngredientInput);
  fixture.detectChanges();
  const host: HTMLElement = fixture.nativeElement;
  expect(host.querySelector<HTMLInputElement>('#ingredient')?.value).toBe('');
  expect(host.querySelector<HTMLInputElement>('#amount')?.value).toBe('');
  expect(host.querySelector('select')?.value).toBe('gram');
  expect(host.querySelector('button')?.disabled).toBe(true);
});
