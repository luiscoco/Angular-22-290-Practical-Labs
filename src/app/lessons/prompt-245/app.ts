import {
  ApplicationRef,
  Component,
  DestroyRef,
  EnvironmentInjector,
  createComponent,
  inject,
  signal,
} from '@angular/core';

import { ComponentRef } from '@angular/core';
@Component({
  selector: 'detached-course-notice',
  template:
    '<h3>Externally hosted Angular view</h3><button (click)="count.update(increment)">Notice clicks: {{count()}}</button>',
})
class DetachedNotice {
  readonly count = signal(0);
  readonly increment = (n: number) => n + 1;
}

@Component({
  selector: 'app-prompt-245',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  private readonly app = inject(ApplicationRef);
  private readonly environment = inject(EnvironmentInjector);
  private ref?: ComponentRef<DetachedNotice>;
  private host?: HTMLElement;
  readonly active = signal(false);
  create() {
    this.clear();
    const host = document.createElement('div');
    host.className = 'card';
    document.querySelector('main')?.append(host);
    const ref = createComponent(DetachedNotice, {
      hostElement: host,
      environmentInjector: this.environment,
    });
    this.app.attachView(ref.hostView);
    this.ref = ref;
    this.host = host;
    this.active.set(true);
  }
  clear() {
    if (this.ref) {
      this.app.detachView(this.ref.hostView);
      this.ref.destroy();
      this.ref = undefined;
    }
    this.host?.remove();
    this.host = undefined;
    this.active.set(false);
  }
  constructor() {
    inject(DestroyRef).onDestroy(() => this.clear());
  }
}
