# Prompt 283: SSR request and context injection

Read the current request and explicitly supplied request context during server rendering.

## Run

From the workspace root, run `npm ci` then `npm start`. Open http://localhost:4200/prompt-283.

Start `npm run ssr` in another terminal. The direct server URL is http://localhost:4202/prompt-283. Inspect the initial document response for server-only request data.

## Expected behavior

Initial server HTML contains the request URL and context provided by AngularNodeAppEngine.handle().

![Application output](../../../../docs/screenshots/prompt-283.png)

## Concepts explained

- REQUEST
- REQUEST_CONTEXT
- Nullable server tokens

## Try it step by step

1. Start the SSR server.
2. Inspect the initial HTTP document.
3. Compare server-only values with the browser fallback; do not treat either token as universally available.

## How the code works

The Node handler supplies course and requestId as the second argument to AngularNodeAppEngine.handle. REQUEST exposes the HTTP request and REQUEST_CONTEXT exposes that supplied context. Both may be null during CSR, static generation or route extraction, so every use needs a fallback. Inspect the document response to see the initial server values.

## Working TypeScript

```typescript
import { Component, REQUEST, REQUEST_CONTEXT, inject } from '@angular/core';

@Component({
  selector: 'app-prompt-283',
  imports: [],
  providers: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly request = inject(REQUEST);
  readonly context = inject(REQUEST_CONTEXT) as { course?: string; requestId?: string } | null;
  readonly url = this.request?.url ?? 'Browser or build: no request';
  readonly course = this.context?.course ?? 'No server context';
  readonly requestId = this.context?.requestId ?? 'none';
}
```

## Working template

```html
<h2>SSR request context</h2>
<p>Course context: {{ course }}</p>
<p>Request ID: {{ requestId }}</p>
<p>Request URL: {{ url }}</p>
<p>
  Tokens may be null in the browser, prerendering or route extraction. Inspect the HTTP document
  response for server-only values.
</p>
```

## Verify and experiment

Run `npm run build:all` for production compilation. Run `npm test -- --watch=false` for unit tests and `npm run test:e2e -- tests/extension-271-290.spec.ts` for the extension workflows. The application starts the ordinary development server; Playwright starts any additional configured servers.

Change one behavior, predict the result, and repeat the observation steps. Examples explicitly labeled local demonstrate framework behavior without pretending to call a production service.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)
- [Actual SSR component](../../../../projects/ssr-lessons/src/app/lessons/prompt-283/app.ts)

## Primary reference

https://angular.dev/guide/ssr#accessing-request-and-response-via-di
