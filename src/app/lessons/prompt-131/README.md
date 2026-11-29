# Prompt 131: Template-driven forms

Build a registration form using ngModel.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-131**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Invalid input blocks submission; a valid email appears as the saved value.

![Application output](../../../../docs/screenshots/prompt-131.png)

## Concepts explained through this application

- **FormsModule**: Enable template-driven directives.
- **ngModel**: Bind a form value.
- **Control name**: Register a field in its form.

FormsModule creates NgForm and NgModel controls from the template. The name registers the field; exported control references expose validation and interaction state.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { email } from '@angular/forms/signals';

@Component({
  selector: 'app-prompt-131',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  email = '';
  readonly saved = signal('');
  save() {
    this.saved.set(this.email);
  }
}
```

### Working template

```html
<h2>Template-driven form</h2>
<form #registration="ngForm" (ngSubmit)="save()">
  <label
    >Email <input name="email" [(ngModel)]="email" required email #emailControl="ngModel" /></label
  >@if(emailControl.touched&&emailControl.invalid){
  <p role="alert">Enter a valid email.</p>
  }<button [disabled]="registration.invalid">Save</button>
</form>
<p>Saved: {{saved()}}</p>
```

## Try it step by step

1. Submit an empty form.
2. Type an invalid email and blur.
3. Correct it and save.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Omitting a name for a control registered in a template-driven form.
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
