import { Component, signal } from '@angular/core';

import { CourseUiBadge } from 'course-ui';

@Component({
  selector: 'app-prompt-009',
  standalone: true,
  imports: [CourseUiBadge],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly label = signal('Customer app');
}
