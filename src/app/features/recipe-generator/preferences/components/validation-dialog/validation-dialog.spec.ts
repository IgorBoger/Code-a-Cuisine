import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ValidationDialog } from './validation-dialog';

let dialog: HTMLDialogElement;

/**
 * Renders the dialog with routing enabled for the ingredient link.
 * @returns {void} Makes the native dialog available to each test.
 */
beforeEach(() => {
  TestBed.configureTestingModule({ providers: [provideRouter([])] });
  const fixture = TestBed.createComponent(ValidationDialog);
  fixture.detectChanges();
  dialog = fixture.nativeElement.querySelector('dialog');
});

/**
 * Checks the initial state and accessible explanation of the quantity issue.
 * @returns {void} Verifies the title and description referenced by the dialog.
 */
it('starts closed and explains insufficient ingredient quantities', () => {
  expect(dialog.hasAttribute('open')).toBe(false);
  const title = dialog.querySelector('#' + dialog.getAttribute('aria-labelledby'));
  const description = dialog.querySelector('#' + dialog.getAttribute('aria-describedby'));
  expect(title?.textContent).toContain('Not quite enough');
  expect(description?.textContent).toContain('ingredient quantities');
});

/**
 * Checks both ways to leave the dialog.
 * @returns {void} Verifies native dismissal and the ingredient route.
 */
it('offers a close button and a link back to ingredients', () => {
  const close = dialog.querySelector('form[method="dialog"] button[type="submit"]');
  expect(close?.getAttribute('aria-label')).toBe('Close dialog');
  expect(dialog.querySelector('a')?.getAttribute('href')).toBe('/generate-recipe');
});
