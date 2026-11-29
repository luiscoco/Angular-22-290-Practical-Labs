# Prompt 284: SSR response status and headers

Set a request-specific HTTP status and header through RESPONSE_INIT.

## Run

From the workspace root, run `npm ci` then `npm start`. Open http://localhost:4200/prompt-284.

Start `npm run ssr` in another terminal. The direct server URL is http://localhost:4202/prompt-284. Inspect the initial document response for server-only request data.

## Expected behavior

Direct requests return 200 or 404 according to the query and include the teaching header.

![Application output](../../../../docs/screenshots/prompt-284.png)

## Concepts explained

- RESPONSE_INIT
- HTTP status
- Response headers

## Try it step by step

1. Inspect the default document response: 200.
2. Load ?missing=1 directly: 404.
3. Verify X-Course-Lesson and inspect null handling during CSR.

## How the code works

RESPONSE_INIT exposes the response initialization object during SSR. The component reads the missing query flag from REQUEST, sets the HTTP status and creates a Headers object for the lesson header. A browser-only label change cannot alter an already delivered HTTP response; verify this lesson with direct document requests.

## Working TypeScript

```typescript
import { Component, REQUEST, RESPONSE_INIT, inject } from '@angular/core';

@Component({
  selector: 'app-prompt-284',
  imports: [],
  providers: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  private readonly request = inject(REQUEST);
  private readonly response = inject(RESPONSE_INIT);
  readonly missing = this.request
    ? new URL(this.request.url).searchParams.get('missing') === '1'
    : false;
  constructor() {
    if (this.response) {
      this.response.status = this.missing ? 404 : 200;
      const headers = new Headers(this.response.headers);
      headers.set('X-Course-Lesson', '284');
      this.response.headers = headers;
    }
  }
}
```

## Working template

```html
<h2>SSR response control</h2>
<p>{{ missing ? 'Course record not found' : 'Course record found' }}</p>
<p>Inspect the document status and X-Course-Lesson response header.</p>
<a href="?missing=1">Request missing record</a>
```

## Verify and experiment

Run `npm run build:all` for production compilation. Run `npm test -- --watch=false` for unit tests and `npm run test:e2e -- tests/extension-271-290.spec.ts` for the extension workflows. The application starts the ordinary development server; Playwright starts any additional configured servers.

Change one behavior, predict the result, and repeat the observation steps. Examples explicitly labeled local demonstrate framework behavior without pretending to call a production service.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)
- [Actual SSR component](../../../../projects/ssr-lessons/src/app/lessons/prompt-284/app.ts)

## Primary reference

https://angular.dev/guide/ssr#accessing-request-and-response-via-di
