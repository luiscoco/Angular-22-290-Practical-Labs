import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';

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
