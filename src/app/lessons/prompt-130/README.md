# Prompt 130: Real-time data

Build a dashboard using WebSockets and Server-Sent Events.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-130**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Real server events update the page and the connection closes when its owning component is destroyed.

![Application output](../../../../docs/screenshots/prompt-130.png)

## Concepts explained through this application

- **SSE**: Receive server-to-client events.
- **WebSocket**: Use bidirectional messages when needed.
- **Lifetime**: Close connections with their owner.

The Observable adapts an EventSource and returns connection cleanup. toSignal owns that subscription for the component lifetime; EventSource supplies browser reconnection behavior.

### Working TypeScript

This is the example component source.

```typescript
import { Component } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-prompt-130',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly messages = toSignal(
    new Observable<string>((subscriber) => {
      if (typeof EventSource === 'undefined') {
        subscriber.next('EventSource is unavailable');
        return;
      }
      const source = new EventSource('/api/events');
      source.onmessage = (event) => {
        const data = JSON.parse(event.data) as { message: string };
        subscriber.next(data.message);
      };
      source.onerror = () => subscriber.next('Connection interrupted; browser will reconnect');
      return () => source.close();
    }),
    { initialValue: 'Connecting to classroom server...' },
  );
}
```

### Working template

```html
<h2>Live server-sent events</h2>
<p role="status">{{messages()}}</p>
<p>The server publishes a new event approximately every 800ms.</p>
```

## Try it step by step

1. Start the API.
2. Observe live server messages.
3. Navigate away and inspect the closed event stream.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Leaving connections open or trusting unvalidated message payloads.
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
