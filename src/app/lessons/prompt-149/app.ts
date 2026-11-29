import { JsonPipe } from '@angular/common';
import { Component, input, model, signal } from '@angular/core';
import { FormField, FormValueControl, form } from '@angular/forms/signals';

import { disabled } from '@angular/forms/signals';
@Component({
  selector: 'signal-rating',
  template:
    '@for(n of [1,2,3,4,5];track n){<button type="button" [disabled]="disabled()" [attr.aria-pressed]="value()===n" (click)="choose(n)">{{n}} stars</button>}',
})
class SignalRating implements FormValueControl<number> {
  readonly value = model(0);
  readonly disabled = input(false);
  choose(n: number) {
    if (!this.disabled()) this.value.set(n);
  }
}

@Component({
  selector: 'app-prompt-149',
  standalone: true,
  imports: [SignalRating, FormField, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly data = signal({ rating: 2, locked: false });
  readonly fields = form(this.data, (p) => {
    disabled(p.rating, ({ valueOf }) => valueOf(p.locked));
  });
}
