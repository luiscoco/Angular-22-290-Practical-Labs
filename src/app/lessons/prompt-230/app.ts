import { Component, inject } from '@angular/core';

import { CourseMonitor } from '../../monitoring';

@Component({
  selector: 'app-prompt-230',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly monitor = inject(CourseMonitor);
  report() {
    this.monitor.record(new Error('Controlled student diagnostic'));
  }
}
