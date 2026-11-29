import { Component, input, output, signal } from '@angular/core';

@Component({
  selector: 'course-card',
  template:
    '<section><h3>{{title()}}</h3><button (click)="selected.emit(title())">Choose course</button></section>',
})
class CourseCard {
  readonly title = input.required<string>();
  readonly selected = output<string>();
}

@Component({
  selector: 'app-prompt-022',
  standalone: true,
  imports: [CourseCard],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly chosen = signal('None');
  readonly courses = ['Signals', 'Routing'];
}
