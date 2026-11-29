import { Component, Injectable, computed, inject, signal } from '@angular/core';

import { CourseErrors } from '../../error-support';
@Injectable()
class RiskState {
  readonly fail = signal(true);
}
@Component({ selector: 'boundary-risky-child-255', template: '<p>{{content()}}</p>' })
class RiskyChild {
  private readonly state = inject(RiskState);
  readonly content = computed(() => {
    if (this.state.fail()) throw new Error('Controlled lesson view failure');
    return 'Risky view recovered';
  });
}

@Component({
  selector: 'app-prompt-255',
  standalone: true,
  imports: [RiskyChild],
  providers: [RiskState],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly state = inject(RiskState);
  readonly errors = inject(CourseErrors);
}
