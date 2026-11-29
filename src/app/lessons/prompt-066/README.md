# Prompt 066: HTTP resources

Fetch REST data using httpResource().

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-066**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The endpoint’s string array appears with explicit loading/error UI.

![Application output](../../../../docs/screenshots/prompt-066.png)

## Concepts explained through this application

- **httpResource()**: Integrate HTTP with resource state.
- **Reactive URL**: Recompute the request when signals change.
- **HTTP setup**: Configure provideHttpClient().

httpResource integrates HttpClient with the Resource state model. The request callback defines a reactive request; application HttpClient providers supply transport and interceptors.

### Working TypeScript

This is the example component source.

```typescript
import { Component } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { httpResource } from '@angular/common/http';

@Component({
  selector: 'app-prompt-066',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly tags = httpResource<string[]>(() => '/api/tags');
}
```

### Working template

```html
<h2>HTTP resource</h2>
<button (click)="tags.reload()">Refresh</button>@if(tags.isLoading()){
<p>Loading tags...</p>
}@else if(tags.error()){
<p role="alert">Start npm run api, then refresh.</p>
}@else if(tags.hasValue()){
<pre>{{tags.value() | json}}</pre>
}
```

## Try it step by step

1. Start the API.
2. Inspect the GET request.
3. Stop the API and refresh to see error handling.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Forgetting the HTTP application provider.
- Using a request resource for server mutations.
- Assuming a generic response type verifies JSON.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/http/http-resource
