# Prompt 286: Explicit TransferState handoff

Transfer a custom server-computed value to the browser, then remove its hydration cache entry.

## Run

From the workspace root, run `npm ci` then `npm start`. Open http://localhost:4200/prompt-286.

Start `npm run ssr` in another terminal. The direct server URL is http://localhost:4202/prompt-286. Inspect the initial document response for server-only request data.

## Expected behavior

A custom value survives server-to-browser handoff without an extra fetch; the cache entry is removed afterward.

![Application output](../../../../docs/screenshots/prompt-286.png)

## Concepts explained

- TransferState
- Stable hydration
- Cache ownership

## Try it step by step

1. Load the SSR page directly with ?course=Signals.
2. Inspect serialized state in the HTTP document.
3. Verify the browser displays the same message and releases the entry after rendering.

## How the code works

The server stores a serializable string under a shared StateKey. The browser reads that serialized value before its initial render, preserving a consistent starting message. afterNextRender removes the one-use entry and updates the release indicator. Serialized state is visible in HTML and must not contain secrets.

## Working TypeScript

```typescript
import {
  Component,
  REQUEST,
  TransferState,
  afterNextRender,
  inject,
  makeStateKey,
  signal,
} from '@angular/core';
const COURSE_STATE = makeStateKey<string>('lesson-286-course');
@Component({
  selector: 'app-prompt-286',
  imports: [],
  providers: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  private readonly transfer = inject(TransferState);
  private readonly request = inject(REQUEST);
  readonly message: string;
  readonly released = signal(false);
  constructor() {
    if (this.request)
      this.transfer.set(
        COURSE_STATE,
        'Server prepared ' + (new URL(this.request.url).searchParams.get('course') ?? 'Angular'),
      );
    this.message = this.transfer.get(COURSE_STATE, 'Client-only fallback');
    afterNextRender(() => {
      this.transfer.remove(COURSE_STATE);
      this.released.set(!this.transfer.hasKey(COURSE_STATE));
    });
  }
}
```

## Working template

```html
<h2>Custom server-to-browser state</h2>
<p>{{ message }}</p>
<p>Transfer entry released: {{ released() }}</p>
<p>The browser starts with the serialized server value and releases the entry after rendering.</p>
```

## Verify and experiment

Run `npm run build:all` for production compilation. Run `npm test -- --watch=false` for unit tests and `npm run test:e2e -- tests/extension-271-290.spec.ts` for the extension workflows. The application starts the ordinary development server; Playwright starts any additional configured servers.

Change one behavior, predict the result, and repeat the observation steps. Examples explicitly labeled local demonstrate framework behavior without pretending to call a production service.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)
- [Actual SSR component](../../../../projects/ssr-lessons/src/app/lessons/prompt-286/app.ts)

## Primary reference

https://angular.dev/api/core/TransferState
