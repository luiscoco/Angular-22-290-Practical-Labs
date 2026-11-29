import { JsonPipe } from '@angular/common';
import { Component, input, model, signal, viewChild } from '@angular/core';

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
