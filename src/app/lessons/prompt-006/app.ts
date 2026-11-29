import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-006',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly value = signal<string | null>(null);
  readonly safe = computed(() => this.value()?.toUpperCase() ?? 'No value');
}
