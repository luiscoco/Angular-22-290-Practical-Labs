# Prompt 140: Form workflows

Implement reset, patching, submission errors, and unsaved-change detection.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-140**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Failed saves retain dirty edits; confirmed saves clear dirty state and persist to the classroom API.

![Application output](../../../../docs/screenshots/prompt-140.png)

## Concepts explained through this application

- **patchValue**: Update selected fields.
- **reset**: Restore the form reset state.
- **Dirty flag**: Track unsaved user edits.

Loading, successful saving, failure and reset are separate transitions. Dirty state is cleared only after a confirmed load/save result, so failures do not hide unsaved edits.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { email, form, required } from '@angular/forms/signals';

@Component({
  selector: 'app-prompt-140',
  standalone: true,
  imports: [ReactiveFormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly http = inject(HttpClient);
  readonly form = new FormGroup({
    name: new FormControl('Ada', { nonNullable: true, validators: [Validators.required] }),
    email: new FormControl('ada@example.com', {
      nonNullable: true,
      validators: [Validators.email],
    }),
  });
  readonly message = signal('');
  load() {
    this.http.get<{ name: string; email: string }>('/api/profile').subscribe((value) => {
      this.form.patchValue(value);
      this.form.markAsPristine();
      this.message.set('Loaded');
    });
  }
  save(fail = false) {
    if (this.form.invalid) return;
    this.http
      .put(fail ? '/api/error?status=500' : '/api/profile', this.form.getRawValue())
      .subscribe({
        next: () => {
          this.form.markAsPristine();
          this.message.set('Saved');
        },
        error: () => this.message.set('Save failed; edits remain unsaved'),
      });
  }
  reset() {
    this.form.reset();
    this.message.set('Reset');
  }
}
```

### Working template

```html
<h2>Complete form workflow</h2>
<form [formGroup]="form">
  <label>Name <input formControlName="name" /></label
  ><label>Email <input formControlName="email" /></label
  ><button type="button" (click)="load()">Load</button
  ><button type="button" (click)="save()">Save</button
  ><button type="button" (click)="save(true)">Simulate failed save</button
  ><button type="button" (click)="reset()">Reset</button>
</form>
<p>Unsaved changes: {{form.dirty}}</p>
<p role="status">{{message()}}</p>
```

## Try it step by step

1. Start the API and load a profile.
2. Edit and simulate a failed save.
3. Save successfully and compare dirty state, then reset.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Clearing dirty state before the server confirms a save.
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
