# Prompt 267: Injector hierarchy lab

Diagnose duplicated feature state by inspecting injector ownership and correcting provider scope.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-267**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The duplicate scope stays independent; the corrected child reads the same instance as its parent.

![Application output](../../../../docs/screenshots/prompt-267.png)

## Concepts explained through this application

- **Injector owner**: Determine service identity.
- **Root scope**: Share application state.
- **Local override**: Create another instance.

A child provider shadows the root service and creates another state owner. Removing that accidental provider makes both components resolve the intended ancestor instance.

### Working TypeScript

This is the example component source.

```typescript
import { Component, Injectable, inject, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
class SharedInspectionState {
  readonly count = signal(0);
}
@Component({
  selector: 'duplicate-scope-child',
  providers: [SharedInspectionState],
  template: '<section>Duplicate child count: {{state.count()}}</section>',
})
class DuplicateScopeChild {
  readonly state = inject(SharedInspectionState);
}
@Component({
  selector: 'shared-scope-child',
  template: '<section>Shared child count: {{state.count()}}</section>',
})
class SharedScopeChild {
  readonly state = inject(SharedInspectionState);
}

@Component({
  selector: 'app-prompt-267',
  standalone: true,
  imports: [DuplicateScopeChild, SharedScopeChild],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly state = inject(SharedInspectionState);
  readonly fixed = signal(false);
  readonly increment = (n: number) => n + 1;
}
```

### Working template

```html
<h2>Inspect duplicated provider state</h2>
<button (click)="state.count.update(increment)">Parent count: {{state.count()}}</button
><button (click)="fixed.set(!fixed())">Use corrected scope: {{fixed()}}</button
>@if(fixed()){<shared-scope-child />}@else{<duplicate-scope-child />}
```

## Try it step by step

1. Increment parent state and observe the duplicate child.
2. Inspect the child provider in the injector hierarchy.
3. Switch to corrected scope and compare the shared state.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Providing CartStore again in one component while expecting it to share root cart contents.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/tools/devtools/injectors
- https://angular.dev/guide/di/hierarchical-dependency-injection
