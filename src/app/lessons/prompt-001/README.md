# Prompt 001: Angular installation

Create an Angular 22 standalone application with TypeScript 6 and compatible Node.js.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-001**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The page displays the installed Angular version and changes its status after a button click.

![Application output](../../../../docs/screenshots/prompt-001.png)

## Concepts explained through this application

The installed package supplies VERSION.full. main.ts bootstraps a standalone root component; this page proves both initial rendering and event handling. The lockfile fixes the dependency versions installed by npm ci.

### Working TypeScript

This is the example component source.

```typescript
import { Component, VERSION, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-001',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  version = VERSION.full;
  ready = signal(false);
}
```

### Working template

```html
<h2>Angular is running</h2>
<p>Framework version: {{ version }}</p>
<button (click)="ready.set(true)">Verify application interaction</button>
@if (ready()) {
<p role="status">The application is interactive.</p>
}
```

## Try it step by step

1. Run node --version and npm ci from this workspace.
2. Start the app and compare the displayed framework version with package.json.
3. Click Verify and confirm the status message.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/overview
