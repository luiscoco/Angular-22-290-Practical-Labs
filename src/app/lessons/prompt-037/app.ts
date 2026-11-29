import { Component, ElementRef, afterNextRender, contentChild, signal } from '@angular/core';

@Component({
  selector: 'queried-card',
  template: '<section><ng-content/><p>Queried title: {{title()}}</p></section>',
})
class QueriedCard {
  readonly heading = contentChild<ElementRef<HTMLElement>>('heading');
  readonly title = signal('Waiting');
  constructor() {
    afterNextRender(() =>
      this.title.set(this.heading()?.nativeElement.textContent ?? 'No heading'),
    );
  }
}

@Component({
  selector: 'app-prompt-037',
  standalone: true,
  imports: [QueriedCard],
  providers: [],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class Example {}
