# Prompt 223: Runtime translations

Compare build-time i18n with third-party runtime translation solutions.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-223**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Both strings change immediately through the installed translation library.

![Application output](../../../../docs/screenshots/prompt-223.png)

## Concepts explained through this application

- **Build-time i18n**: Separate locale artifacts.
- **Runtime dictionary**: Switch in place.
- **Tradeoff**: Manage loading and fallbacks.

ngx-translate is a third-party runtime solution. Its pipe reacts when the active dictionary changes; supplying translations is still an application responsibility and does not translate Angular build-time ICU messages automatically.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject, signal } from '@angular/core';
import { from } from 'rxjs';

import { TranslateService, TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-prompt-223',
  standalone: true,
  imports: [TranslatePipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly translations = inject(TranslateService);
  readonly language = signal('en');
  constructor() {
    this.translations.setTranslation('en', {
      course: { title: 'Reactive Angular', start: 'Start lesson' },
    });
    this.translations.setTranslation('es', {
      course: { title: 'Angular reactivo', start: 'Comenzar lección' },
    });
    this.translations.use('en');
  }
  change(language: string) {
    this.language.set(language);
    this.translations.use(language);
  }
}
```

### Working template

```html
<h2>Runtime translation comparison</h2>
<button (click)="change('en')">English</button><button (click)="change('es')">Español</button>
<section>
  <h3>{{'course.title' | translate}}</h3>
  <button>{{'course.start' | translate}}</button>
</section>
<p>The previous lesson uses build-time Angular i18n; this example uses ngx-translate at runtime.</p>
```

## Try it step by step

1. Change language without reloading.
2. Inspect the actual TranslateService dictionaries.
3. Compare bundle/loading and message-management tradeoffs with prompt 221.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Assuming a runtime string dictionary automatically localizes dates or document language.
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
- https://jsverse.gitbook.io/transloco/
