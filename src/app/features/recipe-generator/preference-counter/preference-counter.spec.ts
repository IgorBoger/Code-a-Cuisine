import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { Preferences } from '../preferences/preferences';
import { PreferenceCounter } from './preference-counter';

/**
 * Renders both counters with the actual inputs from the preferences page.
 * @returns {void} Verifies the two initial values, labels and configured limits.
 */
it('configures two portions and one cook independently', () => {
  TestBed.configureTestingModule({ providers: [provideRouter([])] });
  const fixture = TestBed.createComponent(Preferences);
  fixture.detectChanges();
  const counters = fixture.debugElement.queryAll(By.directive(PreferenceCounter));
  expect(counters).toHaveLength(2);
  const portions = counters[0].injector.get(PreferenceCounter);
  const cooks = counters[1].injector.get(PreferenceCounter);
  expect([portions.min(), portions.value(), portions.max()]).toEqual([1, 2, 12]);
  expect([cooks.min(), cooks.value(), cooks.max()]).toEqual([1, 1, 3]);
  expect(counters[0].nativeElement.textContent).toContain('2 Portions');
  expect(counters[1].nativeElement.textContent).toContain('1 Person');
});

/**
 * Provides every required input before rendering a counter.
 * @param {string} singular - Unit shown for one item.
 * @param {string} plural - Unit shown for multiple items.
 * @param {number} max - Maximum configured for the counter.
 * @returns {ComponentFixture<PreferenceCounter>} Counter initialized with a value of one.
 */
function createCounter(singular: string, plural: string, max: number) {
  const fixture = TestBed.createComponent(PreferenceCounter);
  const counter = fixture.componentRef;
  counter.setInput('label', 'How many?');
  counter.setInput('value', 1);
  counter.setInput('min', 1);
  counter.setInput('max', max);
  counter.setInput('singular', singular);
  counter.setInput('plural', plural);
  fixture.detectChanges();
  return fixture;
}

/**
 * Checks both unit pairs when the parent changes the input value.
 * @returns {void} Verifies the label and singular and plural forms.
 */
it('updates the displayed unit when the value changes', () => {
  for (const [singular, plural, max] of [
    ['Portion', 'Portions', 12],
    ['Person', 'People', 3],
  ] as const) {
    const fixture = createCounter(singular, plural, max);
    const host: HTMLElement = fixture.nativeElement;
    expect(host.textContent).toContain('How many?');
    expect(host.textContent?.trim().endsWith('1 ' + singular)).toBe(true);
    fixture.componentRef.setInput('value', 2);
    fixture.detectChanges();
    expect(host.textContent).toContain('2 ' + plural);
  }
});
