# Prompt 069: Dependent resources

Compose asynchronous requests using resource chaining where supported.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-069**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The user resolves first and the dependent orders request uses its ID.

![Application output](../../../../docs/screenshots/prompt-069.png)

## Concepts explained through this application

- **First resource**: Retrieve the prerequisite model.
- **Dependent URL**: Read a guarded resolved value.
- **Idle state**: Return undefined until ready.

The dependent request callback guards the prerequisite value. Returning undefined prevents a malformed request with an absent user ID.

### Working TypeScript

This is the example component source.

```typescript
import { Component } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { httpResource } from '@angular/common/http';

@Component({
  selector: 'app-prompt-069',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly user = httpResource<{ id: number; name: string }>(() => '/api/me');
  readonly orders = httpResource<{ id: number; total: number }[]>(() =>
    this.user.hasValue() ? '/api/orders?userId=' + this.user.value().id : undefined,
  );
}
```

### Working template

```html
<h2>Dependent HTTP resources</h2>
<p>User status: {{user.status()}}; orders status: {{orders.status()}}</p>
@if(user.hasValue()){
<p>Orders for {{user.value().name}}</p>
}@if(orders.hasValue()){
<pre>{{orders.value() | json}}</pre>
}
```

## Try it step by step

1. Start the API and reload.
2. Inspect user then orders requests.
3. Observe that orders has no URL until the user exists.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Reading user.value() before guarding it.
- Sending a dependent request with an undefined id.
- Treating sequential requests as independent parallel work.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/signals/resource
- https://angular.dev/guide/http/http-resource
