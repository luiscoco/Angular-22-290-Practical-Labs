# Prompt 192: Deferred prefetching

Demonstrate @placeholder, @loading, @error, and prefetch strategies.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-192**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The report appears on interaction with appropriate loading or failure feedback when its import is slow or unavailable.

![Application output](../../../../docs/screenshots/prompt-192.png)

## Concepts explained through this application

- **Prefetch**: Download before display.
- **Placeholder**: Reserve space.
- **Error block**: Explain loading failure.

Prefetch downloads a dependency before it must render. Placeholder, loading and error blocks describe different stages; prefetch alone does not activate the report.

### Working TypeScript

This is the example component source.

```typescript
import { Component } from '@angular/core';
import { from } from 'rxjs';

import { DeferredChild as Report } from './report';

@Component({
  selector: 'app-prompt-192',
  standalone: true,
  imports: [Report],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {}
```

### Working template

```html
<h2>Prefetch, loading and failure UI</h2>
@defer(on interaction;prefetch on idle){<deferred-report />}@placeholder{<button type="button">
  Open report</button
>}@loading(after 100ms;minimum 300ms){
<p role="status">Loading report...</p>
}@error{
<p role="alert">Report code could not load. Reload to retry.</p>
}
```

## Try it step by step

1. Observe the idle prefetch request before activation.
2. Click to display the report.
3. Throttle or block the report chunk in browser tooling to inspect loading/error behavior.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Assuming prefetch renders the content immediately.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)
- [Supporting file: report.ts](report.ts)

### report.ts

```typescript
import { Component } from '@angular/core';
@Component({
  selector: 'deferred-report',
  template: '<section><h3>Deferred report is ready</h3></section>',
})
export class DeferredChild {}
```

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/best-practices/runtime-performance
- https://angular.dev/guide/templates/defer
