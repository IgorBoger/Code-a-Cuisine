import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-preference-counter',
  styleUrl: './preference-counter.scss',
  templateUrl: './preference-counter.html',
})
export class PreferenceCounter {
  readonly label = input.required<string>();
  readonly value = input.required<number>();
  readonly min = input.required<number>();
  readonly max = input.required<number>();
  readonly singular = input.required<string>();
  readonly plural = input.required<string>();
}
