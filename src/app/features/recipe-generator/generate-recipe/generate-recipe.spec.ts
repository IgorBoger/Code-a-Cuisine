import { TestBed } from '@angular/core/testing';
import { GenerateRecipe } from './generate-recipe';

/** Checks that Angular can create and render the standalone generator page. */
it('creates the recipe generator', async () => {
  const fixture = TestBed.createComponent(GenerateRecipe);
  await fixture.whenStable();
  expect(fixture.componentInstance).toBeInstanceOf(GenerateRecipe);
});
