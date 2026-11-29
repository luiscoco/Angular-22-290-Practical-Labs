# Prompt 272: Observable and output interoperability

Bridge a child observable to an Angular output, then observe that output in its parent.

## Run

From the workspace root, run `npm ci` then `npm start`. Open http://localhost:4200/prompt-272.

## Expected behavior

Every child emission arrives once through outputToObservable; the owner unsubscribes on cleanup.

![Application output](../../../../docs/screenshots/prompt-272.png)

## Concepts explained

- outputFromObservable
- outputToObservable
- Owned subscriptions

## Try it step by step

1. Click the child action twice.
2. Observe two parent events.
3. Inspect effect cleanup and navigate away.

## How the code works

The child exposes its Subject through outputFromObservable. The parent resolves the child query inside an effect, subscribes through outputToObservable, and registers onCleanup for that particular subscription. This prevents observers accumulating if the queried child changes. The output observable also completes when its output owner is destroyed.

## Working TypeScript

```typescript
import { Component, effect, signal, viewChild } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { outputFromObservable, outputToObservable } from '@angular/core/rxjs-interop';
import { Subject } from 'rxjs';
@Component({
  selector: 'stream-child',
  template: '<button (click)="save()">Emit observable save</button>',
})
class StreamChild {
  private readonly events = new Subject<string>();
  readonly saved = outputFromObservable(this.events);
  private count = 0;
  save() {
    this.events.next('Save ' + ++this.count);
  }
}
@Component({
  selector: 'app-prompt-272',
  imports: [StreamChild, JsonPipe],
  providers: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly child = viewChild(StreamChild);
  readonly events = signal<string[]>([]);
  constructor() {
    effect((onCleanup) => {
      const child = this.child();
      if (!child) return;
      const sub = outputToObservable(child.saved).subscribe((value) =>
        this.events.update((xs) => [...xs, value]),
      );
      onCleanup(() => sub.unsubscribe());
    });
  }
}
```

## Working template

```html
<h2>Observable output bridge</h2>
<stream-child />
<pre>{{ events() | json }}</pre>
```

## Verify and experiment

Run `npm run build:all` for production compilation. Run `npm test -- --watch=false` for unit tests and `npm run test:e2e -- tests/extension-271-290.spec.ts` for the extension workflows. The application starts the ordinary development server; Playwright starts any additional configured servers.

Change one behavior, predict the result, and repeat the observation steps. Examples explicitly labeled local demonstrate framework behavior without pretending to call a production service.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Primary reference

https://angular.dev/ecosystem/rxjs-interop/output-interop
