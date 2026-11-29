# Prompt 234: Angular upgrades

Upgrade an existing Angular 21 application to Angular 22, resolving compatibility and deprecations.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-234**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The UI displays the real runtime and installed compatibility metadata with a reproducible upgrade procedure.

![Application output](../../../../docs/screenshots/prompt-234.png)

## Concepts explained through this application

- **Update guide**: Plan compatibility.
- **ng update**: Apply migrations.
- **Verification**: Check behavior and dependencies.

The report is generated from installed dependencies, not hard-coded claims that a legacy app was migrated. The runnable workspace is the Angular 22 target; the guide records the separate upgrade procedure and regression checks.

### Working TypeScript

This is the example component source.

```typescript
import { Component, VERSION, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-prompt-234',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly current = VERSION.full;
  readonly report = signal<unknown>(null);
  async inspect() {
    this.report.set(await (await fetch('/upgrade-report.json')).json());
  }
}
```

### Working template

```html
<h2>Inspect an Angular upgrade target</h2>
<p>Running Angular: {{current}}</p>
<button (click)="inspect()">Inspect installed compatibility report</button>
<pre>{{report() | json}}</pre>
<p>
  Run npm run upgrade:inspect to regenerate evidence from installed package metadata. Review
  docs/upgrade-21-to-22.md before applying ng update to a legacy checkout.
</p>
```

## Try it step by step

1. Inspect actual installed versions.
2. Read the Node/TypeScript compatibility range from package metadata.
3. Upgrade a separate Angular 21 checkout with ng update and run its complete validation.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Treating a successful package install as proof the application works.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/update-guide
- https://angular.dev/reference/versions
