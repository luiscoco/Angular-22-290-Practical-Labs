import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { catchError, debounceTime, distinctUntilChanged, of, startWith, switchMap } from 'rxjs';

interface Product {
  id: string;
  name: string;
}

@Component({
  selector: 'app-prompt-124',
  standalone: true,
  imports: [ReactiveFormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly http = inject(HttpClient);
  readonly query = new FormControl('', { nonNullable: true });
  readonly results = toSignal(
    this.query.valueChanges.pipe(
      startWith(this.query.value),
      debounceTime(250),
      distinctUntilChanged(),
      switchMap((q) =>
        this.http
          .get<Product[]>('/api/products?q=' + encodeURIComponent(q))
          .pipe(catchError(() => of([]))),
      ),
    ),
    { initialValue: [] },
  );
}
