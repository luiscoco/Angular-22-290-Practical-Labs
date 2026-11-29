# Prompt 179: Trees and grids

Implement hierarchical navigation and keyboard-accessible data grids.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-179**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Tree hierarchy and two-dimensional grid navigation are independently usable.

![Application output](../../../../docs/screenshots/prompt-179.png)

## Concepts explained through this application

- **Tree**: Navigate a hierarchy.
- **Grid**: Navigate two dimensions.
- **Widget**: Enter a cell interaction.

TreeItemGroup establishes hierarchical ownership and deferred children. Grid adds composite keyboard navigation; a static data table should ordinarily remain a native table without grid behavior.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { from } from 'rxjs';

import { Tree, TreeItem, TreeItemGroup } from '@angular/aria/tree';
import { Grid, GridRow, GridCell } from '@angular/aria/grid';

@Component({
  selector: 'app-prompt-179',
  standalone: true,
  imports: [Tree, TreeItem, TreeItemGroup, Grid, GridRow, GridCell, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly selected = signal<string[]>([]);
}
```

### Working template

```html
<h2>Tree and navigable grid</h2>
<ul ngTree #tree="ngTree" aria-label="Course files" [(value)]="selected">
  <li ngTreeItem #folder="ngTreeItem" [parent]="tree" value="src" label="Source folder">
    src
    <ul role="group">
      <ng-template ngTreeItemGroup #group="ngTreeItemGroup" [ownedBy]="folder"
        ><li ngTreeItem [parent]="group" value="app.ts" label="App TypeScript">app.ts</li>
        <li ngTreeItem [parent]="group" value="app.html" label="App template">
          app.html
        </li></ng-template
      >
    </ul>
  </li>
</ul>
<table ngGrid aria-label="Course scores">
  <tbody>
    <tr ngGridRow>
      <td ngGridCell>Ada</td>
      <td ngGridCell>96</td>
    </tr>
    <tr ngGridRow>
      <td ngGridCell>Grace</td>
      <td ngGridCell>98</td>
    </tr>
  </tbody>
</table>
<p>Tree selection: {{selected() | json}}</p>
```

## Try it step by step

1. Use tree arrows to expand and enter children.
2. Navigate grid cells with arrows.
3. Compare these interaction semantics with a plain list or table.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Adding grid semantics to static data that works better as a simple table.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/aria/grid
- https://angular.dev/guide/aria/tree
