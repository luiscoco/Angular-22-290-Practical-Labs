# Prompt 042: Property binding

Implement property, attribute, class, and style bindings.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-042**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The checkbox genuinely enables and disables the action button.

![Application output](../../../../docs/screenshots/prompt-042.png)

## Concepts explained through this application

- **Property binding**: Set a live DOM property.
- **Attribute binding**: Use attr. for an HTML attribute.
- **Class / style**: Apply presentation from an expression.

[disabled] writes the DOM property using a boolean, while [attr.aria-label] writes an attribute. Boolean HTML attribute presence has different semantics from a false property value.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-prompt-042',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly disabled = signal(false);
  readonly label = signal('Save course');
}
```

### Working template

```html
<h2>Property and attribute bindings</h2>
<label
  ><input type="checkbox" [ngModel]="disabled()" (ngModelChange)="disabled.set($event)" /> Disable
  action</label
><button [disabled]="disabled()" [attr.aria-label]="label()">{{label()}}</button>
<p>Button disabled property: {{disabled()}}</p>
```

## Try it step by step

1. Toggle disabled.
2. Inspect the native button property.
3. Compare disabled="false" with the actual boolean property binding.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Confusing a boolean DOM property with a presence-based attribute.
- Using aria-busy without the attr. binding prefix.
- Mutating unrelated CSS instead of binding the intended state.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/templates/binding
