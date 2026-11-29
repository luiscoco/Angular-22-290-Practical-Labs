import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-prompt-157',
  standalone: true,
  imports: [FormsModule, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly history = signal({ past: [] as string[], current: '', future: [] as string[] });
  edit(value: string) {
    this.history.update((h) => ({
      past: [...h.past, h.current].slice(-20),
      current: value,
      future: [],
    }));
  }
  undo() {
    this.history.update((h) =>
      h.past.length
        ? {
            past: h.past.slice(0, -1),
            current: h.past[h.past.length - 1],
            future: [h.current, ...h.future],
          }
        : h,
    );
  }
  redo() {
    this.history.update((h) =>
      h.future.length
        ? {
            past: [...h.past, h.current].slice(-20),
            current: h.future[0],
            future: h.future.slice(1),
          }
        : h,
    );
  }
}
