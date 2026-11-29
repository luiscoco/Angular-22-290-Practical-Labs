# Prompt 150: Forms migration

Demonstrate Signal Forms interoperability and progressive migration from Reactive Forms.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-150**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Values cross the deliberate boundary while each form system keeps its own control lifecycle.

![Application output](../../../../docs/screenshots/prompt-150.png)

## Concepts explained through this application

- **Boundary**: Migrate one feature at a time.
- **Adapter**: Copy values explicitly.
- **Ownership**: Keep one active writer.

Separate controls retain one owner each. An explicit value adapter allows feature-by-feature migration without attaching competing form directives to one element or introducing an uncontrolled two-way feedback loop.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField, email, form } from '@angular/forms/signals';

@Component({
  selector: 'app-prompt-150',
  standalone: true,
  imports: [FormField, ReactiveFormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly legacy = new FormControl('ada@example.com', {
    nonNullable: true,
    validators: [Validators.email],
  });
  readonly data = signal({ email: '' });
  readonly modern = form(this.data, (p) => {
    email(p.email);
  });
  toModern() {
    this.data.set({ email: this.legacy.value });
  }
  toLegacy() {
    this.legacy.setValue(this.data().email);
  }
}
```

### Working template

```html
<h2>Progressive forms migration boundary</h2>
<section>
  <h3>Reactive Forms feature</h3>
  <label>Legacy email <input [formControl]="legacy" /></label
  ><button (click)="toModern()">Copy value to Signal Form</button>
</section>
<section>
  <h3>Signal Forms feature</h3>
  <label>Modern email <input [formField]="modern.email" /></label
  ><button (click)="toLegacy()">Copy value to Reactive Form</button>
</section>
```

## Try it step by step

1. Edit the legacy value and hand it to the modern feature.
2. Edit the modern value and copy it back.
3. Compare validators and interaction state; note the explicit handoff does not transfer dirty/touched state.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Attaching formControl and formField to the same input.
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
