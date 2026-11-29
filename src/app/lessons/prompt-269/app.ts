import { Component, computed, signal, untracked } from '@angular/core';

@Component({
  selector: 'app-prompt-269',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly count = signal(1);
  readonly broken = computed(() => untracked(this.count) * 2);
  readonly fixed = computed(() => this.count() * 2);
  readonly increment = (n: number) => n + 1;
}
