# Prompt 086: Custom pipes

Implement a pure pipe for filtering and formatting product information.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-086**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Words are capitalized without changing the original input.

![Application output](../../../../docs/screenshots/prompt-086.png)

## Concepts explained through this application

- **Pure pipe**: Re-evaluate when input identity changes.
- **Model**: Keep transform types explicit.
- **New reference**: Notify the pipe about collection updates.

A pure pipe provides reusable synchronous display logic. It should not fetch data or mutate its input.

### Working TypeScript

This is the example component source.

```typescript
import { Component, Pipe, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { map } from 'rxjs';

@Pipe({ name: 'courseTitle', pure: true })
class CourseTitlePipe {
  transform(value: string) {
    return value
      .split(' ')
      .map((word) => (word ? word[0].toUpperCase() + word.slice(1) : ''))
      .join(' ');
  }
}

@Component({
  selector: 'app-prompt-086',
  standalone: true,
  imports: [CourseTitlePipe, FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly title = signal('learn angular signals');
}
```

### Working template

```html
<h2>Pure custom pipe</h2>
<input aria-label="Title" [ngModel]="title()" (ngModelChange)="title.set($event)" />
<p>{{title() | courseTitle}}</p>
```

## Try it step by step

1. Enter a lowercase title.
2. Compare input and output.
3. Keep the transform deterministic.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Mutating the same array and expecting a pure pipe to rerun.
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
