import {
  Component,
  ViewContainerRef,
  model,
  signal,
  twoWayBinding,
  viewChild,
} from '@angular/core';

@Component({
  selector: 'dynamic-model-counter',
  template: '<button (click)="increment()">Child count: {{count()}}</button>',
})
class ModelCounter {
  readonly count = model(1);
  increment() {
    this.count.update((n) => n + 1);
  }
}

@Component({
  selector: 'app-prompt-243',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly count = signal(1);
  readonly slot = viewChild.required('slot', { read: ViewContainerRef });
  create() {
    this.slot().clear();
    this.slot().createComponent(ModelCounter, { bindings: [twoWayBinding('count', this.count)] });
  }
  parent() {
    this.count.set(10);
  }
}
