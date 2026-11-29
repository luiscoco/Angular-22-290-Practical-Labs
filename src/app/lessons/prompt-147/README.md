# Prompt 147: Field state

Display valid, invalid, dirty, touched, and pending states.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-147**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Each state changes for its own reason rather than being represented by one overloaded boolean.

![Application output](../../../../docs/screenshots/prompt-147.png)

## Concepts explained through this application

- **Interaction**: Dirty and touched.
- **Validity**: Valid and invalid.
- **Pending**: Await async validation.

Field state separates validity, interaction and asynchronous availability. The view delays feedback until touch and prevents saving while invalid or pending.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { FormField, form, minLength, required, validateHttp } from '@angular/forms/signals';

@Component({
  selector: 'app-prompt-147',
  standalone: true,
  imports: [FormField],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly data = signal({ username: '' });
  readonly fields = form(this.data, (p) => {
    required(p.username);
    minLength(p.username, 2);
    validateHttp(p.username, {
      request: ({ value }) => '/api/check?u=' + encodeURIComponent(value()),
      onSuccess: (r: { available: boolean }) =>
        r.available ? null : { kind: 'taken', message: 'Taken' },
      onError: () => ({ kind: 'network', message: 'Retry later' }),
    });
  });
}
```

### Working template

```html
<h2>Reactive field state</h2>
<label>Username <input [formField]="fields.username" /></label>
<dl>
  <dt>Valid</dt>
  <dd>{{fields.username().valid()}}</dd>
  <dt>Invalid</dt>
  <dd>{{fields.username().invalid()}}</dd>
  <dt>Dirty</dt>
  <dd>{{fields.username().dirty()}}</dd>
  <dt>Touched</dt>
  <dd>{{fields.username().touched()}}</dd>
  <dt>Pending</dt>
  <dd>{{fields.username().pending()}}</dd>
</dl>
@if(fields.username().touched()&&fields.username().invalid()){
<p role="alert">Correct the username before saving.</p>
}<button [disabled]="fields().invalid()||fields().pending()">Save</button>
```

## Try it step by step

1. Inspect the untouched initial state.
2. Type and blur.
3. Watch pending during a remote check.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Showing errors immediately before the user has interacted.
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
