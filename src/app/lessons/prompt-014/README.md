# Prompt 014: Discriminated unions

Model loading, success, and error states with exhaustive checking.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-014**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Each action switches to a matching state-specific view without unsafe property access.

![Application output](../../../../docs/screenshots/prompt-014.png)

## Concepts explained through this application

- **Discriminant**: A shared field identifies each case.
- **Narrowing**: Access only the payload for that case.
- **never**: Detect an unhandled union member.

Each union member encodes one valid state. The @let variable gives the template a stable value to narrow through @switch, avoiding incompatible combinations of flags.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';

type State =
  { kind: 'idle' } | { kind: 'success'; items: string[] } | { kind: 'error'; message: string };

@Component({
  selector: 'app-prompt-014',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly state = signal<State>({ kind: 'idle' });
  load() {
    this.state.set({ kind: 'success', items: ['Signals', 'Routing'] });
  }
  fail() {
    this.state.set({ kind: 'error', message: 'Try again' });
  }
}
```

### Working template

```html
<h2>Discriminated state</h2>
<button (click)="load()">Load</button><button (click)="fail()">Fail</button> @let current = state();
@switch(current.kind){ @case('idle'){
<p>Waiting</p>
} @case('success'){@for(item of current.items; track item){
<p>{{ item }}</p>
}} @case('error'){
<p role="alert">{{ current.message }}</p>
} }
```

## Try it step by step

1. Observe idle state.
2. Choose Load and then Fail.
3. Inspect how the kind field determines which properties the template may access.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Independent flags allow impossible combinations.
- Reading a success payload before narrowing.
- Using any to bypass exhaustiveness checking.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://www.typescriptlang.org/docs/handbook/2/narrowing.html
- https://angular.dev/guide/templates/control-flow
