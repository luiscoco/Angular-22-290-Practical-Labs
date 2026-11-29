import { JsonPipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-prompt-218',
  standalone: true,
  imports: [FormsModule, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly input = signal('2,4,6');
  readonly doubled = computed(() =>
    this.input()
      .split(',')
      .map(Number)
      .filter(Number.isFinite)
      .map((n) => n * 2),
  );
}
