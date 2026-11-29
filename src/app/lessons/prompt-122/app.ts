import { AsyncPipe } from '@angular/common';
import { Component, DestroyRef, inject, signal } from '@angular/core';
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
