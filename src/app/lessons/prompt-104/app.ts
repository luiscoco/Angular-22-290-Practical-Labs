import { JsonPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-prompt-104',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly router = inject(Router);
  readonly events = signal<string[]>([]);
  readonly navigation = signal(0);
  constructor() {
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe((event) => this.events.update((xs) => [...xs, event.urlAfterRedirects]));
  }
  navigate() {
    this.navigation.update((n) => n + 1);
    this.router.navigate([], { queryParams: { step: this.navigation() } });
  }
}
