# Prompt 175: Menus

Build menus and menubars with nested navigation.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-175**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Arrow navigation and native button activation update the action status.

![Application output](../../../../docs/screenshots/prompt-175.png)

## Concepts explained through this application

- **Menu**: Group commands.
- **Item**: Expose one action.
- **Submenu**: Open nested commands.

MenuBar and MenuItem manage a composite keyboard interaction. The application supplies action handlers, names and visual focus states.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { from } from 'rxjs';

import { MenuBar, MenuItem } from '@angular/aria/menu';

@Component({
  selector: 'app-prompt-175',
  standalone: true,
  imports: [MenuBar, MenuItem],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly action = signal('No action');
}
```

### Working template

```html
<h2>Keyboard menu bar</h2>
<div ngMenuBar aria-label="Course actions">
  <button ngMenuItem value="new" (click)="action.set('New course')">New</button
  ><button ngMenuItem value="save" (click)="action.set('Saved course')">Save</button
  ><button ngMenuItem value="export" (click)="action.set('Exported course')">Export</button>
</div>
<p role="status">{{action()}}</p>
```

## Try it step by step

1. Tab into the menu bar.
2. Use arrow keys between actions.
3. Activate Save with Enter.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Using menu roles for ordinary page links that need normal navigation.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/aria/menu
- https://angular.dev/guide/aria/menubar
