import { Component, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({ selector: 'signal-course', template: '<p>Child input: {{title()}}</p>' })
class SignalCourse {
  readonly title = input.required<string>();
}

@Component({
  selector: 'app-prompt-031',
  standalone: true,
  imports: [SignalCourse, FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly title = signal('Signals');
}
