# Prompt 255: Boundary error reporting

Report caught view failures with ErrorHandler.onViewError and distinguish them from unhandled application errors.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-255**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The real global hook records a caught boundary failure independently of unhandled error counts.

![Application output](../../../../docs/screenshots/prompt-255.png)

## Concepts explained through this application

- **handleError**: Report unhandled failures.
- **onViewError**: Report caught view failures.
- **Telemetry**: Scrub diagnostic data.

The application ErrorHandler implements onViewError for caught rendering failures and handleError for unhandled failures. Reporting uses safe metadata and avoids throwing from the fallback or logging pipeline.

### Working TypeScript

This is the example component source.

```typescript
import { Component, Injectable, computed, inject, signal } from '@angular/core';
import { from } from 'rxjs';

import { CourseErrors } from '../../error-support';
@Injectable()
class RiskState {
  readonly fail = signal(true);
}
@Component({ selector: 'boundary-risky-child', template: '<p>{{content()}}</p>' })
class RiskyChild {
  private readonly state = inject(RiskState);
  readonly content = computed(() => {
    if (this.state.fail()) throw new Error('Controlled lesson view failure');
    return 'Risky view recovered';
  });
}

@Component({
  selector: 'app-prompt-255',
  standalone: true,
  imports: [RiskyChild],
  providers: [RiskState],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly state = inject(RiskState);
  readonly errors = inject(CourseErrors);
}
```

### Working template

```html
<h2>Report caught view failures</h2>
<p>Caught boundary reports: {{errors.caught()}}</p>
<p>Unhandled reports: {{errors.unhandled()}}</p>
<button (click)="state.fail.set(false)">Repair condition</button
>@boundary{<boundary-risky-child />}@error{
<p role="alert">Failure reported through onViewError.</p>
<button (click)="$reset()">Retry reported view</button>}
```

## Try it step by step

1. Inspect the caught report count after the controlled failure.
2. Repair and retry.
3. Compare onViewError with the separate handleError implementation.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Throwing a new error from the error reporter and creating a reporting loop.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/api/core/ErrorHandler
- https://angular.dev/api/core/ErrorDetails
