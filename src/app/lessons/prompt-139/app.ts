import { Component, forwardRef, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  ControlValueAccessor,
  FormControl,
  NG_VALUE_ACCESSOR,
  ReactiveFormsModule,
} from '@angular/forms';

@Component({
  selector: 'legacy-rating',
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => LegacyRating), multi: true },
  ],
  template:
    '@for(n of [1,2,3,4,5];track n){<button type="button" [disabled]="disabled()" [attr.aria-pressed]="value()===n" (click)="choose(n)">{{n}} stars</button>}',
})
class LegacyRating implements ControlValueAccessor {
  readonly value = signal(0);
  readonly disabled = signal(false);
  private changed: (value: number) => void = () => {};
  private touched: () => void = () => {};
  writeValue(value: number) {
    this.value.set(value ?? 0);
  }
  registerOnChange(fn: (value: number) => void) {
    this.changed = fn;
  }
  registerOnTouched(fn: () => void) {
    this.touched = fn;
  }
  setDisabledState(value: boolean) {
    this.disabled.set(value);
  }
  choose(value: number) {
    if (this.disabled()) return;
    this.value.set(value);
    this.changed(value);
    this.touched();
  }
}

@Component({
  selector: 'app-prompt-139',
  standalone: true,
  imports: [LegacyRating, ReactiveFormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly rating = new FormControl(2, { nonNullable: true });
  readonly value = toSignal(this.rating.valueChanges, { initialValue: 2 });
}
