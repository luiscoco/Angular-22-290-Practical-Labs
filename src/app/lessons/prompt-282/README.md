# Prompt 282: JSON-driven Signal Forms

Translate validated JSON field definitions into a dynamic Signal Form.

## Run

From the workspace root, run `npm ci` then `npm start`. Open http://localhost:4200/prompt-282.

## Expected behavior

Validated JSON generates fields; invalid configuration is rejected without replacing the current form.

![Application output](../../../../docs/screenshots/prompt-282.png)

## Concepts explained

- Validated configuration
- Schema translation
- Dynamic fields

## Try it step by step

1. Fill the required student field.
2. Add a valid JSON field and apply the configuration; applying intentionally resets values.
3. Try malformed JSON and duplicate names; confirm the current form remains usable.

## How the code works

JSON is parsed as unknown and checked before the model is replaced. Names must use a restricted identifier format and be unique; labels and required flags are validated. applyEach registers a known required rule whose when function reads configuration and the field key. Applying valid configuration intentionally resets model values; invalid configuration leaves the active form intact.

## Working TypeScript

```typescript
import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FormField, applyEach, form, required } from '@angular/forms/signals';
interface FieldConfig {
  name: string;
  label: string;
  required: boolean;
}
function validConfig(value: unknown): value is FieldConfig {
  if (!value || typeof value !== 'object') return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v['name'] === 'string' &&
    /^[a-z][a-z0-9_]{0,24}$/.test(v['name']) &&
    typeof v['label'] === 'string' &&
    v['label'].length > 0 &&
    typeof v['required'] === 'boolean'
  );
}
@Component({
  selector: 'app-prompt-282',
  imports: [FormField, FormsModule, JsonPipe],
  providers: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly config = signal<FieldConfig[]>([
    { name: 'student', label: 'Student name', required: true },
    { name: 'city', label: 'City', required: false },
  ]);
  readonly json = signal(JSON.stringify(this.config(), null, 2));
  readonly status = signal('Ready');
  readonly data = signal<Record<string, string>>({ student: '', city: '' });
  readonly fields = form(this.data, (p) => {
    applyEach(p, (field) =>
      required(field, {
        when: ({ key }) => this.config().find((c) => c.name === key())?.required ?? false,
      }),
    );
  });
  apply() {
    try {
      const raw: unknown = JSON.parse(this.json());
      if (
        !Array.isArray(raw) ||
        raw.length < 1 ||
        raw.length > 8 ||
        !raw.every(validConfig) ||
        new Set(raw.map((v) => v.name)).size !== raw.length
      )
        throw new Error('Invalid field configuration');
      this.config.set(raw);
      this.data.set(Object.fromEntries(raw.map((v) => [v.name, ''])));
      this.status.set('Configuration applied');
    } catch {
      this.status.set('Invalid field configuration');
    }
  }
}
```

## Working template

```html
<h2>Configuration-driven form</h2>
<label
  >Field configuration<textarea
    rows="9"
    [ngModel]="json()"
    (ngModelChange)="json.set($event)"
  ></textarea></label
><button (click)="apply()">Apply JSON configuration</button>
<p role="status">{{ status() }}</p>
@for (field of config(); track field.name) {
<label>{{ field.label }}<input [formField]="fields[field.name]" /></label>
}
<p>Form valid: {{ fields().valid() }}</p>
<pre>{{ data() | json }}</pre>
```

## Verify and experiment

Run `npm run build:all` for production compilation. Run `npm test -- --watch=false` for unit tests and `npm run test:e2e -- tests/extension-271-290.spec.ts` for the extension workflows. The application starts the ordinary development server; Playwright starts any additional configured servers.

Change one behavior, predict the result, and repeat the observation steps. Examples explicitly labeled local demonstrate framework behavior without pretending to call a production service.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Primary reference

https://angular.dev/guide/forms/signals/dynamic-forms-with-json
