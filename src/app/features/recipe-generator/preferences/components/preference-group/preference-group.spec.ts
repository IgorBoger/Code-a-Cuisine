import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PreferencesPage } from '../../preferences-page';
import { PreferenceGroup } from './preference-group';

/**
 * Checks the required label input and subsequent changes from the parent.
 * @returns {void} Verifies the visible legend inside the fieldset.
 */
it('updates the fieldset legend when the label changes', () => {
  const fixture = TestBed.createComponent(PreferenceGroup);
  const host: HTMLElement = fixture.nativeElement;
  fixture.componentRef.setInput('label', 'Cuisine');
  fixture.detectChanges();
  expect(host.querySelector('fieldset > legend')?.textContent).toBe('Cuisine');
  fixture.componentRef.setInput('label', 'Diet preferences');
  fixture.detectChanges();
  expect(host.querySelector('fieldset > legend')?.textContent).toBe('Diet preferences');
});

/**
 * Renders the real preferences page with its three independent groups.
 * @returns {void} Checks the number, order and labels of the groups.
 */
it('shows cooking time, cuisine and diet preferences in order', () => {
  TestBed.configureTestingModule({ providers: [provideRouter([])] });
  const fixture = TestBed.createComponent(PreferencesPage);
  fixture.detectChanges();
  const host: HTMLElement = fixture.nativeElement;
  const groups = host.querySelectorAll('app-preference-group');
  expect(groups).toHaveLength(3);
  expect(groups[0].querySelector('legend')?.textContent).toBe('Cooking time:');
  expect(groups[1].querySelector('legend')?.textContent).toBe('Cuisine');
  expect(groups[2].querySelector('legend')?.textContent).toBe('Diet preferences');
});
