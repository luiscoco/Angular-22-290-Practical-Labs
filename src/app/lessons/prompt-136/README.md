# Prompt 136: Dynamic forms

Build an invoice editor using FormArray.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-136**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The output array follows additions, edits and removals.

![Application output](../../../../docs/screenshots/prompt-136.png)

## Concepts explained through this application

- **FormArray**: Own a changing control collection.
- **Control identity**: Track the actual control.
- **Nullable number**: Represent an empty numeric input.

FormArray owns a dynamic collection of controls. Tracking the control instance preserves row identity while the array changes.

### Working TypeScript

This is the example component source.

```typescript
import { Component } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormArray, FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-prompt-136',
  standalone: true,
  imports: [ReactiveFormsModule, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly items = new FormArray([new FormControl('Book', { nonNullable: true })]);
  add() {
    this.items.push(new FormControl('', { nonNullable: true }));
  }
  remove(index: number) {
    this.items.removeAt(index);
  }
}
```

### Working template

```html
<h2>Dynamic form collection</h2>
<button (click)="add()">Add line</button>@for(control of items.controls;track control;let i=$index){
<section>
  <label>Line {{i+1}} <input [formControl]="control" /></label
  ><button (click)="remove(i)">Remove line {{i+1}}</button>
</section>
}
<pre>{{items.getRawValue() | json}}</pre>
```

## Try it step by step

1. Add two lines.
2. Edit each independently.
3. Remove a middle row and verify surviving values stay with their controls.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Tracking changing controls by an unstable array index.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://angular.dev/guide/forms/reactive-forms
- https://angular.dev/guide/forms/form-validation
