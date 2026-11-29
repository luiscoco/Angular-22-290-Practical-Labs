# Prompt 176: Toolbars

Create an accessible toolbar with focus management and shortcuts.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-176**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Keyboard-accessible toggles change the actual preview typography.

![Application output](../../../../docs/screenshots/prompt-176.png)

## Concepts explained through this application

- **Toolbar**: Group related controls.
- **Widget**: Join keyboard navigation.
- **Pressed state**: Expose toggles.

Toolbar roving focus reduces Tab stops while native buttons retain activation semantics. Each independent toggle exposes its state with aria-pressed.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { from } from 'rxjs';

import { Toolbar, ToolbarWidget } from '@angular/aria/toolbar';

@Component({
  selector: 'app-prompt-176',
  standalone: true,
  imports: [Toolbar, ToolbarWidget],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly bold = signal(false);
  readonly italic = signal(false);
}
```

### Working template

```html
<h2>Accessible editor toolbar</h2>
<div ngToolbar aria-label="Text formatting">
  <button ngToolbarWidget [attr.aria-pressed]="bold()" (click)="bold.set(!bold())">Bold</button
  ><button ngToolbarWidget [attr.aria-pressed]="italic()" (click)="italic.set(!italic())">
    Italic
  </button>
</div>
<p [style.font-weight]="bold()?700:400" [style.font-style]="italic()?'italic':'normal'">
  Course preview text
</p>
```

## Try it step by step

1. Navigate toolbar widgets with arrows.
2. Toggle both formatting choices.
3. Inspect aria-pressed and the visible preview.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Assuming aria-keyshortcuts implements the shortcut behavior.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/aria/toolbar
