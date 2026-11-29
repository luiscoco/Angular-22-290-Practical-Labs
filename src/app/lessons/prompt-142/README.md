# Prompt 142: Signal-backed models

Demonstrate two-way synchronization between form fields and writable Signals.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-142**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Typing and programmatic updates stay synchronized in both directions.

![Application output](../../../../docs/screenshots/prompt-142.png)

## Concepts explained through this application

- **Model write**: Update the source.
- **Field binding**: Synchronize UI and data.
- **Immutable update**: Preserve other fields.

The writable model is the source of truth. FormField synchronizes user changes into it and model writes back to the input, without a parallel manually synchronized value.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormField, form } from '@angular/forms/signals';

@Component({
  selector: 'app-prompt-142',
  standalone: true,
  imports: [FormField, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly data = signal({ name: 'Ada', city: 'London' });
  readonly fields = form(this.data);
  rename() {
    this.data.update((value) => ({ ...value, name: 'Grace' }));
  }
}
```

### Working template

```html
<h2>Two-way model synchronization</h2>
<label>Name <input [formField]="fields.name" /></label
><label>City <input [formField]="fields.city" /></label
><button (click)="rename()">Rename through the model</button>
<pre>{{data() | json}}</pre>
```

## Try it step by step

1. Edit either field.
2. Rename from the model.
3. Confirm city is preserved by the immutable update.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Maintaining a separate unsynchronized input value.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/forms/signals/overview
- https://angular.dev/guide/forms/signals/validation
