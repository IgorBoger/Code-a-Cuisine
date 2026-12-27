import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import type { Preferences } from '../models/preferences';
import { PreferencesStorage } from './preferences-storage';

const key = 'preferences';
const draft: Preferences = {
  portions: 12,
  cooks: 3,
  cookingTime: '',
  cuisine: 'italian',
  dietPreferences: 'no-preferences',
};
let storage: PreferencesStorage;

/**
 * Creates a storage service with an empty preference entry.
 * @returns {void} Isolates each draft.
 */
beforeEach(() => {
  localStorage.removeItem(key);
  storage = TestBed.inject(PreferencesStorage);
});

/**
 * Restores storage after simulating unavailable browser APIs.
 * @returns {void} Removes the test draft and global stubs.
 */
afterEach(() => {
  vi.unstubAllGlobals();
  localStorage.removeItem(key);
});

/**
 * Checks empty and partially completed drafts at both counter limits.
 * @returns {void} Verifies that an explicit diet choice remains distinct from an empty one.
 */
it('round-trips partial drafts and explicit no-preference selections', () => {
  expect(storage.loadPreferences()).toBeNull();
  expect(storage.savePreferences(draft)).toBe(true);
  expect(storage.loadPreferences()).toEqual(draft);
  const minimum = { ...draft, portions: 1, cooks: 1, dietPreferences: '' } as const;
  expect(storage.savePreferences(minimum)).toBe(true);
  expect(storage.loadPreferences()).toEqual(minimum);
});

/**
 * Rejects invalid JSON and incompatible snapshots before updating the form.
 * @returns {void} Verifies fallback for malformed, incomplete or unexpected values.
 */
it('rejects invalid stored preferences', () => {
  localStorage.setItem(key, '{');
  expect(storage.loadPreferences()).toBeNull();
  for (const value of invalidDrafts) {
    localStorage.setItem(key, JSON.stringify(value));
    expect(storage.loadPreferences()).toBeNull();
  }
});

const invalidDrafts = [
  null,
  [],
  {},
  { ...draft, extra: true },
  { ...draft, portions: 0 },
  { ...draft, portions: 13 },
  { ...draft, cooks: 1.5 },
  { ...draft, cooks: 4 },
  { ...draft, cooks: '2' },
  { ...draft, cuisine: 'unknown' },
  { ...draft, dietPreferences: null },
  { ...draft, cookingTime: 'fast' },
];

/**
 * Protects an existing draft when a counter exceeds its limit.
 * @returns {void} Verifies that the previous preferences remain available.
 */
it('does not replace a valid draft with an invalid one', () => {
  storage.savePreferences(draft);
  expect(storage.savePreferences({ ...draft, cooks: 0 })).toBe(false);
  expect(storage.loadPreferences()).toEqual(draft);
});

/**
 * Simulates a browser with inaccessible local storage.
 * @returns {void} Checks that neither operation interrupts the page.
 */
it('handles storage access failures', () => {
  vi.stubGlobal('localStorage', undefined);
  expect(storage.savePreferences(draft)).toBe(false);
  expect(storage.loadPreferences()).toBeNull();
});
