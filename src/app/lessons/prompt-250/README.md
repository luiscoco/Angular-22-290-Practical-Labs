# Prompt 250: Route resource refresh

Refresh route-owned data explicitly and compare resource refresh with rerunning navigation resolvers.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-250**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

A refresh fetches route data again and updates the bound value without changing the URL.

![Application output](../../../../docs/screenshots/prompt-250.png)

## Concepts explained through this application

- **ActivatedRoute**: Access route-owned resources.
- **reload**: Refresh one resource.
- **Navigation**: Keep the current URL.

ActivatedRoute exposes the router-owned resource. reload requests a fresh value without manufacturing a same-URL navigation; pending-navigation restrictions remain enforced by the router.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject, input, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { required } from '@angular/forms/signals';

interface Course {
  id: string;
  name: string;
  role: string;
}

@Component({
  selector: 'app-prompt-250',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly course = input.required<Course>();
  private readonly route = inject(ActivatedRoute);
  readonly refreshes = signal(0);
  refresh() {
    const owned = this.route.resources?.['course'];
    if (owned?.reload()) this.refreshes.update((n) => n + 1);
  }
}
```

### Working template

```html
<h2>Refresh route-owned data</h2>
<p>{{course().name}}</p>
<button (click)="refresh()">Refresh course resource</button>
<p>Accepted refresh requests: {{refreshes()}}</p>
<p>The URL stays unchanged. Inspect the additional request in Network.</p>
```

## Try it step by step

1. Record the route URL.
2. Refresh and inspect a new request.
3. Compare resource reload with rerunning a resolver through navigation.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Interpreting reload() returning true as proof the server request succeeded.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

### Lesson route configuration

```typescript
{ path: "prompt-250/:id", resources:ctx=>({course:resource({params:()=>ctx.params()['id'],loader:async({params:id,abortSignal})=>{const response=await fetch('/api/courses/'+encodeURIComponent(id),{signal:abortSignal});if(!response.ok)throw new Error('Course request failed');return response.json() as Promise<{id:string;name:string;role:string}>;}})}) }
```

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/api/router/ActivatedRoute
- https://angular.dev/api/core/Resource
