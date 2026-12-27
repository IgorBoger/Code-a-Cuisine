import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-preference-group',
  styleUrl: './preference-group.scss',
  templateUrl: './preference-group.html',
})
export class PreferenceGroup {
  readonly label = input.required<string>();
}
