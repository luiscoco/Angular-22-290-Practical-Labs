import { JsonPipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-017',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly prices = signal([5, 10, 20]);
  readonly affordable = computed(() =>
    this.prices()
      .filter((p) => p <= 10)
      .map((p) => p * 2),
  );
  readonly total = computed(() => this.affordable().reduce((a, b) => a + b, 0));
  readonly addPrice = (prices: number[]) => [...prices, 8];
}
