import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import type { Ingredient } from '../models/ingredient';
import { IngredientStorage } from './ingredient-storage';

const key = 'code-a-cuisine-ingredients';
const pasta: Ingredient = { name: 'Pasta', amount: 100, unit: 'gram' };
const invalidEntries = [
  null,
  {},
  { ...pasta, name: ' ' },
  { ...pasta, amount: 0 },
  { ...pasta, amount: '100' },
  { ...pasta, unit: 'kg' },
];
let service: IngredientStorage;

/**
 * Creates an isolated ingredient storage service for each test.
 * @returns {void} Clears only the test ingredient entry.
 */
beforeEach(() => {
  service = TestBed.inject(IngredientStorage);
  localStorage.removeItem(key);
});

/**
 * Restores browser storage after each test.
 * @returns {void} Removes mocks and the ingredient entry.
 */
afterEach(() => {
  vi.unstubAllGlobals();
  localStorage.removeItem(key);
});

/**
 * Checks the full lifecycle of a saved list.
 * @returns {void} Verifies creation, retrieval and removal.
 */
it('saves ingredients and removes the entry when the list becomes empty', () => {
  expect(service.loadIngredients()).toEqual([]);
  expect(service.saveIngredients([pasta])).toBe(true);
  expect(localStorage.getItem(key)).toBe(JSON.stringify([pasta]));
  expect(service.loadIngredients()).toEqual([pasta]);
  expect(service.saveIngredients([])).toBe(true);
  expect(localStorage.getItem(key)).toBeNull();
});

/**
 * Checks malformed JSON and entries with an unexpected structure.
 * @returns {void} Verifies that one invalid ingredient invalidates the entire list.
 */
it('rejects malformed or invalid stored lists', () => {
  localStorage.setItem(key, '{');
  expect(service.loadIngredients()).toEqual([]);
  localStorage.setItem(key, JSON.stringify(pasta));
  expect(service.loadIngredients()).toEqual([]);
  for (const item of invalidEntries) {
    localStorage.setItem(key, JSON.stringify([pasta, item]));
    expect(service.loadIngredients()).toEqual([]);
  }
});

/**
 * Simulates unavailable browser storage.
 * @returns {void} Verifies safe reads and unsuccessful writes and removals.
 */
it('handles unavailable storage', () => {
  vi.stubGlobal('localStorage', undefined);
  expect(service.loadIngredients()).toEqual([]);
  expect(service.saveIngredients([pasta])).toBe(false);
  expect(service.saveIngredients([])).toBe(false);
});
