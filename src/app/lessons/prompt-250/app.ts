import { Component, inject, input, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

interface Course {
  id: string;
  name: string;
  role: string;
}

@Component({
  selector: 'app-prompt-250',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly course = input.required<Course>();
  private readonly route = inject(ActivatedRoute);
  readonly refreshes = signal(0);
  refresh() {
    const owned = this.route.resources?.['course'];
    if (owned?.reload()) this.refreshes.update((n) => n + 1);
  }
}
