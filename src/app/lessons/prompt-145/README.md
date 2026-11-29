# Prompt 145: Cross-field validation

Build matching-password and date-range validation.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-145**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Mismatched passwords and reversed date ranges produce distinct field errors.

![Application output](../../../../docs/screenshots/prompt-145.png)

## Concepts explained through this application

- **Cross-field rule**: Compare related values.
- **Error kind**: Identify the problem.
- **ISO dates**: Compare normalized dates.

Custom validators compare related values through typed schema paths. Date ordering here assumes the valid zero-padded YYYY-MM-DD strings produced by date inputs.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormField, form, required, validate } from '@angular/forms/signals';

@Component({
  selector: 'app-prompt-145',
  standalone: true,
  imports: [FormField, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly data = signal({ password: '', confirm: '', start: '2026-01-01', end: '2026-01-02' });
  readonly fields = form(this.data, (p) => {
    required(p.password);
    required(p.confirm);
    required(p.start);
    required(p.end);
    validate(p.confirm, ({ value, valueOf }) =>
      value() === valueOf(p.password) ? null : { kind: 'mismatch', message: 'Passwords differ' },
    );
    validate(p.end, ({ value, valueOf }) =>
      value() >= valueOf(p.start) ? null : { kind: 'range', message: 'End precedes start' },
    );
  });
}
```

### Working template

```html
<h2>Cross-field validation</h2>
<label>Password <input type="password" [formField]="fields.password" /></label
><label>Confirm <input type="password" [formField]="fields.confirm" /></label
><label>Start <input type="date" [formField]="fields.start" /></label
><label>End <input type="date" [formField]="fields.end" /></label>
<pre>{{fields.confirm().errors() | json}}</pre>
<pre>{{fields.end().errors() | json}}</pre>
```

## Try it step by step

1. Enter mismatched and matching passwords.
2. Move end before start.
3. Restore a valid date order.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Comparing localized date text lexicographically.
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
