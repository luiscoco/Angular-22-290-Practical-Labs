# Prompt 102: Preloading

Compare available router preloading strategies and implement a custom one.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-102**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The log records the marked feature and opening it activates its view.

![Application output](../../../../docs/screenshots/prompt-102.png)

## Concepts explained through this application

- **Strategy**: Choose background loads.
- **Route data**: Mark selected features.
- **Observable**: Represent preload completion.

The preloader chooses marked lazy routes after navigation. Downloading a module does not activate its component; route activation still requires navigation.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';
import { from } from 'rxjs';

import { SelectivePreloading } from '../../routing-support';

@Component({
  selector: 'app-prompt-102',
  standalone: true,
  imports: [RouterLink, RouterOutlet, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly preload = inject(SelectivePreloading);
}
```

### Working template

```html
<h2>Selective preloading</h2>
<p>Only routes marked preload are downloaded proactively.</p>
<pre>{{preload.events() | json}}</pre>
<a routerLink="feature">Open preloaded feature</a><router-outlet />
```

## Try it step by step

1. Inspect the custom PreloadingStrategy.
2. Find the marked feature’s network request before opening it.
3. Open the link and distinguish preloading code from activating a view.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Preloading every heavy feature without measuring cost.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)
- [Supporting file: preloaded.ts](preloaded.ts)

### preloaded.ts

```typescript
import { Component } from '@angular/core';
@Component({ template: '<section><h3>Preloaded feature activated</h3></section>' })
export class PreloadedFeature {}
```

### Lesson route configuration

```typescript
{ path: "prompt-102", children: [{path:'feature',data:{preload:true},loadComponent:()=>import('./lessons/prompt-102/preloaded').then(m=>m.PreloadedFeature)}] }
```

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/routing
- https://angular.dev/guide/routing/define-routes
