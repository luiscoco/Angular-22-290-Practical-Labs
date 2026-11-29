# Prompt 132: Typed Reactive Forms

Create a login form using typed FormGroup and FormControl.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-132**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

A valid typed profile is saved as a complete name/email object.

![Application output](../../../../docs/screenshots/prompt-132.png)

## Concepts explained through this application

- **FormGroup**: Define the model in TypeScript.
- **Non-nullable control**: Keep text reset values explicit.
- **Typed result**: Preserve field types.

The component declares the control tree and validators explicitly. nonNullable keeps each control’s value contract a string; the template connects controls by their registered names.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { email, required } from '@angular/forms/signals';

@Component({
  selector: 'app-prompt-132',
  standalone: true,
  imports: [ReactiveFormsModule, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly profile = new FormGroup({
    name: new FormControl('Ada', { nonNullable: true, validators: [Validators.required] }),
    email: new FormControl('ada@example.com', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
  });
  readonly saved = signal<unknown>(null);
  save() {
    if (this.profile.valid) this.saved.set(this.profile.getRawValue());
  }
}
```

### Working template

```html
<h2>Typed Reactive Forms</h2>
<form [formGroup]="profile" (ngSubmit)="save()">
  <label>Name <input formControlName="name" /></label
  ><label>Email <input formControlName="email" /></label
  ><button [disabled]="profile.invalid">Save profile</button>
</form>
<pre>{{saved() | json}}</pre>
```

## Try it step by step

1. Edit the typed controls.
2. Clear a required field.
3. Inspect getRawValue and its inferred nonnullable shape.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Assuming group.value always includes disabled controls.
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
