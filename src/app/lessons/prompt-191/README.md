# Prompt 191: Deferred views

Implement @defer blocks with idle, viewport, and interaction triggers.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-191**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Idle, viewport and interaction each activate a different deferred view.

![Application output](../../../../docs/screenshots/prompt-191.png)

## Concepts explained through this application

- **Idle**: Wait for available time.
- **Viewport**: Wait for visibility.
- **Interaction**: Wait for user intent.

Each standalone child lives in a separate module and is referenced only from a defer block. Angular can split those dependencies and load them when the corresponding trigger fires.

### Working TypeScript

This is the example component source.

```typescript
import { Component } from '@angular/core';
import { from } from 'rxjs';

import { DeferredChild as Summary } from './summary';
import { DeferredChild as Chart } from './chart';
import { DeferredChild as Details } from './details';

@Component({
  selector: 'app-prompt-191',
  standalone: true,
  imports: [Summary, Chart, Details],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {}
```

### Working template

```html
<h2>Three defer triggers</h2>
@defer(on idle){<deferred-summary />}
<div style="height:60vh">Scroll to the viewport-triggered chart.</div>
@defer(on viewport){<deferred-chart />}@placeholder{
<section>Chart placeholder</section>
}<button #trigger>Show details</button>@defer(on interaction(trigger)){<deferred-details />}@placeholder{
<p>Details are available on demand.</p>
}
```

## Try it step by step

1. Inspect the idle-loaded summary.
2. Scroll the chart into view.
3. Activate the details button and inspect separate chunk requests.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Expecting a dependency also used eagerly to remain exclusively deferred.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)
- [Supporting file: summary.ts](summary.ts)
- [Supporting file: chart.ts](chart.ts)
- [Supporting file: details.ts](details.ts)

### summary.ts

```typescript
import { Component } from '@angular/core';
@Component({
  selector: 'deferred-summary',
  template: '<section><h3>Idle summary loaded</h3></section>',
})
export class DeferredChild {}
```

### chart.ts

```typescript
import { Component } from '@angular/core';
@Component({
  selector: 'deferred-chart',
  template: '<section><h3>Viewport chart loaded</h3></section>',
})
export class DeferredChild {}
```

### details.ts

```typescript
import { Component } from '@angular/core';
@Component({
  selector: 'deferred-details',
  template: '<section><h3>Interaction details loaded</h3></section>',
})
export class DeferredChild {}
```

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/best-practices/runtime-performance
- https://angular.dev/guide/templates/defer
