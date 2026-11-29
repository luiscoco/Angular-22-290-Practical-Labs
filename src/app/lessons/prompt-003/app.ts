import { Component, inject } from '@angular/core';

import { CourseStore } from './core/course.store';
import { CourseBadge } from './shared/course-badge';

@Component({
  selector: 'app-prompt-003',
  standalone: true,
  imports: [CourseBadge],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly store = inject(CourseStore);
}
