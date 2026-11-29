# Prompt 054: Linked Signals

Build dependent selections using linkedSignal().

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-054**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

User selection works; replacing the option source resets selection to Course.

![Application output](../../../../docs/screenshots/prompt-054.png)

## Concepts explained through this application

- **Source**: The list of valid options.
- **linkedSignal()**: Derive state that also accepts writes.
- **Reset behavior**: Recompute when its source changes.

linkedSignal combines a derived reset rule with user-writable state. A manual selection remains writable until the source changes and the computation chooses the next default.

### Working TypeScript

This is the example component source.

```typescript
import { Component, linkedSignal, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-prompt-054',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly options = signal(['Book', 'Pen']);
  readonly selected = linkedSignal(() => this.options()[0]);
}
```

### Working template

```html
<h2>Writable linked state</h2>
<select [ngModel]="selected()" (ngModelChange)="selected.set($event)">
  @for(option of options();track option){
  <option>{{option}}</option>
  }
</select>
<p>Selected: {{selected()}}</p>
<button (click)="options.set(['Course','Workbook'])">Replace options</button>
```

## Try it step by step

1. Select Pen manually.
2. Replace the available options.
3. Observe selection reset to the new first option.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Using computed when manual writes are required.
- Assuming this example preserves the old selection.
- Ignoring the empty-options case.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/signals/linked-signal
- https://angular.dev/api/core/linkedSignal
