import { Component, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField, form, required } from '@angular/forms/signals';
import { delay, of } from 'rxjs';

@Component({
  selector: 'app-prompt-216',
  standalone: true,
  imports: [FormField, ReactiveFormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly username = new FormControl('', {
    nonNullable: true,
    asyncValidators: [
      (control) => of(control.value === 'taken' ? { taken: true } : null).pipe(delay(5)),
    ],
  });
  readonly usernameStatus = toSignal(this.username.statusChanges, {
    initialValue: this.username.status,
  });
  readonly email = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.email],
  });
  readonly account = signal({ name: '' });
  readonly fields = form(this.account, (path) => required(path.name));
}
