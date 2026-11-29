import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-prompt-154',
  standalone: true,
  imports: [FormsModule],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly products = signal([
    { id: 1, name: 'Book', price: 12 },
    { id: 2, name: 'Pen', price: 3 },
    { id: 3, name: 'Workbook', price: 8 },
  ]);
  readonly query = signal('');
  readonly visible = computed(() =>
    this.products()
      .filter((item) => item.name.toLowerCase().includes(this.query().toLowerCase()))
      .sort((a, b) => a.price - b.price),
  );
  readonly total = computed(() => this.visible().reduce((sum, item) => sum + item.price, 0));
}
