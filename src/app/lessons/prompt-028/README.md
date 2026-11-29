# Prompt 028: Reusable UI components

Build typed button, badge, card, and notification components.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-028**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The enabled control increments the count; the disabled control does not.

![Application output](../../../../docs/screenshots/prompt-028.png)

## Concepts explained through this application

- **Inputs**: Configure component appearance and state.
- **Outputs**: Notify a parent of user intent.
- **Native semantics**: Preserve button accessibility.

A reusable UI control exposes configuration and emits intent while delegating application behavior to its consumer. Native disabled behavior remains part of the control contract.

### Working TypeScript

This is the example component source.

```typescript
import { Component, input, output, signal } from '@angular/core';

@Component({
  selector: 'save-action',
  template: '<button [disabled]="disabled()" (click)="saved.emit()">{{label()}}</button>',
})
class SaveAction {
  readonly label = input('Save');
  readonly disabled = input(false);
  readonly saved = output<void>();
}

@Component({
  selector: 'app-prompt-028',
  standalone: true,
  imports: [SaveAction],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly saved = signal(0);
  readonly increment = (n: number) => n + 1;
}
```

### Working template

```html
<h2>Reusable action control</h2>
<save-action label="Save draft" (saved)="saved.update(increment)" /><save-action
  label="Publish"
  [disabled]="true"
  (saved)="saved.update(increment)"
/>
<p>Completed actions: {{saved()}}</p>
```

## Try it step by step

1. Use Save draft.
2. Try the disabled Publish button.
3. Inspect the reusable control’s input/output contract.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Replacing a native button with an inaccessible clickable div.
- Embedding parent-specific business logic in a generic control.
- Forgetting disabled or keyboard behavior.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/components
- https://angular.dev/guide/components/styling
