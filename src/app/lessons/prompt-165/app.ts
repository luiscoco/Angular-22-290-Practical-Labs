import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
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
