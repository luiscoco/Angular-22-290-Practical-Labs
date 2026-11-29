import { JsonPipe } from '@angular/common';
import { Component, afterRenderEffect, computed, signal, viewChild } from '@angular/core';

import { Combobox, ComboboxPopup, ComboboxWidget } from '@angular/aria/combobox';
import { Listbox, Option } from '@angular/aria/listbox';
import { OverlayModule } from '@angular/cdk/overlay';

@Component({
  selector: 'app-prompt-172',
  standalone: true,
  imports: [Combobox, ComboboxPopup, ComboboxWidget, Listbox, Option, OverlayModule, JsonPipe],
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
