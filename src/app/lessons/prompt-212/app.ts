import { Component, output, signal } from '@angular/core';

@Component({ selector: 'tested-child', template: '<button (click)="save()">Save child</button>' })
class TestedChild {
  readonly saved = output<string>();
  save() {
    this.saved.emit('Saved from child');
  }
}

@Component({
  selector: 'app-prompt-212',
  standalone: true,
  imports: [TestedChild],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly message = signal('No event received');
}
