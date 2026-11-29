# Prompt 062: Resource parameters

Reload dependent data when a selected product signal changes.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-062**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

No course produces no request; changing the ID loads the selected course.

![Application output](../../../../docs/screenshots/prompt-062.png)

## Concepts explained through this application

- **params**: Compute the current request input.
- **Dependency**: Signal reads trigger new parameters.
- **undefined**: Skip the loader and become idle.

Returning undefined from params keeps the resource idle. A selected ID becomes the typed loader parameter, and fetch receives the supplied cancellation signal.

### Working TypeScript

This is the example component source.

```typescript
import { Component, resource, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-prompt-062',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly id = signal<string | undefined>(undefined);
  readonly course = resource({
    params: () => this.id(),
    loader: async ({ params: id, abortSignal }) => {
      const response = await fetch('/api/courses/' + encodeURIComponent(id), {
        signal: abortSignal,
      });
      if (!response.ok) throw new Error('Course failed');
      return response.json() as Promise<{ title: string }>;
    },
  });
}
```

### Working template

```html
<h2>Resource parameters and idle state</h2>
<select [ngModel]="id()" (ngModelChange)="id.set($event||undefined)">
  <option value="">No course</option>
  <option value="signals">Signals</option>
  <option value="routing">Routing</option>
</select>
<p>Status: {{course.status()}}</p>
@if(course.hasValue()){
<p>{{course.value().title}}</p>
}
```

## Try it step by step

1. Start the API.
2. Observe idle with no selection.
3. Select each course and inspect the request URL.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Reading unrelated state only inside the loader.
- Using an invalid id as if it were a usable parameter.
- Assuming undefined still invokes the loader.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/signals/resource
- https://angular.dev/guide/http/http-resource
