# Prompt 238: Experimental WebMCP

Prototype an Angular WebMCP integration, assess compatibility, and keep the experiment isolated from production.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-238**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Unsupported browsers show an honest fallback; supporting browsers can expose the real read-only tool.

![Application output](../../../../docs/screenshots/prompt-238.png)

## Concepts explained through this application

- **Experimental API**: Isolate the prototype.
- **Tool contract**: Describe one action.
- **Compatibility**: Test supported browsers.

The actual experimental Angular declaration API ties tool registration to an injector lifetime. Capability detection and an explicit activation keep the experiment isolated from normal course behavior.

### Working TypeScript

This is the example component source.

```typescript
import { Component, Injector, inject, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { from } from 'rxjs';

import { declareExperimentalWebMcpTool } from '@angular/core';

@Component({
  selector: 'app-prompt-238',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly status = signal('Experiment not activated');
  readonly courses = signal(['Signals', 'Routing']);
  private readonly owner = inject(Injector);
  async activate() {
    if (!('modelContext' in navigator)) {
      this.status.set('Experimental WebMCP is unavailable in this browser');
      return;
    }
    try {
      await declareExperimentalWebMcpTool(
        {
          name: 'list_classroom_courses',
          description: 'Read the public classroom course names; no mutations or secrets.',
          inputSchema: { type: 'object', properties: {}, additionalProperties: false },
          execute: async () => JSON.stringify(this.courses()),
        },
        this.owner,
      );
      this.status.set(
        'Read-only experimental Angular tool registered until this view is destroyed',
      );
    } catch {
      this.status.set('Browser rejected the experimental registration');
    }
  }
}
```

### Working template

```html
<h2>Isolated experimental WebMCP</h2>
<button (click)="activate()">Activate read-only experiment</button>
<p role="status">{{status()}}</p>
<pre>{{courses() | json}}</pre>
<p>
  No production feature depends on this optional API. Inspect browser WebMCP tooling only when the
  API is available.
</p>
```

## Try it step by step

1. Test the unavailable-browser fallback.
2. In a supporting experimental browser, explicitly register the tool.
3. Inspect read-only output and navigate away to verify injector-owned cleanup.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Treating an agent-callable tool as a bypass for normal application permissions.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/ai/webmcp
