import { Component, signal } from '@angular/core';
import { CourseUiBadge, CourseUiCounter } from 'course-ui';
@Component({
  selector: 'app-root',
  imports: [CourseUiBadge, CourseUiCounter],
  template:
    '<main><h1>Separate packaged-library consumer</h1><course-ui-badge label="Administration application"/><course-ui-counter [(value)]="count"/><p>Admin-owned value: {{count()}}</p></main>',
  styles: 'main{font-family:Arial;padding:40px}',
})
export class App {
  readonly count = signal(0);
}
