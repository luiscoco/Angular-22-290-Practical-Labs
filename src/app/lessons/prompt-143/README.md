# Prompt 143: Schema validation

Implement required, email, minimum, maximum, and pattern validators.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-143**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Each invalid value produces its relevant error and the full schema becomes valid after correction.

![Application output](../../../../docs/screenshots/prompt-143.png)

## Concepts explained through this application

- **Schema**: Declare field rules.
- **Validators**: Reject invalid values.
- **Messages**: Explain corrections.

The schema attaches rules to typed paths. Required, email, numeric limits and a pattern remain declarative; each field exposes reactive errors for presentation.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormField, email, form, max, min, pattern, required } from '@angular/forms/signals';

@Component({
  selector: 'app-prompt-143',
  standalone: true,
  imports: [FormField, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly data = signal({ email: '', age: 18, code: '' });
  readonly fields = form(this.data, (p) => {
    required(p.email);
    email(p.email);
    min(p.age, 18);
    max(p.age, 120);
    required(p.code);
    pattern(p.code, /^[A-Z]{3}$/);
  });
}
```

### Working template

```html
<h2>Declarative schema validation</h2>
<label>Email <input [formField]="fields.email" /></label
><label>Age <input type="number" [formField]="fields.age" /></label
><label>Three-letter code <input [formField]="fields.code" /></label>
<p>Form valid: {{fields().valid()}}</p>
<pre>{{fields.email().errors() | json}}</pre>
<pre>{{fields.age().errors() | json}}</pre>
<pre>{{fields.code().errors() | json}}</pre>
```

## Try it step by step

1. Try a malformed email.
2. Try ages 17 and 121.
3. Compare abc with ABC and complete a valid form.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Assuming a pattern rule makes an otherwise optional field required.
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
