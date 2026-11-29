# Prompt 271: RxJS-backed resources

Build an rxResource search with observable cancellation and recovery.

## Run

From the workspace root, run `npm ci` then `npm start`. Open http://localhost:4200/prompt-271.

## Expected behavior

Only the latest search result is rendered; canceled and completed streams finalize.

![Application output](../../../../docs/screenshots/prompt-271.png)

## Concepts explained

- Observable loader
- Cancellation
- Resource states

## Try it step by step

1. Type two search terms quickly and inspect finalization of the obsolete stream.
2. Trigger the controlled failure.
3. Recover and verify a fresh result.

## How the code works

rxResource owns the subscription returned by its stream function. The params computation reads both the search term and failure toggle; changing either replaces the active stream. The local timer makes cancellation observable, and finalize records both completion and unsubscription. Guard value reads with hasValue.

## Working TypeScript

```typescript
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
```

## Working template

```html
<h2>RxJS-backed cancellable search</h2>
<label>Search term<input [ngModel]="query()" (ngModelChange)="query.set($event)" /></label>
<button (click)="fail.set(true)">Simulate failure</button
><button (click)="fail.set(false); result.reload()">Recover resource</button>
@if (result.isLoading()) {
<p role="status">Loading</p>
} @if (result.error()) {
<p role="alert">Controlled local failure</p>
} @if (result.hasValue()) {
<p>{{ result.value() }}</p>
}
<pre>{{ events() | json }}</pre>
<p>The observable service is deliberately local; its delay makes cancellation visible.</p>
```

## Verify and experiment

Run `npm run build:all` for production compilation. Run `npm test -- --watch=false` for unit tests and `npm run test:e2e -- tests/extension-271-290.spec.ts` for the extension workflows. The application starts the ordinary development server; Playwright starts any additional configured servers.

Change one behavior, predict the result, and repeat the observation steps. Examples explicitly labeled local demonstrate framework behavior without pretending to call a production service.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Primary reference

https://angular.dev/api/core/rxjs-interop/rxResource
