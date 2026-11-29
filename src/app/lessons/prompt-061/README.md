# Prompt 061: Resource API

Load asynchronous product data using resource().

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-061**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

A loading state transitions to the loaded course title.

![Application output](../../../../docs/screenshots/prompt-061.png)

## Concepts explained through this application

- **resource()**: Own asynchronous retrieval.
- **loader**: Return a Promise of data.
- **hasValue()**: Guard access to a usable result.

resource connects an asynchronous loader to reactive status and value Signals. The loader result becomes available through value after successful resolution.

### Working TypeScript

This is the example component source.

```typescript
import { Component, resource } from '@angular/core';

@Component({
  selector: 'app-prompt-061',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly course = resource({
    loader: async () => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      return { title: 'Signals foundations' };
    },
  });
}
```

### Working template

```html
<h2>Asynchronous resource</h2>
<p>Status: {{course.status()}}</p>
@if(course.isLoading()){
<p role="status">Loading...</p>
}@if(course.hasValue()){
<h3>{{course.value().title}}</h3>
}
```

## Try it step by step

1. Reload and observe loading.
2. Wait for the value.
3. Inspect how the resource owns asynchronous state.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Reading value without considering loading or errors.
- Using a resource loader for a mutation.
- Creating a new resource on every template evaluation.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/signals/resource
