# Prompt 174: Select and multiselect

Implement accessible single-selection and multi-selection controls.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-174**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Single selection keeps one level and multiple selection retains several topics.

![Application output](../../../../docs/screenshots/prompt-174.png)

## Concepts explained through this application

- **Single selection**: One value.
- **Multi selection**: Several values.
- **Array model**: Represent selected options.

One reusable headless selection component composes combobox, popup and listbox behavior. A writable model exposes selected values, while the multi input changes selection cardinality.

### Working TypeScript

This is the example component source.

```typescript
import { Component, input, model, signal, viewChild } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { from } from 'rxjs';

import { Combobox, ComboboxPopup, ComboboxWidget } from '@angular/aria/combobox';
import { Listbox, Option } from '@angular/aria/listbox';
import { OverlayModule } from '@angular/cdk/overlay';

@Component({
  selector: 'course-select',
  imports: [Combobox, ComboboxPopup, ComboboxWidget, Listbox, Option, OverlayModule],
  templateUrl: './select.html',
  styleUrl: './select.css',
})
class CourseSelect {
  readonly label = input('Selection');
  readonly options = input<string[]>([]);
  readonly multi = input(false);
  readonly value = model<string[]>([]);
  readonly open = signal(false);
  readonly combo = viewChild(Combobox);
  commit() {
    if (!this.multi()) this.open.set(false);
    this.combo()?.element.focus();
  }
}

@Component({
  selector: 'app-prompt-174',
  standalone: true,
  imports: [CourseSelect, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly level = signal<string[]>([]);
  readonly topics = signal<string[]>([]);
  readonly levels = ['Beginner', 'Advanced'];
  readonly topicOptions = ['Signals', 'Forms', 'Routing'];
}
```

### Working template

```html
<h2>Single and multiple selection</h2>
<course-select label="Course level" [options]="levels" [(value)]="level" /><course-select
  label="Topics"
  [options]="topicOptions"
  [multi]="true"
  [(value)]="topics"
/>
<p>Level: {{level() | json}}</p>
<p>Topics: {{topics() | json}}</p>
```

## Try it step by step

1. Choose one course level.
2. Select several topics.
3. Use keyboard operation and inspect selected arrays.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Modeling an Aria listbox value as a scalar string.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)
- [Supporting file: select.html](select.html)
- [Supporting file: select.css](select.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/aria/listbox
- https://angular.dev/guide/aria/multiselect
