import { JsonPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
const ProductStore = signalStore(
  { providedIn: 'root' },
  withState({ products: [] as { id: number; name: string }[] }),
  withComputed((store) => ({ count: computed(() => store.products().length) })),
  withMethods((store) => ({
    add(name: string) {
      if (name.trim())
        patchState(store, (state) => ({
          products: [...state.products, { id: state.products.length + 1, name: name.trim() }],
        }));
    },
  })),
);

@Component({
  selector: 'app-prompt-159',
  standalone: true,
  imports: [FormsModule, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly store = inject(ProductStore);
  readonly name = signal('Signals workbook');
}
