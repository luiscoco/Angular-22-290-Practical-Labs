# Prompt 134: Asynchronous validation

Check username availability using an async validator.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-134**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Taken names fail the API check, available names pass and network errors remain invalid.

![Application output](../../../../docs/screenshots/prompt-134.png)

## Concepts explained through this application

- **Async validator**: Return a completion signal.
- **Captured service**: Resolve DI before validation runs.
- **updateOn**: Limit when server checks occur.

Async validators return a finite Observable of errors or null. The statusChanges-to-Signal bridge notifies a zoneless view when the asynchronous result arrives; updateOn blur controls when validation starts.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, map, of, switchMap, timer } from 'rxjs';
import { required } from '@angular/forms/signals';

@Component({
  selector: 'app-prompt-134',
  standalone: true,
  imports: [ReactiveFormsModule, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly http = inject(HttpClient);
  readonly username = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required],
    asyncValidators: [
      (control) =>
        timer(200).pipe(
          switchMap(() =>
            this.http.get<{ available: boolean }>(
              '/api/check?u=' + encodeURIComponent(control.value),
            ),
          ),
          map((r) => (r.available ? null : { taken: true })),
          catchError(() => of({ network: true })),
        ),
    ],
    updateOn: 'blur',
  });
  readonly status = toSignal(this.username.statusChanges, { initialValue: this.username.status });
}
```

### Working template

```html
<h2>Asynchronous username validation</h2>
<label>Username <input [formControl]="username" /></label>
<p>Status: {{status()}}</p>
<pre>{{username.errors | json}}</pre>
<p>Try ada, admin, or a new name; blur to validate.</p>
```

## Try it step by step

1. Start the API.
2. Type ada and blur.
3. Try a free name and compare pending, invalid and valid states.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Calling inject() inside a validator callback outside an injection context.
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
