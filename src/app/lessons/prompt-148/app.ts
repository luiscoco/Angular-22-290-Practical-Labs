import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormField, form } from '@angular/forms/signals';

@Component({
  selector: 'app-prompt-148',
  standalone: true,
  imports: [FormField, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly data = signal({ shipping: { city: '' }, items: [{ name: 'Book' }] });
  readonly fields = form(this.data);
  add() {
    this.data.update((value) => ({ ...value, items: [...value.items, { name: '' }] }));
  }
}
