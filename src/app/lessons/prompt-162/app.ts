import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';

import { BreakpointObserver } from '@angular/cdk/layout';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-prompt-162',
  standalone: true,
  imports: [MatToolbarModule, MatSidenavModule, MatListModule, MatButtonModule, RouterLink],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly narrow = toSignal(
    inject(BreakpointObserver)
      .observe('(max-width:700px)')
      .pipe(map((result) => result.matches)),
    { initialValue: true },
  );
  readonly section = toSignal(
    inject(ActivatedRoute).queryParamMap.pipe(map((params) => params.get('section') ?? 'overview')),
    { initialValue: 'overview' },
  );
}
