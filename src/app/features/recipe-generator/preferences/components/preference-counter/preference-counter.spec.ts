import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { PreferencesPage } from '../../preferences-page';
import { PreferenceCounter } from './preference-counter';

/**
 * Prevents saved counter values from affecting the next test.
 * @returns {void} Clears only the preferences draft.
 */
afterEach(() => {
  localStorage.removeItem('preferences');
});

/**
 * Renders both counters with the actual inputs from the preferences page.
 * @returns {void} Verifies the two initial values, labels and configured limits.
 */
it('configures two portions and one cook independently', () => {
  const fixture = renderPreferences();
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

/**
 * Renders both counters with the bindings used on the preferences page.
 * @returns {ComponentFixture<PreferencesPage>} Rendered preferences for button interaction tests.
 */
function renderPreferences(): ComponentFixture<PreferencesPage> {
  TestBed.configureTestingModule({ providers: [provideRouter([])] });
  const fixture = TestBed.createComponent(PreferencesPage);
  fixture.detectChanges();
  return fixture;
}

/**
 * Checks both limits using the visible controls of one counter.
 * @param {string} unit - Plural unit used in the accessible button names.
 * @param {number} max - Expected upper limit.
 * @returns {void} Verifies disabled states and the displayed boundary values.
 */
function checkLimits(unit: string, max: number): void {
  const fixture = renderPreferences();
  const minus = findButton(fixture, 'Decrease ' + unit);
  const plus = findButton(fixture, 'Increase ' + unit);
  const value = minus.parentElement!.querySelector('.value')!;
  moveToLimit(fixture, minus, max);
  expect(value.textContent).toBe('1');
  expect(minus.disabled).toBe(true);
  expect(plus.disabled).toBe(false);
  moveToLimit(fixture, plus, max);
  expect(value.textContent).toBe(String(max));
  expect(plus.disabled).toBe(true);
  expect(minus.disabled).toBe(false);
}

/**
 * Clicks once beyond the allowed range to exercise the disabled button.
 * @param {ComponentFixture<PreferencesPage>} fixture - Rendered parent with both counters.
 * @param {HTMLButtonElement} button - Increment or decrement control.
 * @param {number} clicks - Number of attempted clicks.
 * @returns {void} Refreshes the bindings after each click.
 */
function moveToLimit(
  fixture: ComponentFixture<PreferencesPage>,
  button: HTMLButtonElement,
  clicks: number,
): void {
  for (let index = 0; index < clicks; index++) {
    button.click();
    fixture.detectChanges();
  }
}

/**
 * Exercises the portion controls through the rendered buttons.
 * @returns {void} Verifies the limits of 1 and 12 portions.
 */
it('disables the portion buttons at their limits', () => {
  checkLimits('Portions', 12);
});

/**
 * Exercises the cook controls through the rendered buttons.
 * @returns {void} Verifies the limits of 1 and 3 cooks.
 */
it('disables the cook buttons at their limits', () => {
  checkLimits('People', 3);
});

/**
 * Calls both handlers directly to exercise the guards without the browser.
 * @returns {void} Verifies that neither boundary emits an invalid value.
 */
it('rejects direct calls beyond either limit', () => {
  const fixture = createCounter('Person', 'People', 3);
  const counter = fixture.componentInstance;
  const emit = vi.spyOn(counter.valueChange, 'emit');
  counter.decrement();
  fixture.componentRef.setInput('value', 3);
  fixture.detectChanges();
  counter.increment();
  expect(emit).not.toHaveBeenCalled();
});

/**
 * Changes each counter and checks that the other keeps its value.
 * @returns {void} Verifies independent two-way bindings and unit labels.
 */
it('updates portions and cooks independently', () => {
  const fixture = renderPreferences();
  const host: HTMLElement = fixture.nativeElement;
  const labels = host.querySelectorAll('.quantity');
  findButton(fixture, 'Decrease Portions').click();
  fixture.detectChanges();
  expect(labels[0].textContent?.trim()).toBe('1 Portion');
  expect(labels[1].textContent?.trim()).toBe('1 Person');
  findButton(fixture, 'Increase People').click();
  fixture.detectChanges();
  expect(labels[0].textContent?.trim()).toBe('1 Portion');
  expect(labels[1].textContent?.trim()).toBe('2 People');
});

/**
 * Locates a counter button by its accessible name.
 * @param {ComponentFixture<PreferencesPage>} fixture - Rendered preferences page.
 * @param {string} label - Accessible button name.
 * @returns {HTMLButtonElement} Matching control.
 */
function findButton(fixture: ComponentFixture<PreferencesPage>, label: string): HTMLButtonElement {
  const host: HTMLElement = fixture.nativeElement;
  return host.querySelector<HTMLButtonElement>(`[aria-label="${label}"]`)!;
}
