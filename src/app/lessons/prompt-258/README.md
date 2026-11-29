# Prompt 258: Global transition styling

Style route transition pseudo-elements in the global stylesheet and verify component encapsulation does not hide the rules.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-258**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Both route states render correctly with and without native animation.

![Application output](../../../../docs/screenshots/prompt-258.png)

## Concepts explained through this application

- **Pseudo-elements**: Style transition snapshots.
- **Global CSS**: Reach browser-generated layers.
- **Duration**: Keep navigation motion brief.

withViewTransitions integrates native document transitions with router activation. Unsupported browsers still navigate normally. Global ::view-transition pseudo-element rules and reduced-motion handling control animation without changing the route outcome.

### Working TypeScript

This is the example component source.

```typescript
import { Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-prompt-258',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly reduced = signal(false);
  readonly supported = typeof document !== 'undefined' && 'startViewTransition' in document;
  constructor() {
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      const media = matchMedia('(prefers-reduced-motion: reduce)');
      this.reduced.set(media.matches);
      const listener = () => this.reduced.set(media.matches);
      media.addEventListener('change', listener);
      destroy.onDestroy(() => media.removeEventListener('change', listener));
    });
  }
}
```

### Working template

```html
<h2>Route transition laboratory 258</h2>
<p>Browser View Transitions supported: {{supported}}</p>
<p>Reduced motion requested: {{reduced()}}</p>
<nav><a routerLink="one">First route state</a> | <a routerLink="two">Second route state</a></nav>
<router-outlet />
<p>
  Compare the actual route result with motion enabled and reduced. Global pseudo-element styles live
  in src/styles.css.
</p>
```

## Try it step by step

1. Open the first route state.
2. Navigate to the second and inspect its content.
3. Enable reduced motion and repeat; assert route outcomes rather than exact animation duration.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Putting transition pseudo-element rules only in an Emulated component stylesheet.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)
- [Supporting file: state.ts](state.ts)

### state.ts

```typescript
import { Component, input } from '@angular/core';
@Component({
  selector: 'transition-route-state',
  template:
    '<section class="transition-panel"><h3>Route state: {{label()}}</h3><p>Navigation has completed and the content is usable.</p></section>',
})
export class TransitionState {
  readonly label = input('one');
}
```

### Lesson route configuration

```typescript
{ path: "prompt-258", children:[{path:'one',loadComponent:()=>import('./lessons/prompt-258/state').then(m=>m.TransitionState),data:{label:'one'}},{path:'two',loadComponent:()=>import('./lessons/prompt-258/state').then(m=>m.TransitionState),data:{label:'two'}}] }
```

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://developer.mozilla.org/en-US/docs/Web/CSS/::view-transition-old
- https://developer.mozilla.org/en-US/docs/Web/CSS/::view-transition-new
