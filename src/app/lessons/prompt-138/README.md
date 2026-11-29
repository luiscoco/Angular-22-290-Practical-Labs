# Prompt 138: Validation timing

Compare validation on change, blur, and submit.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-138**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Change, blur and submit controls visibly commit at different moments.

![Application output](../../../../docs/screenshots/prompt-138.png)

## Concepts explained through this application

- **change**: Validate during editing.
- **blur**: Commit after focus leaves.
- **submit**: Defer to form submission.

updateOn changes when view edits are committed into the control model. The DOM may contain an edit before its control valueChanges emits.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { form } from '@angular/forms/signals';

@Component({
  selector: 'app-prompt-138',
  standalone: true,
  imports: [ReactiveFormsModule, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly form = new FormGroup({
    change: new FormControl('', { nonNullable: true, updateOn: 'change' }),
    blur: new FormControl('', { nonNullable: true, updateOn: 'blur' }),
    submit: new FormControl('', { nonNullable: true, updateOn: 'submit' }),
  });
  readonly values = toSignal(this.form.valueChanges, { initialValue: this.form.value });
  readonly submitted = signal<unknown>(null);
}
```

### Working template

```html
<h2>Validation and update timing</h2>
<form [formGroup]="form" (ngSubmit)="submitted.set(form.getRawValue())">
  <label>Change <input formControlName="change" /></label
  ><label>Blur <input formControlName="blur" /></label
  ><label>Submit <input formControlName="submit" /></label><button>Submit</button>
</form>
<h3>Committed control values</h3>
<pre>{{values() | json}}</pre>
<h3>Submitted</h3>
<pre>{{submitted() | json}}</pre>
```

## Try it step by step

1. Type in each input while watching committed values.
2. Blur the second input.
3. Submit to commit the third.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Assuming every update strategy validates on each keystroke.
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
