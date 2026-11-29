# Prompt 280: Reactive form field metadata

Attach reusable, reactive help text to a field schema using a metadata key.

## Run

From the workspace root, run `npm ci` then `npm start`. Open http://localhost:4200/prompt-280.

## Expected behavior

Help text changes reactively through schema metadata without a separate field lookup map.

![Application output](../../../../docs/screenshots/prompt-280.png)

## Concepts explained

- Metadata key
- Schema contribution
- Reactive help

## Try it step by step

1. Read the initial help.
2. Toggle detailed help.
3. Inspect the shared key and the field metadata Signal.

## How the code works

The metadata key is created once at module scope. The schema contributes a reactive help-text function for that key, and a computed value reads the Signal stored on the field state. The schema setup function registers rules; the metadata logic, rather than the whole schema setup, reacts to detailed-mode changes.

## Working TypeScript

```typescript
import { Component, computed, signal } from '@angular/core';
import { FormField, createMetadataKey, form, metadata, required } from '@angular/forms/signals';
const HELP = createMetadataKey<string>();
@Component({
  selector: 'app-prompt-280',
  imports: [FormField],
  providers: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly detailed = signal(false);
  readonly data = signal({ name: '' });
  readonly fields = form(this.data, (p) => {
    required(p.name);
    metadata(p.name, HELP, () =>
      this.detailed()
        ? 'Use the name that appears on your course certificate.'
        : 'Enter your name.',
    );
  });
  readonly help = computed(() => this.fields.name().metadata(HELP)?.() ?? '');
}
```

## Working template

```html
<h2>Schema-owned field metadata</h2>
<label>Name<input [formField]="fields.name" aria-describedby="name-help" /></label>
<p id="name-help">{{ help() }}</p>
<button (click)="detailed.set(!detailed())">Toggle detailed help</button>
```

## Verify and experiment

Run `npm run build:all` for production compilation. Run `npm test -- --watch=false` for unit tests and `npm run test:e2e -- tests/extension-271-290.spec.ts` for the extension workflows. The application starts the ordinary development server; Playwright starts any additional configured servers.

Change one behavior, predict the result, and repeat the observation steps. Examples explicitly labeled local demonstrate framework behavior without pretending to call a production service.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Primary reference

https://angular.dev/guide/forms/signals/field-metadata
