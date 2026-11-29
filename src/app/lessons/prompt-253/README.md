# Prompt 253: Boundary ownership and projection

Place an error boundary in the declaring view to catch failures from projected child content.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-253**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The outer declaring-view boundary catches and recovers a projected child failure.

![Application output](../../../../docs/screenshots/prompt-253.png)

## Concepts explained through this application

- **Declaring view**: Own projected content.
- **Parent boundary**: Protect that ownership.
- **Projection**: Move content without changing ownership.

Projected content belongs to its declaring view. This boundary encloses both the receiver and the projected child at that declaration site, so it owns the failing view.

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
  selector: 'projection-shell',
  template: '<section><h3>Projection container</h3><ng-content/></section>',
})
class ProjectionShell {}

@Component({
  selector: 'app-prompt-253',
  standalone: true,
  imports: [RiskyChild, ProjectionShell],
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
<h2>Projection boundary ownership</h2>
<button (click)="state.fail.set(false)">Repair projected child condition</button
>@boundary{<projection-shell><boundary-risky-child /></projection-shell>}@error{
<p role="alert">Declaring-view boundary caught the projected error.</p>
<button (click)="$reset()">Retry projected view</button>}
```

## Try it step by step

1. Observe the parent fallback.
2. Repair and retry.
3. Explain why a boundary around ng-content inside the receiving component would not own the projected view.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Assuming a receiver component owns the views projected into its ng-content slot.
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
- https://angular.dev/guide/components/content-projection
