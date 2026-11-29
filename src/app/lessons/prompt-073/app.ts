import { Component, Injectable, computed, inject, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
class Inventory {
  readonly count = signal(3);
  add() {
    this.count.update((n) => n + 1);
  }
}
@Injectable({ providedIn: 'root' })
class ReportService {
  readonly inventory = inject(Inventory);
  summary() {
    return 'Inventory contains ' + this.inventory.count() + ' items';
  }
}

@Component({
  selector: 'app-prompt-073',
  standalone: true,
  imports: [],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {
  readonly report = inject(ReportService);
  readonly summary = computed(() => this.report.summary());
}
