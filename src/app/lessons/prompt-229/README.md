# Prompt 229: Cloud deployment

Deploy CSR/SSG applications to static hosting and SSR applications to a Node.js environment.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-229**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The selected command targets a concrete checked-in deployment configuration for the real build.

![Application output](../../../../docs/screenshots/prompt-229.png)

## Concepts explained through this application

- **CSR/SSG**: Serve static artifacts.
- **SSR**: Run the Node server.
- **Routing**: Support direct deep links.

CSR needs static assets plus a navigation fallback; SSR needs a supported Node process and server bundle. No cloud resources are provisioned by viewing this example.

### Working TypeScript

This is the example component source.

```typescript
import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-prompt-229',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly kind = signal('csr');
  readonly command = computed(() =>
    this.kind() === 'csr'
      ? 'docker build -f deploy/Dockerfile.static -t angular-course .'
      : 'docker build -f deploy/Dockerfile.ssr -t angular-course-ssr .',
  );
}
```

### Working template

```html
<h2>Deployment artifact rehearsal</h2>
<label
  >Rendering target<select [ngModel]="kind()" (ngModelChange)="kind.set($event)">
    <option value="csr">CSR/static hosting</option>
    <option value="ssr">SSR Node runtime</option>
  </select></label
>
<pre>{{command()}}</pre>
<p>
  The supplied Dockerfiles, static route fallback and health probes package the real applications.
  Run locally before connecting your chosen cloud account.
</p>
```

## Try it step by step

1. Build the chosen application.
2. Review its supplied Dockerfile and runtime configuration.
3. Run the container locally and request a deep link plus health endpoint.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Rewriting missing JavaScript assets to index.html with a misleading 200 status.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/tools/cli/deployment
- https://angular.dev/guide/ssr
