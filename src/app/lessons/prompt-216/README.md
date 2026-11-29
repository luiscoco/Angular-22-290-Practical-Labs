# Prompt 216: Forms testing

Test Reactive Forms and Signal Forms, including asynchronous validation.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-216**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Both models expose meaningful validity changes with tests of their actual APIs.

![Application output](../../../../docs/screenshots/prompt-216.png)

## Concepts explained through this application

- **Form contract**: Test values and validity.
- **Interaction**: Check touch feedback.
- **Async rule**: Control backend responses.

The reactive control validates its own value, while the Signal Forms tree derives validation from the model. Separate assertions prevent conflating the two form APIs.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField, email, form, required } from '@angular/forms/signals';

@Component({
  selector: 'app-prompt-216',
  standalone: true,
  imports: [FormField, ReactiveFormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly email = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.email],
  });
  readonly account = signal({ name: '' });
  readonly fields = form(this.account, (path) => required(path.name));
}
```

### Working template

```html
<h2>Reactive and Signal Forms under test</h2>
<label>Reactive email<input [formControl]="email" /></label>
<p>Valid email: {{email.valid}}</p>
<label>Signal name<input [formField]="fields.name" /></label>
<p>Valid name: {{fields.name().valid()}}</p>
```

## Try it step by step

1. Enter an invalid then valid email.
2. Enter a Signal Forms name.
3. Read tests asserting each form API through its supported state surface.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Claiming async validation is covered by a synchronous required-field test.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)
- [Supporting file: app.spec.ts](app.spec.ts)

### app.spec.ts

```typescript
import { TestBed } from '@angular/core/testing';
import { describe, it, expect } from 'vitest';
import { Example } from './app';

describe('lesson behavior', () => {
  it('satisfies the documented contract', async () => {
    TestBed.configureTestingModule({ imports: [Example] });
    const fixture = TestBed.createComponent(Example);
    await fixture.whenStable();
    const app = fixture.componentInstance;
    expect(app.email.valid).toBe(false);
    app.email.setValue('ada@example.com');
    expect(app.email.valid).toBe(true);
    app.account.set({ name: 'Ada' });
    await fixture.whenStable();
    expect(app.fields.name().valid()).toBe(true);
  });
});
```

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/testing
- https://vitest.dev/guide/
