import { Component, Injectable, computed, inject, signal } from '@angular/core';

@Injectable()
class RiskState {
  readonly fail = signal(true);
}
@Component({ selector: 'boundary-risky-child-253', template: '<p>{{content()}}</p>' })
class RiskyChild {
  private readonly state = inject(RiskState);
  readonly content = computed(() => {
    if (this.state.fail()) throw new Error('Controlled lesson view failure');
    return 'Risky view recovered';
  });
}
@Component({
  selector: 'projection-shell',
  template: '<section><h3>Projection container</h3><ng-content/></section>',
})
class ProjectionShell {}

@Component({
  selector: 'app-prompt-253',
  standalone: true,
  imports: [RiskyChild, ProjectionShell],
  providers: [RiskState],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly state = inject(RiskState);
}
