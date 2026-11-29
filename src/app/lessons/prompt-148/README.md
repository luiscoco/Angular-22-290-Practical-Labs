# Prompt 148: Nested and dynamic fields

Build an order form with nested objects and editable collections.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-148**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Nested values and dynamically added rows remain connected to the same writable model.

![Application output](../../../../docs/screenshots/prompt-148.png)

## Concepts explained through this application

- **Nested model**: Group related fields.
- **Array tree**: Bind dynamic rows.
- **Identity**: Track each field tree.

The field tree follows nested objects and arrays in the model. Tracking each row field tree preserves view identity while immutable model updates add new entries.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormField, form } from '@angular/forms/signals';

@Component({
  selector: 'app-prompt-148',
  standalone: true,
  imports: [FormField, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly data = signal({ shipping: { city: '' }, items: [{ name: 'Book' }] });
  readonly fields = form(this.data);
  add() {
    this.data.update((value) => ({ ...value, items: [...value.items, { name: '' }] }));
  }
}
```

### Working template

```html
<h2>Nested and dynamic Signal fields</h2>
<label>City <input [formField]="fields.shipping.city" /></label>@for(row of fields.items;track
row;let i=$index){<label>Item {{i+1}} <input [formField]="row.name" /></label>}<button
  (click)="add()"
>
  Add order line
</button>
<pre>{{data() | json}}</pre>
```

## Try it step by step

1. Edit the nested city.
2. Add and edit order lines.
3. Compare model structure with field-tree structure.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Mutating the array in place without notifying the signal.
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
