# Prompt 243: Dynamic two-way binding

Connect a child model() to parent writable state with twoWayBinding() and test both update directions.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-243**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Child changes update parent state and parent writes reach the dynamic child.

![Application output](../../../../docs/screenshots/prompt-243.png)

## Concepts explained through this application

- **model**: Expose a writable child value.
- **twoWayBinding**: Connect both directions.
- **Writable signal**: Own parent state.

twoWayBinding connects the model input and corresponding change output to a writable Signal. Both directions share one explicit owner state rather than two unrelated values.

### Working TypeScript

This is the example component source.

```typescript
import {
  Component,
  ViewContainerRef,
  createComponent,
  model,
  signal,
  twoWayBinding,
  viewChild,
} from '@angular/core';
import { required } from '@angular/forms/signals';

@Component({
  selector: 'dynamic-model-counter',
  template: '<button (click)="increment()">Child count: {{count()}}</button>',
})
class ModelCounter {
  readonly count = model(1);
  increment() {
    this.count.update((n) => n + 1);
  }
}

@Component({
  selector: 'app-prompt-243',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly count = signal(1);
  readonly slot = viewChild.required('slot', { read: ViewContainerRef });
  create() {
    this.slot().clear();
    this.slot().createComponent(ModelCounter, { bindings: [twoWayBinding('count', this.count)] });
  }
  parent() {
    this.count.set(10);
  }
}
```

### Working template

```html
<h2>Dynamic two-way model binding</h2>
<button (click)="create()">Create model counter</button
><button (click)="parent()">Set parent to ten</button>
<p>Parent count: {{count()}}</p>
<ng-container #slot />
```

## Try it step by step

1. Create the child.
2. Increment from its button.
3. Set the parent value and verify the same child updates.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Passing a computed read-only signal where a write-back target is required.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/api/core/twoWayBinding
- https://angular.dev/guide/components/model-inputs
