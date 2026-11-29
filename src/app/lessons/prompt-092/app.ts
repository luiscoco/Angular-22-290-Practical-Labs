import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';

@Component({
  selector: 'app-prompt-092',
  standalone: true,
  imports: [RouterLink],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly router = inject(Router);
  readonly tab = toSignal(
    inject(ActivatedRoute).queryParamMap.pipe(map((p) => p.get('tab') ?? 'overview')),
    { initialValue: 'overview' },
  );
  navigate() {
    this.router.navigate(['/prompt-092'], { queryParams: { tab: 'lessons' } });
  }
}
