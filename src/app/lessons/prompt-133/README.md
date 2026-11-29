# Prompt 133: Synchronous validation

Implement required, email, pattern, and length validation.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-133**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Required and format errors are distinct and disappear after correction.

![Application output](../../../../docs/screenshots/prompt-133.png)

## Concepts explained through this application

- **Validator**: Express a synchronous rule.
- **Touched state**: Choose when errors appear.
- **Error key**: Render a specific validation failure.

Synchronous validators return validity immediately from the control value. Interaction state determines when feedback becomes useful rather than showing every error before the student types.

### Working TypeScript

This is the example component source.

```typescript
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { email, required } from '@angular/forms/signals';

@Component({
  selector: 'app-prompt-133',
  standalone: true,
  imports: [ReactiveFormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly email = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.email],
  });
}
```

### Working template

```html
<h2>Synchronous validation feedback</h2>
<label>Email <input [formControl]="email" /></label>@if(email.touched&&email.hasError('required')){
<p role="alert">Email is required.</p>
}@else if(email.touched&&email.hasError('email')){
<p role="alert">Email format is invalid.</p>
}
<p>Valid: {{email.valid}}</p>
```

## Try it step by step

1. Blur the empty field.
2. Enter malformed text and blur.
3. Correct the email.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Showing validation messages before users have interacted.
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
