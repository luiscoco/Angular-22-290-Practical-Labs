import {
  Component,
  ErrorDetails,
  ErrorHandler,
  inject,
  Injectable,
  signal,
  OnInit,
} from '@angular/core';
@Injectable({ providedIn: 'root' })
export class CourseErrors {
  readonly caught = signal(0);
  readonly unhandled = signal(0);
}
@Injectable()
export class CourseErrorHandler implements ErrorHandler {
  private readonly reports = inject(CourseErrors);
  handleError(error: unknown) {
    this.reports.unhandled.update((n) => n + 1);
    console.error(error);
  }
  onViewError(_error: Error, _details: ErrorDetails) {
    queueMicrotask(() => this.reports.caught.update((n) => n + 1));
  }
}
@Component({ selector: 'controlled-broken-route', template: '<p>Unreachable controlled view</p>' })
export class BrokenRoute implements OnInit {
  ngOnInit() {
    throw new Error('Controlled route render failure');
  }
}
@Component({
  selector: 'controlled-route-fallback',
  template:
    '<section role="alert"><h3>Route panel could not render</h3><p>Use the studio navigation to continue.</p></section>',
})
export class RouteFallback {}
