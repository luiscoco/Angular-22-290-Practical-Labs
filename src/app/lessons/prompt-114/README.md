# Prompt 114: HTTP interceptors

Add centralized logging and request correlation IDs.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-114**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The echo endpoint confirms lesson header 114 and the shared log records the response.

![Application output](../../../../docs/screenshots/prompt-114.png)

## Concepts explained through this application

- **Interceptor**: Process outgoing requests.
- **Clone**: Keep the original request immutable.
- **Correlation**: Connect frontend and backend logs.

The interceptor clones the immutable request to add a scoped header, forwards it and observes the response. Its shared implementation lives in http-support.ts and applies only to tagged lesson requests.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { from } from 'rxjs';

import { HttpLog } from '../../http-support';

@Component({
  selector: 'app-prompt-114',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly http = inject(HttpClient);
  readonly log = inject(HttpLog);
  readonly result = signal<unknown>(null);
  load() {
    this.http.get('/api/echo?lesson=114').subscribe((data) => this.result.set(data));
  }
}
```

### Working template

```html
<h2>Functional interceptor</h2>
<button (click)="load()">Send instrumented request</button>
<pre>{{result() | json}}</pre>
<h3>Request log</h3>
<pre>{{log.events() | json}}</pre>
```

## Try it step by step

1. Send the request.
2. Inspect its X-Course-Lesson header.
3. Follow the functional interceptor registration in app.config.ts.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Mutating headers or failing to return next().
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/http/making-requests
- https://angular.dev/guide/http/interceptors
