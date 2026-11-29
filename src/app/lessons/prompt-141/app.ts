import { Component, signal } from '@angular/core';
import { FormField, form, required } from '@angular/forms/signals';

@Component({
  selector: 'app-prompt-141',
  standalone: true,
  imports: [FormField],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly data = signal({ email: '', password: '' });
  readonly fields = form(this.data, (p) => {
    required(p.email);
    required(p.password);
  });
  readonly result = signal('');
  save(event: Event) {
    event.preventDefault();
    if (this.fields().invalid()) return;
    this.result.set('Registration ready for ' + this.data().email);
  }
}
