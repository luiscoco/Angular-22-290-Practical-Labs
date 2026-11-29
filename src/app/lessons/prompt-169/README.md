# Prompt 169: Overlays and portals

Build custom dropdowns and tooltips using CDK Overlay.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-169**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

The popup is anchored, keyboard usable and removable through deliberate close paths.

![Application output](../../../../docs/screenshots/prompt-169.png)

## Concepts explained through this application

- **Origin**: Anchor a popup.
- **Overlay**: Position floating content.
- **Portal**: Attach template content.

ConnectedOverlay positions and attaches a template portal. The focus trap, accessible dialog name, backdrop and Escape behavior are separate responsibilities that make the popup usable.

### Working TypeScript

This is the example component source.

```typescript
import { Component, signal } from '@angular/core';
import { from } from 'rxjs';

import { OverlayModule } from '@angular/cdk/overlay';
import { A11yModule } from '@angular/cdk/a11y';

@Component({
  selector: 'app-prompt-169',
  standalone: true,
  imports: [OverlayModule, A11yModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly open = signal(false);
  keydown(event: KeyboardEvent) {
    if (event.key === 'Escape') this.open.set(false);
  }
}
```

### Working template

```html
<h2>Anchored interactive overlay</h2>
<button
  cdkOverlayOrigin
  #origin="cdkOverlayOrigin"
  [attr.aria-expanded]="open()"
  (click)="open.set(!open())"
>
  Open help</button
><ng-template
  cdkConnectedOverlay
  [cdkConnectedOverlayOrigin]="origin"
  [cdkConnectedOverlayOpen]="open()"
  [cdkConnectedOverlayHasBackdrop]="true"
  (backdropClick)="open.set(false)"
  (overlayKeydown)="keydown($event)"
  ><section
    class="popup"
    role="dialog"
    aria-label="Course help"
    cdkTrapFocus
    [cdkTrapFocusAutoCapture]="true"
  >
    <h3>Course help</h3>
    <p>Anchored template content with an explicit focus policy.</p>
    <button cdkFocusInitial (click)="open.set(false)">Close help</button>
  </section></ng-template
>
```

### Component styles

```css
.popup {
  max-width: 360px;
  box-shadow: 0 12px 40px #14213f40;
  background: white;
}
```

## Try it step by step

1. Open the anchored popup.
2. Use Tab and Escape.
3. Close with the backdrop and check focus returns.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Assuming overlay positioning alone makes a popup accessible.
- Copying a fragment without its stated setup.
- Skipping the described edge-case check.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Framework wiring

The [workspace routes](../../app.routes.ts) lazy-load this example and define any lesson-specific child routes. The [application configuration](../../app.config.ts) supplies shared router and HTTP providers. API examples use the [local classroom server](../../../../tools/api.mjs). Return to the [workspace guide](../../../../README.md) for setup and verification.

## Primary references

- https://material.angular.dev/components/categories
- https://material.angular.dev/cdk/categories
