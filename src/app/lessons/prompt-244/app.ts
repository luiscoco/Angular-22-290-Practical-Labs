import {
  Component,
  Directive,
  ViewContainerRef,
  input,
  inputBinding,
  signal,
  viewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'dynamic-course-card-244',
  template: '<section><h3>{{title()}}</h3></section>',
})
class CourseCard {
  readonly title = input.required<string>();
}
@Directive({
  selector: '[courseHighlight]',
  host: {
    '[style.background-color]': 'color()',
    style: 'display:block;padding:12px;border-radius:12px',
  },
})
class Highlight {
  readonly color = input('#e8ddff');
}

@Component({
  selector: 'app-prompt-244',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly color = signal('#e8ddff');
  readonly slot = viewChild.required('slot', { read: ViewContainerRef });
  create() {
    this.slot().clear();
    this.slot().createComponent(CourseCard, {
      bindings: [inputBinding('title', () => 'Host directive course')],
      directives: [{ type: Highlight, bindings: [inputBinding('color', this.color)] }],
    });
  }
}
