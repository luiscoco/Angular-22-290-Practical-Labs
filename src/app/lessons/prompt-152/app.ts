import { CurrencyPipe } from '@angular/common';
import { Component, Injectable, computed, inject, signal } from '@angular/core';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}
@Injectable({ providedIn: 'root' })
class CartStore {
  private readonly state = signal<CartItem[]>([]);
  readonly items = this.state.asReadonly();
  readonly total = computed(() =>
    this.state().reduce((sum, item) => sum + item.price * item.quantity, 0),
  );
  add(product: Omit<CartItem, 'quantity'>) {
    this.state.update((items) =>
      items.some((item) => item.id === product.id)
        ? items.map((item) =>
            item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
          )
        : [...items, { ...product, quantity: 1 }],
    );
  }
  remove(id: number) {
    this.state.update((items) => items.filter((item) => item.id !== id));
  }
}

@Component({
  selector: 'app-prompt-152',
  standalone: true,
  imports: [CurrencyPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly cart = inject(CartStore);
}
