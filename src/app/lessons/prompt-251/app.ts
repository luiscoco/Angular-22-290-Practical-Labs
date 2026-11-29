import { Component, Injectable, computed, inject, signal } from '@angular/core';

@Injectable()
class RiskState {
  readonly fail = signal(true);
}
@Component({ selector: 'boundary-risky-child-251', template: '<p>{{content()}}</p>' })
class RiskyChild {
  private readonly state = inject(RiskState);
  readonly content = computed(() => {
    if (this.state.fail()) throw new Error('Controlled lesson view failure');
    return 'Risky view recovered';
  });
}

@Component({
  selector: 'app-prompt-251',
  standalone: true,
  imports: [RiskyChild],
  providers: [RiskState],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly count = signal(0);
  readonly increment = (n: number) => n + 1;
}
