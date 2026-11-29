# Prompt 231: Angular MCP

Configure the official Angular CLI MCP server in VS Code for AI-driven development.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-231**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Students obtain a concrete editor configuration and can run the official CLI MCP server locally.

![Application output](../../../../docs/screenshots/prompt-231.png)

## Concepts explained through this application

- **MCP server**: Expose CLI tools.
- **Workspace**: Supply project context.
- **Host config**: Connect VS Code.

The executable Angular CLI MCP process supplies framework-aware tools to an editor client. This browser app generates the exact configuration; it cannot start a trusted editor process from a web page.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-prompt-231',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly config = {
    servers: {
      'angular-cli': { type: 'stdio', command: 'npx', args: ['-y', '@angular/cli@22.3.0', 'mcp'] },
    },
  };
  readonly copied = signal(false);
  async copy() {
    await navigator.clipboard.writeText(JSON.stringify(this.config, null, 2));
    this.copied.set(true);
  }
}
```

### Working template

```html
<h2>Angular CLI MCP configuration builder</h2>
<pre>{{config | json}}</pre>
<button (click)="copy()">Copy workspace configuration</button>@if(copied()){
<p role="status">Copied. Save as .vscode/mcp.json in the workspace.</p>
}
<p>
  Start the configured server in your editor and inspect its available tools before requesting a
  change.
</p>
```

## Try it step by step

1. Inspect the provided configuration.
2. Use the editor MCP controls to start the Angular CLI server.
3. Request framework guidance and review proposed file changes before applying them.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Confusing Angular CLI MCP development tools with in-browser WebMCP.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)
- [Supporting file: mcp.example.json](mcp.example.json)

### mcp.example.json

```json
{
  "servers": {
    "angular-cli": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@angular/cli@22.3.0", "mcp"]
    }
  }
}
```

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/ai/mcp
