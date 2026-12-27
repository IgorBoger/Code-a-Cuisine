import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PreferenceCounter } from './components/preference-counter/preference-counter';
import { PreferenceGroup } from './components/preference-group/preference-group';
import { ValidationDialog } from './components/validation-dialog/validation-dialog';

@Component({
  imports: [RouterLink, PreferenceCounter, PreferenceGroup, ValidationDialog],
  selector: 'app-preferences-page',
  styleUrls: ['./preferences-page.scss', './mobile-preferences-page.scss'],
  templateUrl: './preferences-page.html',
})
export class PreferencesPage {
  portions = 2;
  cooks = 1;
}
