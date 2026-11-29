import { Component, Directive, output, signal } from '@angular/core';

@Directive({
  selector: '[courseShortcut]',
  host: { '(keydown.control.enter)': 'committed.emit()' },
})
class CourseShortcut {
  readonly committed = output<void>();
}

@Component({
  selector: 'app-prompt-082',
  standalone: true,
  imports: [CourseShortcut],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly saved = signal(0);
  readonly increment = (n: number) => n + 1;
}
