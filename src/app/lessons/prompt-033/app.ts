import { JsonPipe } from '@angular/common';
import { Component, output, signal } from '@angular/core';

interface OrderEvent {
  id: number;
  quantity: number;
}
@Component({
  selector: 'order-button',
  template: '<button (click)="ordered.emit({id:42,quantity:2})">Place demo order</button>',
})
class OrderButton {
  readonly ordered = output<OrderEvent>();
}

@Component({
  selector: 'app-prompt-033',
  standalone: true,
  imports: [OrderButton, JsonPipe],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly receipt = signal<OrderEvent | null>(null);
}
