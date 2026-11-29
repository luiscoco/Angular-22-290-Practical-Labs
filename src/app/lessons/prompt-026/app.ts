import { Component, ViewContainerRef, input, signal, viewChild } from '@angular/core';

@Component({ selector: 'dynamic-notice', template: '<section>{{message()}}</section>' })
class Notice {
  readonly message = input.required<string>();
}

@Component({
  selector: 'app-prompt-026',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly slot = viewChild.required('slot', { read: ViewContainerRef });
  readonly count = signal(0);
  show() {
    this.slot().clear();
    this.count.update((n) => n + 1);
    const ref = this.slot().createComponent(Notice);
    ref.setInput('message', 'Dynamic notice ' + this.count());
  }
  clear() {
    this.slot().clear();
  }
}
