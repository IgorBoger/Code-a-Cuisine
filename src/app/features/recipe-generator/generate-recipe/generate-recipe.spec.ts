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

const pasta = { name: 'Pasta', amount: 100, unit: 'gram' };
const milk = { name: 'Milk', amount: 100, unit: 'ml' };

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
