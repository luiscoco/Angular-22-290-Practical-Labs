import { Component, Injectable, inject, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
class GlobalCart {
  readonly count = signal(0);
  add() {
    this.count.update((n) => n + 1);
  }
}
@Component({ selector: 'cart-counter', template: '<p>Child count: {{cart.count()}}</p>' })
class CartCounter {
  readonly cart = inject(GlobalCart);
}

@Component({
  selector: 'app-prompt-071',
  standalone: true,
  imports: [CartCounter],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly store = inject(GlobalCart);
}
