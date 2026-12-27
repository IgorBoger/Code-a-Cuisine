import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PreferenceCounter } from '../preference-counter/preference-counter';

@Component({
  imports: [RouterLink, PreferenceCounter],
  selector: 'app-preferences',
  styleUrl: './preferences.scss',
  templateUrl: './preferences.html',
})
export class Preferences {
  portions = 2;
  cooks = 1;
}
