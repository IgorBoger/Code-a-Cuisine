import { Component, input, output } from '@angular/core';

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
  readonly valueChange = output<number>();

  /**
   * Requests one more portion or cook.
   * @returns {void} Emits the next value only below the configured maximum.
   */
  increment(): void {
    const currentValue = this.value();
    if (currentValue >= this.max()) return;
    this.valueChange.emit(currentValue + 1);
  }

  /**
   * Requests one fewer portion or cook.
   * @returns {void} Emits the next value only above the configured minimum.
   */
  decrement(): void {
    const currentValue = this.value();
    if (currentValue <= this.min()) return;
    this.valueChange.emit(currentValue - 1);
  }
}
