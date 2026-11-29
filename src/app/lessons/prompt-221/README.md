# Prompt 221: Internationalization

Translate an Angular application using @angular/localize.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-221**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The source-locale app shows English; the Spanish build replaces the marked messages.

![Application output](../../../../docs/screenshots/prompt-221.png)

## Concepts explained through this application

- **localize**: Add translation support.
- **i18n marker**: Identify messages.
- **Locale build**: Emit translated output.

Angular extracts marked template text and $localize messages with stable IDs. The production locale is chosen at build time, so this lesson includes a real Spanish build configuration rather than a simulated language toggle.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-prompt-221',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly name = signal('Ada');
  readonly greeting = $localize`:Course greeting@@courseGreeting:Welcome to Angular`;
}
```

### Working template

```html
<h2 i18n="Lesson heading@@i18nHeading">Build-time translated lesson</h2>
<p>{{greeting}}, {{name()}}</p>
<label i18n="Student label@@studentLabel"
  >Student name<input [ngModel]="name()" (ngModelChange)="name.set($event)"
/></label>
<p i18n="Build explanation@@buildExplanation">
  Run the Spanish localized build to see translated messages.
</p>
```

## Try it step by step

1. Run npm run i18n:extract.
2. Inspect messages.xlf and the supplied Spanish translations.
3. Run npm run build:es and serve the generated es document.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Expecting extraction alone to translate application text.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/i18n
