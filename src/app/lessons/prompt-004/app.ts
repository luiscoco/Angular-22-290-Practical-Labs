import { Component, inject } from '@angular/core';

import { COURSE_TITLE } from '../../course.tokens';

@Component({
  selector: 'app-prompt-004',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly title = inject(COURSE_TITLE);
}
