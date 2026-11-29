# Prompt 287: Environment injector ownership

Create and destroy an isolated plugin service scope using createEnvironmentInjector().

## Run

From the workspace root, run `npm ci` then `npm start`. Open http://localhost:4200/prompt-287.

## Expected behavior

Every replacement destroys the previous service scope and invokes its DestroyRef cleanup.

![Application output](../../../../docs/screenshots/prompt-287.png)

## Concepts explained

- EnvironmentInjector
- Scoped services
- Deterministic destruction

## Try it step by step

1. Create a scope.
2. Replace it and inspect the destruction message.
3. Destroy explicitly and navigate away to verify ownership.

## How the code works

createEnvironmentInjector creates a child service scope whose parent remains owned by Angular. Getting PluginWorker instantiates a scope-owned service with a DestroyRef callback. Replacing or removing the plugin destroys only the child injector; navigation cleanup disposes of any remaining child scope.

## Working TypeScript

```typescript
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
```

## Working template

```html
<h2>Owned plugin injector</h2>
<button (click)="create()">Create plugin scope</button
><button (click)="destroy()">Destroy plugin scope</button>
<p>Active scope: {{ active() }}</p>
<pre>{{ log() | json }}</pre>
```

## Verify and experiment

Run `npm run build:all` for production compilation. Run `npm test -- --watch=false` for unit tests and `npm run test:e2e -- tests/extension-271-290.spec.ts` for the extension workflows. The application starts the ordinary development server; Playwright starts any additional configured servers.

Change one behavior, predict the result, and repeat the observation steps. Examples explicitly labeled local demonstrate framework behavior without pretending to call a production service.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Primary reference

https://angular.dev/api/core/createEnvironmentInjector
