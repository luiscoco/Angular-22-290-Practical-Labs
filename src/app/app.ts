import { afterNextRender, Component, computed, inject, Injector, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { LESSONS } from './lesson-index';
@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet, RouterLinkActive, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly query = signal('');
  readonly lessons = computed(() =>
    LESSONS.filter((l) =>
      (l.number + ' ' + l.title + ' ' + l.section)
        .toLowerCase()
        .includes(this.query().toLowerCase()),
    ),
  );
  constructor() {
    const owner = inject(Injector),
      router = inject(Router);
    router.events.pipe(takeUntilDestroyed()).subscribe((event) => {
      if (event instanceof NavigationEnd)
        afterNextRender(
          () => {
            const fragment = router.parseUrl(event.urlAfterRedirects).fragment;
            const target = fragment
              ? document.getElementById(fragment)
              : document.querySelector<HTMLElement>('main');
            target?.focus({ preventScroll: true });
          },
          { injector: owner },
        );
    });
  }
}
