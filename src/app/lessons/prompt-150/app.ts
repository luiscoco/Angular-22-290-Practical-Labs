import { Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField, email, form } from '@angular/forms/signals';

@Component({
  selector: 'app-prompt-150',
  standalone: true,
  imports: [FormField, ReactiveFormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly legacy = new FormControl('ada@example.com', {
    nonNullable: true,
    validators: [Validators.email],
  });
  readonly data = signal({ email: '' });
  readonly modern = form(this.data, (p) => {
    email(p.email);
  });
  toModern() {
    this.data.set({ email: this.legacy.value });
  }
  toLegacy() {
    this.legacy.setValue(this.data().email);
  }
}
