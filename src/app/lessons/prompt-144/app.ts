import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormField, form, required } from '@angular/forms/signals';

@Component({
  selector: 'app-prompt-144',
  standalone: true,
  imports: [FormField, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly data = signal({ business: false, company: '' });
  readonly fields = form(this.data, (p) => {
    required(p.company, { when: ({ valueOf }) => valueOf(p.business) });
  });
}
