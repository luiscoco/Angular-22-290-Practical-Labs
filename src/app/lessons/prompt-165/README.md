# Prompt 165: Dialogs

Implement confirmation, editing, and multi-step dialogs using Material Dialog.

## Run this example

From the workspace root:

```powershell
npm ci
npm start
```

Open **http://localhost:4200/prompt-165**. Run `npm run api` in another terminal for examples that call `/api`.

## What students should observe

Dialogs return deliberate typed decisions and editor data without treating dismissal as confirmation.

![Application output](../../../../docs/screenshots/prompt-165.png)

## Concepts explained through this application

- **Dialog service**: Open focused content.
- **Result**: Return a typed decision.
- **Focus**: Restore the trigger.

MatDialog owns the overlay lifecycle and returns a typed close result. The caller distinguishes cancel from an explicit decision; a separate editor dialog uses a real Material stepper.

### Working TypeScript

This is the example component source.

```typescript
import { Component, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { from } from 'rxjs';

import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatStepperModule } from '@angular/material/stepper';
@Component({
  selector: 'course-confirmation-dialog',
  imports: [MatDialogModule, MatButtonModule],
  template:
    '<h2 mat-dialog-title>Confirm action?</h2><mat-dialog-content>Review the decision before continuing.</mat-dialog-content><mat-dialog-actions><button mat-button [mat-dialog-close]="false">Cancel</button><button mat-button [mat-dialog-close]="true">Confirm</button></mat-dialog-actions>',
})
class Confirmation {}
@Component({
  selector: 'course-editor-dialog',
  imports: [MatDialogModule, MatButtonModule, MatStepperModule, FormsModule],
  template:
    '<h2 mat-dialog-title>Edit course</h2><mat-dialog-content><mat-stepper><mat-step label="Name"><label>Course name <input [(ngModel)]="name"/></label><button mat-button matStepperNext>Review</button></mat-step><mat-step label="Review"><p>{{name}}</p><button mat-button matStepperPrevious>Back</button><button mat-button [mat-dialog-close]="{name:name}">Save course</button></mat-step></mat-stepper></mat-dialog-content>',
})
class EditorWizard {
  name = 'Signals';
}

@Component({
  selector: 'app-prompt-165',
  standalone: true,
  imports: [MatButtonModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly dialog = inject(MatDialog);
  readonly result = signal('No decision');
  confirm() {
    this.dialog
      .open<Confirmation, void, boolean>(Confirmation)
      .afterClosed()
      .subscribe((value) => this.result.set(value === true ? 'Confirmed' : 'Cancelled'));
  }
  edit() {
    this.dialog
      .open<EditorWizard, void, { name: string }>(EditorWizard)
      .afterClosed()
      .subscribe((value) => this.result.set(value ? 'Edited: ' + value.name : 'Editor cancelled'));
  }
}
```

### Working template

```html
<h2>Confirmation and multi-step dialogs</h2>
<button mat-flat-button (click)="confirm()">Open confirmation</button
><button mat-stroked-button (click)="edit()">Open course editor</button>
<p role="status">{{result()}}</p>
```

## Try it step by step

1. Open and cancel a confirmation.
2. Confirm explicitly.
3. Edit the course through both steps and inspect the returned value and restored focus.

## Verify and experiment

Run `npm run build` for Angular and template type checking. Run `npm test -- --watch=false` for the workspace tests. The steps above are the manual acceptance criteria for this example.

## Common mistakes

- Treating every close event as confirmation.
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
