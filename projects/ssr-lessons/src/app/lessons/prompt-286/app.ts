import {
  Component,
  REQUEST,
  TransferState,
  afterNextRender,
  inject,
  makeStateKey,
  signal,
} from '@angular/core';
const COURSE_STATE = makeStateKey<string>('lesson-286-course');
@Component({
  selector: 'app-prompt-286',
  imports: [],
  providers: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  private readonly transfer = inject(TransferState);
  private readonly request = inject(REQUEST);
  readonly message: string;
  readonly released = signal(false);
  constructor() {
    if (this.request)
      this.transfer.set(
        COURSE_STATE,
        'Server prepared ' + (new URL(this.request.url).searchParams.get('course') ?? 'Angular'),
      );
    this.message = this.transfer.get(COURSE_STATE, 'Client-only fallback');
    afterNextRender(() => {
      this.transfer.remove(COURSE_STATE);
      this.released.set(!this.transfer.hasKey(COURSE_STATE));
    });
  }
}
