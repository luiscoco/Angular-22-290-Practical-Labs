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
