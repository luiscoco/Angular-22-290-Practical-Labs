# Prompt 002: Angular CLI

Demonstrate ng new, ng generate, ng serve, ng build, ng test, and ng update.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-002**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The browser counter responds, the generated component files exist and the CLI build produces an output directory.

![Application output](../../../../docs/screenshots/prompt-002.png)

## Concepts explained through this application

- **Workspace**: Project configuration in angular.json.
- **Schematic**: Generate source files.
- **Target**: Run build, serve or test.

The CLI commands act on the real angular.json targets in this workspace. Generating a component creates source files; importing it or routing to it makes it visible. The counter provides a small target for a subsequent component test.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-002',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly count = signal(0);
  readonly increment = (n: number) => n + 1;
}
```

### Working template

```html
<h2>CLI-generated workspace exercise</h2>
<button (click)="count.update(increment)">Click count: {{ count() }}</button>
<p>Use the terminal commands in this example’s README to generate, test and build.</p>
```

## Try it step by step

1. Run npm run ng -- generate component sandbox/welcome --skip-tests.
2. Run npm run build and inspect dist/angular-practical-labs/browser.
3. Run npm test -- --watch=false; run npm run ng -- update to list updates.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Running workspace commands in the wrong directory.
- Generating a component without importing and using it.
- Assuming ng update without packages applies migrations.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/cli
- https://angular.dev/reference/configs/workspace-config
