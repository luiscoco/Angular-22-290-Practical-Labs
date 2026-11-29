# Prompt 173: Combobox and listbox

Build search-and-selection components with screen-reader support.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-173**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The two policies make active navigation and committed selection observably different.

![Application output](../../../../docs/screenshots/prompt-173.png)

## Concepts explained through this application

- **Combobox**: Coordinate input and popup.
- **Listbox**: Manage active options.
- **Overlay**: Anchor the popup.

A combobox can keep native input focus while the listbox exposes an active descendant. Selection policy determines whether navigation itself changes the selected value or requires an explicit action.

### Working TypeScript

This is the example component source.

```typescript
import { Component, afterRenderEffect, computed, signal, viewChild } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { filter, from } from 'rxjs';

import { Combobox, ComboboxPopup, ComboboxWidget } from '@angular/aria/combobox';
import { Listbox, Option } from '@angular/aria/listbox';
import { OverlayModule } from '@angular/cdk/overlay';

@Component({
  selector: 'app-prompt-173',
  standalone: true,
  imports: [
    Combobox,
    ComboboxPopup,
    ComboboxWidget,
    Listbox,
    Option,
    OverlayModule,
    FormsModule,
    JsonPipe,
  ],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly query = signal('');
  readonly open = signal(false);
  readonly selected = signal<string[]>([]);
  readonly mode = signal<'follow' | 'explicit'>('explicit');
  readonly options = computed(() =>
    ['Madrid', 'Malaga', 'Seville', 'Barcelona'].filter((city) =>
      city.toLowerCase().startsWith(this.query().toLowerCase()),
    ),
  );
  readonly combo = viewChild(Combobox);
  readonly listbox = viewChild(Listbox);
  constructor() {
    afterRenderEffect(() => {
      if (this.combo()?.expanded()) this.listbox()?.scrollActiveItemIntoView();
    });
  }
  commit() {
    const city = this.selected()[0];
    if (city !== undefined) this.query.set(city);
    this.open.set(false);
    this.combo()?.element.focus();
  }
}
```

### Working template

```html
<h2>Active option versus selected value</h2>
<label
  >Selection policy
  <select [ngModel]="mode()" (ngModelChange)="mode.set($event)">
    <option value="explicit">Explicit commit</option>
    <option value="follow">Follow focus</option>
  </select></label
>
<label
  >City
  <input
    ngCombobox
    #origin
    #combo="ngCombobox"
    aria-label="City"
    [(value)]="query"
    [(expanded)]="open"
    (click)="open.set(true)"
  />
</label>
<ng-template
  [cdkConnectedOverlay]="{origin,usePopover:'inline',matchWidth:true}"
  [cdkConnectedOverlayOpen]="open()"
>
  <ng-template ngComboboxPopup [combobox]="combo">
    <div class="popup">
      @if(!options().length){
      <p role="status">No matching cities.</p>
      }
      <div
        ngListbox
        ngComboboxWidget
        #list="ngListbox"
        class="options"
        aria-label="City suggestions"
        focusMode="activedescendant"
        [selectionMode]="mode()"
        [tabindex]="-1"
        [activeDescendant]="list.activeDescendant()"
        [(value)]="selected"
        (click)="commit()"
        (keydown.enter)="commit()"
      >
        @for(city of options();track city){
        <div ngOption [value]="city" [label]="city">{{city}}</div>
        }
      </div>
    </div>
  </ng-template>
</ng-template>
<p>Selected: {{selected() | json}}</p>
<p>Active descendant: {{listbox()?.activeDescendant() ?? 'none'}}</p>
```

### Component styles

```css
.options {
  background: white;
  border: 1px solid #bcc8df;
  border-radius: 9px;
  padding: 6px;
  max-height: 240px;
  overflow: auto;
  min-width: 250px;
}
[ngOption] {
  padding: 10px;
  cursor: pointer;
  border-radius: 5px;
}
[ngOption][data-active='true'] {
  outline: 2px solid #0877b4;
  outline-offset: -2px;
}
[ngOption][aria-selected='true'] {
  background: #e9dfff;
  font-weight: bold;
}
.popup {
  background: white;
  padding: 12px;
  box-shadow: 0 12px 35px #14213f35;
}
```

## Try it step by step

1. Compare explicit and follow selection modes.
2. Move the active option with arrows.
3. Inspect selected state separately from the active-descendant ID.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Rendering a suggestion popup without connecting it to its input.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/aria/combobox
