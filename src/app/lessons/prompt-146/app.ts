import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormField, form, required, validateHttp } from '@angular/forms/signals';

@Component({
  selector: 'app-prompt-146',
  standalone: true,
  imports: [FormField, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly data = signal({ username: '' });
  readonly fields = form(this.data, (p) => {
    required(p.username);
    validateHttp(p.username, {
      request: ({ value }) => '/api/check?u=' + encodeURIComponent(value()),
      onSuccess: (r: { available: boolean }) =>
        r.available ? null : { kind: 'taken', message: 'Name already used' },
      onError: () => ({ kind: 'network', message: 'Unable to validate' }),
    });
  });
}
