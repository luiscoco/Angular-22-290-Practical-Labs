# Prompt 266: Component inspection lab

Use Angular DevTools to trace a rendered component to its inputs, state and source, then fix a stale-value bug.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-266**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Students reproduce the stale child and fix it with immutable state replacement.

![Application output](../../../../docs/screenshots/prompt-266.png)

## Concepts explained through this application

- **Component tree**: Identify the rendered owner.
- **Input inspection**: Compare live values.
- **Derived signal**: Avoid a stale snapshot.

The stale value is a deliberate object-identity bug. A new object notifies Signal consumers and updates the OnPush input boundary; DevTools inspection should connect visible state to its actual owner.

### Working TypeScript

This is the example component source.

```typescript
import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { required } from '@angular/forms/signals';

@Component({
  selector: 'inspection-child',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<section>Child: {{student().name}}</section>',
})
class InspectionChild {
  readonly student = input.required<{ name: string }>();
}

@Component({
  selector: 'app-prompt-266',
  standalone: true,
  imports: [InspectionChild],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly student = signal({ name: 'Ada' });
  mutate() {
    this.student().name = 'Grace';
  }
  fix() {
    this.student.update((value) => ({ ...value, name: 'Grace' }));
  }
  reset() {
    this.student.set({ name: 'Ada' });
  }
}
```

### Working template

```html
<h2>Inspect and repair a stale child</h2>
<button (click)="mutate()">Reproduce stale child</button
><button (click)="fix()">Repair input identity</button><button (click)="reset()">Reset</button>
<p>Parent: {{student().name}}</p>
<inspection-child [student]="student()" />
```

## Try it step by step

1. Reset then mutate the object in place.
2. Inspect parent/child inputs and source in Angular DevTools.
3. Repair input identity and confirm both views agree.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Copying the initial input into a plain string once, then expecting it to track future input changes.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/tools/devtools/component
- https://angular.dev/guide/components/inputs
