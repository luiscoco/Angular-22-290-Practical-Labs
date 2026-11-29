import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';

@Component({
  selector: 'app-prompt-094',
  standalone: true,
  imports: [RouterLink],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly router = inject(Router);
  readonly page = toSignal(
    inject(ActivatedRoute).queryParamMap.pipe(map((p) => Math.max(1, Number(p.get('page')) || 1))),
    { initialValue: 1 },
  );
  next() {
    this.router.navigate([], {
      queryParams: { page: this.page() + 1 },
      queryParamsHandling: 'merge',
    });
  }
}
