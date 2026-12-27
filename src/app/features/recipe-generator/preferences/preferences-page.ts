import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PreferenceCounter } from './components/preference-counter/preference-counter';
import { PreferenceGroup } from './components/preference-group/preference-group';

@Component({
  imports: [RouterLink, PreferenceCounter, PreferenceGroup],
  selector: 'app-preferences-page',
  styleUrl: './preferences-page.scss',
  templateUrl: './preferences-page.html',
})
export class PreferencesPage {
  portions = 2;
  cooks = 1;
}
