import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

import { LifetimeLog, ScopedRouteService } from '../../routing-support';
@Component({
  selector: 'course-internal-109-1',
  template: '<section><h3>Scoped route service active</h3></section>',
})
export class ScopedFeature {
  readonly service = inject(ScopedRouteService);
}
@Component({ selector: 'course-internal-109-2', template: '<p>Outside the scoped route.</p>' })
export class OutsideFeature {}

@Component({
  selector: 'app-prompt-109',
  standalone: true,
  imports: [RouterLink, RouterOutlet, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly log = inject(LifetimeLog);
}
