# Prompt 220: Quality automation

Configure coverage thresholds, accessibility testing, and continuous integration checks.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-220**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The accessible card works with keyboard input and automated quality checks produce explicit pass/fail evidence.

![Application output](../../../../docs/screenshots/prompt-220.png)

## Concepts explained through this application

- **CI gate**: Enforce repeatable checks.
- **Coverage**: Detect untested paths.
- **Accessibility**: Add automated checks.

A quality gate combines independently useful checks. Coverage thresholds detect untested code only within a declared scope; they are not evidence that every route or interaction is correct.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-prompt-220',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly title = signal('Accessible course card');
  readonly enabled = signal(true);
}
```

### Working template

```html
<h2>Quality gate playground</h2>
<label>Card title<input [ngModel]="title()" (ngModelChange)="title.set($event)" /></label>
<section aria-labelledby="quality-title">
  <h3 id="quality-title">{{title()}}</h3>
  <button (click)="enabled.set(!enabled())" [attr.aria-pressed]="enabled()">
    Course selected: {{enabled()}}
  </button>
</section>
<p>
  Run npm run quality for build, lint, unit, accessibility and browser checks. Coverage thresholds
  are configured for testable application code.
</p>
```

## Try it step by step

1. Use the card with the keyboard.
2. Run the quality commands.
3. Inspect .github/workflows/quality.yml and the accessibility assertions.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Collecting coverage reports without enforcing useful tests or thresholds.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/testing/code-coverage
- https://playwright.dev/docs/ci
