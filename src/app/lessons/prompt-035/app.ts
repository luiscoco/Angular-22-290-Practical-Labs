import { Component, computed, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({ selector: 'derived-name', template: '<p>{{display()}}</p>' })
class DerivedName {
  readonly name = input('');
  readonly display = computed(() => this.name().trim().toUpperCase());
}

@Component({
  selector: 'app-prompt-035',
  standalone: true,
  imports: [DerivedName, FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly name = signal('ada');
}
