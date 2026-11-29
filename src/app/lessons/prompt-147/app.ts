import { Component, signal } from '@angular/core';
import { FormField, form, minLength, required, validateHttp } from '@angular/forms/signals';

@Component({
  selector: 'app-prompt-147',
  standalone: true,
  imports: [FormField],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly data = signal({ username: '' });
  readonly fields = form(this.data, (p) => {
    required(p.username);
    minLength(p.username, 2);
    validateHttp(p.username, {
      request: ({ value }) => '/api/check?u=' + encodeURIComponent(value()),
      onSuccess: (r: { available: boolean }) =>
        r.available ? null : { kind: 'taken', message: 'Taken' },
      onError: () => ({ kind: 'network', message: 'Retry later' }),
    });
  });
}
