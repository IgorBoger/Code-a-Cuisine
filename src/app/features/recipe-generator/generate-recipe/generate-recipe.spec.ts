import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { IngredientInput } from '../ingredient-input/ingredient-input';
import { GenerateRecipe } from './generate-recipe';

/**
 * Checks that Angular can render the standalone generator page.
 * @returns {Promise<void>} Resolves after the component has rendered and been verified.
 */
it('creates the recipe generator', async () => {
  const fixture = TestBed.createComponent(GenerateRecipe);
  await fixture.whenStable();
  expect(fixture.componentInstance).toBeInstanceOf(GenerateRecipe);
});

const pasta = { name: 'Pasta', amount: 100, unit: 'gram' } as const;
const milk = { name: 'Milk', amount: 100, unit: 'ml' } as const;

/**
 * Checks that each form submission reaches the generator exactly once.
 * @returns {void} Verifies the parent array and its ordering.
 */
it('receives complete ingredients from the input, newest first', () => {
  const fixture = TestBed.createComponent(GenerateRecipe);
  fixture.detectChanges();
  const child = fixture.debugElement.query(By.directive(IngredientInput));
  const form = child.injector.get(IngredientInput);
  form.selectIngredient(pasta.name);
  form.amountControl.setValue(pasta.amount);
  form.addIngredient();
  form.selectIngredient(milk.name);
  form.amountControl.setValue(milk.amount);
  form.unitControl.setValue('ml');
  form.addIngredient();
  expect(fixture.componentInstance.ingredients).toEqual([milk, pasta]);
});

/**
 * Checks that an attempted duplicate keeps its input and the original list entry.
 * @returns {void} Verifies case-insensitive matching and the feedback text.
 */
it('preserves both the original row and the attempted quantity on duplicates', () => {
  const fixture = TestBed.createComponent(GenerateRecipe);
  fixture.detectChanges();
  const child = fixture.debugElement.query(By.directive(IngredientInput));
  const form = child.injector.get(IngredientInput);
  fixture.componentInstance.addIngredient(pasta);
  form.selectIngredient(' pasta ');
  form.amountControl.setValue(200);
  form.addIngredient();
  fixture.detectChanges();
  expect(fixture.componentInstance.ingredients).toEqual([pasta]);
  expect(form.amountControl.value).toBe(200);
  expect(child.nativeElement.querySelector('[role="status"]').textContent).toContain('Pasta');
});

/**
 * Checks the list output and next step visibility through actual delete clicks.
 * @returns {void} Verifies that only removing the final row hides the next step.
 */
it('keeps the next step visible until the last ingredient is removed', () => {
  const fixture = TestBed.createComponent(GenerateRecipe);
  const host: HTMLElement = fixture.nativeElement;
  fixture.componentInstance.ingredients = [pasta, milk];
  fixture.detectChanges();
  host.querySelector<HTMLButtonElement>('[aria-label="Delete Milk"]')?.click();
  fixture.detectChanges();
  expect(fixture.componentInstance.ingredients).toEqual([pasta]);
  expect(host.querySelector('.next-step')).not.toBeNull();
  host.querySelector<HTMLButtonElement>('[aria-label="Delete Pasta"]')?.click();
  fixture.detectChanges();
  expect(fixture.componentInstance.ingredients).toHaveLength(0);
  expect(host.querySelector('.next-step')).toBeNull();
});
