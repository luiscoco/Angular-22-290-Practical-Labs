# Prompt 060: Zoneless applications

Build and benchmark a reactive UI using zoneless change detection and default OnPush.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-060**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The Signal timer updates its view; the plain-field timer becomes visible when a subsequent notification occurs.

![Application output](../../../../docs/screenshots/prompt-060.png)

## Concepts explained through this application

- **Zoneless**: Angular 21+ default configuration.
- **Notification**: Signal writes notify consuming views.
- **Measurement**: Compare equivalent interactions and builds.

Angular 22 is zoneless by default. Template-read Signal writes notify Angular; an arbitrary asynchronous plain-field mutation is not itself such a notification.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-prompt-060',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  plain = 0;
  readonly reactive = signal(0);
  readonly refresh = signal(0);
  runPlain() {
    setTimeout(() => this.plain++, 400);
  }
  runSignal() {
    setTimeout(() => this.reactive.update((n) => n + 1), 400);
  }
  readonly increment = (n: number) => n + 1;
}
```

### Working template

```html
<h2>Zoneless notifications</h2>
<button (click)="runPlain()">Plain field timer</button
><button (click)="runSignal()">Signal timer</button
><button (click)="refresh.update(increment)">Explicit UI notification</button>
<p>Plain field: {{plain}}</p>
<p>Signal: {{reactive()}}</p>
<small>Refresh notifications: {{refresh()}}</small>
```

## Try it step by step

1. Run only the plain-field timer and wait without interacting.
2. Use Explicit UI notification to expose the changed plain field.
3. Run the Signal timer and observe its update without another click.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Assuming arbitrary plain-field timer writes notify Angular.
- Removing Zone.js without auditing legacy dependencies.
- Claiming a performance improvement without measurement.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/zoneless
- https://angular.dev/tools/devtools
