# Prompt 031: Signal inputs

Build a child component using input() and input.required().

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-031**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Typing into the parent updates the child without a manual subscription.

![Application output](../../../../docs/screenshots/prompt-031.png)

## Concepts explained through this application

- **InputSignal**: Read parent-provided data reactively.
- **Default value**: Supply a value when input is omitted.
- **Required input**: Enforce a binding in the parent template.

input.required declares a read-only input Signal with a required binding contract. The parent owns mutation, while the child reads the latest value reactively.

### Working TypeScript

This is the example component source.

```typescript
import { Component, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { required } from '@angular/forms/signals';

@Component({ selector: 'signal-course', template: '<p>Child input: {{title()}}</p>' })
class SignalCourse {
  readonly title = input.required<string>();
}

@Component({
  selector: 'app-prompt-031',
  standalone: true,
  imports: [SignalCourse, FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly title = signal('Signals');
}
```

### Working template

```html
<h2>Required Signal input</h2>
<input
  aria-label="Course title"
  [ngModel]="title()"
  (ngModelChange)="title.set($event)"
/><signal-course [title]="title()" />
```

## Try it step by step

1. Edit the parent input.
2. Observe the child update.
3. Remove the required binding and inspect the template compiler error.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Reading the signal function instead of its value.
- Trying to write a read-only InputSignal with set().
- Accessing a required input before Angular supplies it.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/components/inputs
- https://angular.dev/guide/components/lifecycle
