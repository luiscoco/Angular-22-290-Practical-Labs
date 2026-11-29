# Prompt 048: Template references

Build reusable interactions using template reference variables.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-048**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The captured text matches the input at the time of the click.

![Application output](../../../../docs/screenshots/prompt-048.png)

## Concepts explained through this application

- **#reference**: Name an element in the template.
- **Element type**: Angular infers the referenced input type.
- **Scope**: Reuse the reference in the same template view.

A template reference makes a view-local element available to expressions in its scope. Angular still owns the application state; the click explicitly copies the current input value into the captured Signal.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-048',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly captured = signal('');
}
```

### Working template

```html
<h2>Template reference values</h2>
<label>Student name <input #nameField /></label
><button (click)="captured.set(nameField.value); nameField.focus()">Capture and focus</button>
<p>Captured: {{captured()}}</p>
```

## Try it step by step

1. Type a name.
2. Capture it.
3. Inspect why #nameField refers to the native input in this example.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Using a reference outside the template view that declares it.
- Assuming every reference is a component instance.
- Confusing a template reference with a TypeScript variable.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/templates/variables
