import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormField, email, form, max, min, pattern, required } from '@angular/forms/signals';

@Component({
  selector: 'app-prompt-143',
  standalone: true,
  imports: [FormField, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly data = signal({ email: '', age: 18, code: '' });
  readonly fields = form(this.data, (p) => {
    required(p.email);
    email(p.email);
    min(p.age, 18);
    max(p.age, 120);
    required(p.code);
    pattern(p.code, /^[A-Z]{3}$/);
  });
}
