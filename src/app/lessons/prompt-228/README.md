# Prompt 228: Push notifications

Implement browser push notifications using Angular's SwPush and a backend.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-228**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

With a supported browser and permission, the backend sends an Angular-worker-compatible notification payload.

![Application output](../../../../docs/screenshots/prompt-228.png)

## Concepts explained through this application

- **SwPush**: Request a subscription.
- **VAPID**: Identify the application server.
- **Backend**: Send authorized notifications.

SwPush creates an actual PushSubscription. The Node backend uses web-push and VAPID to contact the browser push service; notification permission and external network access remain browser/environment requirements.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom, from } from 'rxjs';

import { SwPush } from '@angular/service-worker';

@Component({
  selector: 'app-prompt-228',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  private readonly push = inject(SwPush);
  private readonly http = inject(HttpClient);
  readonly status = signal(
    'Push requires an active production service worker and explicit permission',
  );
  async subscribe() {
    try {
      const config = await firstValueFrom(this.http.get<{ publicKey: string }>('/api/push/key'));
      const subscription = await this.push.requestSubscription({
        serverPublicKey: config.publicKey,
      });
      await firstValueFrom(this.http.post('/api/push/subscriptions', subscription));
      this.status.set('Registered real PushSubscription');
    } catch {
      this.status.set(
        'Subscription unavailable or permission denied; inspect worker and VAPID server settings',
      );
    }
  }
  send() {
    this.http
      .post('/api/push/send', {
        title: 'Angular lesson',
        body: 'Your practical push example works',
      })
      .subscribe({
        next: () => this.status.set('Backend delivered to the push service'),
        error: () => this.status.set('Delivery failed or no active subscription'),
      });
  }
}
```

### Working template

```html
<h2>Real browser push subscription</h2>
<button (click)="subscribe()">Allow and subscribe to lesson push</button
><button (click)="send()">Send local test notification</button>
<p role="status">{{status()}}</p>
<p>
  Run the production PWA server. The local sender generates development VAPID keys; production must
  persist its own keys and authenticated subscriptions.
</p>
```

## Try it step by step

1. Use the production PWA server.
2. Grant permission only after pressing Subscribe.
3. Send a real test notification and inspect backend delivery errors if the browser push service is unreachable.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Prompting for notification permission before explaining the benefit.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/ecosystem/service-workers/push-notifications
