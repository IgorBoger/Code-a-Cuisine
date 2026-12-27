import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { vi } from 'vitest';
import { routes } from '../../../app.routes';
import { IngredientStorage } from '../../../core/services/ingredient-storage';
import { IngredientInput } from './components/ingredient-input/ingredient-input';
import { PreferencesPage } from '../preferences/preferences-page';
import { IngredientsPage } from './ingredients-page';

const storageKey = 'code-a-cuisine-ingredients';

/**
 * Isolates generator tests from previously saved ingredients.
 * @returns {void} Clears only the ingredient draft in the test environment.
 */
function clearDraft(): void {
  localStorage.removeItem(storageKey);
}

/**
 * Provides the application routes for the generator's Next step button.
 * @returns {void} Starts each test with an empty ingredient draft.
 */
beforeEach(() => {
  TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  clearDraft();
});
afterEach(clearDraft);

/**
 * Checks that Angular can render the standalone generator page.
 * @returns {Promise<void>} Resolves after the component has rendered and been verified.
 */
it('creates the recipe generator', async () => {
  const fixture = TestBed.createComponent(IngredientsPage);
  await fixture.whenStable();
  expect(fixture.componentInstance).toBeInstanceOf(IngredientsPage);
});

const pasta = { name: 'Pasta', amount: 100, unit: 'gram' } as const;
const milk = { name: 'Milk', amount: 100, unit: 'ml' } as const;

/**
 * Checks that adding an ingredient unlocks navigation to Preferences.
 * @returns {Promise<void>} Resolves after checking the destination URL and component.
 */
it('opens preferences through Next step after adding an ingredient', async () => {
  const harness = await RouterTestingHarness.create();
  await harness.navigateByUrl('/generate-recipe', IngredientsPage);
  const page = harness.routeNativeElement!;
  expect(page.querySelector('.next-step')).toBeNull();
  const form = harness.routeDebugElement!.query(By.directive(IngredientInput));
  form.injector.get(IngredientInput).ingredientAdded.emit(pasta);
  harness.detectChanges();
  page.querySelector<HTMLButtonElement>('.next-step')!.click();
  await harness.fixture.whenStable();
  expect(TestBed.inject(Router).url).toBe('/preferences');
  expect(harness.routeDebugElement?.componentInstance).toBeInstanceOf(PreferencesPage);
});

/**
 * Checks that removing an absent ingredient leaves the draft untouched.
 * @returns {void} Verifies that the generator skips the storage call.
 */
it('skips saving when the ingredient is already absent', () => {
  const fixture = TestBed.createComponent(IngredientsPage);
  const save = vi.spyOn(TestBed.inject(IngredientStorage), 'saveIngredients');
  fixture.componentInstance.removeIngredient(pasta);
  expect(save).not.toHaveBeenCalled();
  save.mockRestore();
});

/**
 * Recreates the generator between changes to verify persistence.
 * @returns {void} Checks order, duplicate protection and deletion across page visits.
 */
it('restores saved ingredients and persists deletions across visits', () => {
  const first = TestBed.createComponent(IngredientsPage);
  first.detectChanges();
  first.componentInstance.addIngredient(pasta);
  first.componentInstance.addIngredient(milk);
  first.componentInstance.addIngredient({ ...pasta, name: 'PASTA', amount: 200 });
  first.destroy();
  const second = TestBed.createComponent(IngredientsPage);
  expect(second.componentInstance.ingredients).toEqual([milk, pasta]);
  second.componentInstance.removeIngredient(milk);
  second.destroy();
  expect(TestBed.createComponent(IngredientsPage).componentInstance.ingredients).toEqual([pasta]);
});

/**
 * Checks that each form submission reaches the generator exactly once.
 * @returns {void} Verifies the parent array and its ordering.
 */
it('receives complete ingredients from the input, newest first', () => {
  const fixture = TestBed.createComponent(IngredientsPage);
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
  const fixture = TestBed.createComponent(IngredientsPage);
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
  const fixture = TestBed.createComponent(IngredientsPage);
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

/**
 * Checks the saved draft after deleting the only ingredient.
 * @returns {void} Verifies that no empty storage entry remains.
 */
it('clears the draft after removing the last ingredient', () => {
  const fixture = TestBed.createComponent(IngredientsPage);
  fixture.detectChanges();
  fixture.componentInstance.addIngredient(pasta);
  expect(localStorage.getItem(storageKey)).not.toBeNull();
  fixture.componentInstance.removeIngredient(pasta);
  expect(localStorage.getItem(storageKey)).toBeNull();
});

/**
 * Opens a saved row in the generator so keyboard tests use real component bindings.
 * @returns {ComponentFixture<IngredientsPage>} Generator with the Pasta editor open.
 */
function openEditor() {
  localStorage.setItem(storageKey, JSON.stringify([milk, pasta]));
  const fixture = TestBed.createComponent(IngredientsPage);
  fixture.detectChanges();
  const host: HTMLElement = fixture.nativeElement;
  host.querySelector<HTMLButtonElement>('[aria-label="Edit Pasta"]')?.click();
  fixture.detectChanges();
  return fixture;
}

/**
 * Checks the focused amount input and the complete save path.
 * @returns {void} Verifies the saved amount, name and list order.
 */
it('focuses the amount and saves on Enter', () => {
  const fixture = openEditor();
  const host: HTMLElement = fixture.nativeElement;
  const amount = host.querySelector<HTMLInputElement>('.editor input')!;
  expect(document.activeElement).toBe(amount);
  amount.value = '250';
  amount.dispatchEvent(new Event('input'));
  amount.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
  fixture.detectChanges();
  expect(host.querySelector('.confirm')).toBeNull();
  const saved = TestBed.inject(IngredientStorage).loadIngredients();
  expect(saved).toEqual([milk, { ...pasta, amount: 250 }]);
});

/**
 * Checks cancellation independently of which element has focus.
 * @returns {void} Verifies that Escape leaves the saved list untouched.
 */
it('cancels the editor on Escape outside the row', () => {
  const fixture = openEditor();
  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
  fixture.detectChanges();
  expect(fixture.nativeElement.querySelector('.confirm')).toBeNull();
  expect(TestBed.inject(IngredientStorage).loadIngredients()).toEqual([milk, pasta]);
});

/**
 * Checks the boundary of the active row.
 * @returns {void} Verifies that only an outside click discards the edited amount.
 */
it('keeps edits inside the row and discards them on outside clicks', () => {
  const fixture = openEditor();
  const host: HTMLElement = fixture.nativeElement;
  const amount = host.querySelector<HTMLInputElement>('.editor input')!;
  amount.value = '300';
  amount.dispatchEvent(new Event('input'));
  amount.click();
  fixture.detectChanges();
  expect(host.querySelector('.confirm')).not.toBeNull();
  document.body.click();
  fixture.detectChanges();
  expect(host.querySelector('.confirm')).toBeNull();
  expect(TestBed.inject(IngredientStorage).loadIngredients()).toEqual([milk, pasta]);
});
