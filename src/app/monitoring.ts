import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
@Injectable({ providedIn: 'root' })
export class CourseMonitor {
  readonly count = signal(0);
  private readonly http = inject(HttpClient);
  record(_error: Error) {
    this.count.update((n) => n + 1);
    this.http
      .post('/api/telemetry', {
        category: 'controlled-client-diagnostic',
        message: 'A classroom diagnostic occurred',
        release: 'course-22.3',
      })
      .subscribe({ error: () => {} });
  }
}
