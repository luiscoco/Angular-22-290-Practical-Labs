import { Component, signal } from '@angular/core';
import { FormField, form, required, submit } from '@angular/forms/signals';

@Component({
  selector: 'app-prompt-279',
  imports: [FormField],
  providers: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly data = signal({ name: '' });
  readonly fields = form(this.data, (p) => required(p.name));
  readonly saves = signal(0);
  readonly status = signal('Ready');
  async save() {
    try {
      const success = await submit(this.fields, async (field) => {
        await new Promise((resolve) => setTimeout(resolve, 300));
        this.saves.update((n) => n + 1);
        this.status.set('Saved ' + field().value().name);
      });
      if (!success && !this.fields().submitting())
        this.status.set('Validation prevented submission');
    } catch {
      this.status.set('Save failed');
    }
  }
}
