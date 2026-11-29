# Prompt 122: Subjects

Demonstrate Subject, BehaviorSubject, and replay behavior.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-122**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

A late BehaviorSubject subscriber sees the retained value while Subject waits for the next message.

![Application output](../../../../docs/screenshots/prompt-122.png)

## Concepts explained through this application

- **Subject**: Broadcast future values.
- **BehaviorSubject**: Retain the latest value.
- **ReplaySubject**: Retain a bounded value history.

Subject broadcasts new notifications to current subscribers. BehaviorSubject also retains a current value for late subscribers. AsyncPipe makes subscription timing visible through the conditional view.

### Working TypeScript

This is the example component source.

```typescript
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { BehaviorSubject, Subject } from 'rxjs';

@Component({
  selector: 'app-prompt-122',
  standalone: true,
  imports: [AsyncPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly broadcast = new Subject<string>();
  readonly latest = new BehaviorSubject('Initial value');
  readonly observing = signal(false);
  private sequence = 0;
  send() {
    const value = 'Message ' + ++this.sequence;
    this.broadcast.next(value);
    this.latest.next(value);
  }
  constructor() {
    inject(DestroyRef).onDestroy(() => {
      this.broadcast.complete();
      this.latest.complete();
    });
  }
}
```

### Working template

```html
<h2>Subject and current-value semantics</h2>
<button (click)="send()">Send a message</button
><button (click)="observing.set(!observing())">Toggle subscribers</button>@if(observing()){
<p>Subject: {{broadcast | async}}</p>
<p>BehaviorSubject: {{latest | async}}</p>
}@else{
<p>No active template subscribers.</p>
}
```

## Try it step by step

1. Send before subscribers exist.
2. Enable subscribers.
3. Send again and compare both streams.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Using an unbounded replay buffer for an unlimited stream.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://rxjs.dev/guide/operators
- https://angular.dev/ecosystem/rxjs-interop
