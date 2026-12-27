import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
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
  TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  TestBed.inject(IngredientStorage).saveIngredients([pasta]);
});

/**
 * Isolates the saved ingredient from other tests.
 * @returns {void} Removes the test draft.
 */
afterEach(() => {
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
