import { Component, model, signal } from '@angular/core';

@Component({
  selector: 'quantity-stepper',
  template: '<button (click)="value.update(increment)">Child: {{value()}}</button>',
})
class QuantityStepper {
  readonly value = model(1);
  readonly increment = (n: number) => n + 1;
}

@Component({
  selector: 'app-prompt-034',
  standalone: true,
  imports: [QuantityStepper],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly quantity = signal(1);
}
