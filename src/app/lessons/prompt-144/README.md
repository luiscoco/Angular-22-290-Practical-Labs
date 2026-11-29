# Prompt 144: Conditional validation

Apply rules that depend on other fields.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-144**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Company is required only for a business customer.

![Application output](../../../../docs/screenshots/prompt-144.png)

## Concepts explained through this application

- **Conditional rule**: Activate when needed.
- **valueOf**: Read another schema field.
- **Business flag**: Drive requirements.

The required rule reads another schema field through valueOf. Its reactive condition controls when the rule applies; the model remains a single coherent object.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormField, form, required } from '@angular/forms/signals';

@Component({
  selector: 'app-prompt-144',
  standalone: true,
  imports: [FormField, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly data = signal({ business: false, company: '' });
  readonly fields = form(this.data, (p) => {
    required(p.company, { when: ({ valueOf }) => valueOf(p.business) });
  });
}
```

### Working template

```html
<h2>Conditional business rule</h2>
<label><input type="checkbox" [formField]="fields.business" /> Business customer</label
><label>Company <input [formField]="fields.company" /></label>
<p>Company invalid: {{fields.company().invalid()}}</p>
<pre>{{fields.company().errors() | json}}</pre>
```

## Try it step by step

1. Leave company empty with the flag off.
2. Enable business.
3. Supply a company, then clear the business flag.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Reading unrelated validation state and creating a circular dependency.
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
