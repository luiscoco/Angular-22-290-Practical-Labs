# Prompt 087: AsyncPipe

Display Observable data with loading and error handling.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-087**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The view displays a new emission every half second while active.

![Application output](../../../../docs/screenshots/prompt-087.png)

## Concepts explained through this application

- **AsyncPipe**: Own a template subscription.
- **View model**: Represent success and failure.
- **Fallback**: Show pending content before emission.

AsyncPipe subscribes, exposes the latest value, notifies rendering and unsubscribes when its view is destroyed.

### Working TypeScript

This is the example component source.

```typescript
import { Component } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { interval, map } from 'rxjs';

@Component({
  selector: 'app-prompt-087',
  standalone: true,
  imports: [AsyncPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly ticks = interval(500).pipe(map((n) => 'Emission ' + n));
}
```

### Working template

```html
<h2>AsyncPipe-owned subscription</h2>
<p>{{ticks | async}}</p>
<p>Navigate away to destroy the view subscription.</p>
```

## Try it step by step

1. Watch emissions.
2. Inspect the AsyncPipe binding.
3. Navigate away and compare subscription lifetime.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Subscribing manually as well as through AsyncPipe.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/directives
- https://angular.dev/guide/templates/pipes
