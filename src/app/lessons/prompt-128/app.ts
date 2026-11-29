import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, of, retry } from 'rxjs';

@Component({
  selector: 'app-prompt-128',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly result = toSignal(
    inject(HttpClient)
      .get<{ message: string }>('/api/error?status=500')
      .pipe(
        retry({ count: 1, delay: 100 }),
        catchError(() => of({ message: 'Fallback after bounded retries' })),
      ),
    { initialValue: { message: 'Loading' } },
  );
}
