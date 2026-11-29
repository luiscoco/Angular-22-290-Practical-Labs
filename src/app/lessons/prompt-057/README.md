# Prompt 057: Untracked reads

Demonstrate untracked() in a controlled reactive effect.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-057**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Count changes render without rerunning this effect; user changes rerun it.

![Application output](../../../../docs/screenshots/prompt-057.png)

## Concepts explained through this application

- **Tracked read**: Re-runs the current effect.
- **untracked()**: Read without registering a dependency.
- **Incidental value**: Useful to log but not to trigger work.

The effect tracks user but deliberately treats count as incidental context. untracked changes dependency tracking, not the value returned by the Signal or the template’s own dependency.

### Working TypeScript

This is the example component source.

```typescript
import { Component, effect, signal, untracked } from '@angular/core';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-prompt-057',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly user = signal('Alice');
  readonly count = signal(0);
  readonly logs = signal<string[]>([]);
  readonly increment = (n: number) => n + 1;
  constructor() {
    effect(() => {
      const user = this.user();
      const count = untracked(this.count);
      this.logs.update((xs) => [...xs, user + ' / ' + count]);
    });
  }
}
```

### Working template

```html
<h2>Tracked and incidental reads</h2>
<button (click)="count.update(increment)">Count: {{count()}}</button
><button (click)="user.set('Bob')">Change user</button>
<p>User: {{user()}}</p>
<pre>{{logs() | json}}</pre>
```

## Try it step by step

1. Increment count and observe that the template changes but no new log appears.
2. Change user and observe a log containing the latest count.
3. Replace untracked(this.count) with this.count() and compare behavior.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Hiding a dependency that should trigger updates.
- Assuming untracked prevents writes or notifications globally.
- Using it to conceal a flawed state design.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/signals
- https://angular.dev/ecosystem/rxjs-interop
