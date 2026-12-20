import { TestBed } from '@angular/core/testing';
import { IngredientList } from './ingredient-list';

/** Checks that the list is visible even before the first ingredient is added. */
it('renders the ingredient heading and an empty list', () => {
  const fixture = TestBed.createComponent(IngredientList);
  fixture.detectChanges();
  const host: HTMLElement = fixture.nativeElement;
  expect(host.querySelector('h3')?.textContent).toBe('List of your Ingredients');
  expect(host.querySelector('ul')?.children).toHaveLength(0);
});
