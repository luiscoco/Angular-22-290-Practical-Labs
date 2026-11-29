# Prompt 065: Resource refresh

Add manual reload and refresh controls.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-065**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Each accepted reload produces a newly numbered response.

![Application output](../../../../docs/screenshots/prompt-065.png)

## Concepts explained through this application

- **reload()**: Request retrieval again.
- **Parameters**: Keep the current request identity.
- **Pending state**: Disable or label repeated refresh actions.

reload starts a fresh load for the current parameters. It is a request to refresh, not confirmation of a successful network response.

### Working TypeScript

This is the example component source.

```typescript
import { Component, resource, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-065',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly requests = signal(0);
  readonly result = resource({
    loader: async () => {
      this.requests.update((n) => n + 1);
      await new Promise((resolve) => setTimeout(resolve, 300));
      return 'Response ' + this.requests();
    },
  });
}
```

### Working template

```html
<h2>Explicit resource refresh</h2>
<button [disabled]="result.isLoading()" (click)="result.reload()">Reload</button>
<p>Requests started: {{requests()}}</p>
<p>Status: {{result.status()}}</p>
@if(result.hasValue()){
<p>{{result.value()}}</p>
}
```

## Try it step by step

1. Wait for the first result.
2. Reload twice.
3. Observe status and request count without changing a parameter.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Recreating the resource merely to refresh it.
- Expecting refresh to work while parameters are idle.
- Discarding error feedback after a failed refresh.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/signals/resource
- https://angular.dev/guide/http/http-resource
