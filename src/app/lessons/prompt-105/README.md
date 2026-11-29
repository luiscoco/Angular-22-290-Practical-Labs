# Prompt 105: Unsaved changes

Implement a CanDeactivateFn guard for editable forms.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-105**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

A dirty draft prompts before navigation; a clean draft leaves directly.

![Application output](../../../../docs/screenshots/prompt-105.png)

## Concepts explained through this application

- **CanDeactivateFn**: Check before leaving.
- **Dirty state**: Detect unsaved edits.
- **Decision**: Return a navigation result.

A CanDeactivate guard asks the active component whether its draft is dirty. It returns a navigation decision; the local Save action marks this teaching draft clean after a simulated successful save.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-prompt-105',
  standalone: true,
  imports: [RouterLink],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly dirty = signal(false);
}
```

### Working template

```html
<h2>Unsaved-change guard</h2>
<label>Draft <textarea (input)="dirty.set(true)"></textarea></label>
<p>Unsaved: {{dirty()}}</p>
<button (click)="dirty.set(false)">Save locally</button
><a routerLink="/prompt-001">Leave this example</a>
```

## Try it step by step

1. Edit the draft.
2. Follow Leave and cancel the confirmation.
3. Save locally and leave without a warning.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Leaving a successfully saved form marked dirty.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

### Lesson route configuration

```typescript
{ path: "prompt-105", canDeactivate:[unsavedGuard] }
```

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/routing
- https://angular.dev/guide/routing/define-routes
