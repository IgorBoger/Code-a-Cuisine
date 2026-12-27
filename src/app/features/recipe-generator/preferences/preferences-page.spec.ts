import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { vi } from 'vitest';
import { PreferencesStorage } from '../../../core/services/preferences-storage';
import { routes } from '../../../app.routes';
import { IngredientStorage } from '../../../core/services/ingredient-storage';
import { IngredientsPage } from '../ingredients/ingredients-page';
import { PreferencesPage } from './preferences-page';

const pasta = { name: 'Pasta', amount: 100, unit: 'gram' } as const;

/**
 * Registers the application routes and prepares a saved ingredient.
 * @returns {void} Makes the draft available to the generator on return.
 */
beforeEach(() => {
  localStorage.removeItem('preferences');
  TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  TestBed.inject(IngredientStorage).saveIngredients([pasta]);
});

/**
 * Isolates the saved ingredient from other tests.
 * @returns {void} Removes the test draft.
 */
afterEach(() => {
  vi.restoreAllMocks();
  localStorage.removeItem('preferences');
  TestBed.inject(IngredientStorage).saveIngredients([]);
});

/**
 * Checks the standalone preferences page and the destination of its back link.
 * @returns {Promise<void>} Resolves after checking the rendered link.
 */
it('renders the Ingredients link on the preferences route', async () => {
  const harness = await RouterTestingHarness.create();
  await harness.navigateByUrl('/preferences', PreferencesPage);
  const link = harness.routeNativeElement!.querySelector('a.back-link')!;
  expect(link.textContent).toContain('Ingredients');
  expect(link.getAttribute('href')).toBe('/generate-recipe');
});

/**
 * Follows the back link without relying on browser history.
 * @returns {Promise<void>} Resolves after checking the generator and its restored draft.
 */
it('returns to the generator with the saved ingredient', async () => {
  const harness = await RouterTestingHarness.create('/preferences');
  harness.routeNativeElement!.querySelector<HTMLAnchorElement>('.back-link')!.click();
  await harness.fixture.whenStable();
  expect(TestBed.inject(Router).url).toBe('/generate-recipe');
  const generator = harness.routeDebugElement!.componentInstance;
  expect(generator).toBeInstanceOf(IngredientsPage);
  expect(generator.ingredients).toEqual([pasta]);
});

/**
 * Checks that opening the page does not preselect any preference.
 * @returns {void} Verifies both the form model and the rendered radio buttons.
 */
it('starts with three empty controls and no selected options', () => {
  const fixture = TestBed.createComponent(PreferencesPage);
  fixture.detectChanges();
  expect(fixture.componentInstance.preferencesForm.getRawValue()).toEqual({
    portions: 2,
    cooks: 1,
    cookingTime: '',
    cuisine: '',
    dietPreferences: '',
  });
  expect(fixture.nativeElement.querySelector('input:checked')).toBeNull();
});

const groups = [
  ['cookingTime', ['quick', 'medium', 'complex']],
  ['cuisine', ['german', 'italian', 'indian', 'japanese', 'gourmet', 'fusion']],
  ['dietPreferences', ['vegetarian', 'vegan', 'keto', 'no-preferences']],
] as const;

const initialPreferences = {
  portions: 4,
  cooks: 2,
  cookingTime: 'medium',
  cuisine: 'italian',
  dietPreferences: 'vegan',
} as const;

for (const [name, options] of groups) {
  /**
   * Exercises each radio button against an already populated form.
   * @returns {void} Checks that only the targeted preference changes.
   */
  it(`updates only ${name} when the selection changes`, () => {
    const fixture = TestBed.createComponent(PreferencesPage);
    const root: HTMLElement = fixture.nativeElement;
    const form = fixture.componentInstance.preferencesForm;
    form.setValue(initialPreferences);
    fixture.detectChanges();
    for (const value of options) {
      root.querySelector<HTMLInputElement>(`input[name="${name}"][value="${value}"]`)!.click();
      expect(form.getRawValue()).toEqual({ ...initialPreferences, [name]: value });
      expect(root.querySelectorAll('input:checked')).toHaveLength(3);
    }
  });
}

/**
 * Restores all controls before subscribing to subsequent changes.
 * @returns {void} Verifies that opening a saved draft does not overwrite it.
 */
it('restores a saved form without saving it again', () => {
  const storage = TestBed.inject(PreferencesStorage);
  storage.savePreferences(initialPreferences);
  const save = vi.spyOn(storage, 'savePreferences');
  const fixture = TestBed.createComponent(PreferencesPage);
  fixture.detectChanges();
  expect(fixture.componentInstance.preferencesForm.getRawValue()).toEqual(initialPreferences);
  expect(fixture.nativeElement.querySelectorAll('input:checked')).toHaveLength(3);
  expect(save).not.toHaveBeenCalled();
});

/**
 * Changes both counters and a radio button through the rendered page.
 * @returns {void} Checks the stored snapshot after each interaction.
 */
it('saves counters and choices immediately', () => {
  const fixture = TestBed.createComponent(PreferencesPage);
  fixture.detectChanges();
  const root: HTMLElement = fixture.nativeElement;
  const storage = TestBed.inject(PreferencesStorage);
  const buttons = root.querySelectorAll<HTMLButtonElement>('.increase');
  buttons[0].click();
  expect(storage.loadPreferences()?.portions).toBe(3);
  buttons[1].click();
  expect(storage.loadPreferences()?.cooks).toBe(2);
  root.querySelector<HTMLInputElement>('input[value="italian"]')!.click();
  expect(storage.loadPreferences()?.cuisine).toBe('italian');
});
