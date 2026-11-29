import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';

@Component({
  selector: 'inspection-child',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<section>Child: {{student().name}}</section>',
})
class InspectionChild {
  readonly student = input.required<{ name: string }>();
}

@Component({
  selector: 'app-prompt-266',
  standalone: true,
  imports: [InspectionChild],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly student = signal({ name: 'Ada' });
  mutate() {
    this.student().name = 'Grace';
  }
  fix() {
    this.student.update((value) => ({ ...value, name: 'Grace' }));
  }
  reset() {
    this.student.set({ name: 'Ada' });
  }
}
