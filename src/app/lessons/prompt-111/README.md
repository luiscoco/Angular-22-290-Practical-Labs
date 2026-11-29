# Prompt 111: HTTP setup

Configure provideHttpClient() and consume a typed REST endpoint.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-111**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

A real HTTP response supplies the displayed user profile.

![Application output](../../../../docs/screenshots/prompt-111.png)

## Concepts explained through this application

- **HTTP provider**: Configure HttpClient.
- **Result type**: Describe the expected response.
- **AsyncPipe**: Subscribe through the view.

Application providers configure HttpClient once. The development proxy sends same-origin /api requests to the local classroom server; the feature consumes the service through DI.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { retry } from 'rxjs';

@Component({
  selector: 'app-prompt-111',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly http = inject(HttpClient);
  readonly user = signal<unknown>(null);
  readonly error = signal('');
  load() {
    this.error.set('');
    this.http.get('/api/me').subscribe({
      next: (user) => this.user.set(user),
      error: () => this.error.set('Start the classroom API, then retry.'),
    });
  }
}
```

### Working template

```html
<h2>Configured HTTP client</h2>
<button (click)="load()">Load profile</button>@if(error()){
<p role="alert">{{error()}}</p>
}
<pre>{{user() | json}}</pre>
```

## Try it step by step

1. Start npm run api in another terminal.
2. Load the profile and inspect Network.
3. Find provideHttpClient and the development proxy configuration.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Expecting an unsubscribed HTTP Observable to send a request.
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
