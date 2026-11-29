# Prompt 252: Boundary retry and recovery

Use $reset() to retry a failed view only after correcting its external failure condition.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-252**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Retry fails until the external condition is corrected, then displays the recovered child.

![Application output](../../../../docs/screenshots/prompt-252.png)

## Concepts explained through this application

- **Reset**: Retry the protected view.
- **External state**: Correct the cause first.
- **Recovery**: Verify restored behavior.

$reset retries the owned view; it does not repair the cause of failure. Keeping the recovery condition outside the destroyed subtree makes a meaningful retry possible.

### Working TypeScript

This is the example component source.

```typescript
import { Component, Injectable, computed, inject, signal } from '@angular/core';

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
  selector: 'app-prompt-252',
  standalone: true,
  imports: [RiskyChild],
  providers: [RiskState],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly state = inject(RiskState);
}
```

### Working template

```html
<h2>Correct condition before retry</h2>
<button (click)="state.fail.set(false)">Correct external failure condition</button
>@boundary{<boundary-risky-child />}@error{
<p role="alert">Panel failed. Correct the condition, then retry.</p>
<button (click)="$reset()">Retry boundary</button>}
```

## Try it step by step

1. Retry while the failure condition remains true.
2. Correct the external state.
3. Retry and observe successful rendering.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Keeping all recovery state inside the failed view that is replaced.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/templates/error-boundaries
- https://angular.dev/api/core/@boundary
