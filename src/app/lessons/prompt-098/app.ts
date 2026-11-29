import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

import { RoutingSession } from '../../routing-support';
@Component({
  selector: 'course-internal-98-1',
  template: '<section><h3>Protected course view</h3></section>',
})
export class PrivateCourse {}

@Component({
  selector: 'app-prompt-098',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly auth = inject(RoutingSession);
}
