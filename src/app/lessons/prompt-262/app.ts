import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { CourseUiBadge, CourseUiCounter } from 'course-ui';

@Component({
  selector: 'app-prompt-262',
  standalone: true,
  imports: [CourseUiBadge, CourseUiCounter, FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly label = signal('Public library consumer');
  readonly value = signal(1);
}
