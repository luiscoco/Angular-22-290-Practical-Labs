# Prompt 289: Multi-provider extension points

Compose independent formatting plugins using a typed multi-provider InjectionToken.

## Run

From the workspace root, run `npm ci` then `npm start`. Open http://localhost:4200/prompt-289.

## Expected behavior

The consumer receives an array of both plugins and produces reactive formatted outputs.

![Application output](../../../../docs/screenshots/prompt-289.png)

## Concepts explained

- Typed tokens
- multi providers
- Plugin composition

## Try it step by step

1. Change the source text.
2. Observe both independently registered plugins.
3. Add another multi provider without changing the consumer.

## How the code works

Each provider contributes one Formatter to the same typed token with multi: true. The consumer receives the array and uses a computed value to apply all plugins. New plugins can be registered without changing the consumer. Multi-provider values are resolved at their owning injector; arrays do not automatically merge across levels.

## Working TypeScript

```typescript
import { Component, InjectionToken, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
interface Formatter {
  name: string;
  format(value: string): string;
}
const FORMATTERS = new InjectionToken<Formatter[]>('FORMATTERS');
@Component({
  selector: 'app-prompt-289',
  imports: [FormsModule],
  providers: [
    {
      provide: FORMATTERS,
      useValue: { name: 'Uppercase', format: (v: string) => v.toUpperCase() },
      multi: true,
    },
    {
      provide: FORMATTERS,
      useValue: { name: 'Brackets', format: (v: string) => '[' + v + ']' },
      multi: true,
    },
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly plugins = inject(FORMATTERS);
  readonly text = signal('Angular');
  readonly output = computed(() =>
    this.plugins.map((plugin) => ({ name: plugin.name, value: plugin.format(this.text()) })),
  );
}
```

## Working template

```html
<h2>Multi-provider formatting plugins</h2>
<label>Source text<input [ngModel]="text()" (ngModelChange)="text.set($event)" /></label>
@for (item of output(); track item.name) {
<p>{{ item.name }}: {{ item.value }}</p>
}
```

## Verify and experiment

Run `npm run build:all` for production compilation. Run `npm test -- --watch=false` for unit tests and `npm run test:e2e -- tests/extension-271-290.spec.ts` for the extension workflows. The application starts the ordinary development server; Playwright starts any additional configured servers.

Change one behavior, predict the result, and repeat the observation steps. Examples explicitly labeled local demonstrate framework behavior without pretending to call a production service.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Primary reference

https://angular.dev/guide/di/defining-dependency-providers
