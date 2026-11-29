import { Component, booleanAttribute, input, numberAttribute } from '@angular/core';

@Component({
  selector: 'transformed-meter',
  template: '<section>Enabled: {{enabled()}}; Count: {{count()}}</section>',
})
class TransformedMeter {
  readonly enabled = input(false, { transform: booleanAttribute });
  readonly count = input(0, { transform: numberAttribute });
}

@Component({
  selector: 'app-prompt-032',
  standalone: true,
  imports: [TransformedMeter],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {}
