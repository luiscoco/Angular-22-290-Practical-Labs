# Prompt 146: Async validation

Check usernames through an API using validateHttp().

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-146**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The field reflects available, taken and request-failure results.

![Application output](../../../../docs/screenshots/prompt-146.png)

## Concepts explained through this application

- **validateHttp**: Check remote rules.
- **Pending**: Validation is in flight.
- **Cancellation**: Follow the latest value.

validateHttp integrates a reactive request with the field’s validation lifecycle. Synchronous rules run before the remote check; pending and server-derived errors remain explicit state.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormField, form, required, validate, validateHttp } from '@angular/forms/signals';

@Component({
  selector: 'app-prompt-146',
  standalone: true,
  imports: [FormField, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly data = signal({ username: '' });
  readonly fields = form(this.data, (p) => {
    required(p.username);
    validateHttp(p.username, {
      request: ({ value }) => '/api/check?u=' + encodeURIComponent(value()),
      onSuccess: (r: { available: boolean }) =>
        r.available ? null : { kind: 'taken', message: 'Name already used' },
      onError: () => ({ kind: 'network', message: 'Unable to validate' }),
    });
  });
}
```

### Working template

```html
<h2>Signal Form HTTP validation</h2>
<label>Username <input [formField]="fields.username" /></label>
<p>Pending: {{fields.username().pending()}}</p>
<p>Valid: {{fields.username().valid()}}</p>
<pre>{{fields.username().errors() | json}}</pre>
<p>Try ada, admin, or a new name.</p>
```

## Try it step by step

1. Start the API.
2. Enter a taken name and then a free one.
3. Stop the API and observe a distinct network error.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Treating an API failure as confirmation that the name is available.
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
