import { Component, Injectable, Service, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Injectable({ providedIn: 'root' })
class Pricing {
  total(quantity: number) {
    return Math.max(0, quantity) * 12;
  }
}
@Service()
class AutomaticPricing {
  total(quantity: number) {
    return Math.max(0, quantity) * 12;
  }
}

@Component({
  selector: 'app-prompt-072',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly pricing = inject(Pricing);
  readonly automaticPricing = inject(AutomaticPricing);
  readonly quantity = signal(2);
  readonly total = computed(() => this.pricing.total(this.quantity()));
  readonly automaticTotal = computed(() => this.automaticPricing.total(this.quantity()));
}
