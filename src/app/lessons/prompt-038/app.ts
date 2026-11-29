import { JsonPipe } from '@angular/common';
import { Component, afterNextRender, signal, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'lifecycle-child',
  template: '<pre>{{events() | json}}</pre>',
  imports: [JsonPipe],
})
class LifecycleChild implements OnInit, OnDestroy {
  readonly events = signal(['constructor']);
  constructor() {
    afterNextRender(() => this.events.update((xs) => [...xs, 'afterNextRender']));
  }
  ngOnInit() {
    this.events.update((xs) => [...xs, 'ngOnInit']);
  }
  ngOnDestroy() {
    console.info('Prompt 38: child destroyed');
  }
}

@Component({
  selector: 'app-prompt-038',
  standalone: true,
  imports: [LifecycleChild],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly visible = signal(true);
}
