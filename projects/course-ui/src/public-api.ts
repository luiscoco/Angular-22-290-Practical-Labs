import { Component, input, model } from '@angular/core';
@Component({
  selector: 'course-ui-badge',
  template: '<strong class="badge">{{label()}}</strong>',
  styles:
    '.badge{display:inline-block;padding:12px 20px;background:#ece4ff;color:#34136b;border-radius:24px}',
})
export class CourseUiBadge {
  readonly label = input('Shared course badge');
}
@Component({
  selector: 'course-ui-counter',
  template: '<button type="button" (click)="increment()">Library count: {{value()}}</button>',
})
export class CourseUiCounter {
  readonly value = model(0);
  increment() {
    this.value.update((n) => n + 1);
  }
}
