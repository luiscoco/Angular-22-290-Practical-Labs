# Prompt 245: Detached component lifecycle

Create a component outside a view container, attach its host view, and remove the DOM, view and component together.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-245**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The external Angular view is interactive and all three owned resources disappear on cleanup.

![Application output](../../../../docs/screenshots/prompt-245.png)

## Concepts explained through this application

- **createComponent**: Create a detached view.
- **attachView**: Join change detection.
- **Cleanup**: Remove all owned resources.

createComponent outside a container requires explicit ApplicationRef attachment. The owner must detach the view, destroy the component and remove the separately created DOM host; DestroyRef covers navigation cleanup.

### Working TypeScript

This is the example component source.

```typescript
import {
  ApplicationRef,
  Component,
  DestroyRef,
  EnvironmentInjector,
  createComponent,
  inject,
  signal,
} from '@angular/core';
import { from } from 'rxjs';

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
```

### Working template

```html
<h2>Detached view ownership</h2>
<button (click)="create()">Attach external notice</button
><button (click)="clear()">Remove external notice</button>
<p>Owned view active: {{active()}}</p>
```

## Try it step by step

1. Attach the view and use its button.
2. Replace it and verify only one external host exists.
3. Remove it or navigate away; check host, view and component cleanup together.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Removing the DOM node while leaving its Angular view attached.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/api/core/createComponent
- https://angular.dev/api/core/ApplicationRef
