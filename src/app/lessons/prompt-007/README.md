# Prompt 007: ESLint and formatting

Integrate Angular ESLint and Prettier with automated quality checks.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-007**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The page renders while the terminal workflow identifies and fixes a deliberately introduced source issue.

![Application output](../../../../docs/screenshots/prompt-007.png)

## Concepts explained through this application

- **ESLint**: Report code and template issues.
- **Prettier**: Apply consistent formatting.
- **CI checks**: Reject unformatted or invalid changes.

ESLint checks supported source-quality rules; Prettier checks formatting. They complement Angular’s type/template compiler. The package scripts and shared configuration are the practical output of this tooling lesson.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-007',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly formatted = signal('Readable source matters');
}
```

### Working template

```html
<h2>Lint and formatting lab</h2>
<p>{{ formatted() }}</p>
<p>Run the lint and format scripts from the terminal.</p>
```

## Try it step by step

1. Run npm run lint.
2. Run npm run format:check.
3. Introduce an unused declaration or formatting drift in this example, observe the relevant check, then fix it.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Running ng lint before a lint target exists.
- Keeping conflicting ESLint formatting rules enabled.
- Formatting dist, coverage or node_modules output.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://github.com/angular-eslint/angular-eslint
- https://prettier.io/docs/install
