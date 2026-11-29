import { Component, InjectionToken, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
interface Formatter {
  name: string;
  format(value: string): string;
}
const FORMATTERS = new InjectionToken<Formatter[]>('FORMATTERS');
@Component({
  selector: 'app-prompt-289',
  imports: [FormsModule],
  providers: [
    {
      provide: FORMATTERS,
      useValue: { name: 'Uppercase', format: (v: string) => v.toUpperCase() },
      multi: true,
    },
    {
      provide: FORMATTERS,
      useValue: { name: 'Brackets', format: (v: string) => '[' + v + ']' },
      multi: true,
    },
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly plugins = inject(FORMATTERS);
  readonly text = signal('Angular');
  readonly output = computed(() =>
    this.plugins.map((plugin) => ({ name: plugin.name, value: plugin.format(this.text()) })),
  );
}
