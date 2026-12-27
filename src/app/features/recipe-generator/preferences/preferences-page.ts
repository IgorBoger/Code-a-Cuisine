import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PreferenceCounter } from './components/preference-counter/preference-counter';
import { PreferenceGroup } from './components/preference-group/preference-group';
import { ValidationDialog } from './components/validation-dialog/validation-dialog';

@Component({
  imports: [ReactiveFormsModule, RouterLink, PreferenceCounter, PreferenceGroup, ValidationDialog],
  selector: 'app-preferences-page',
  styleUrls: ['./preferences-page.scss', './mobile-preferences-page.scss'],
  templateUrl: './preferences-page.html',
})
export class PreferencesPage {
  portions = 2;
  cooks = 1;

  /**
   * Tracks the three radio groups independently of the portion and cook counters.
   * An empty string represents a group without a selection.
   */
  readonly preferencesForm = new FormGroup({
    cookingTime: new FormControl('', { nonNullable: true }),
    cuisine: new FormControl('', { nonNullable: true }),
    dietPreferences: new FormControl('', { nonNullable: true }),
  });
}
