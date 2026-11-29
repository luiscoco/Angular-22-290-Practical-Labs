# Prompt 236: Template modernization

Migrate legacy structural directives to modern control flow and adopt Angular 22 template capabilities.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-236**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The modern list filters correctly and shows an explicit empty branch.

![Application output](../../../../docs/screenshots/prompt-236.png)

## Concepts explained through this application

- **Control flow**: Use built-in blocks.
- **Track**: Preserve item identity.
- **Template expression**: Keep logic readable.

Built-in control flow makes branches and empty states explicit. Stable domain identity preserves the intended item views across updates; index tracking is unsuitable for arbitrary reordering.

### Working TypeScript

This is the example component source.

```typescript
import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-prompt-236',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly filter = signal('');
  readonly courses = signal([
    { id: 1, name: 'Signals' },
    { id: 2, name: 'Router' },
  ]);
  readonly visible = computed(() =>
    this.courses().filter((course) =>
      course.name.toLowerCase().includes(this.filter().toLowerCase()),
    ),
  );
}
```

### Working template

```html
<h2>Modern template migration</h2>
<label>Filter<input [ngModel]="filter()" (ngModelChange)="filter.set($event)" /></label>@for(course
of visible();track course.id){
<section>{{course.name}}</section>
}@empty{
<p>No matching courses.</p>
}@if(visible().length){
<p>{{visible().length}} results</p>
}
```

## Try it step by step

1. Filter to a matching result then an empty set.
2. Compare old structural directive syntax with the actual built-in blocks.
3. Inspect the stable ID tracking key and empty-state behavior.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Tracking changing array positions when stable entity IDs exist.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)
- [Supporting file: before.html.txt](before.html.txt)
- [Supporting file: migration.md](migration.md)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/templates/control-flow
- https://angular.dev/guide/templates/expression-syntax
