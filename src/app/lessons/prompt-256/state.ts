import { Component, input } from '@angular/core';
@Component({
  selector: 'transition-route-state-256',
  template:
    '<section class="transition-panel"><h3>Route state: {{label()}}</h3><p>Navigation has completed and the content is usable.</p></section>',
})
export class TransitionState {
  readonly label = input('one');
}
