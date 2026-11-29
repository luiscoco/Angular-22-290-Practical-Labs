import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormField, form, required, validate } from '@angular/forms/signals';

@Component({
  selector: 'app-prompt-145',
  standalone: true,
  imports: [FormField, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly data = signal({ password: '', confirm: '', start: '2026-01-01', end: '2026-01-02' });
  readonly fields = form(this.data, (p) => {
    required(p.password);
    required(p.confirm);
    required(p.start);
    required(p.end);
    validate(p.confirm, ({ value, valueOf }) =>
      value() === valueOf(p.password) ? null : { kind: 'mismatch', message: 'Passwords differ' },
    );
    validate(p.end, ({ value, valueOf }) =>
      value() >= valueOf(p.start) ? null : { kind: 'range', message: 'End precedes start' },
    );
  });
}
