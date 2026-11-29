# Prompt 046: Switch blocks

Implement multiple matching cases and exhaustive @switch checks.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-046**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Pending and processing share one message; shipped gets its own message.

![Application output](../../../../docs/screenshots/prompt-046.png)

## Concepts explained through this application

- **Matching**: Cases compare with strict equality.
- **Grouped cases**: Consecutive cases can share one block.
- **@default never**: Report unhandled union values.

Angular 22 supports grouped @case labels and exhaustive @default never. The stable @let value supports TypeScript narrowing across branches.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-prompt-046',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly status = signal<'pending' | 'processing' | 'shipped'>('pending');
}
```

### Working template

```html
<h2>Grouped switch cases</h2>
<select [ngModel]="status()" (ngModelChange)="status.set($event)">
  <option>pending</option>
  <option>processing</option>
  <option>shipped</option></select
>@let current=status();@switch(current){@case('pending')@case('processing'){
<p>Order in progress</p>
}@case('shipped'){
<p>Order is on its way</p>
}@default never;}
```

## Try it step by step

1. Choose all statuses.
2. Inspect the grouped pending/processing cases.
3. Add a union member without a case and inspect exhaustive template checking.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Expecting JavaScript-style fallthrough or a break statement.
- Switching directly on a signal call when checking exhaustiveness.
- Adding a union member without handling it.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/api/core/%40switch
- https://angular.dev/guide/templates/control-flow
