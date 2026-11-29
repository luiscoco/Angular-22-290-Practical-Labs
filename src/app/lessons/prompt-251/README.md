# Prompt 251: Template error boundaries

Wrap a risky view in @boundary, show a safe fallback, and keep a sibling control usable after failure.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-251**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

A local rendering failure produces a fallback while the sibling counter remains usable.

![Application output](../../../../docs/screenshots/prompt-251.png)

## Concepts explained through this application

- **Boundary**: Isolate one view failure.
- **Fallback**: Explain what remains usable.
- **Sibling view**: Keep working independently.

The preview boundary catches rendering failures in its owned view. A sibling outside that boundary remains interactive; ordinary event-handler or network failures still need appropriate separate handling.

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
  selector: 'app-prompt-251',
  standalone: true,
  imports: [RiskyChild],
  providers: [RiskState],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly count = signal(0);
  readonly increment = (n: number) => n + 1;
}
```

### Working template

```html
<h2>Template error boundary</h2>
<button (click)="count.update(increment)">Healthy sibling: {{count()}}</button
>@boundary{<boundary-risky-child />}@error{
<p role="alert">This lesson panel failed safely.</p>
}
```

## Try it step by step

1. Observe the controlled fallback.
2. Use the healthy sibling button.
3. Inspect the boundary placement around the failing child only.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Expecting an unrelated asynchronous rejection to be caught merely because its button is inside the boundary.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/api/core/@boundary
- https://angular.dev/guide/templates/error-boundaries
