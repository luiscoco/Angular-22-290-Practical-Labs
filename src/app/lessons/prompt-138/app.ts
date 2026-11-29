import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-prompt-138',
  standalone: true,
  imports: [ReactiveFormsModule, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly form = new FormGroup({
    change: new FormControl('', { nonNullable: true, updateOn: 'change' }),
    blur: new FormControl('', { nonNullable: true, updateOn: 'blur' }),
    submit: new FormControl('', { nonNullable: true, updateOn: 'submit' }),
  });
  readonly values = toSignal(this.form.valueChanges, { initialValue: this.form.value });
  readonly submitted = signal<unknown>(null);
}
