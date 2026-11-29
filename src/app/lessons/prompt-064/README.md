# Prompt 064: Resource states

Implement loading, error, idle, and success views.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-064**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Controlled success and error produce different, deliberate UI states.

![Application output](../../../../docs/screenshots/prompt-064.png)

## Concepts explained through this application

- **isLoading()**: Observe pending retrieval.
- **error()**: Inspect failure state.
- **hasValue()**: Safely choose the resolved branch.

The view handles loading, error and available-value states explicitly. hasValue protects value access rather than assuming an error resource still has a readable result.

### Working TypeScript

This is the example component source.

```typescript
import { Component, resource, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-064',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly fail = signal(false);
  readonly value = resource({
    params: () => this.fail(),
    loader: async ({ params: fail }) => {
      await new Promise((resolve) => setTimeout(resolve, 350));
      if (fail) throw new Error('Controlled failure');
      return 'Ready';
    },
  });
}
```

### Working template

```html
<h2>Resource state handling</h2>
<button (click)="fail.set(false)">Success</button><button (click)="fail.set(true)">Failure</button>
<p>Status: {{value.status()}}</p>
@if(value.isLoading()){
<p role="status">Loading</p>
}@else if(value.error()){
<p role="alert">The controlled load failed.</p>
}@else if(value.hasValue()){
<p>{{value.value()}}</p>
}
```

## Try it step by step

1. Observe the successful state.
2. Choose Failure.
3. Return to Success and inspect recovery.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Rendering an empty screen for an error.
- Reading a throwing value signal in the error state.
- Assuming loading and empty data mean the same thing.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/signals/resource
- https://angular.dev/guide/http/http-resource
