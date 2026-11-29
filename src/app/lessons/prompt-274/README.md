# Prompt 274: Reactive render phases

Measure layout after reactive DOM writes with afterRenderEffect.

## Run

From the workspace root, run `npm ci` then `npm start`. Open http://localhost:4200/prompt-274.

## Expected behavior

Each reactive width change is applied before layout is measured.

![Application output](../../../../docs/screenshots/prompt-274.png)

## Concepts explained

- Render effects
- Write phase
- Read phase

## Try it step by step

1. Change the slider.
2. Compare requested width with measured width.
3. Inspect the write phase result passed as a Signal to the read phase.

## How the code works

The write phase reads the width Signal, updates the DOM and returns the changing numeric width. The read phase reads that returned Signal before measuring layout. Returning the same DOM element on every write would leave its result unchanged and can prevent a dependent read phase from rerunning. The changing numeric result makes the phase dependency explicit.

## Working TypeScript

```typescript
import { Component, ElementRef, afterRenderEffect, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-prompt-274',
  imports: [FormsModule],
  providers: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly width = signal(180);
  readonly measured = signal(0);
  readonly box = viewChild.required<ElementRef<HTMLElement>>('box');
  constructor() {
    afterRenderEffect({
      write: () => {
        const width = this.width();
        this.box().nativeElement.style.width = width + 'px';
        return width;
      },
      read: (writtenWidth) => {
        writtenWidth();
        this.measured.set(Math.round(this.box().nativeElement.getBoundingClientRect().width));
      },
    });
  }
}
```

## Working template

```html
<h2>Reactive layout measurement</h2>
<label
  >Box width<input
    type="range"
    min="120"
    max="360"
    [ngModel]="width()"
    (ngModelChange)="width.set(+$event)"
/></label>
<div #box class="measured-box">Measured content</div>
<p role="status">Measured width: {{ measured() }} px</p>
```

## Verify and experiment

Run `npm run build:all` for production compilation. Run `npm test -- --watch=false` for unit tests and `npm run test:e2e -- tests/extension-271-290.spec.ts` for the extension workflows. The application starts the ordinary development server; Playwright starts any additional configured servers.

Change one behavior, predict the result, and repeat the observation steps. Examples explicitly labeled local demonstrate framework behavior without pretending to call a production service.

## Source files

- [Component](app.ts)
- [Template](app.html)
- [Styles](app.css)

## Primary reference

https://angular.dev/api/core/afterRenderEffect
