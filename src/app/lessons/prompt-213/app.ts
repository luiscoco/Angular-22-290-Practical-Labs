import { CurrencyPipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-prompt-213',
  standalone: true,
  imports: [FormsModule, CurrencyPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly quantity = signal(2);
  readonly price = signal(12);
  readonly total = computed(() => this.quantity() * this.price());
}
