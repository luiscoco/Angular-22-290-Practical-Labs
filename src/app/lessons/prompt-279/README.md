# Prompt 279: Signal Forms submission lifecycle

Use submit() for validation gating, duplicate prevention and asynchronous save feedback.

## Run

From the workspace root, run `npm ci` then `npm start`. Open http://localhost:4200/prompt-279.

## Expected behavior

Invalid input blocks the save; a valid submission increments once and exposes submitting state.

![Application output](../../../../docs/screenshots/prompt-279.png)

## Concepts explained

- submit
- Submitting state
- Validation gating

## Try it step by step

1. Submit the empty form.
2. Enter a name and submit.
3. Try repeated submission during the explicitly local asynchronous save.

## How the code works

submit first applies its validation and concurrency rules. The local asynchronous action runs only after those rules accept the submission. The form exposes submitting state while the action is running, and the component catches rejected promises. The delay is explicitly a classroom save adapter, not a production backend.

## Working TypeScript

```typescript
import { Component, signal } from '@angular/core';
import { FormField, form, required, submit } from '@angular/forms/signals';

@Component({
  selector: 'app-prompt-279',
  imports: [FormField],
  providers: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly data = signal({ name: '' });
  readonly fields = form(this.data, (p) => required(p.name));
  readonly saves = signal(0);
  readonly status = signal('Ready');
  async save() {
    try {
      const success = await submit(this.fields, async (field) => {
        await new Promise((resolve) => setTimeout(resolve, 300));
        this.saves.update((n) => n + 1);
        this.status.set('Saved ' + field().value().name);
      });
      if (!success && !this.fields().submitting())
        this.status.set('Validation prevented submission');
    } catch {
      this.status.set('Save failed');
    }
  }
}
```

## Working template

```html
<h2>Managed form submission</h2>
<label>Student name<input [formField]="fields.name" /></label
><button [disabled]="fields().submitting()" (click)="save()">Save registration</button>
<p>Submitting: {{ fields().submitting() }}</p>
<p>Completed saves: {{ saves() }}</p>
<p role="status">{{ status() }}</p>
```

## Verify and experiment

Run `npm run build:all` for production compilation. Run `npm test -- --watch=false` for unit tests and `npm run test:e2e -- tests/extension-271-290.spec.ts` for the extension workflows. The application starts the ordinary development server; Playwright starts any additional configured servers.

Change one behavior, predict the result, and repeat the observation steps. Examples explicitly labeled local demonstrate framework behavior without pretending to call a production service.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Primary reference

https://angular.dev/guide/forms/signals/form-submission
