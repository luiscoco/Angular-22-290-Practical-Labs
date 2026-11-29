import {
  Component,
  DestroyRef,
  EnvironmentInjector,
  Injectable,
  InjectionToken,
  WritableSignal,
  createEnvironmentInjector,
  inject,
  signal,
} from '@angular/core';
import { JsonPipe } from '@angular/common';
const PLUGIN_LOG = new InjectionToken<WritableSignal<string[]>>('PLUGIN_LOG');
let pluginSequence = 0;
@Injectable()
class PluginWorker {
  readonly id = 'plugin-' + ++pluginSequence;
  private readonly log = inject(PLUGIN_LOG);
  constructor() {
    inject(DestroyRef).onDestroy(() => this.log.update((xs) => [...xs, 'Destroyed ' + this.id]));
  }
}
@Component({
  selector: 'app-prompt-287',
  imports: [JsonPipe],
  providers: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  private readonly parent = inject(EnvironmentInjector);
  private child?: EnvironmentInjector;
  readonly active = signal('none');
  readonly log = signal<string[]>([]);
  create() {
    this.destroy();
    this.child = createEnvironmentInjector(
      [PluginWorker, { provide: PLUGIN_LOG, useValue: this.log }],
      this.parent,
    );
    this.active.set(this.child.get(PluginWorker).id);
  }
  destroy() {
    this.child?.destroy();
    this.child = undefined;
    this.active.set('none');
  }
  constructor() {
    inject(DestroyRef).onDestroy(() => this.destroy());
  }
}
