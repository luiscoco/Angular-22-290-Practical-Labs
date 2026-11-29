import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-prompt-236',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly filter = signal('');
  readonly courses = signal([
    { id: 1, name: 'Signals' },
    { id: 2, name: 'Router' },
  ]);
  readonly visible = computed(() =>
    this.courses().filter((course) =>
      course.name.toLowerCase().includes(this.filter().toLowerCase()),
    ),
  );
}
