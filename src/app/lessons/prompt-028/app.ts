import { Component, input, output, signal } from '@angular/core';

@Component({
  selector: 'save-action',
  template: '<button [disabled]="disabled()" (click)="saved.emit()">{{label()}}</button>',
})
class SaveAction {
  readonly label = input('Save');
  readonly disabled = input(false);
  readonly saved = output<void>();
}

@Component({
  selector: 'app-prompt-028',
  standalone: true,
  imports: [SaveAction],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly saved = signal(0);
  readonly increment = (n: number) => n + 1;
}
