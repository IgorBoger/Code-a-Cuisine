import { TestBed } from '@angular/core/testing';
import type { Ingredient } from '../../../core/models/ingredient';
import { IngredientList } from './ingredient-list';

/**
 * Checks the list before the first ingredient is added.
 * @returns {void} Verifies that only the heading is shown.
 */
it('starts with an empty list and a heading', () => {
  const fixture = TestBed.createComponent(IngredientList);
  fixture.detectChanges();
  const host: HTMLElement = fixture.nativeElement;
  expect(host.querySelector('h3')?.textContent).toBe('List of your Ingredients');
  expect(host.querySelectorAll('ol > li')).toHaveLength(0);
});

const pasta: Ingredient = { name: 'Pasta', amount: 100, unit: 'gram' };
const milk: Ingredient = { name: 'Milk', amount: 200, unit: 'ml' };
const egg: Ingredient = { name: 'Egg', amount: 1, unit: 'piece' };

/**
 * Checks that updates to the ingredient input replace the rendered rows.
 * @returns {void} Verifies the row order, names and unit abbreviations.
 */
it('updates from one to three ingredients and omits the piece suffix', () => {
  const fixture = TestBed.createComponent(IngredientList);
  const host: HTMLElement = fixture.nativeElement;
  fixture.componentRef.setInput('ingredients', [pasta]);
  fixture.detectChanges();
  expect(host.querySelectorAll('li')).toHaveLength(1);
  fixture.componentRef.setInput('ingredients', [egg, milk, pasta]);
  fixture.detectChanges();
  const rows = host.querySelectorAll('li');
  expect(rows).toHaveLength(3);
  expect(rows[0].textContent?.trim()).toBe('1 Egg');
  expect(rows[1].textContent?.trim()).toBe('200ml Milk');
  expect(rows[2].textContent?.trim()).toBe('100g Pasta');
});

/**
 * Checks that each ingredient has its own labelled edit and delete controls.
 * @returns {void} Verifies the action names and their initial disabled state.
 */
it('provides two inactive actions per ingredient', () => {
  const fixture = TestBed.createComponent(IngredientList);
  fixture.componentRef.setInput('ingredients', [pasta, egg]);
  fixture.detectChanges();
  const host: HTMLElement = fixture.nativeElement;
  const actions = host.querySelectorAll('li button:disabled');
  expect(actions).toHaveLength(4);
  expect(actions[0].getAttribute('aria-label')).toBe('Edit Pasta');
  expect(actions[1].getAttribute('aria-label')).toBe('Delete Pasta');
  expect(actions[2].getAttribute('aria-label')).toBe('Edit Egg');
  expect(actions[3].getAttribute('aria-label')).toBe('Delete Egg');
});
