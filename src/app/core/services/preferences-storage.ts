import { Service } from '@angular/core';
import { cookingTimes, cuisines, diets, type Preferences } from '../models/preferences';

@Service()
export class PreferencesStorage {
  private readonly storageKey = 'preferences';

  /**
   * Stores the current draft without interrupting editing if storage is unavailable.
   * @param {Preferences} preferences - The complete form snapshot.
   * @returns {boolean} Whether the draft was saved.
   */
  savePreferences(preferences: Preferences): boolean {
    try {
      if (!this.isValidPreferences(preferences)) return false;
      localStorage.setItem(this.storageKey, JSON.stringify(preferences));
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Reads a draft without trusting the stored JSON.
   * @returns {Preferences | null} Valid preferences or null for missing or unreadable data.
   */
  loadPreferences(): Preferences | null {
    try {
      const stored = localStorage.getItem(this.storageKey);
      if (stored === null) return null;
      const draft: unknown = JSON.parse(stored);
      return this.isValidPreferences(draft) ? draft : null;
    } catch {
      return null;
    }
  }

  /**
   * Checks the exact shape required by FormGroup.setValue and the allowed choices.
   * @param {unknown} draft - Candidate preferences from storage or the form.
   * @returns {boolean} Whether the draft can populate all five controls.
   */
  private isValidPreferences(draft: unknown): draft is Preferences {
    if (!draft || typeof draft !== 'object' || Array.isArray(draft)) return false;
    const data = draft as Partial<Preferences>;
    if (Object.keys(data).length !== 5) return false;
    return (
      this.isCount(data.portions, 12) && this.isCount(data.cooks, 3) && this.hasValidChoices(data)
    );
  }

  /**
   * Accepts known options and empty strings for groups without a selection.
   * @param {Partial<Preferences>} data - Unverified draft fields.
   * @returns {boolean} Whether all three choices are present and supported.
   */
  private hasValidChoices(data: Partial<Preferences>): boolean {
    return (
      data.cookingTime !== undefined &&
      cookingTimes.includes(data.cookingTime) &&
      data.cuisine !== undefined &&
      cuisines.includes(data.cuisine) &&
      data.dietPreferences !== undefined &&
      diets.includes(data.dietPreferences)
    );
  }

  /**
   * Checks a counter against its inclusive limits.
   * @param {unknown} value - Candidate counter value.
   * @param {number} maximum - Highest selectable count.
   * @returns {boolean} Whether the value is a whole number in range.
   */
  private isCount(value: unknown, maximum: number): boolean {
    return typeof value === 'number' && Number.isInteger(value) && value >= 1 && value <= maximum;
  }
}
