import { Component, Injectable, inject } from '@angular/core';

import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
@Injectable({ providedIn: 'root' })
class Notifications {
  readonly snack = inject(MatSnackBar);
  saved() {
    this.snack.open('Course saved', 'Dismiss', { duration: 4000 });
  }
  failed() {
    this.snack.open('Save failed. Please retry.', 'Dismiss');
  }
}

@Component({
  selector: 'app-prompt-166',
  standalone: true,
  imports: [MatSnackBarModule, MatButtonModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly notifications = inject(Notifications);
}
