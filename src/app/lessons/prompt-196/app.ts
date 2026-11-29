import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';

@Component({
  selector: 'onpush-student',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<section>Child read: {{student().name}}</section>',
})
class OnPushStudent {
  readonly student = input.required<{ name: string }>();
}

@Component({
  selector: 'app-prompt-196',
  standalone: true,
  imports: [OnPushStudent],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly student = signal({ name: 'Ada' });
  mutate() {
    this.student().name = 'Grace';
  }
  replace() {
    this.student.update((value) => ({ ...value, name: 'Grace' }));
  }
  reset() {
    this.student.set({ name: 'Ada' });
  }
}
