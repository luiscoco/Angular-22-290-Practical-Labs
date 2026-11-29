import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormField, form } from '@angular/forms/signals';

@Component({
  selector: 'app-prompt-142',
  standalone: true,
  imports: [FormField, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly data = signal({ name: 'Ada', city: 'London' });
  readonly fields = form(this.data);
  rename() {
    this.data.update((value) => ({ ...value, name: 'Grace' }));
  }
}
