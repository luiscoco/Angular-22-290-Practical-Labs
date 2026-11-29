import { Component, Directive, signal } from '@angular/core';

@Directive({
  host: {
    '(focus)': 'focused.set(true)',
    '(blur)': 'focused.set(false)',
    '[class.focused]': 'focused()',
  },
})
class FocusRing {
  readonly focused = signal(false);
}
@Component({
  selector: 'button[courseAction]',
  hostDirectives: [FocusRing],
  template: '<ng-content/>',
  styles: ':host.focused{outline:4px solid #00a4dd;outline-offset:4px}',
})
class CourseAction {}

@Component({
  selector: 'app-prompt-083',
  standalone: true,
  imports: [CourseAction],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {}
