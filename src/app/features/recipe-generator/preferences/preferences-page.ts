import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { PreferenceCounter } from './components/preference-counter/preference-counter';
import { PreferenceGroup } from './components/preference-group/preference-group';
import { ValidationDialog } from './components/validation-dialog/validation-dialog';
import type { Preferences } from '../../../core/models/preferences';
import { PreferencesStorage } from '../../../core/services/preferences-storage';

@Component({
  imports: [ReactiveFormsModule, RouterLink, PreferenceCounter, PreferenceGroup, ValidationDialog],
  selector: 'app-preferences-page',
  styleUrls: ['./preferences-page.scss', './mobile-preferences-page.scss'],
  templateUrl: './preferences-page.html',
})
export class PreferencesPage {
  private readonly preferencesStorage = inject(PreferencesStorage);

  /**
   * Tracks portion counts, cooks and selected recipe preferences.
   * Empty strings represent preferences without a selection.
   */
  readonly preferencesForm = new FormGroup({
    portions: new FormControl(2, { nonNullable: true }),
    cooks: new FormControl(1, { nonNullable: true }),
    cookingTime: new FormControl<Preferences['cookingTime']>('', { nonNullable: true }),
    cuisine: new FormControl<Preferences['cuisine']>('', { nonNullable: true }),
    dietPreferences: new FormControl<Preferences['dietPreferences']>('', { nonNullable: true }),
  });

  /**
   * Restores saved preferences and starts observing form changes.
   */
  constructor() {
    this.loadPreferences();
    this.watchPreferences();
  }

  /**
   * Observes form changes until the component is destroyed.
   * @returns {void} Registers automatic preference persistence.
   */
  private watchPreferences(): void {
    /**
     * Persists the current form values after each change.
     * @returns {void} Saves the updated preferences.
     */
    this.preferencesForm.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => {
      this.savePreferences();
    });
  }

  /**
   * Saves all current preference values to local storage.
   * @returns {void} Passes the complete form data to the storage service.
   */
  private savePreferences(): void {
    this.preferencesStorage.savePreferences(this.preferencesForm.getRawValue());
  }

  /**
   * Restores previously saved recipe preferences.
   * @returns {void} Updates the form without triggering automatic saving.
   */
  private loadPreferences(): void {
    const preferences = this.preferencesStorage.loadPreferences();
    if (preferences) {
      this.preferencesForm.setValue(preferences, { emitEvent: false });
    }
  }
}
