import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'course-internal-107-1',
  template:
    '<section><h3>Cached draft</h3><input aria-label="Cached draft" [ngModel]="draft()" (ngModelChange)="draft.set($event)"/></section>',
  imports: [FormsModule],
})
export class CachedDraft {
  readonly draft = signal('');
}
@Component({
  selector: 'course-internal-107-2',
  template: '<section><h3>Another child route</h3></section>',
})
export class OtherPage {}

@Component({
  selector: 'app-prompt-107',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {}
