import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-prompt-053',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly enabled = signal(false);
  readonly value = signal(10);
  readonly result = computed(() => (this.enabled() ? this.value() * 2 : 0));
}
