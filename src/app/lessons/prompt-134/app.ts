import { JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { catchError, map, of, switchMap, timer } from 'rxjs';

@Component({
  selector: 'app-prompt-134',
  standalone: true,
  imports: [ReactiveFormsModule, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly http = inject(HttpClient);
  readonly username = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required],
    asyncValidators: [
      (control) =>
        timer(200).pipe(
          switchMap(() =>
            this.http.get<{ available: boolean }>(
              '/api/check?u=' + encodeURIComponent(control.value),
            ),
          ),
          map((r) => (r.available ? null : { taken: true })),
          catchError(() => of({ network: true })),
        ),
    ],
    updateOn: 'blur',
  });
  readonly status = toSignal(this.username.statusChanges, { initialValue: this.username.status });
}
