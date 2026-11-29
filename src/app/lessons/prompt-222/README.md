# Prompt 222: Localization

Format dates, numbers, currencies, and ICU plural expressions across locales.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-222**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Pipes use the selected locale and the ICU message chooses the correct source-language count branch.

![Application output](../../../../docs/screenshots/prompt-222.png)

## Concepts explained through this application

- **Locale data**: Define formatting rules.
- **Pipes**: Format numbers and dates.
- **ICU**: Select plural wording.

Formatting locale can be supplied explicitly to pipes after locale data is registered. ICU message translation remains build-time in this example; changing the pipe locale does not retranslate the English template.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { CurrencyPipe, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-prompt-222',
  standalone: true,
  imports: [FormsModule, CurrencyPipe, DatePipe, DecimalPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly locale = signal('en-US');
  readonly count = signal(2);
  readonly date = new Date('2026-01-15T12:00:00Z');
}
```

### Working template

```html
<h2>Locale-aware formatting</h2>
<label
  >Locale<select [ngModel]="locale()" (ngModelChange)="locale.set($event)">
    <option>en-US</option>
    <option>es</option>
    <option>ar</option>
  </select></label
>
<p>{{12345.67 | number:'1.2-2':locale()}}</p>
<p>{{1234.5 | currency:'EUR':'symbol':'1.2-2':locale()}}</p>
<p>{{date | date:'longDate':'UTC':locale()}}</p>
<label
  >Lesson count<input type="number" [ngModel]="count()" (ngModelChange)="count.set($event)"
/></label>
<p i18n="Lesson plural@@lessonPlural">
  {count(), plural, =0 {No lessons} =1 {One lesson} other {{{count()}} lessons}}
</p>
```

## Try it step by step

1. Compare number, currency and date formatting.
2. Change the plural count to zero, one and several.
3. Build Spanish translations to compare translated ICU messages.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Translating words while leaving dates, currencies and plural grammar unchanged.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/i18n/format-data-locale
- https://angular.dev/guide/i18n/prepare
