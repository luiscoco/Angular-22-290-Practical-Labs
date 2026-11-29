# Prompt 171: Accessible primitives

Build keyboard-accessible components using @angular/aria.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-171**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Keyboard navigation and selection update the array-valued model.

![Application output](../../../../docs/screenshots/prompt-171.png)

## Concepts explained through this application

- **Headless primitive**: Supply behavior.
- **Semantic name**: Label the control.
- **Focus style**: Show navigation.

Angular Aria provides headless behavior and semantics. The application still owns visible focus/selection styling and the accessible control name.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { from } from 'rxjs';

import { Listbox, Option } from '@angular/aria/listbox';

@Component({
  selector: 'app-prompt-171',
  standalone: true,
  imports: [Listbox, Option, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly selected = signal<string[]>(['Beginner']);
}
```

### Working template

```html
<h2>Headless accessible listbox</h2>
<div ngListbox aria-label="Course level" [(value)]="selected" class="options">
  <div ngOption value="Beginner" label="Beginner">Beginner</div>
  <div ngOption value="Advanced" label="Advanced">Advanced</div>
</div>
<p>Selected: {{selected() | json}}</p>
```

### Component styles

```css
.options {
  background: white;
  border: 1px solid #bcc8df;
  border-radius: 9px;
  padding: 6px;
  max-height: 240px;
  overflow: auto;
  min-width: 250px;
}
[ngOption] {
  padding: 10px;
  cursor: pointer;
  border-radius: 5px;
}
[ngOption][data-active='true'] {
  outline: 2px solid #0877b4;
  outline-offset: -2px;
}
[ngOption][aria-selected='true'] {
  background: #e9dfff;
  font-weight: bold;
}
.popup {
  background: white;
  padding: 12px;
  box-shadow: 0 12px 35px #14213f35;
}
```

## Try it step by step

1. Navigate options with the keyboard.
2. Inspect listbox/option roles and selected state.
3. Compare built-in behavior with the application-supplied styling.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Removing native focus outlines without a visible replacement.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/aria/overview
- https://angular.dev/best-practices/a11y
