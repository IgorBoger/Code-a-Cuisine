import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PreferenceCounter } from './components/preference-counter/preference-counter';

@Component({
  imports: [RouterLink, PreferenceCounter],
  selector: 'app-preferences-page',
  styleUrl: './preferences-page.scss',
  templateUrl: './preferences-page.html',
})
export class PreferencesPage {
  portions = 2;
  cooks = 1;
}
