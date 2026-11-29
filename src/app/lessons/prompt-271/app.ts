import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { rxResource } from '@angular/core/rxjs-interop';
import { defer, finalize, map, timer } from 'rxjs';

@Component({
  selector: 'app-prompt-271',
  imports: [FormsModule, JsonPipe],
  providers: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly query = signal('Angular');
  readonly fail = signal(false);
  readonly events = signal<string[]>([]);
  readonly result = rxResource({
    params: () => ({ query: this.query(), fail: this.fail() }),
    stream: ({ params }) =>
      defer(() => {
        this.events.update((xs) => [...xs, 'Started ' + params.query]);
        return timer(350).pipe(
          map(() => {
            if (params.fail) throw new Error('Controlled local failure');
            return 'Result: ' + params.query;
          }),
          finalize(() => this.events.update((xs) => [...xs, 'Finalized ' + params.query])),
        );
      }),
  });
}
