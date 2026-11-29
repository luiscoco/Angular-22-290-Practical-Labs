import { Component, effect, signal, viewChild } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { outputFromObservable, outputToObservable } from '@angular/core/rxjs-interop';
import { Subject } from 'rxjs';
@Component({
  selector: 'stream-child',
  template: '<button (click)="save()">Emit observable save</button>',
})
class StreamChild {
  private readonly events = new Subject<string>();
  readonly saved = outputFromObservable(this.events);
  private count = 0;
  save() {
    this.events.next('Save ' + ++this.count);
  }
}
@Component({
  selector: 'app-prompt-272',
  imports: [StreamChild, JsonPipe],
  providers: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly child = viewChild(StreamChild);
  readonly events = signal<string[]>([]);
  constructor() {
    effect((onCleanup) => {
      const child = this.child();
      if (!child) return;
      const sub = outputToObservable(child.saved).subscribe((value) =>
        this.events.update((xs) => [...xs, value]),
      );
      onCleanup(() => sub.unsubscribe());
    });
  }
}
