# Prompt 068: Resource transformations

Parse and validate API responses before exposing them to components.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-068**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Validated product names render uppercase; a bad response becomes a resource error.

![Application output](../../../../docs/screenshots/prompt-068.png)

## Concepts explained through this application

- **unknown**: Do not trust network data automatically.
- **parse**: Convert a response into a checked model.
- **Error state**: Reject an invalid response shape.

A parse function validates the response boundary and returns the shape the component uses. Unlike a generic type assertion, these runtime checks actually reject unexpected values.

### Working TypeScript

This is the example component source.

```typescript
import { Component } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { httpResource } from '@angular/common/http';
import { map } from 'rxjs';

@Component({
  selector: 'app-prompt-068',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly names = httpResource(() => '/api/products', {
    parse: (raw: unknown) => {
      if (!Array.isArray(raw)) throw new Error('Expected product array');
      return raw.map((item) => {
        if (
          typeof item !== 'object' ||
          item === null ||
          !('name' in item) ||
          typeof item.name !== 'string'
        )
          throw new Error('Invalid product');
        return item.name.toUpperCase();
      });
    },
  });
}
```

### Working template

```html
<h2>Validate and transform HTTP data</h2>
@if(names.error()){
<p role="alert">Unexpected API contract.</p>
}@if(names.hasValue()){
<pre>{{names.value() | json}}</pre>
}
```

## Try it step by step

1. Start the API.
2. Compare the network JSON with the uppercase names.
3. Change the endpoint contract in a controlled local experiment and observe parse failure.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Casting unvalidated JSON to a model.
- Returning partially checked objects.
- Displaying raw server errors as trusted HTML.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/http/http-resource
