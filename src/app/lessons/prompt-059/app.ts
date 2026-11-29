import { AsyncPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, map } from 'rxjs';

@Component({
  selector: 'app-prompt-059',
  standalone: true,
  imports: [FormsModule, AsyncPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly query = signal('');
  readonly changes = toObservable(this.query).pipe(
    debounceTime(250),
    distinctUntilChanged(),
    map((q) => q.trim().toUpperCase()),
  );
}
