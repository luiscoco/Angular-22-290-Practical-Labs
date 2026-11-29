# Prompt 141: Signal Forms setup

Build a registration form using form() and FormField.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-141**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Both fields synchronize with the model and a valid submission identifies the registration email.

![Application output](../../../../docs/screenshots/prompt-141.png)

## Concepts explained through this application

- **Model**: Writable source of truth.
- **form**: Create a field tree.
- **FormField**: Bind an input to a field.

form creates a field tree around a writable Signal model. FormField connects input interaction and field state to that model. The native submit event is prevented deliberately; a real registration endpoint would own password handling.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { FormField, email, form, required } from '@angular/forms/signals';

@Component({
  selector: 'app-prompt-141',
  standalone: true,
  imports: [FormField],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly data = signal({ email: '', password: '' });
  readonly fields = form(this.data, (p) => {
    required(p.email);
    required(p.password);
  });
  readonly result = signal('');
  save(event: Event) {
    event.preventDefault();
    if (this.fields().invalid()) return;
    this.result.set('Registration ready for ' + this.data().email);
  }
}
```

### Working template

```html
<h2>Signal Forms registration</h2>
<form (submit)="save($event)">
  <label>Email <input type="email" [formField]="fields.email" /></label
  ><label>Password <input type="password" [formField]="fields.password" /></label
  ><button [disabled]="fields().invalid()">Prepare registration</button>
</form>
<p role="status">{{result()}}</p>
```

## Try it step by step

1. Fill both required fields.
2. Inspect the writable data model and the field tree.
3. Submit without persisting or displaying the password.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Creating the field tree from a plain object instead of a writable signal.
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
