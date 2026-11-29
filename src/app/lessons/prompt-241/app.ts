import { Component, ViewContainerRef, input, inputBinding, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({ selector: 'dynamic-course-card', template: '<section><h3>{{title()}}</h3></section>' })
class CourseCard {
  readonly title = input.required<string>();
}

@Component({
  selector: 'app-prompt-241',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly title = signal('Reactive course');
  readonly slot = viewChild.required('slot', { read: ViewContainerRef });
  create() {
    this.slot().clear();
    this.slot().createComponent(CourseCard, { bindings: [inputBinding('title', this.title)] });
  }
}
