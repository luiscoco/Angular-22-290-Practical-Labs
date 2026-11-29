import { JsonPipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

interface Product {
  id: string;
  name: string;
}

@Component({
  selector: 'app-prompt-155',
  standalone: true,
  imports: [JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly entities = signal<Record<string, Product>>({});
  readonly products = computed(() => Object.values(this.entities()));
  private nextId = 0;
  add() {
    const id = String(++this.nextId);
    this.entities.update((all) => ({ ...all, [id]: { id, name: 'Product ' + id } }));
  }
  rename(id: string) {
    this.entities.update((all) => ({ ...all, [id]: { ...all[id], name: 'Renamed ' + id } }));
  }
  remove(id: string) {
    this.entities.update((all) => {
      const copy = { ...all };
      delete copy[id];
      return copy;
    });
  }
}
