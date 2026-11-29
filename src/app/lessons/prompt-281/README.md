# Prompt 281: Reusable and conditional form schemas

Compose per-item validation with schema(), applyEach() and applyWhen().

## Run

From the workspace root, run `npm ci` then `npm start`. Open http://localhost:4200/prompt-281.

## Expected behavior

Every contact uses the reusable schema; Tax ID is required only for business registrations.

![Application output](../../../../docs/screenshots/prompt-281.png)

## Concepts explained

- Reusable schemas
- Repeated fields
- Conditional rules

## Try it step by step

1. Enter a valid contact email.
2. Enable business mode and observe the required Tax ID.
3. Add a contact and observe the same schema validate it.

## How the code works

CONTACT is a reusable schema for one contact. applyEach attaches it to collection members, including new contacts. applyWhen activates the Tax ID requirement only when business mode is enabled. Updating the model changes the repeated fields while their validation remains part of the shared schema.

## Working TypeScript

```typescript
import { Component, signal } from '@angular/core';
import {
  FormField,
  applyEach,
  applyWhen,
  email,
  form,
  required,
  schema,
} from '@angular/forms/signals';
const CONTACT = schema<{ email: string }>((p) => {
  required(p.email);
  email(p.email);
});
@Component({
  selector: 'app-prompt-281',
  imports: [FormField],
  providers: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly data = signal({ business: false, taxId: '', contacts: [{ email: '' }] });
  readonly fields = form(this.data, (p) => {
    applyEach(p.contacts, CONTACT);
    applyWhen(
      p.taxId,
      () => this.data().business,
      (path) => required(path),
    );
  });
  toggle() {
    this.data.update((v) => ({ ...v, business: !v.business }));
  }
  add() {
    this.data.update((v) => ({ ...v, contacts: [...v.contacts, { email: '' }] }));
  }
}
```

## Working template

```html
<h2>Composed form schemas</h2>
<label
  ><input type="checkbox" [checked]="data().business" (change)="toggle()" />Business
  registration</label
><label>Tax ID<input [formField]="fields.taxId" /></label>
<p>Tax ID invalid: {{ fields.taxId().invalid() }}</p>
@for (contact of data().contacts; track $index) {
<label>Contact {{ $index + 1 }} email<input [formField]="fields.contacts[$index].email" /></label>
}
<button (click)="add()">Add contact</button>
<p role="status">Form valid: {{ fields().valid() }}</p>
```

## Verify and experiment

Run `npm run build:all` for production compilation. Run `npm test -- --watch=false` for unit tests and `npm run test:e2e -- tests/extension-271-290.spec.ts` for the extension workflows. The application starts the ordinary development server; Playwright starts any additional configured servers.

Change one behavior, predict the result, and repeat the observation steps. Examples explicitly labeled local demonstrate framework behavior without pretending to call a production service.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Primary reference

https://angular.dev/guide/forms/signals/schemas
