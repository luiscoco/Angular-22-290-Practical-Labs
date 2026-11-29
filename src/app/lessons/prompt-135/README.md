# Prompt 135: Nested forms

Build a customer profile form with nested address groups.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-135**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Submission produces customer and nested shipping values.

![Application output](../../../../docs/screenshots/prompt-135.png)

## Concepts explained through this application

- **Nested group**: Model related data together.
- **formGroupName**: Match the template hierarchy.
- **Typed path**: Access the nested controls.

Nested FormGroup instances mirror domain structure. formGroupName changes the template’s control lookup context so child formControlName bindings resolve in the shipping group.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-prompt-135',
  standalone: true,
  imports: [ReactiveFormsModule, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly order = new FormGroup({
    customer: new FormControl('Ada', { nonNullable: true }),
    shipping: new FormGroup({
      city: new FormControl('Madrid', { nonNullable: true }),
      postalCode: new FormControl('28001', { nonNullable: true }),
    }),
  });
  readonly snapshot = signal<unknown>(null);
}
```

### Working template

```html
<h2>Nested form groups</h2>
<form [formGroup]="order" (ngSubmit)="snapshot.set(order.getRawValue())">
  <label>Customer <input formControlName="customer" /></label>
  <fieldset formGroupName="shipping">
    <legend>Shipping</legend>
    <label>City <input formControlName="city" /></label
    ><label>Postal code <input formControlName="postalCode" /></label>
  </fieldset>
  <button>Capture order</button>
</form>
<pre>{{snapshot() | json}}</pre>
```

## Try it step by step

1. Edit shipping fields.
2. Capture the order.
3. Compare the control tree with the nested output object.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Binding a nested field outside its formGroupName context.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/forms/reactive-forms
- https://angular.dev/guide/forms/form-validation
