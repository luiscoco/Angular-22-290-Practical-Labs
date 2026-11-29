# Prompt 082: Keyboard directives

Create a keyboard shortcut directive using Angular host events.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-082**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Ctrl+Enter inside the textarea increments the save count.

![Application output](../../../../docs/screenshots/prompt-082.png)

## Concepts explained through this application

- **Host event**: Listen on the directive host.
- **Key modifier**: Match a keyboard shortcut.
- **Default action**: Prevent browser handling when appropriate.

The host listener implements a scoped keyboard action and emits a typed event. aria-keyshortcuts advertises the already implemented shortcut.

### Working TypeScript

This is the example component source.

```typescript
import { Component, Directive, output, signal } from '@angular/core';

@Directive({
  selector: '[courseShortcut]',
  host: { '(keydown.control.enter)': 'committed.emit()' },
})
class CourseShortcut {
  readonly committed = output<void>();
}

@Component({
  selector: 'app-prompt-082',
  standalone: true,
  imports: [CourseShortcut],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly saved = signal(0);
  readonly increment = (n: number) => n + 1;
}
```

### Working template

```html
<h2>Scoped keyboard shortcut</h2>
<label
  >Notes
  <textarea
    courseShortcut
    aria-keyshortcuts="Control+Enter"
    (committed)="saved.update(increment)"
  ></textarea>
</label>
<p>Saves: {{saved()}}</p>
```

## Try it step by step

1. Focus the textarea.
2. Press Ctrl+Enter.
3. Compare Enter alone and typing outside the textarea.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Installing a global shortcut when host-local handling is intended.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/directives
- https://angular.dev/guide/templates/pipes
