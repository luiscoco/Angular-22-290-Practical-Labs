# Prompt 263: Angular Package Format

Inspect production library output, partial compilation and package exports before distribution.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-263**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The live example consumes the public API, and the reproducible rehearsal validates the packed distribution rather than a source-only alias.

![Application output](../../../../docs/screenshots/prompt-263.png)

## Concepts explained through this application

- **Package format**: Ship consumable output.
- **Partial compilation**: Let the app linker finish.
- **Exports**: Declare package entry points.

The library exports a small supported entry point with typed Signal inputs/models. The checked-in package contract declares compatible Angular peers and side-effect metadata. The rehearsal disables source path mappings for the consumer so it must resolve the installed tarball.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { from } from 'rxjs';

import { CourseUiBadge, CourseUiCounter } from 'course-ui';

@Component({
  selector: 'app-prompt-263',
  standalone: true,
  imports: [CourseUiBadge, CourseUiCounter, FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly label = signal('Public library consumer');
  readonly value = signal(1);
}
```

### Working template

```html
<h2>Library engineering laboratory 263</h2>
<label>Public badge label<input [ngModel]="label()" (ngModelChange)="label.set($event)" /></label
><course-ui-badge [label]="label()" /><course-ui-counter [(value)]="value" />
<p>Consumer value: {{value()}}</p>
<p>
  These components are imported from the supported course-ui entry point. Run npm run
  library:rehearsal to build, pack, install and build the separate admin consumer against the actual
  tarball.
</p>
```

## Try it step by step

1. Change the public input and use the library counter.
2. Build the library and inspect its package exports, peer dependencies and partial compilation.
3. Run the package rehearsal and public API tests; inspect the separate admin consumer.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Publishing full application-specific compilation output instead of the library distribution build.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/tools/libraries/angular-package-format
- https://angular.dev/reference/configs/angular-compiler-options#compilationmode
