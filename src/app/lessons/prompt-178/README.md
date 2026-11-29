# Prompt 178: Tabs

Implement accessible tabs with automatic and manual activation.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-178**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Keyboard selection reveals the corresponding panel and updates the model.

![Application output](../../../../docs/screenshots/prompt-178.png)

## Concepts explained through this application

- **Tab list**: Navigate choices.
- **Panel value**: Match its tab.
- **Activation**: Follow focus or commit explicitly.

Explicit selection separates focus movement from panel activation. Matching values associate tabs with their panels; CSS hides inert content.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { from } from 'rxjs';

import { Tabs, TabList, Tab, TabPanel, TabContent } from '@angular/aria/tabs';

@Component({
  selector: 'app-prompt-178',
  standalone: true,
  imports: [Tabs, TabList, Tab, TabPanel, TabContent],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly selected = signal<string | undefined>('overview');
}
```

### Working template

```html
<h2>Headless tabbed lesson</h2>
<div ngTabs>
  <div ngTabList aria-label="Lesson sections" [(selectedTab)]="selected" selectionMode="explicit">
    <button ngTab value="overview">Overview</button><button ngTab value="code">Code</button>
  </div>
  <div ngTabPanel value="overview">
    <ng-template ngTabContent><p>The conceptual overview.</p></ng-template>
  </div>
  <div ngTabPanel value="code">
    <ng-template ngTabContent><pre>const count = signal(0);</pre></ng-template>
  </div>
</div>
<p>Selected tab: {{selected()}}</p>
```

### Component styles

```css
[inert] {
  display: none;
}
```

## Try it step by step

1. Move focus with arrows without changing selection.
2. Use Enter or Space to select.
3. Inspect tab/tablist/tabpanel associations.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Using automatic activation for panels with slow loading that disrupts navigation.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/aria/tabs
